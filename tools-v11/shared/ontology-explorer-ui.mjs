// NexusClaw Tool #24 UI Controller: 72 Business Objects x 26 Digital Employees Ontology Graph Explorer
// Strict-CSP safe: zero inline style mutations, zero raw HTML writes, delegated SVG node click navigation.

import {
  ONTOLOGY_DOMAINS,
  ONTOLOGY_INDUSTRY_PRESETS,
  ONTOLOGY_SUMMARY,
  buildOntologyExportJson,
  buildOntologyExportMarkdownEn,
  filterOntology,
  getObjectNeighborhood,
  getRoleNeighborhood,
  renderOntologyGraphSvg,
} from './ontology-explorer-data.mjs';

const DOMAIN_ZH = {
  all: '全部 9 大企业域（72 对象）',
  customer_lead: '1. 客户与线索捕获 (OBJ-01..08)',
  design_solution: '2. 设计工程与方案 (OBJ-09..16)',
  commercial_order: '3. 商业报价与订单 (OBJ-17..24)',
  fulfillment_supply: '4. 履约排产与供应链 (OBJ-25..32)',
  field_aftersales: '5. 现场服务与售后 (OBJ-33..40)',
  finance_dealdesk: '6. 财务信用与 Deal Desk (OBJ-41..48)',
  regional_bi_action: '7. 区域数仓 BI 行动 (OBJ-49..56)',
  org_rules_governance: '8. 组织规则与 HOTL 底座 (OBJ-57..64)',
  partner_channel_ops: '9. 伙伴经销与跨境渠道 (OBJ-65..72)',
};

const PRESET_ZH = {
  all: {
    label: '完整 72×26 企业本体全景（161 模板）',
    desc: '浏览全部 9 大企业域、72 个结构化业务对象（名词）与 26 个岗位绑定数字员工（动词），理解 System of Action 非侵入式叠加架构。',
  },
  custom_home: {
    label: '某头部定制家居企业（门店→户型→VR→BOM→交付→AI远程视频售后）',
    desc: '脱敏生产业务拓扑：打通门店导购、户型初配、VR 改图、CAD BOM 锁单、工厂齐套与 AI 远程视频售后闭环（18 套模板）。',
  },
  medical_device: {
    label: '某医疗设备企业（大区冷数仓激活→经销进销存→医院招投标→注册证）',
    desc: '脱敏生产业务拓扑：大区物理视图隔离下唤醒阿里云数仓，日级输出大区诊断与一线行动简报（17 套模板）。',
  },
  manufacturing_ecn: {
    label: '制造业 ECN 跨部门传播与供应链缺料闭环',
    desc: '离散制造典型痛点：消除邮件和 Excel 接力传播 ECN 导致的旧版排产报废，自动串联 BOM、首件试产、缺料替代与三单匹配（17 套模板）。',
  },
  chain_retail: {
    label: '连锁零售与加盟网络（门店动销补货与店长离职无损接盘）',
    desc: '连锁门店运营拓扑：打通 POS 动销补货、新加盟商上线、门店巡检整改、店长离职交接与区域审批减负（16 套模板）。',
  },
  b2b_saas: {
    label: 'B2B SaaS Deal Desk 报价、法务红线与续费预警',
    desc: '企业级收入运营拓扑：标准报价绿通放行、非标法务条款精准路由、合同续费健康度追踪与客户偏好持久化（16 套模板）。',
  },
};

