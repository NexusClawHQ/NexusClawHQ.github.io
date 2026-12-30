// NexusClaw Tool #29 UI Controller: Enterprise Org-Velocity Maturity Scorecard (20 Questions x 5 Dimensions)
// Strict-CSP safe: zero inline style mutations, zero raw HTML writes, safe DOMParser SVG mounting.

import {
  MATURITY_DIMENSIONS,
  SCORECARD_ARCHETYPES,
  SCORECARD_QUESTIONS,
  buildMaturityJson,
  evaluateOrgVelocityMaturity,
  renderMaturityRadarSvg,
} from './maturity-scorecard-core.mjs';

const DIM_ZH = {
  handoffs: '一、跨岗交接流转（Cross-Role Handoffs）',
  approvals: '二、审批治理模式（Approval Governance）',
  memory: '三、组织记忆与离职韧性（Org Memory & Turnover）',
  dw_action: '四、一线数仓行动化（Frontline DW Action）',
  trust_overlay: '五、可控信任与非侵入叠加准备度（Trust & Overlay）',
};

const DIM_SHORT_ZH = {
  handoffs: '跨岗交接流转',
  approvals: '审批治理模式',
  memory: '组织记忆韧性',
  dw_action: '一线数仓行动化',
  trust_overlay: '可控叠加准备度',
};

const LEVEL_ZH = {
  L1: 'L1 人工接力型（Human-Relay）',
  L2: 'L2 个人 Copilot 孤岛（Personal Copilot Silo）',
  L3: 'L3 脆弱点状触发器（Fragile Point Triggers）',
  L4: 'L4 只读影子对象脊柱（Shadow Object Spine）',
  L5: 'L5 AI 原生 HOTL 组织操作系统（HOTL Org-OS）',
};

const QUESTIONS_ZH = {
  Q01: '1. 一线商机/订单/客诉如何跨部门流转至设计、生产或交付环节？',
  Q02: '2. 端到端交付周期中，被人工排队等待吞噬的时间占比大概处于哪一档？',
  Q03: '3. 经销商、代工厂、安装队或上游供应商如何同步最新规格与变更单？',
  Q04: '4. 售后报修是否能在派物理师傅上门前先由 AI 远程视频结合历史订单分诊？',
  Q05: '5. 常规政策范围内的报价、非标折扣或采购单需要跨越几级串行人工审批？',
  Q06: '6. 引入个人 AI Copilot 后，是否出现上游出稿更快但下游主管/法务排队更堵？',
  Q07: '7. 规则内标准审批单有多大比例已进入可回滚的 24×7 HOTL 自动绿通？',
  Q08: '8. 常规审批与不可替代人类判断（战略特价、非常规法务、高情绪升级）是否分层？',
  Q09: '9. 客户 36 个月全周期内的口头承诺、改图与价格历史主要沉淀在哪里？',
  Q10: '10. 核心销售或项目经理离职后，新人接手全部客户上下文通常需要多长时间？',
  Q11: '11. 一线人员每周需要花多少小时手工把群聊与电话纪要搬运到 CRM/ERP 表单？',
  Q12: '12. 人员异动时，对高层隐性人际关系的温热交接是否有显式触发与保护机制？',
  Q13: '13. 云数仓发现业绩偏移、门店转化跌落或渠道缺货后，多久能触达一线负责人？',
  Q14: '14. 一线销售与店长在商业黄金窗口关闭前真正采纳并执行 BI 洞察的比例如何？',
  Q15: '15. 若已试用 Text-to-SQL 等对话查数工具，是否强制绑定大区级 RBAC 数据隔离？',
  Q16: '16. 数仓异常信号是否能直出带业务对象上下文的一线行动卡并一键写回系统？',
  Q17: '17. 现有飞书/钉钉/泛微/金蝶/SAP/云数仓是否支持零推倒重来的 API 只读叠加？',
  Q18: '18. 自动化写回 ERP/CRM 动作前，是否具备预写回滚快照与策略天花板拦截？',
  Q19: '19. 多区域与跨企业流转是否具备敏感 PII/毛利脱敏与可追溯血缘审计账本？',
  Q20: '20. CEO/COO/CIO 是否达成共识先跑 30 天只读影子对象脊柱再渐进放权绿通？',
};

const SCORE_OPTIONS_ZH = [
  { value: 1, label: '1 分 · L1 人工接力 / 微信群与周报 Excel' },
  { value: 2, label: '2 分 · L2 个人 Copilot 孤岛 / 裸连查询' },
  { value: 3, label: '3 分 · L3 零散点状脚本 / 弱状态触发' },
  { value: 4, label: '4 分 · L4 只读影子对象脊柱 / 半自动绿通' },
  { value: 5, label: '5 分 · L5 AI 原生 HOTL 绿通 + 100% 例外 HITL' },
];

