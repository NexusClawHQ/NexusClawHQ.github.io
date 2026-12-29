import {
  REGIONS,
  ROLES,
  OBJECTS,
  RECORD_SCOPES,
  ACTIONS,
  ACTION_MODES,
  FIELD_MODES,
  SQL_DIALECTS,
  POLICY_PRESETS,
  createDefaultPolicy,
  validatePolicy,
  simulateAccess,
  exportPolicyJson,
  exportPolicyYaml,
  exportSqlIsolation
} from './rbac-core.mjs';
import {
  copyToClipboard,
  downloadTextFile,
  createEl
} from './dom-helpers.mjs';

const state = {
  presetId: POLICY_PRESETS[0].id,
  policy: createDefaultPolicy(POLICY_PRESETS[0].id),
  selectedRoleId: 'regional_director',
  selectedObjectId: 'sales_dw_orders',
  sqlDialect: POLICY_PRESETS[0].defaultDialect || 'maxcompute_odps',
  exportTab: 'sql',
  sim: {
    roleId: 'regional_director',
    userRegion: 'EAST',
    userStoreId: 'SH-001',
    userId: 'U-2001',
    objectId: 'sales_dw_orders',
    action: 'read',
    recordRegion: 'SOUTH',
    recordStoreId: 'GZ-008',
    recordOwnerId: 'U-3099'
  }
};

function sensitivityBadge(sensitivity) {
  if (sensitivity === 'pii') return createEl('span', { className: 'badge badge-danger', text: 'PII 个人敏感' });
  if (sensitivity === 'commercial_secret') return createEl('span', { className: 'badge badge-warn', text: '商业敏感列' });
  if (sensitivity === 'internal') return createEl('span', { className: 'badge badge-neutral', text: '内部业务列' });
  return createEl('span', { className: 'badge badge-ok', text: '基础主键/维度' });
}

function getCurrentExportContent() {
  if (state.exportTab === 'json') {
    return {
      text: exportPolicyJson(state.policy),
      ext: 'json',
      mime: 'application/json;charset=utf-8'
    };
  }
  if (state.exportTab === 'yaml') {
    return {
      text: exportPolicyYaml(state.policy),
      ext: 'yaml',
      mime: 'text/yaml;charset=utf-8'
    };
  }
  return {
    text: exportSqlIsolation(state.policy, {
      dialect: state.sqlDialect,
      roleId: state.selectedRoleId,
      objectId: state.selectedObjectId
    }),
    ext: 'sql',
    mime: 'text/plain;charset=utf-8'
  };
}

function renderPolicyLint() {
  const box = document.getElementById('policy-lint');
  box.textContent = '';
  const warnings = validatePolicy(state.policy);

  if (warnings.length === 0) {
    box.className = 'alert alert-ok';
    box.appendChild(createEl('strong', { text: '安全基线检查通过：' }));
    box.appendChild(document.createTextNode('当前五层策略未检测到跨区越权、明文直接导出或未审批写回等高危配置。'));
    return;
  }

  box.className = 'alert alert-danger';
  box.appendChild(createEl('h3', { className: 'alert-title', text: `检测到 ${warnings.length} 项策略配置风险提示` }));
  const ul = createEl('ul', { style: 'margin:0.35rem 0 0; padding-left:1.15rem;' });
  for (const w of warnings) {
    ul.appendChild(createEl('li', { text: w.message }));
  }
  box.appendChild(ul);
}

function renderRoleAndObjectSelectors() {
  const roleBar = document.getElementById('cfg-role-bar');
  roleBar.textContent = '';
  for (const r of ROLES) {
    const btn = createEl('button', {
      type: 'button',
      className: 'preset-btn',
      'aria-pressed': String(state.selectedRoleId === r.id),
      text: r.label
    });
    btn.addEventListener('click', () => {
      state.selectedRoleId = r.id;
      renderRoleAndObjectSelectors();
      renderPolicyEditor();
      renderExports();
    });
    roleBar.appendChild(btn);
  }

  const objBar = document.getElementById('cfg-object-bar');
  objBar.textContent = '';
  for (const o of OBJECTS) {
    const enabled = state.policy.roles[state.selectedRoleId].objects[o.id].enabled;
    const btn = createEl('button', {
      type: 'button',
      className: 'preset-btn',
      'aria-pressed': String(state.selectedObjectId === o.id),
      text: `${o.label}${enabled ? '' : ' (已关)'}`
    });
    btn.addEventListener('click', () => {
      state.selectedObjectId = o.id;
      renderRoleAndObjectSelectors();
      renderPolicyEditor();
      renderExports();
    });
    objBar.appendChild(btn);
  }
}

