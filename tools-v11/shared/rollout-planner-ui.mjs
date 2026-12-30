// NexusClaw Tool #26 UI Controller: 90-Day Non-Invasive Overlay & HOTL Rollout Planner
// Strict-CSP safe: zero inline style mutations, zero raw HTML writes, DOMParser SVG rendering.

import {
  buildRolloutJson,
  generateRolloutPlan,
  renderRolloutGanttSvg,
} from './rollout-planner-core.mjs';

const SIZE_ZH = {
  under_25: '<25 人（初创 / 扁平小团队）',
  '25_150': '25–150 人（成长期跨部门协同企业）',
  '150_1000': '150–1,000 人（多门店 / 多大区 / 制造企业）',
  over_1000: '1,000+ 人（集团型多 BU 企业）',
};

const BOTTLENECK_ZH = {
  approval_collapse: '多级串行审批塌方与个人 Copilot 队列过载（对齐 FLG-22）',
  human_relay_order: '跨岗人工接力等待与售后盲派工（对齐 FLG-21）',
  turnover_memory: '老员工离职断档与群聊上下文蒸发（对齐 FLG-23）',
  cold_dw_bi: '冷数仓排队拉数与多区域隔离协同（对齐 FLG-21 O2）',
  ecn_supply_chain: '制造业 ECN 跨部门传播与供应链缺料协同',
};

const STACK_ZH = {
  feishu: '飞书 Feishu',
  dingtalk: '钉钉 DingTalk',
  weaver_oa: '泛微 Weaver OA',
  kingdee: '金蝶 Kingdee ERP',
  sap: 'SAP ERP / S/4HANA',
  salesforce: 'Salesforce / 企业 CRM',
  aliyun_dw: '阿里云数仓 AnalyticDB / MaxCompute',
};

const els = {
  sizeSelect: document.getElementById('rollout-company-size'),
  goalOverlayRadio: document.getElementById('goal-overlay-90d'),
  goalPocRadio: document.getElementById('goal-poc-1-2w'),
  stackFeishu: document.getElementById('stack-feishu'),
  stackDingtalk: document.getElementById('stack-dingtalk'),
  stackWeaver: document.getElementById('stack-weaver'),
  stackKingdee: document.getElementById('stack-kingdee'),
  stackSap: document.getElementById('stack-sap'),
  stackSalesforce: document.getElementById('stack-salesforce'),
  stackAliyunDw: document.getElementById('stack-aliyun-dw'),
  bottleneckSelect: document.getElementById('rollout-bottleneck'),
  rangeGreenLane: document.getElementById('range-greenlane'),
  inputGreenLane: document.getElementById('input-greenlane'),
  valGreenLane: document.getElementById('val-greenlane'),
  btnQuickUnder25: document.getElementById('btn-quick-under25'),
  btnQuickHome: document.getElementById('btn-quick-home'),
  btnQuickMed: document.getElementById('btn-quick-med'),
  btnQuickGroup: document.getElementById('btn-quick-group'),
  difyBanner: document.getElementById('dify-coze-n8n-banner'),
  difyBannerReasons: document.getElementById('dify-banner-reasons'),
  kpiHorizon: document.getElementById('kpi-rollout-horizon'),
  kpiHorizonSub: document.getElementById('kpi-rollout-horizon-sub'),
  kpiStarterScope: document.getElementById('kpi-starter-scope'),
  kpiStarterSub: document.getElementById('kpi-starter-sub'),
  kpiConnectorEffort: document.getElementById('kpi-connector-effort'),
  kpiConnectorSub: document.getElementById('kpi-connector-sub'),
  kpiAutonomySplit: document.getElementById('kpi-autonomy-split'),
  kpiAutonomySub: document.getElementById('kpi-autonomy-sub'),
  svgStage: document.getElementById('rollout-gantt-svg-stage'),
  phasesContainer: document.getElementById('rollout-phases-grid'),
  connectorsTbody: document.getElementById('rollout-connectors-tbody'),
  anchorNote: document.getElementById('rollout-anchor-note'),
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
  statusLine: document.getElementById('tool26-status'),
};

const STACK_CHECKS = [
  { id: 'feishu', el: els.stackFeishu },
  { id: 'dingtalk', el: els.stackDingtalk },
  { id: 'weaver_oa', el: els.stackWeaver },
  { id: 'kingdee', el: els.stackKingdee },
  { id: 'sap', el: els.stackSap },
  { id: 'salesforce', el: els.stackSalesforce },
  { id: 'aliyun_dw', el: els.stackAliyunDw },
];

let activeTab = 'md';
let latestPlan = null;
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