const SIZE_LABELS_ZH = {
  under_25: '<25 人（小团队 / 触发 Dify/Coze/n8n 门禁）',
  '25_150': '25–150 人（成长期跨部门企业）',
  '150_1000': '150–1,000 人（多门店 / 多大区 / 制造企业）',
  over_1000: '1,000+ 人（集团型多 BU 企业）',
};

const els = {
  selectCompanySize: document.getElementById('select-company-size'),
  presetL1: document.getElementById('preset-l1'),
  presetL2: document.getElementById('preset-l2'),
  presetL3: document.getElementById('preset-l3'),
  presetL4: document.getElementById('preset-l4'),
  presetUnder25: document.getElementById('preset-under25'),
  questionsContainer: document.getElementById('questions-container'),
  under25Banner: document.getElementById('under25-honest-banner'),
  kpiOverallScore: document.getElementById('kpi-overall-score'),
  kpiOverallLevel: document.getElementById('kpi-overall-level'),
  kpiWeakest1: document.getElementById('kpi-weakest-1'),
  kpiWeakest1Sub: document.getElementById('kpi-weakest-1-sub'),
  kpiNextLevel: document.getElementById('kpi-next-level'),
  kpiWeakest2Sub: document.getElementById('kpi-weakest-2-sub'),
  svgStage: document.getElementById('maturity-radar-svg-stage'),
  dimensionsTbody: document.getElementById('dimensions-tbody'),
  upgradePlanHeading: document.getElementById('upgrade-plan-heading'),
  upgradePlanGrid: document.getElementById('upgrade-plan-grid'),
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
  statusLine: document.getElementById('tool29-status'),
};

const PRESET_BUTTONS = {
  l1_human_relay: els.presetL1,
  l2_copilot_silo: els.presetL2,
  l3_fragile_triggers: els.presetL3,
  l4_shadow_spine: els.presetL4,
  small_team_under25: els.presetUnder25,
};

const currentAnswers = { ...SCORECARD_ARCHETYPES.l2_copilot_silo.answers };
const dimScoreBadges = new Map();
const questionSelects = new Map();
const questionScoreTags = new Map();

let activeTab = 'md';
let latestResult = null;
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
    els.statusLine.textContent = `离线浏览器限制剪贴板自动写入，请直接从预览框复制${label}。`;
  }
}

function buildQuestionForm() {
  clearNode(els.questionsContainer);
  for (const dim of MATURITY_DIMENSIONS) {
    const block = document.createElement('div');
    block.className = 'dimension-block';

    const head = document.createElement('div');
    head.className = 'dimension-head';
    const title = document.createElement('h3');
    title.className = 'dimension-title';
    title.textContent = DIM_ZH[dim.id];
    const badge = document.createElement('span');
    badge.className = 'badge badge-indigo';
    badge.textContent = '--';
    dimScoreBadges.set(dim.id, badge);
    head.appendChild(title);
    head.appendChild(badge);
    block.appendChild(head);

    const qs = SCORECARD_QUESTIONS.filter((q) => q.dimensionId === dim.id);
    for (const q of qs) {
      const row = document.createElement('div');
      row.className = 'question-row';

      const selectId = `score-${q.id.toLowerCase()}`;
      const lbl = document.createElement('label');
      lbl.className = 'question-text';
      lbl.setAttribute('for', selectId);
      lbl.textContent = QUESTIONS_ZH[q.id];

      const controlRow = document.createElement('div');
      controlRow.className = 'score-select-row';

      const sel = document.createElement('select');
      sel.id = selectId;
      sel.className = 'input-control';
      sel.setAttribute('data-qid', q.id);
      for (const opt of SCORE_OPTIONS_ZH) {
        const o = document.createElement('option');
        o.value = String(opt.value);
        o.textContent = opt.label;
        sel.appendChild(o);
      }

      const tag = document.createElement('span');
      tag.className = 'score-tag';
      tag.textContent = `${currentAnswers[q.id]} / 5`;

      questionSelects.set(q.id, sel);
      questionScoreTags.set(q.id, tag);

      controlRow.appendChild(sel);
      controlRow.appendChild(tag);
      row.appendChild(lbl);
      row.appendChild(controlRow);
      block.appendChild(row);
    }

    els.questionsContainer.appendChild(block);
  }
}