const els = {
  presetBtnAll: document.getElementById('ont-preset-all'),
  presetBtnHome: document.getElementById('ont-preset-home'),
  presetBtnMed: document.getElementById('ont-preset-med'),
  presetBtnEcn: document.getElementById('ont-preset-ecn'),
  presetBtnRetail: document.getElementById('ont-preset-retail'),
  presetBtnSaas: document.getElementById('ont-preset-saas'),
  presetDesc: document.getElementById('ont-preset-desc'),
  domainFilterBar: document.getElementById('ont-domain-pills'),
  searchInput: document.getElementById('ont-search-input'),
  btnClearFilters: document.getElementById('ont-clear-filters'),
  tabObjects: document.getElementById('ont-tab-objects'),
  tabRoles: document.getElementById('ont-tab-roles'),
  catalogCount: document.getElementById('ont-catalog-count'),
  catalogList: document.getElementById('ont-catalog-list'),
  kpiMatchedObjects: document.getElementById('kpi-matched-objects'),
  kpiMatchedRoles: document.getElementById('kpi-matched-roles'),
  kpiAvgGreenLane: document.getElementById('kpi-avg-greenlane'),
  kpiTemplatesCount: document.getElementById('kpi-templates-count'),
  svgStage: document.getElementById('ontology-graph-svg-stage'),
  inspectorTitle: document.getElementById('inspector-node-title'),
  inspectorBadges: document.getElementById('inspector-node-badges'),
  inspectorDesc: document.getElementById('inspector-node-desc'),
  inspectorStatesWrap: document.getElementById('inspector-states-wrap'),
  inspectorStatesList: document.getElementById('inspector-states-list'),
  inspectorGlueText: document.getElementById('inspector-glue-text'),
  inspectorHotlText: document.getElementById('inspector-hotl-text'),
  inspectorHitlList: document.getElementById('inspector-hitl-list'),
  inspectorLinksList: document.getElementById('inspector-links-list'),
  templatesTbody: document.getElementById('ont-templates-tbody'),
  tabExportMd: document.getElementById('tab-export-md'),
  tabExportJson: document.getElementById('tab-export-json'),
  panelExportMd: document.getElementById('panel-export-md'),
  panelExportJson: document.getElementById('panel-export-json'),
  codeExportMd: document.getElementById('code-export-md'),
  codeExportJson: document.getElementById('code-export-json'),
  btnCopyExport: document.getElementById('btn-copy-export'),
  btnDownloadSvg: document.getElementById('btn-download-svg'),
  btnDownloadMd: document.getElementById('btn-download-md'),
  btnDownloadJson: document.getElementById('btn-download-json'),
  btnPrint: document.getElementById('btn-print-report'),
  statusLine: document.getElementById('tool24-status'),
};

const PRESET_BTNS = {
  all: els.presetBtnAll,
  custom_home: els.presetBtnHome,
  medical_device: els.presetBtnMed,
  manufacturing_ecn: els.presetBtnEcn,
  chain_retail: els.presetBtnRetail,
  b2b_saas: els.presetBtnSaas,
};

let state = {
  presetId: 'all',
  domain: 'all',
  query: '',
  catalogTab: 'objects',
  selectedNodeId: 'OBJ-01',
  exportTab: 'md',
};

let latestSvg = '';
let latestMd = '';
let latestJson = '';

function clearNode(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function renderSvgSafely(container, svgMarkup) {
  clearNode(container);
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
  const svgEl = doc.documentElement;
  if (svgEl && svgEl.nodeName.toLowerCase() === 'svg') {
    container.appendChild(document.importNode(svgEl, true));
  }
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function copyText(text, label) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    }
    els.statusLine.textContent = `已复制${label}到剪贴板。`;
  } catch {
    els.statusLine.textContent = `离线浏览器限制自动写入剪贴板，请直接从预览框复制${label}。`;
  }
}

function makeBadge(text, cls) {
  const span = document.createElement('span');
  span.className = `badge ${cls}`;
  span.textContent = text;
  return span;
}

function buildDomainPills() {
  clearNode(els.domainFilterBar);
  const allKeys = ['all', ...ONTOLOGY_DOMAINS.map((d) => d.key)];
  for (const key of allKeys) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = state.domain === key ? 'pill-btn pill-btn-active' : 'pill-btn';
    btn.textContent = DOMAIN_ZH[key] || key;
    btn.dataset.domainKey = key;
    btn.addEventListener('click', () => {
      state.domain = key;
      renderAll();
    });
    els.domainFilterBar.appendChild(btn);
  }
}

function syncPresetButtons() {
  for (const [id, btn] of Object.entries(PRESET_BTNS)) {
    btn.classList.toggle('btn-active', state.presetId === id);
    btn.setAttribute('aria-pressed', state.presetId === id ? 'true' : 'false');
  }
}