function buildLocalizedMarkdown(plan) {
  const stackNames = plan.connectors.map((c) => STACK_ZH[c.id] || c.nameEn).join(' + ');
  const lines = [
    '# NexusClaw CIO / COO 90 天无痛叠加上线路线图（Tool #26）',
    '',
    `- **企业规模**：${SIZE_ZH[plan.input.companySize] || plan.input.companySizeLabelEn}`,
    `- **推进目标**：${plan.input.rolloutGoal === 'poc_1_2w' ? '1–2 周快速概念验证 POC' : '90 天生产级无痛叠加落地'}`,
    `- **首要瓶颈**：${BOTTLENECK_ZH[plan.input.primaryBottleneck] || plan.input.primaryBottleneckLabelEn}`,
    `- **零推倒重来叠加技术栈**：${stackNames}`,
    `- **目标自治配比**：HOTL 绿通 \`${plan.input.targetGreenLanePct}%\` / 例外 HITL 与不可替代人类判断 \`${plan.input.exceptionHitlPct}%\``,
    '',
  ];

  if (plan.lightweightRecommendation.triggered) {
    lines.push(
      '## 客观适用边界提醒：优先选用 Dify / Coze / n8n',
      '',
      '> 当前选择触发了轻量边界条件（25 人以下小团队或 1–2 周快速 POC）。建议先用 **Dify / Coze / n8n** 在 2–5 天内验证单点效率脚本，投入更低、见效更快；待跨部门接力、多级审批队列或离职断档成为结构性瓶颈后再叠加企业级 72 对象操作系统。',
      ''
    );
  }

  lines.push('## 三阶段 90 天渐进式落地里程碑（不替换现有 ERP / CRM / OA / IM）', '');
  const phaseTitlesZh = [
    '阶段一 W1–W4：只读旁路影子模式（Shadow Mode · 零生产写回）',
    `阶段二 W5–W8：可控绿通与一键回滚（Green-Lane ${plan.phases[1].greenLaneTargetPct}% + RBK-* 回滚票据）`,
    `阶段三 W9–W12：多数字员工 HOTL 协同 + 例外 HITL（目标 ${plan.input.targetGreenLanePct}% 绿通 / ${plan.input.exceptionHitlPct}% 人类例外）`,
  ];

  plan.phases.forEach((ph, idx) => {
    lines.push(`### ${phaseTitlesZh[idx]}`);
    lines.push(`- **写回策略**：${ph.writeModeEn}`);
    for (const d of ph.deliverablesEn) {
      lines.push(`- ${d}`);
    }
    lines.push(`- **可控信任底座**：${ph.trustFoundationEn}`, '');
  });

  lines.push('## 零替换现有系统连接器方案', '');
  lines.push('| 现有系统 | 定位 | W1–W4 影子只读 | W5–W8 可控绿通 | W9–W12 多角色 HOTL |');
  lines.push('|---|---|---|---|---|');
  for (const c of plan.connectors) {
    lines.push(`| ${STACK_ZH[c.id] || c.nameEn} | ${c.category} | ${c.w1Mode} | ${c.w5Mode} | ${c.w9Mode} |`);
  }

  lines.push(
    '',
    '## 首发业务对象、数字员工与不可替代人类边界',
    '',
    `- **首发核心业务对象**：\`${plan.summary.priorityObjects.join(', ')}\`（90 天扩展至 \`${plan.summary.starterObjectsCount}\` 个）`,
    `- **首发数字员工**：\`${plan.summary.priorityRoles.join(', ')}\`（90 天扩展至 \`${plan.summary.starterRolesCount}\` 名）`,
    `- **不可替代人类边界**：${plan.summary.irreducibleHumanFocusEn}`,
    `- **对照合成基准锚点**：${plan.summary.benchmarkAnchorEn}`
  );
  return lines.join('\n');
}

function renderPhaseCards(plan) {
  clearNode(els.phasesContainer);
  const phaseClasses = ['phase-card phase-card-w1', 'phase-card phase-card-w5', 'phase-card phase-card-w9'];
  const badges = [
    { text: 'W1–W4 · 零写回影子模式', cls: 'badge badge-accent' },
    { text: `W5–W8 · ${plan.phases[1].greenLaneTargetPct}% 可控绿通`, cls: 'badge badge-warn' },
    { text: `W9–W12 · ${plan.input.targetGreenLanePct}% HOTL + ${plan.input.exceptionHitlPct}% HITL`, cls: 'badge badge-teal' },
  ];
  const titles = [
    '影子模式：只读连接器与基线诊断',
    '可控绿通：可逆写回 + RBK-* 回滚票据',
    '多角色 HOTL 自治 + 人类例外决策',
  ];

  plan.phases.forEach((ph, idx) => {
    const card = document.createElement('article');
    card.className = phaseClasses[idx];

    const badge = document.createElement('span');
    badge.className = badges[idx].cls;
    badge.textContent = badges[idx].text;
    card.appendChild(badge);

    const h3 = document.createElement('h3');
    h3.textContent = titles[idx];
    card.appendChild(h3);

    const p = document.createElement('p');
    p.textContent = ph.writeModeEn;
    card.appendChild(p);

    const ul = document.createElement('ul');
    ul.className = 'clean-list';
    for (const d of ph.deliverablesEn) {
      const li = document.createElement('li');
      li.textContent = d;
      ul.appendChild(li);
    }
    card.appendChild(ul);

    els.phasesContainer.appendChild(card);
  });
}