function renderPolicyEditor() {
  const rolePolicy = state.policy.roles[state.selectedRoleId];
  const objMeta = OBJECTS.find((o) => o.id === state.selectedObjectId);
  const objPolicy = rolePolicy.objects[state.selectedObjectId];

  // Layer 1: Allowed Org Regions
  const regionBox = document.getElementById('cfg-regions');
  regionBox.textContent = '';
  for (const reg of REGIONS) {
    const checked = rolePolicy.allowedRegions.includes(reg.code);
    const id = `reg-chk-${reg.code}`;
    const cb = createEl('input', { type: 'checkbox', id });
    cb.checked = checked;
    cb.addEventListener('change', () => {
      const set = new Set(rolePolicy.allowedRegions);
      if (cb.checked) set.add(reg.code);
      else set.delete(reg.code);
      rolePolicy.allowedRegions = [...set];
      renderAllDerived();
    });

    const lbl = createEl('label', { className: 'preset-btn', for: id, style: 'display:inline-flex;align-items:center;gap:0.4rem;' }, [
      cb,
      document.createTextNode(reg.label)
    ]);
    regionBox.appendChild(lbl);
  }

  // Layer 2: Object Enabled Toggle
  const enableChk = document.getElementById('cfg-obj-enabled');
  enableChk.checked = objPolicy.enabled;
  document.getElementById('cfg-obj-meta').textContent = `${objMeta.table} — ${objMeta.description}`;

  // Layer 4: Record Scope Select
  const scopeSelect = document.getElementById('cfg-record-scope');
  scopeSelect.textContent = '';
  for (const sc of RECORD_SCOPES) {
    const opt = createEl('option', { value: sc.id, text: sc.label });
    if (sc.id === objPolicy.recordScope) opt.selected = true;
    scopeSelect.appendChild(opt);
  }
  const activeScopeMeta = RECORD_SCOPES.find((s) => s.id === objPolicy.recordScope);
  document.getElementById('cfg-scope-sql').textContent = activeScopeMeta
    ? `行级谓词模板：WHERE ${activeScopeMeta.sqlTemplate}`
    : '';

  // Layer 3: Field Sensitivity Matrix
  const fieldTbody = document.getElementById('cfg-fields-tbody');
  fieldTbody.textContent = '';
  for (const field of objMeta.fields) {
    const currentMode = objPolicy.fields[field.name] ?? 'deny';
    const seg = createEl('div', { className: 'seg-group', role: 'group', 'aria-label': `${field.name} 权限` });
    for (const fm of FIELD_MODES) {
      const stateKey = fm.id === 'allow' ? 'implemented' : fm.id === 'mask' ? 'partial' : 'missing';
      const btn = createEl('button', {
        type: 'button',
        className: 'seg-btn',
        'data-state': stateKey,
        'aria-pressed': String(currentMode === fm.id),
        text: fm.label
      });
      btn.addEventListener('click', () => {
        objPolicy.fields[field.name] = fm.id;
        renderPolicyEditor();
        renderAllDerived();
      });
      seg.appendChild(btn);
    }

    fieldTbody.appendChild(
      createEl('tr', {}, [
        createEl('td', { className: 'mono', text: field.name }),
        createEl('td', { text: field.label }),
        createEl('td', {}, sensitivityBadge(field.sensitivity)),
        createEl('td', {}, seg)
      ])
    );
  }

  // Layer 5: Action Gates
  const actionBox = document.getElementById('cfg-actions-tbody');
  actionBox.textContent = '';
  for (const act of ACTIONS) {
    const currentMode = objPolicy.actions[act.id] ?? 'deny';
    const seg = createEl('div', { className: 'seg-group', role: 'group', 'aria-label': `${act.id} 动作门禁` });
    for (const am of ACTION_MODES) {
      const stateKey = am.id === 'allow' ? 'implemented' : am.id === 'hitl_required' ? 'partial' : 'missing';
      const btn = createEl('button', {
        type: 'button',
        className: 'seg-btn',
        'data-state': stateKey,
        'aria-pressed': String(currentMode === am.id),
        text: am.label
      });
      btn.addEventListener('click', () => {
        objPolicy.actions[act.id] = am.id;
        renderPolicyEditor();
        renderAllDerived();
      });
      seg.appendChild(btn);
    }

    actionBox.appendChild(
      createEl('tr', {}, [
        createEl('td', { text: act.label }),
        createEl('td', {}, createEl('span', { className: act.risk === 'high' ? 'badge badge-danger' : 'badge badge-neutral', text: act.risk === 'high' ? '高危动作' : '常规只读' })),
        createEl('td', {}, seg)
      ])
    );
  }
}