function renderCatalog(filtered) {
  clearNode(els.catalogList);
  const isObjTab = state.catalogTab === 'objects';
  els.tabObjects.classList.toggle('tab-btn-active', isObjTab);
  els.tabRoles.classList.toggle('tab-btn-active', !isObjTab);

  const items = isObjTab ? filtered.objects : filtered.roles;
  els.catalogCount.textContent = isObjTab
    ? `显示 ${items.length} / ${ONTOLOGY_SUMMARY.totalObjects} 个业务对象`
    : `显示 ${items.length} / ${ONTOLOGY_SUMMARY.totalRoles} 名数字员工`;

  if (items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'field-hint';
    empty.textContent = '当前筛选条件无匹配节点，可点击「重置筛选」恢复完整 72×26 图谱。';
    els.catalogList.appendChild(empty);
    return;
  }

  for (const item of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className =
      state.selectedNodeId === item.id ? 'catalog-item catalog-item-active' : 'catalog-item';

    const head = document.createElement('div');
    head.className = 'catalog-item-head';

    const code = document.createElement('span');
    code.className = 'catalog-code';
    code.textContent = item.id;
    head.appendChild(code);

    const pill = document.createElement('span');
    pill.className = isObjTab ? 'badge badge-accent' : 'badge badge-teal';
    pill.textContent = isObjTab
      ? item.hotlGreenLaneRule.ruleId
      : `HOTL ${item.greenLaneAutonomyPctTarget}%`;
    head.appendChild(pill);

    const name = document.createElement('div');
    name.className = 'catalog-name';
    name.textContent = item.name;

    const meta = document.createElement('div');
    meta.className = 'catalog-meta';
    meta.textContent = isObjTab
      ? `SoR 叠加: ${item.externalSoRConnectors.join(' / ')} · 责任角色: ${item.ownerRoles.join(', ')}`
      : `负责对象: ${item.ownedObjects.join(', ')} · 升级人类: ${item.humanEscalationRole}`;

    btn.appendChild(head);
    btn.appendChild(name);
    btn.appendChild(meta);
    btn.addEventListener('click', () => {
      selectNode(item.id);
    });
    els.catalogList.appendChild(btn);
  }
}