function renderConnectorsTable(plan) {
  clearNode(els.connectorsTbody);
  for (const c of plan.connectors) {
    const tr = document.createElement('tr');
    const cells = [
      STACK_ZH[c.id] || c.nameEn,
      c.whitespaceNoteEn,
      c.w1Mode,
      c.w5Mode,
      c.w9Mode,
    ];
    cells.forEach((txt, idx) => {
      const td = document.createElement('td');
      if (idx === 0) {
        const strong = document.createElement('strong');
        strong.textContent = txt;
        td.appendChild(strong);
      } else {
        td.textContent = txt;
      }
      tr.appendChild(td);
    });
    els.connectorsTbody.appendChild(tr);
  }
}

function readInput() {
  const selectedStack = STACK_CHECKS.filter((item) => item.el.checked).map((item) => item.id);
  return {
    companySize: els.sizeSelect.value,
    rolloutGoal: els.goalPocRadio.checked ? 'poc_1_2w' : 'overlay_90d',
    stack: selectedStack.length > 0 ? selectedStack : ['feishu', 'weaver_oa', 'kingdee'],
    primaryBottleneck: els.bottleneckSelect.value,
    targetGreenLanePct: Number(els.inputGreenLane.value),
  };
}

function recomputeAndRender() {
  const plan = generateRolloutPlan(readInput());
  latestPlan = plan;
  latestSvg = renderRolloutGanttSvg(plan);
  latestMd = buildLocalizedMarkdown(plan);
  latestJson = buildRolloutJson(plan);

  els.valGreenLane.textContent = `${plan.input.targetGreenLanePct}% 绿通 / ${plan.input.exceptionHitlPct}% 例外 HITL`;

  // Critical Honesty Banner: Dify / Coze / n8n when <25 staff or 1-2w POC
  els.difyBanner.classList.toggle('is-hidden', !plan.lightweightRecommendation.triggered);
  els.difyBannerReasons.textContent = plan.lightweightRecommendation.triggered
    ? `触发原因：${plan.lightweightRecommendation.reasonsEn.join('；')}。建议先使用 Dify / Coze / n8n 在 1–2 周内完成轻量验证，投入更低、上线更快；下方仍保留 90 天企业级叠加蓝图供未来跨过 25 人协同拐点时参考。`
    : '';

  els.kpiHorizon.textContent = plan.lightweightRecommendation.triggered
    ? '建议 1–2 周轻量验证'
    : '12 周（90 天）无痛叠加';
  els.kpiHorizonSub.textContent = plan.lightweightRecommendation.triggered
    ? '优先选用 Dify / Coze / n8n，避免重底座开销'
    : 'W1–W4 影子模式 → W5–W8 可控绿通 → W9–W12 多角色 HOTL';

  els.kpiStarterScope.textContent = `${plan.summary.starterObjectsCount} 对象 × ${plan.summary.starterRolesCount} 数字员工`;
  els.kpiStarterSub.textContent = `首发对象：${plan.summary.priorityObjects.slice(0, 4).join(', ')} 等`;

  els.kpiConnectorEffort.textContent = `${plan.summary.connectorCount} 套现有系统叠加`;
  els.kpiConnectorSub.textContent = `零推倒重来 · 预计对接约 ${plan.summary.estimatedConnectorDays} 人天`;

  els.kpiAutonomySplit.textContent = `${plan.input.targetGreenLanePct}% / ${plan.input.exceptionHitlPct}%`;
  els.kpiAutonomySub.textContent = 'HOTL 绿通自治 vs 不可替代人类例外决策';

  els.anchorNote.textContent = `关联合成基准锚点：${plan.summary.benchmarkAnchorEn} ｜ 不可替代人类边界：${plan.summary.irreducibleHumanFocusEn}`;

  renderPhaseCards(plan);
  renderConnectorsTable(plan);
  renderSvgSafely(els.svgStage, latestSvg);
  els.codeExportMd.textContent = latestMd;
  els.codeExportJson.textContent = latestJson;
}