function renderSimulator() {
  const res = simulateAccess(state.policy, {
    roleId: state.sim.roleId,
    userRegion: state.sim.userRegion,
    userStoreId: state.sim.userStoreId,
    userId: state.sim.userId,
    objectId: state.sim.objectId,
    action: state.sim.action,
    targetRecord: {
      region_code: state.sim.recordRegion,
      store_id: state.sim.recordStoreId,
      owner_id: state.sim.recordOwnerId
    }
  });

  const decisionBox = document.getElementById('sim-decision-box');
  const badge = document.getElementById('sim-decision-badge');
  const reason = document.getElementById('sim-decision-reason');

  if (res.decision === 'ALLOW') {
    decisionBox.className = 'alert alert-ok';
    badge.className = 'badge badge-ok';
    badge.textContent = 'ALLOW · 允许执行';
  } else if (res.decision === 'HITL_REQUIRED') {
    decisionBox.className = 'alert alert-warn';
    badge.className = 'badge badge-warn';
    badge.textContent = 'HITL_REQUIRED · 触发人工审批';
  } else {
    decisionBox.className = 'alert alert-danger';
    badge.className = 'badge badge-danger';
    badge.textContent = 'DENY · 越权拦截';
  }
  reason.textContent = res.reason;

  // Render 5-layer trace
  const traceList = document.getElementById('sim-trace-list');
  traceList.textContent = '';
  for (const step of res.layers) {
    const stCls =
      step.status === 'PASS'
        ? 'badge-ok'
        : step.status === 'MASK'
          ? 'badge-accent'
          : step.status === 'HITL'
            ? 'badge-warn'
            : 'badge-danger';
    traceList.appendChild(
      createEl('li', { className: 'trace-step' }, [
        createEl('span', { className: 'trace-layer', text: step.layer }),
        createEl('span', { className: `badge ${stCls}`, text: step.status }),
        createEl('span', { text: step.detail })
      ])
    );
  }

  document.getElementById('sim-sql-where').textContent = `WHERE ${res.effectiveSqlWhere}`;
  document.getElementById('sim-fields-allow').textContent = res.visibleFields.allowed.join(', ') || '无';
  document.getElementById('sim-fields-mask').textContent = res.visibleFields.masked.join(', ') || '无';
  document.getElementById('sim-fields-deny').textContent = res.visibleFields.denied.join(', ') || '无';
}

function renderExports() {
  const { text } = getCurrentExportContent();
  document.getElementById('export-code').textContent = text;
  document.querySelectorAll('[data-export-tab]').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.getAttribute('data-export-tab') === state.exportTab));
  });
}

function renderAllDerived() {
  renderPolicyLint();
  renderSimulator();
  renderExports();
}

function renderPresets() {
  const bar = document.getElementById('preset-bar');
  bar.textContent = '';
  for (const p of POLICY_PRESETS) {
    const btn = createEl('button', {
      type: 'button',
      className: 'preset-btn',
      'aria-pressed': String(state.presetId === p.id),
      text: p.label
    });
    btn.addEventListener('click', () => {
      state.presetId = p.id;
      state.policy = createDefaultPolicy(p.id);
      state.sqlDialect = p.defaultDialect || 'postgres';
      document.getElementById('cfg-sql-dialect').value = state.sqlDialect;
      document.getElementById('preset-desc').textContent = `${p.badge} — ${p.description}`;
      renderPresets();
      renderRoleAndObjectSelectors();
      renderPolicyEditor();
      renderAllDerived();
    });
    bar.appendChild(btn);
  }
}

function populateSelect(id, options, selected) {
  const el = document.getElementById(id);
  el.textContent = '';
  for (const opt of options) {
    const o = createEl('option', { value: opt.value, text: opt.label });
    if (opt.value === selected) o.selected = true;
    el.appendChild(o);
  }
}