function renderInspector(nodeId) {
  const isRole = nodeId.startsWith('DW-');
  clearNode(els.inspectorBadges);
  clearNode(els.inspectorStatesList);
  clearNode(els.inspectorHitlList);
  clearNode(els.inspectorLinksList);

  if (!isRole) {
    const hood = getObjectNeighborhood(nodeId);
    const obj = hood.focus;
    els.inspectorTitle.textContent = `${obj.id} · ${obj.name}（业务对象 / 名词）`;
    els.inspectorBadges.appendChild(makeBadge(DOMAIN_ZH[obj.domain] || obj.domain, 'badge-accent'));
    els.inspectorBadges.appendChild(makeBadge(`HOTL 绿通 ${obj.hotlGreenLaneRule.ruleId}`, 'badge-teal'));
    els.inspectorBadges.appendChild(
      makeBadge(obj.hotlGreenLaneRule.reversibleWrite ? '可逆写回 + RBK 回滚' : '受控只读', 'badge-ok')
    );
    for (const sor of obj.externalSoRConnectors) {
      els.inspectorBadges.appendChild(makeBadge(`叠加 ${sor}`, 'badge-indigo'));
    }

    els.inspectorDesc.textContent = obj.description;
    els.inspectorStatesWrap.classList.remove('is-hidden');

    obj.lifecycleStates.forEach((st, idx) => {
      const chip = document.createElement('span');
      chip.className = 'state-chip';
      chip.textContent = st;
      els.inspectorStatesList.appendChild(chip);
      if (idx < obj.lifecycleStates.length - 1) {
        const arr = document.createElement('span');
        arr.className = 'state-arrow';
        arr.textContent = '→';
        els.inspectorStatesList.appendChild(arr);
      }
    });

    els.inspectorGlueText.textContent = obj.eliminatedHumanGlue;
    els.inspectorHotlText.textContent = `[${obj.hotlGreenLaneRule.ruleId}] ${obj.hotlGreenLaneRule.summary}`;

    for (const trig of obj.exceptionTriggers || []) {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = `${trig.code} → ${trig.escalationRole}`;
      li.appendChild(strong);
      const tag = trig.irreducibleHumanJudgment ? ' [不可替代人类判断]' : ' [策略例外升级]';
      li.appendChild(document.createTextNode(`${tag}：${trig.condition}`));
      els.inspectorHitlList.appendChild(li);
    }

    // Interactive jump buttons to bound roles & linked objects
    for (const role of hood.ownerRoles) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = `责任数字员工 ${role.id} ${role.name}`;
      btn.addEventListener('click', () => selectNode(role.id));
      els.inspectorLinksList.appendChild(btn);
    }
    for (const linked of hood.linkedObjects) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = `关联对象 ${linked.id} ${linked.name}`;
      btn.addEventListener('click', () => selectNode(linked.id));
      els.inspectorLinksList.appendChild(btn);
    }
  } else {
    const hood = getRoleNeighborhood(nodeId);
    const role = hood.focus;
    els.inspectorTitle.textContent = `${role.id} · ${role.name}（岗位绑定数字员工 / 动词）`;
    els.inspectorBadges.appendChild(makeBadge(DOMAIN_ZH[role.primaryDomain] || role.primaryDomain, 'badge-accent'));
    els.inspectorBadges.appendChild(makeBadge(`HOTL 绿通目标 ${role.greenLaneAutonomyPctTarget}%`, 'badge-teal'));
    els.inspectorBadges.appendChild(makeBadge(`数据域范围: ${role.regionScopeMode}`, 'badge-indigo'));
    els.inspectorBadges.appendChild(makeBadge(`升级人类: ${role.humanEscalationRole}`, 'badge-warn'));

    els.inspectorDesc.textContent = role.mission;
    els.inspectorStatesWrap.classList.remove('is-hidden');

    role.verbs.forEach((verb, idx) => {
      const chip = document.createElement('span');
      chip.className = 'state-chip';
      chip.textContent = verb;
      els.inspectorStatesList.appendChild(chip);
      if (idx < role.verbs.length - 1) {
        const sep = document.createElement('span');
        sep.className = 'state-arrow';
        sep.textContent = '·';
        els.inspectorStatesList.appendChild(sep);
      }
    });

    els.inspectorGlueText.textContent = role.eliminatedCoordinationDrag;
    els.inspectorHotlText.textContent = `在授权数据域（${role.regionScopeMode}）内对 ${role.ownedObjects.join(', ')} 执行目标 ${role.greenLaneAutonomyPctTarget}% HOTL 绿通自治写回，其余均升级至 ${role.humanEscalationRole}。`;

    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = `不可替代人类边界（升级至 ${role.humanEscalationRole}）：`;
    li.appendChild(strong);
    li.appendChild(document.createTextNode(role.irreducibleHumanBoundary));
    els.inspectorHitlList.appendChild(li);

    for (const obj of hood.ownedObjects) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = `负责写回 ${obj.id} ${obj.name}`;
      btn.addEventListener('click', () => selectNode(obj.id));
      els.inspectorLinksList.appendChild(btn);
    }
    for (const obj of hood.readableObjects.slice(0, 4)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = `只读上下文 ${obj.id} ${obj.name}`;
      btn.addEventListener('click', () => selectNode(obj.id));
      els.inspectorLinksList.appendChild(btn);
    }
  }
}

function renderTemplatesTable(preset) {
  clearNode(els.templatesTbody);
  for (const tpl of preset.sampleTemplates || []) {
    const tr = document.createElement('tr');
    const cols = [
      `${tpl.id} ${tpl.name}`,
      `${tpl.objectIds.join(', ')} / ${tpl.roleIds.join(', ')}`,
      `${tpl.baselineHumanRelayHours} h → ${tpl.targetHotlHours} h`,
      `${tpl.greenLaneCoveragePct}%`,
      tpl.irreducibleHumanGate,
    ];
    cols.forEach((txt, idx) => {
      const td = document.createElement('td');
      if (idx === 2 || idx === 3) td.className = 'num-cell';
      if (idx === 0) {
        const strong = document.createElement('strong');
        strong.textContent = txt;
        td.appendChild(strong);
      } else {
        td.textContent = txt;
      }
      tr.appendChild(td);
    });
    els.templatesTbody.appendChild(tr);
  }
}

function selectNode(nodeId) {
  state.selectedNodeId = nodeId;
  state.catalogTab = nodeId.startsWith('DW-') ? 'roles' : 'objects';
  renderAll();
  els.statusLine.textContent = `已聚焦节点 ${nodeId}，点击 SVG 图谱中任意连线节点可继续穿透探索。`;
}