function setStack(ids) {
  const set = new Set(ids);
  for (const item of STACK_CHECKS) {
    item.el.checked = set.has(item.id);
  }
}

function setTab(tab) {
  activeTab = tab;
  const isMd = tab === 'md';
  els.tabExportMd.classList.toggle('tab-btn-active', isMd);
  els.tabExportJson.classList.toggle('tab-btn-active', !isMd);
  els.panelExportMd.classList.toggle('is-hidden', !isMd);
  els.panelExportJson.classList.toggle('is-hidden', isMd);
}

els.btnQuickUnder25.addEventListener('click', () => {
  els.sizeSelect.value = 'under_25';
  els.goalPocRadio.checked = true;
  els.goalOverlayRadio.checked = false;
  setStack(['feishu']);
  els.bottleneckSelect.value = 'human_relay_order';
  recomputeAndRender();
  els.statusLine.textContent = '已切换至 <25 人 / 1–2 周 POC 场景：已触发诚实 Dify / Coze / n8n 轻量推荐横幅。';
});

els.btnQuickHome.addEventListener('click', () => {
  els.sizeSelect.value = '150_1000';
  els.goalOverlayRadio.checked = true;
  els.goalPocRadio.checked = false;
  setStack(['dingtalk', 'weaver_oa', 'kingdee']);
  els.bottleneckSelect.value = 'human_relay_order';
  els.rangeGreenLane.value = '85';
  els.inputGreenLane.value = '85';
  recomputeAndRender();
  els.statusLine.textContent = '已载入某头部定制家居企业（钉钉 + 泛微 + 金蝶）90 天叠加蓝图。';
});

els.btnQuickMed.addEventListener('click', () => {
  els.sizeSelect.value = '150_1000';
  els.goalOverlayRadio.checked = true;
  els.goalPocRadio.checked = false;
  setStack(['feishu', 'sap', 'salesforce', 'aliyun_dw']);
  els.bottleneckSelect.value = 'cold_dw_bi';
  els.rangeGreenLane.value = '86';
  els.inputGreenLane.value = '86';
  recomputeAndRender();
  els.statusLine.textContent = '已载入某医疗设备企业（飞书 + SAP + CRM + 阿里云数仓）90 天叠加蓝图。';
});

els.btnQuickGroup.addEventListener('click', () => {
  els.sizeSelect.value = 'over_1000';
  els.goalOverlayRadio.checked = true;
  els.goalPocRadio.checked = false;
  setStack(['feishu', 'weaver_oa', 'kingdee', 'sap', 'aliyun_dw']);
  els.bottleneckSelect.value = 'approval_collapse';
  els.rangeGreenLane.value = '85';
  els.inputGreenLane.value = '85';
  recomputeAndRender();
  els.statusLine.textContent = '已载入 1,000+ 人集团型多 BU 审批释压 90 天叠加蓝图。';
});

els.sizeSelect.addEventListener('change', recomputeAndRender);
els.goalOverlayRadio.addEventListener('change', recomputeAndRender);
els.goalPocRadio.addEventListener('change', recomputeAndRender);
els.bottleneckSelect.addEventListener('change', recomputeAndRender);
for (const item of STACK_CHECKS) {
  item.el.addEventListener('change', recomputeAndRender);
}
els.rangeGreenLane.addEventListener('input', () => {
  els.inputGreenLane.value = els.rangeGreenLane.value;
  recomputeAndRender();
});
els.inputGreenLane.addEventListener('input', () => {
  els.rangeGreenLane.value = els.inputGreenLane.value;
  recomputeAndRender();
});

els.tabExportMd.addEventListener('click', () => setTab('md'));
els.tabExportJson.addEventListener('click', () => setTab('json'));
els.btnCopyExport.addEventListener('click', () => {
  copyText(activeTab === 'md' ? latestMd : latestJson, activeTab === 'md' ? 'CIO 90天路线图 Markdown' : '路线图 JSON 配置');
});
els.btnDownloadSvg.addEventListener('click', () => {
  if (!latestPlan) return;
  downloadFile(`nexusclaw-90d-rollout-${latestPlan.input.companySize}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 820×390 90天无痛叠加甘特图 SVG。';
});
els.btnDownloadMd.addEventListener('click', () => {
  if (!latestPlan) return;
  downloadFile(`nexusclaw-90d-rollout-${latestPlan.input.companySize}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载 CIO/COO 90 天实施路线图 Markdown。';
});
els.btnDownloadJson.addEventListener('click', () => {
  if (!latestPlan) return;
  downloadFile(`nexusclaw-90d-rollout-${latestPlan.input.companySize}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载结构化 JSON 路线图配置。';
});
els.btnPrint.addEventListener('click', () => window.print());

setTab('md');
recomputeAndRender();