function buildLocalizedMarkdown(res) {
  const lines = [
    '# NexusClaw 董事会组织流速成熟度体检报告（Tool #29 · 20 题五维评分卡）',
    '',
    `- **综合得分与成熟度等级**：\`${res.overall.score100} / 100\` · **${LEVEL_ZH[res.overall.levelCode]}**`,
    `- **企业员工规模**：${SIZE_LABELS_ZH[res.input.companySize]}`,
    `- **优先突破前两大瓶颈维度**：\`${DIM_SHORT_ZH[res.topBottlenecks[0].id]}（${res.topBottlenecks[0].score100}%）\` 与 \`${DIM_SHORT_ZH[res.topBottlenecks[1].id]}（${res.topBottlenecks[1].score100}%）\``,
    '',
  ];

  if (res.smallTeamBoundary.triggered) {
    lines.push(
      '> **诚实适用边界提示（<25 人规模门禁）**：团队少于 25 人时，优先推荐 **Dify / Coze / n8n** 在 1–2 周内实现轻量自动化，无需引入企业级 72 对象操作系统。',
      ''
    );
  }

  lines.push(
    '## 五维成熟度评分与 FLG-21..25 合成基准映射',
    '',
    '| 评估维度 | 百分制得分 | 当前等级 | 对应合成基准锚点 |',
    '|---|---:|---|---|',
    ...res.dimensions.map(
      (d) => `| ${DIM_SHORT_ZH[d.id]} | ${d.score100}% | ${LEVEL_ZH[d.levelCode]} | ${d.benchmarkRef} |`
    ),
    '',
    `## ${res.smallTeamBoundary.triggered ? '2 周轻量验证建议（Dify / Coze / n8n）' : '定制 90 天下一等级跃迁计划'}`,
    '',
    ...res.upgradePlan90d.flatMap((p) => [
      `### ${p.phase}：${p.titleEn}`,
      `- ${p.focusEn}`,
      ...p.deliverablesEn.map((item) => `  - ${item}`),
      '',
    ]),
    '## 诚实适用边界与不可替代人类判断声明',
    '- 25 人以下或 1–2 周 POC 优先选用 **Dify / Coze / n8n**。',
    '- 战略特价、非常规法务条款、高情绪客诉、约 `10.40%` 隐性关系温热交接（`FLG-23`）及 `13.84%` 物理现场/争议处置（`FLG-25`）100% 保留给人类专家决策。'
  );

  return lines.join('\n');
}

function renderDimensionsTable(res) {
  clearNode(els.dimensionsTbody);
  const weakIds = new Set(res.topBottlenecks.map((d) => d.id));
  for (const d of res.dimensions) {
    const tr = document.createElement('tr');
    if (weakIds.has(d.id)) tr.className = 'row-highlight-warn';
    const cells = [
      DIM_SHORT_ZH[d.id],
      `${d.score100}% (${d.rawSum}/${d.maxSum})`,
      LEVEL_ZH[d.levelCode],
      `${d.starterObjects.join('/')} · ${d.starterRoles.join('/')} | ${d.benchmarkRef}`,
    ];
    cells.forEach((txt, idx) => {
      const td = document.createElement('td');
      if (idx === 1) td.className = 'num-cell';
      if (idx === 0) {
        const strong = document.createElement('strong');
        strong.textContent = txt;
        td.appendChild(strong);
      } else {
        td.textContent = txt;
      }
      tr.appendChild(td);
    });
    els.dimensionsTbody.appendChild(tr);
  }
}

function renderUpgradePlan(res) {
  els.upgradePlanHeading.textContent = res.smallTeamBoundary.triggered
    ? '四、2 周轻量验证建议（<25 人优先推荐 Dify / Coze / n8n）'
    : '四、定制 90 天下一等级跃迁路线图（零推倒重来非侵入叠加）';

  clearNode(els.upgradePlanGrid);
  const clsList = ['phase-card phase-card-p1', 'phase-card phase-card-p2', 'phase-card phase-card-p3'];
  res.upgradePlan90d.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = clsList[idx % clsList.length];

    const badge = document.createElement('span');
    badge.className = idx === 2 ? 'badge badge-emerald' : idx === 1 ? 'badge badge-indigo' : 'badge badge-slate';
    badge.textContent = p.phase;

    const h3 = document.createElement('h3');
    h3.textContent = p.titleEn;

    const desc = document.createElement('p');
    desc.textContent = p.focusEn;

    const ul = document.createElement('ul');
    ul.className = 'clean-list';
    for (const d of p.deliverablesEn) {
      const li = document.createElement('li');
      li.textContent = d;
      ul.appendChild(li);
    }

    card.appendChild(badge);
    card.appendChild(h3);
    card.appendChild(desc);
    card.appendChild(ul);
    els.upgradePlanGrid.appendChild(card);
  });
}

function syncPresetButtons(activeKey) {
  for (const [id, btn] of Object.entries(PRESET_BUTTONS)) {
    btn.classList.toggle('btn-active', id === activeKey);
    btn.setAttribute('aria-pressed', id === activeKey ? 'true' : 'false');
  }
}

