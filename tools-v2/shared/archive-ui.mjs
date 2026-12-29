/**
 * Tool 5: Enterprise Agent Structured Business Archive Designer — UI Controller
 * Strict CSP safe, zero external dependencies, zero innerHTML with untrusted data.
 */

import {
  ARCHIVE_ENTITIES,
  LIFECYCLE_STAGES,
  ACTOR_ROLES,
  VISIBILITY_LEVELS,
  ARCHIVE_PRESETS,
  createModelFromPreset,
  simulateHandoverAndLeak,
  exportSqlDdl,
  exportJsonSchema,
  exportNexusClawYaml
} from './archive-core.mjs';

function $(id) {
  return document.getElementById(id);
}

function clearNode(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

function showToast(msg) {
  let el = document.getElementById('nc-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'nc-toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(el._timer);
  el._timer = setTimeout(() => {
    el.hidden = true;
  }, 2400);
}

async function copyText(text, label) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(label || '已复制导出内容');
  } catch {
    showToast('复制失败，请手动复制代码块');
  }
}

function downloadText(filename, text, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

let model = createModelFromPreset('custom_furniture_chain');
let activeExportTab = 'pg';

function getExportPayload() {
  if (activeExportTab === 'pg') {
    return {
      ext: 'sql',
      mime: 'text/sql;charset=utf-8',
      content: exportSqlDdl(model, 'postgresql')
    };
  }
  if (activeExportTab === 'mysql') {
    return {
      ext: 'sql',
      mime: 'text/sql;charset=utf-8',
      content: exportSqlDdl(model, 'mysql')
    };
  }
  if (activeExportTab === 'json') {
    return {
      ext: 'schema.json',
      mime: 'application/json;charset=utf-8',
      content: exportJsonSchema(model)
    };
  }
  return {
    ext: 'yaml',
    mime: 'text/yaml;charset=utf-8',
    content: exportNexusClawYaml(model)
  };
}

function renderScopeInputs() {
  $('arch-tenant-scope').value = model.isolationScope.tenantId;
  $('arch-region-scope').checked = model.isolationScope.enforceRegion;
  $('arch-store-scope').checked = model.isolationScope.enforceStore;
}

function renderEntitiesAndStages() {
  const entBox = $('arch-entities-box');
  clearNode(entBox);
  for (const entity of ARCHIVE_ENTITIES) {
    const label = document.createElement('label');
    label.className = 'chip-toggle';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = model.enabledEntities.includes(entity.id);
    cb.addEventListener('change', () => {
      if (cb.checked) {
        if (!model.enabledEntities.includes(entity.id)) {
          model.enabledEntities.push(entity.id);
        }
      } else if (model.enabledEntities.length > 1) {
        model.enabledEntities = model.enabledEntities.filter((id) => id !== entity.id);
      } else {
        cb.checked = true;
        showToast('至少保留 1 个归档业务实体');
        return;
      }
      renderAll();
    });
    const span = document.createElement('span');
    span.textContent = entity.label;
    label.append(cb, span);
    entBox.appendChild(label);
  }

  const stageBox = $('arch-stages-box');
  clearNode(stageBox);
  for (const st of LIFECYCLE_STAGES) {
    const label = document.createElement('label');
    label.className = 'chip-toggle';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = model.enabledStages.includes(st.id);
    cb.addEventListener('change', () => {
      if (cb.checked) {
        if (!model.enabledStages.includes(st.id)) model.enabledStages.push(st.id);
      } else if (model.enabledStages.length > 1) {
        model.enabledStages = model.enabledStages.filter((id) => id !== st.id);
      } else {
        cb.checked = true;
        showToast('至少保留 1 个生命周期阶段');
        return;
      }
      renderAll();
    });
    const span = document.createElement('span');
    span.textContent = st.label;
    label.append(cb, span);
    stageBox.appendChild(label);
  }
}

function renderVisibilityMatrix() {
  const thead = $('arch-matrix-thead');
  const tbody = $('arch-matrix-tbody');
  clearNode(thead);
  clearNode(tbody);

  const headRow = document.createElement('tr');
  const th0 = document.createElement('th');
  th0.textContent = '归档业务实体 (X 维)';
  headRow.appendChild(th0);
  for (const role of ACTOR_ROLES) {
    const th = document.createElement('th');
    th.textContent = role.label;
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);

  const activeEntities = ARCHIVE_ENTITIES.filter((e) => model.enabledEntities.includes(e.id));
  for (const entity of activeEntities) {
    const tr = document.createElement('tr');
    const nameTd = document.createElement('td');
    const strong = document.createElement('strong');
    strong.textContent = entity.label;
    const sub = document.createElement('div');
    sub.className = 'kpi-sub mono';
    sub.textContent = entity.tableName;
    nameTd.append(strong, sub);
    tr.appendChild(nameTd);

    for (const role of ACTOR_ROLES) {
      const td = document.createElement('td');
      const sel = document.createElement('select');
      sel.className = 'select select-compact';
      sel.setAttribute('aria-label', `${entity.label} - ${role.label} 可见性`);
      const currentVal = model.visibilityMatrix?.[entity.id]?.[role.id] || 'DENY';
      for (const lvl of VISIBILITY_LEVELS) {
        const opt = document.createElement('option');
        opt.value = lvl;
        opt.textContent = lvl;
        if (lvl === currentVal) opt.selected = true;
        sel.appendChild(opt);
      }
      sel.addEventListener('change', () => {
        if (!model.visibilityMatrix[entity.id]) model.visibilityMatrix[entity.id] = {};
        model.visibilityMatrix[entity.id][role.id] = sel.value;
        renderSimulation();
        renderExportCode();
      });
      td.appendChild(sel);
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
}

function renderSimulation() {
  const res = simulateHandoverAndLeak(model, {
    actorRole: $('sim-actor-role').value,
    actorStore: $('sim-actor-store').value,
    targetStore: $('sim-target-store').value,
    stageId: $('sim-stage').value
  });

  const banner = $('sim-verdict-banner');
  banner.className =
    res.decision === 'BLOCKED_ZERO_LEAK'
      ? 'verdict-banner verdict-block'
      : 'verdict-banner verdict-allow';
  clearNode(banner);

  const left = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'verdict-code';
  title.textContent = `${res.decision} · ${res.headline}`;
  const sub = document.createElement('div');
  sub.textContent = `${res.nexusClawOutcome} ｜ ${res.flatChatRisk}`;
  left.append(title, sub);
  banner.appendChild(left);

  $('sim-kpi-leak').textContent = `${res.leakageRows} 行 (基线 90.00%)`;
  $('sim-kpi-fidelity').textContent =
    res.mode === 'CROSS_BOUNDARY_ATTACK' ? '已拦截 (0 行外泄)' : `${res.handoverFidelityPct}% (基线 39.87%)`;
  $('sim-kpi-audit').textContent = `${res.auditCompletenessPct}.00%`;

  const tbody = $('sim-trace-tbody');
  clearNode(tbody);
  for (const item of res.accessTrace) {
    const tr = document.createElement('tr');
    const c1 = document.createElement('td');
    c1.textContent = item.entity;
    const c2 = document.createElement('td');
    c2.className = 'mono';
    c2.textContent = item.configuredLevel;
    const c3 = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = item.effectiveDecision.startsWith('ALLOW')
      ? 'badge badge-ok'
      : 'badge badge-danger';
    badge.textContent = item.effectiveDecision;
    c3.appendChild(badge);
    const c4 = document.createElement('td');
    c4.textContent = item.detail;
    tr.append(c1, c2, c3, c4);
    tbody.appendChild(tr);
  }
}

function renderExportCode() {
  const tabs = [
    ['pg', $('exp-tab-pg')],
    ['mysql', $('exp-tab-mysql')],
    ['json', $('exp-tab-json')],
    ['yaml', $('exp-tab-yaml')]
  ];
  for (const [key, btn] of tabs) {
    btn.classList.toggle('btn-active', key === activeExportTab);
  }
  const payload = getExportPayload();
  $('exp-code-output').textContent = payload.content;
}

function renderAll() {
  renderScopeInputs();
  renderEntitiesAndStages();
  renderVisibilityMatrix();
  renderSimulation();
  renderExportCode();
}

function init() {
  const presetSel = $('arch-preset-select');
  clearNode(presetSel);
  for (const p of ARCHIVE_PRESETS) {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    presetSel.appendChild(opt);
  }
  presetSel.addEventListener('change', () => {
    model = createModelFromPreset(presetSel.value);
    renderAll();
    showToast(`已切换行业预设：${model.presetName}`);
  });

  $('arch-reset-btn').addEventListener('click', () => {
    model = createModelFromPreset(presetSel.value);
    renderAll();
    showToast('已恢复当前预设默认配置');
  });

  $('arch-tenant-scope').addEventListener('input', (e) => {
    model.isolationScope.tenantId = e.target.value.trim() || 'TENANT_DEFAULT';
    renderExportCode();
  });
  $('arch-region-scope').addEventListener('change', (e) => {
    model.isolationScope.enforceRegion = e.target.checked;
    renderSimulation();
    renderExportCode();
  });
  $('arch-store-scope').addEventListener('change', (e) => {
    model.isolationScope.enforceStore = e.target.checked;
    renderSimulation();
    renderExportCode();
  });

  const actorSel = $('sim-actor-role');
  clearNode(actorSel);
  for (const r of ACTOR_ROLES) {
    const opt = document.createElement('option');
    opt.value = r.id;
    opt.textContent = r.label;
    if (r.id === 'designer') opt.selected = true;
    actorSel.appendChild(opt);
  }

  const stageSel = $('sim-stage');
  clearNode(stageSel);
  for (const st of LIFECYCLE_STAGES) {
    const opt = document.createElement('option');
    opt.value = st.id;
    opt.textContent = st.label;
    if (st.id === 'vr_design') opt.selected = true;
    stageSel.appendChild(opt);
  }

  $('sim-actor-role').addEventListener('change', renderSimulation);
  $('sim-actor-store').addEventListener('change', renderSimulation);
  $('sim-target-store').addEventListener('change', renderSimulation);
  $('sim-stage').addEventListener('change', renderSimulation);
  $('sim-run-btn').addEventListener('click', () => {
    renderSimulation();
    showToast('已完成跨角色交接与跨门店隔离模拟');
  });

  $('exp-tab-pg').addEventListener('click', () => {
    activeExportTab = 'pg';
    renderExportCode();
  });
  $('exp-tab-mysql').addEventListener('click', () => {
    activeExportTab = 'mysql';
    renderExportCode();
  });
  $('exp-tab-json').addEventListener('click', () => {
    activeExportTab = 'json';
    renderExportCode();
  });
  $('exp-tab-yaml').addEventListener('click', () => {
    activeExportTab = 'yaml';
    renderExportCode();
  });

  $('exp-copy-btn').addEventListener('click', () => {
    const p = getExportPayload();
    copyText(p.content, `已复制 ${activeExportTab.toUpperCase()} 导出代码`);
  });
  $('exp-download-btn').addEventListener('click', () => {
    const p = getExportPayload();
    downloadText(`nexusclaw-archive-${model.presetId}.${p.ext}`, p.content, p.mime);
  });

  renderAll();
}

init();