function init() {
  document.getElementById('preset-desc').textContent = `${POLICY_PRESETS[0].badge} — ${POLICY_PRESETS[0].description}`;

  // Populate SQL dialect & simulator dropdowns
  populateSelect(
    'cfg-sql-dialect',
    SQL_DIALECTS.map((d) => ({ value: d.id, label: d.label })),
    state.sqlDialect
  );
  populateSelect('sim-role', ROLES.map((r) => ({ value: r.id, label: r.label })), state.sim.roleId);
  populateSelect('sim-user-region', REGIONS.map((r) => ({ value: r.code, label: r.label })), state.sim.userRegion);
  populateSelect('sim-object', OBJECTS.map((o) => ({ value: o.id, label: o.label })), state.sim.objectId);
  populateSelect('sim-action', ACTIONS.map((a) => ({ value: a.id, label: a.label })), state.sim.action);
  populateSelect('sim-rec-region', REGIONS.map((r) => ({ value: r.code, label: r.label })), state.sim.recordRegion);

  document.getElementById('sim-user-store').value = state.sim.userStoreId;
  document.getElementById('sim-user-id').value = state.sim.userId;
  document.getElementById('sim-rec-store').value = state.sim.recordStoreId;
  document.getElementById('sim-rec-owner').value = state.sim.recordOwnerId;

  // Bind editor controls
  document.getElementById('cfg-obj-enabled').addEventListener('change', (e) => {
    state.policy.roles[state.selectedRoleId].objects[state.selectedObjectId].enabled = e.target.checked;
    renderRoleAndObjectSelectors();
    renderAllDerived();
  });

  document.getElementById('cfg-record-scope').addEventListener('change', (e) => {
    state.policy.roles[state.selectedRoleId].objects[state.selectedObjectId].recordScope = e.target.value;
    renderPolicyEditor();
    renderAllDerived();
  });

  document.getElementById('cfg-sql-dialect').addEventListener('change', (e) => {
    state.sqlDialect = e.target.value;
    renderExports();
  });

  // Bind simulator controls
  const bindSim = (id, key) => {
    const el = document.getElementById(id);
    const handler = () => {
      state.sim[key] = el.value.trim ? el.value.trim() : el.value;
      renderSimulator();
    };
    el.addEventListener('change', handler);
    el.addEventListener('input', handler);
  };
  bindSim('sim-role', 'roleId');
  bindSim('sim-user-region', 'userRegion');
  bindSim('sim-user-store', 'userStoreId');
  bindSim('sim-user-id', 'userId');
  bindSim('sim-object', 'objectId');
  bindSim('sim-action', 'action');
  bindSim('sim-rec-region', 'recordRegion');
  bindSim('sim-rec-store', 'recordStoreId');
  bindSim('sim-rec-owner', 'recordOwnerId');

  // Quick simulator scenario buttons
  document.getElementById('btn-sim-cross-region').addEventListener('click', () => {
    state.sim = {
      roleId: 'regional_director',
      userRegion: 'EAST',
      userStoreId: 'SH-001',
      userId: 'U-2001',
      objectId: 'sales_dw_orders',
      action: 'read',
      recordRegion: 'SOUTH',
      recordStoreId: 'GZ-008',
      recordOwnerId: 'U-3099'
    };
    syncSimInputs();
    renderSimulator();
  });

  document.getElementById('btn-sim-hitl-write').addEventListener('click', () => {
    state.sim = {
      roleId: 'after_sales_engineer',
      userRegion: 'SOUTH',
      userStoreId: 'GZ-008',
      userId: 'U-3099',
      objectId: 'after_sales_ticket',
      action: 'write_with_hitl',
      recordRegion: 'SOUTH',
      recordStoreId: 'GZ-008',
      recordOwnerId: 'U-3099'
    };
    syncSimInputs();
    renderSimulator();
  });

  document.getElementById('btn-sim-same-store').addEventListener('click', () => {
    state.sim = {
      roleId: 'store_advisor',
      userRegion: 'EAST',
      userStoreId: 'SH-001',
      userId: 'U-1001',
      objectId: 'design_vr_plan',
      action: 'read',
      recordRegion: 'EAST',
      recordStoreId: 'SH-001',
      recordOwnerId: 'U-1002'
    };
    syncSimInputs();
    renderSimulator();
  });

  function syncSimInputs() {
    document.getElementById('sim-role').value = state.sim.roleId;
    document.getElementById('sim-user-region').value = state.sim.userRegion;
    document.getElementById('sim-user-store').value = state.sim.userStoreId;
    document.getElementById('sim-user-id').value = state.sim.userId;
    document.getElementById('sim-object').value = state.sim.objectId;
    document.getElementById('sim-action').value = state.sim.action;
    document.getElementById('sim-rec-region').value = state.sim.recordRegion;
    document.getElementById('sim-rec-store').value = state.sim.recordStoreId;
    document.getElementById('sim-rec-owner').value = state.sim.recordOwnerId;
  }

  // Export tabs & buttons
  document.querySelectorAll('[data-export-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.exportTab = btn.getAttribute('data-export-tab');
      renderExports();
    });
  });

  document.getElementById('btn-copy-export').addEventListener('click', () => {
    const { text, ext } = getCurrentExportContent();
    copyToClipboard(text, `已复制 ${ext.toUpperCase()} 隔离规则`);
  });

  document.getElementById('btn-download-export').addEventListener('click', () => {
    const { text, ext, mime } = getCurrentExportContent();
    const base = state.policy.policyName || 'nexusclaw-rbac-policy';
    downloadTextFile(`${base}.${ext}`, text, mime);
  });

  document.getElementById('btn-print').addEventListener('click', () => {
    window.print();
  });

  renderPresets();
  renderRoleAndObjectSelectors();
  renderPolicyEditor();
  renderAllDerived();
}

document.addEventListener('DOMContentLoaded', init);