function renderAll() {
  const filtered = filterOntology({
    domain: state.domain,
    presetId: state.presetId,
    query: state.query,
  });

  // Ensure selected node stays visible when filtering narrows sharply, otherwise keep explicit focus
  const presetInfo = PRESET_ZH[state.presetId] || PRESET_ZH.all;
  els.presetDesc.textContent = presetInfo.desc;

  syncPresetButtons();
  buildDomainPills();

  els.kpiMatchedObjects.textContent = `${filtered.stats.matchedObjects} / ${ONTOLOGY_SUMMARY.totalObjects}`;
  els.kpiMatchedRoles.textContent = `${filtered.stats.matchedRoles} / ${ONTOLOGY_SUMMARY.totalRoles}`;
  els.kpiAvgGreenLane.textContent = `${filtered.stats.avgGreenLanePct}%`;
  els.kpiTemplatesCount.textContent = `${filtered.preset.templateCount} / ${ONTOLOGY_SUMMARY.totalTemplates}`;

  renderCatalog(filtered);
  renderInspector(state.selectedNodeId);
  renderTemplatesTable(filtered.preset);

  latestSvg = renderOntologyGraphSvg(state.selectedNodeId);
  latestMd = buildOntologyExportMarkdownEn(state.selectedNodeId, state);
  latestJson = buildOntologyExportJson(state.selectedNodeId, state);

  renderSvgSafely(els.svgStage, latestSvg);
  els.codeExportMd.textContent = latestMd;
  els.codeExportJson.textContent = latestJson;
}

function setExportTab(tab) {
  state.exportTab = tab;
  const isMd = tab === 'md';
  els.tabExportMd.classList.toggle('tab-btn-active', isMd);
  els.tabExportJson.classList.toggle('tab-btn-active', !isMd);
  els.panelExportMd.classList.toggle('is-hidden', !isMd);
  els.panelExportJson.classList.toggle('is-hidden', isMd);
}

// Event Listeners
for (const [presetId, btn] of Object.entries(PRESET_BTNS)) {
  btn.addEventListener('click', () => {
    state.presetId = presetId;
    state.domain = 'all';
    state.selectedNodeId = ONTOLOGY_INDUSTRY_PRESETS[presetId].defaultFocusId;
    state.catalogTab = 'objects';
    renderAll();
    els.statusLine.textContent = `已切换行业本体预设：${PRESET_ZH[presetId].label}`;
  });
}

els.searchInput.addEventListener('input', () => {
  state.query = els.searchInput.value;
  renderAll();
});

els.btnClearFilters.addEventListener('click', () => {
  state.presetId = 'all';
  state.domain = 'all';
  state.query = '';
  els.searchInput.value = '';
  state.selectedNodeId = 'OBJ-01';
  state.catalogTab = 'objects';
  renderAll();
  els.statusLine.textContent = '已恢复完整 72 业务对象 × 26 数字员工全景视图。';
});

els.tabObjects.addEventListener('click', () => {
  state.catalogTab = 'objects';
  renderAll();
});
els.tabRoles.addEventListener('click', () => {
  state.catalogTab = 'roles';
  renderAll();
});

// Delegated click listener on SVG stage (zero inline onclick!)
els.svgStage.addEventListener('click', (evt) => {
  const target = evt.target && evt.target.closest ? evt.target.closest('[data-node-id]') : null;
  if (target) {
    const id = target.getAttribute('data-node-id');
    if (id) selectNode(id);
  }
});

els.tabExportMd.addEventListener('click', () => setExportTab('md'));
els.tabExportJson.addEventListener('click', () => setExportTab('json'));
els.btnCopyExport.addEventListener('click', () => {
  copyText(state.exportTab === 'md' ? latestMd : latestJson, state.exportTab === 'md' ? '本体 Markdown 蓝图' : '本体 JSON 规范');
});
els.btnDownloadSvg.addEventListener('click', () => {
  downloadFile(`nexusclaw-ontology-${state.selectedNodeId}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = `已下载 ${state.selectedNodeId} 协同依赖图 SVG。`;
});
els.btnDownloadMd.addEventListener('click', () => {
  downloadFile(`nexusclaw-ontology-${state.selectedNodeId}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载本体 Markdown 蓝图。';
});
els.btnDownloadJson.addEventListener('click', () => {
  downloadFile(`nexusclaw-ontology-${state.selectedNodeId}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载本体 JSON 契约快照。';
});
els.btnPrint.addEventListener('click', () => window.print());

setExportTab('md');
renderAll();