function applyArchetype(archetypeId) {
  const preset = SCORECARD_ARCHETYPES[archetypeId] || SCORECARD_ARCHETYPES.l2_copilot_silo;
  els.selectCompanySize.value = preset.companySize;
  for (const q of SCORECARD_QUESTIONS) {
    const val = preset.answers[q.id];
    currentAnswers[q.id] = val;
    const sel = questionSelects.get(q.id);
    if (sel) sel.value = String(val);
    const tag = questionScoreTags.get(q.id);
    if (tag) tag.textContent = `${val} / 5`;
  }
  syncPresetButtons(preset.id);
  recomputeAndRender();
}

function recomputeAndRender() {
  const res = evaluateOrgVelocityMaturity({
    companySize: els.selectCompanySize.value,
    answers: currentAnswers,
  });

  latestResult = res;
  latestSvg = renderMaturityRadarSvg(res);
  latestMd = buildLocalizedMarkdown(res);
  latestJson = buildMaturityJson(res);

  for (const d of res.dimensions) {
    const badge = dimScoreBadges.get(d.id);
    if (badge) badge.textContent = `${d.score100}% · ${d.levelCode}`;
  }

  els.under25Banner.classList.toggle('is-hidden', !res.smallTeamBoundary.triggered);

  els.kpiOverallScore.textContent = `${res.overall.score100} / 100`;
  els.kpiOverallLevel.textContent = LEVEL_ZH[res.overall.levelCode];

  els.kpiWeakest1.textContent = `${DIM_SHORT_ZH[res.topBottlenecks[0].id]}`;
  els.kpiWeakest1Sub.textContent = `当前仅 ${res.topBottlenecks[0].score100}%（${res.topBottlenecks[0].levelCode}）· 建议首月优先叠加`;

  els.kpiNextLevel.textContent = res.smallTeamBoundary.triggered ? 'Dify / Coze / n8n' : res.overall.nextCode;
  els.kpiWeakest2Sub.textContent = res.smallTeamBoundary.triggered
    ? '<25 人优先走 2 周轻量编排验证'
    : `次优瓶颈：${DIM_SHORT_ZH[res.topBottlenecks[1].id]}（${res.topBottlenecks[1].score100}%）`;

  renderDimensionsTable(res);
  renderUpgradePlan(res);
  renderSvgSafely(els.svgStage, latestSvg);
  els.codeExportMd.textContent = latestMd;
  els.codeExportJson.textContent = latestJson;
}

function setTab(tab) {
  activeTab = tab;
  const isMd = tab === 'md';
  els.tabExportMd.classList.toggle('tab-btn-active', isMd);
  els.tabExportJson.classList.toggle('tab-btn-active', !isMd);
  els.panelExportMd.classList.toggle('is-hidden', !isMd);
  els.panelExportJson.classList.toggle('is-hidden', isMd);
}

buildQuestionForm();

els.questionsContainer.addEventListener('change', (ev) => {
  const target = ev.target;
  if (!(target instanceof HTMLSelectElement)) return;
  const qid = target.getAttribute('data-qid');
  if (!qid) return;
  const val = Number(target.value);
  currentAnswers[qid] = val;
  const tag = questionScoreTags.get(qid);
  if (tag) tag.textContent = `${val} / 5`;
  syncPresetButtons('');
  recomputeAndRender();
});

els.selectCompanySize.addEventListener('change', () => {
  recomputeAndRender();
});

for (const [id, btn] of Object.entries(PRESET_BUTTONS)) {
  btn.addEventListener('click', () => {
    applyArchetype(id);
    els.statusLine.textContent = `已载入组织画像预设：${SCORECARD_ARCHETYPES[id].nameEn}`;
  });
}

els.tabExportMd.addEventListener('click', () => setTab('md'));
els.tabExportJson.addEventListener('click', () => setTab('json'));
els.btnCopyExport.addEventListener('click', () => {
  copyText(activeTab === 'md' ? latestMd : latestJson, activeTab === 'md' ? 'Markdown 成熟度报告' : 'JSON 评分卡');
});
els.btnDownloadSvg.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-maturity-radar-${latestResult.overall.levelCode.toLowerCase()}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 760×420 五维成熟度雷达图 SVG。';
});
els.btnDownloadMd.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-maturity-scorecard-${latestResult.overall.levelCode.toLowerCase()}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载 Markdown 董事会成熟度报告。';
});
els.btnDownloadJson.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-maturity-scorecard-${latestResult.overall.levelCode.toLowerCase()}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载 JSON 成熟度评分数据。';
});
els.btnPrint.addEventListener('click', () => window.print());

setTab('md');
applyArchetype('l2_copilot_silo');
