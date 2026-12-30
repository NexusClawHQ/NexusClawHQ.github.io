// NexusClaw Tool #23 UI Controller: Personal Copilot Coordination Paradox Queue Diagnostic
// Strict-CSP safe: zero inline style mutations, zero raw HTML writes, DOMParser SVG rendering.

import {
  COPILOT_PARADOX_PRESETS,
  buildCopilotParadoxJson,
  diagnoseCopilotParadox,
  renderCopilotParadoxSvg,
} from './copilot-paradox-core.mjs';

const PRESET_ZH = {
  flg21_track_o4: {
    label: 'FLG-21 Track O4：跨部门非标报价与 Deal Desk（+22.5% 减速）',
    note: '对齐合成可复现基准 FLG-21（seed 2026122911）：个人 Copilot 孤岛导致 O4 轨道从 95.07 h 恶化至 116.47 h（+22.5%），NexusClaw Org-OS 整体压至 1.46 h（97.41x）。',
  },
  flg22_tier5_collapse: {
    label: 'FLG-22 5级审批塌方：串行 OA 189.44 h vs Copilot 过载',
    note: '对齐合成可复现基准 FLG-22（seed 2026123022）：串行 OA 中位 84.18 h（5级 189.44 h = 7.52x 塌方），IM+Copilot 恶化至 142.83 h（+69.67%，5级橡胶图章错审 27.27%，跨度萎缩至 0.68x），NexusClaw HOTL 绿通中位 0.16 h（9.34 min），管理跨度 3.80x。',
  },
  custom_home_showroom: {
    label: '某头部定制家居企业：门店导购→设计→报价→排产审批链',
    note: '脱敏生产业务拓扑原型：门店高频改图与非标报价在 4 级串行审批下叠加个人 Copilot 提速，形成典型中台排队堰塞湖。',
  },
  medical_device_region: {
    label: '某医疗设备企业：大区招投标、价格走廊与经销商返利审批',
    note: '脱敏生产业务拓扑原型：多区域隔离下的大区价格审批与经销商政策核销，标准单由绿通放行，战略特批与合规红线留给人类高管。',
  },
  b2b_saas_deal_desk: {
    label: 'B2B SaaS Deal Desk：高频报价单与法务红线审阅队列',
    note: '典型高采纳率 Copilot 销售团队场景：AI 自动生成长篇标书与定制条款，反而拖垮仅有的 4 名法务与 Deal Desk 审阅人。',
  },
};

const SEVERITY_ZH = {
  CRITICAL_APPROVAL_COLLAPSE: {
    badge: '重度审批塌方警戒（rho >= 85%）',
    cls: 'badge badge-danger',
    title: '已触发 MIT / DORA 个人 Copilot 协同悖论：审批池进入非线性排队崩塌区',
  },
  COPILOT_PARADOX_ACTIVE: {
    badge: 'Copilot 协同悖论已激活',
    cls: 'badge badge-warn',
    title: '上游个人起草提速，反而推高主管端到端交付周期与橡胶图章错审风险',
  },
  MODERATE_CONGESTION: {
    badge: '中度队列拥堵诊断',
    cls: 'badge badge-accent',
    title: '当前审批池尚未过载，但串行多层等待与工作日窗口仍吞噬大量端到端周期',
  },
};

const els = {
  presetBtnFlg21: document.getElementById('preset-btn-flg21'),
  presetBtnFlg22: document.getElementById('preset-btn-flg22'),
  presetBtnHome: document.getElementById('preset-btn-home'),
  presetBtnMed: document.getElementById('preset-btn-med'),
  presetBtnSaas: document.getElementById('preset-btn-saas'),
  presetSelect: document.getElementById('preset-select'),
  presetAnchorNote: document.getElementById('preset-anchor-note'),
  rangeHeadcount: document.getElementById('range-headcount'),
  inputHeadcount: document.getElementById('input-headcount'),
  valHeadcount: document.getElementById('val-headcount'),
  rangeAdoption: document.getElementById('range-adoption'),
  inputAdoption: document.getElementById('input-adoption'),
  valAdoption: document.getElementById('val-adoption'),
  rangeSurge: document.getElementById('range-surge'),
  inputSurge: document.getElementById('input-surge'),
  valSurge: document.getElementById('val-surge'),
  rangeTiers: document.getElementById('range-tiers'),
  inputTiers: document.getElementById('input-tiers'),
  valTiers: document.getElementById('val-tiers'),
  rangeReviewers: document.getElementById('range-reviewers'),
  inputReviewers: document.getElementById('input-reviewers'),
  valReviewers: document.getElementById('val-reviewers'),
  rangeException: document.getElementById('range-exception'),
  inputException: document.getElementById('input-exception'),
  valException: document.getElementById('val-exception'),
  pocBanner: document.getElementById('poc-boundary-banner'),
  floorWarning: document.getElementById('irreducible-floor-warning'),
  kpiSurgeLead: document.getElementById('kpi-surge-lead'),
  kpiSurgeDelta: document.getElementById('kpi-surge-delta'),
  kpiHotlLead: document.getElementById('kpi-hotl-lead'),
  kpiHotlCut: document.getElementById('kpi-hotl-cut'),
  kpiRubberStamp: document.getElementById('kpi-rubber-stamp'),
  kpiRubberSub: document.getElementById('kpi-rubber-sub'),
  kpiSpanLift: document.getElementById('kpi-span-lift'),
  kpiHoursSaved: document.getElementById('kpi-hours-saved'),
  paradoxCard: document.getElementById('paradox-diagnostic-card'),
  paradoxBadge: document.getElementById('paradox-diagnostic-badge'),
  paradoxTitle: document.getElementById('paradox-diagnostic-title'),
  paradoxBody: document.getElementById('paradox-diagnostic-body'),
  comparisonTbody: document.getElementById('queue-comparison-tbody'),
  svgStage: document.getElementById('copilot-paradox-svg-stage'),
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
  statusLine: document.getElementById('tool23-status'),
};

const PRESET_BUTTONS = {
  flg21_track_o4: els.presetBtnFlg21,
  flg22_tier5_collapse: els.presetBtnFlg22,
  custom_home_showroom: els.presetBtnHome,
  medical_device_region: els.presetBtnMed,
  b2b_saas_deal_desk: els.presetBtnSaas,
};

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
    els.statusLine.textContent = `离线浏览器限制自动写入剪贴板，请直接从预览框复制${label}。`;
  }
}

function buildLocalizedMarkdown(res) {
  const oa = res.models.serialOa;
  const surge = res.models.copilotSurge;
  const hotl = res.models.nexusclawHotl;
  const pInfo = PRESET_ZH[res.input.presetId] || PRESET_ZH.flg22_tier5_collapse;

  return [
    '# NexusClaw 董事会诊断简报：个人 Copilot 协同悖论与审批队列评估（Tool #23）',
    '',
    `- **所选场景原型**：${pInfo.label}`,
    `- **输入参数**：跨岗人数 \`${res.input.headcount} 人\` · Copilot 采纳率 \`${res.input.copilotAdoptionPct}%\` · 上游产出放大 \`${res.input.surgeMultiplier}x\` · 审批层级 \`${res.input.approvalTierDepth} 级\` · 审批人池 \`${res.input.reviewersCount} 人\` · 例外 HITL 阈值 \`${res.input.exceptionPolicyPct}%\`（HOTL 绿通 \`${res.input.greenLanePct}%\`）`,
    '',
    '## M/M/c 排队论（Erlang-C + Little 定律）三模式对照',
    '',
    '| 运行模式 | 审批池利用率 rho | 在途排队积压 Lq | 端到端交付周期 | 橡胶图章错审率 | 主管有效管理跨度 |',
    '|---|---:|---:|---:|---:|---:|',
    `| 传统串行 OA | ${oa.queue.rhoPct}% | ${oa.queue.lqLittleLaw} 单 | ${oa.leadTimeHours} h | ${oa.rubberStampErrorPct}% | ${oa.spanMultiplier}x |`,
    `| 个人 Copilot 产出涌入 | ${surge.queue.rhoPct}% | ${surge.queue.lqLittleLaw} 单 | ${surge.leadTimeHours} h（${surge.deltaVsOaPct >= 0 ? '+' : ''}${surge.deltaVsOaPct}%） | ${surge.rubberStampErrorPct}% | ${surge.spanMultiplier}x |`,
    `| NexusClaw HOTL 绿通 + 例外 HITL | ${hotl.queue.rhoPct}% | ${hotl.queue.lqLittleLaw} 单 | ${hotl.leadTimeHours} h（较涌入降 -${hotl.cutVsSurgePct}%） | ${hotl.rubberStampErrorPct}% | ${hotl.spanMultiplier}x |`,
    '',
    '## 核心管理结论（合成模拟模型估算，非商业收益承诺）',
    '',
    `1. **协同悖论量化**：在 \`${res.input.copilotAdoptionPct}%\` 采纳率与 \`${res.input.surgeMultiplier}x\` 上游起草提速下，审批池利用率从 \`${oa.queue.rhoPct}%\` 飙升至 \`${surge.queue.rhoPct}%\`，有效管理跨度萎缩至 \`${surge.spanMultiplier}x\`。`,
    `2. **HOTL 绿通释压**：将 \`${res.input.greenLanePct}%\` 规则内常规单交由数字员工 24×7 可回滚绿通（中位 \`0.16 h / 9.34 min\`），主管审批工时释放约 \`${hotl.managerHoursSavedPct}%\`，有效管理跨度提升至 \`${hotl.spanMultiplier}x\`。`,
    `3. **不可替代人类判断边界**：保留 \`${res.input.exceptionPolicyPct}%\` 例外通道（对应 FLG-21/FLG-22 基准中 \`12.98%–13.28%\` 战略特价、非常规法务条款、高情绪客诉与隐性关系判断），100% 携带一页纸结构化证据移交人类主管。`,
    '',
    '## 对照基准锚点（确定性合成可复现模拟）',
    '',
    '- **FLG-21（5,000 工作流 × 3 模式，seed 2026122911）**：人工接力 `142.20 h`（等待 `95.25%`）vs 个人 Copilot 孤岛 `134.78 h`（Track O4 `+22.5%` 减速 `95.07 h -> 116.47 h`）vs NexusClaw Org-OS `1.46 h`（`97.41x`，审批减少 `-88.09%`，跨度 `4.00x`）。',
    '- **FLG-22（6,000 审批请求 × 3 模式，seed 2026123022）**：串行 OA 中位 `84.18 h`（5 级 `189.44 h = 7.52x` 塌方，错审 `10.72%`）vs IM+Copilot 涌入 `142.83 h`（`+69.67%` 恶化，5 级错审 `27.27%`，跨度 `0.68x`）vs NexusClaw HOTL 绿通中位 `0.16 h`（`9.34 min`）/ 均值 `3.25 h`（`-96.56%`），`85.60%` 绿通，主管减负 `92.11%`，跨度 `3.80x`，`797`（`13.28%`）不可替代人类判断 `100%` 升级。',
    '',
    '## 客观适用边界',
    '- 若团队少于 25 人或仅需 1–2 周内部 POC，推荐优先使用 **Dify / Coze / n8n** 等轻量工作流工具。',
  ].join('\n');
}

function renderComparisonTable(res) {
  clearNode(els.comparisonTbody);
  const rows = [
    {
      name: '传统串行 OA 审批',
      rho: `${res.models.serialOa.queue.rhoPct}%`,
      lq: `${res.models.serialOa.queue.lqLittleLaw} 单`,
      lead: `${res.models.serialOa.leadTimeHours} h`,
      err: `${res.models.serialOa.rubberStampErrorPct}%`,
      mgr: `${res.models.serialOa.managerWeeklyHours} h/周`,
      span: `${res.models.serialOa.spanMultiplier}x`,
      cls: '',
    },
    {
      name: '个人 Copilot 孤岛涌入',
      rho: `${res.models.copilotSurge.queue.rhoPct}%${res.models.copilotSurge.queue.overloaded ? '（过载）' : ''}`,
      lq: `${res.models.copilotSurge.queue.lqLittleLaw} 单`,
      lead: `${res.models.copilotSurge.leadTimeHours} h (${res.models.copilotSurge.deltaVsOaPct >= 0 ? '+' : ''}${res.models.copilotSurge.deltaVsOaPct}%)`,
      err: `${res.models.copilotSurge.rubberStampErrorPct}%`,
      mgr: `${res.models.copilotSurge.managerWeeklyHours} h/周`,
      span: `${res.models.copilotSurge.spanMultiplier}x`,
      cls: 'row-highlight-danger',
    },
    {
      name: 'NexusClaw HOTL 绿通 + 例外 HITL',
      rho: `${res.models.nexusclawHotl.queue.rhoPct}%`,
      lq: `${res.models.nexusclawHotl.queue.lqLittleLaw} 单`,
      lead: `${res.models.nexusclawHotl.leadTimeHours} h（绿通中位 9.34 min）`,
      err: `${res.models.nexusclawHotl.rubberStampErrorPct}%`,
      mgr: `${res.models.nexusclawHotl.managerWeeklyHours} h/周（省 ${res.models.nexusclawHotl.managerHoursSavedPct}%）`,
      span: `${res.models.nexusclawHotl.spanMultiplier}x`,
      cls: 'row-highlight-teal',
    },
  ];

  for (const r of rows) {
    const tr = document.createElement('tr');
    if (r.cls) tr.className = r.cls;
    const cells = [r.name, r.rho, r.lq, r.lead, r.err, r.mgr, r.span];
    cells.forEach((txt, idx) => {
      const td = document.createElement('td');
      if (idx > 0) td.className = 'num-cell';
      if (idx === 0) {
        const strong = document.createElement('strong');
        strong.textContent = txt;
        td.appendChild(strong);
      } else {
        td.textContent = txt;
      }
      tr.appendChild(td);
    });
    els.comparisonTbody.appendChild(tr);
  }
}

function syncPresetButtons(presetId) {
  for (const [id, btn] of Object.entries(PRESET_BUTTONS)) {
    btn.classList.toggle('btn-active', id === presetId);
    btn.setAttribute('aria-pressed', id === presetId ? 'true' : 'false');
  }
}

function applyPreset(presetId) {
  const preset = COPILOT_PARADOX_PRESETS[presetId] || COPILOT_PARADOX_PRESETS.flg22_tier5_collapse;
  els.presetSelect.value = preset.id;
  els.rangeHeadcount.value = String(preset.headcount);
  els.inputHeadcount.value = String(preset.headcount);
  els.rangeAdoption.value = String(preset.copilotAdoptionPct);
  els.inputAdoption.value = String(preset.copilotAdoptionPct);
  els.rangeSurge.value = String(preset.surgeMultiplier);
  els.inputSurge.value = String(preset.surgeMultiplier);
  els.rangeTiers.value = String(preset.approvalTierDepth);
  els.inputTiers.value = String(preset.approvalTierDepth);
  els.rangeReviewers.value = String(preset.reviewersCount);
  els.inputReviewers.value = String(preset.reviewersCount);
  els.rangeException.value = String(preset.exceptionPolicyPct);
  els.inputException.value = String(preset.exceptionPolicyPct);
  syncPresetButtons(preset.id);
  recomputeAndRender();
}

function readInput() {
  return {
    presetId: els.presetSelect.value,
    headcount: Number(els.inputHeadcount.value),
    copilotAdoptionPct: Number(els.inputAdoption.value),
    surgeMultiplier: Number(els.inputSurge.value),
    approvalTierDepth: Number(els.inputTiers.value),
    reviewersCount: Number(els.inputReviewers.value),
    exceptionPolicyPct: Number(els.inputException.value),
  };
}

function recomputeAndRender() {
  const res = diagnoseCopilotParadox(readInput());
  latestResult = res;
  latestSvg = renderCopilotParadoxSvg(res);
  latestMd = buildLocalizedMarkdown(res);
  latestJson = buildCopilotParadoxJson(res);

  const pInfo = PRESET_ZH[res.input.presetId] || PRESET_ZH.flg22_tier5_collapse;
  els.presetAnchorNote.textContent = pInfo.note;

  els.valHeadcount.textContent = `${res.input.headcount} 人`;
  els.valAdoption.textContent = `${res.input.copilotAdoptionPct}%`;
  els.valSurge.textContent = `${res.input.surgeMultiplier}x`;
  els.valTiers.textContent = `${res.input.approvalTierDepth} 级`;
  els.valReviewers.textContent = `${res.input.reviewersCount} 人`;
  els.valException.textContent = `${res.input.exceptionPolicyPct}%（绿通 ${res.input.greenLanePct}%）`;

  els.pocBanner.classList.toggle('is-hidden', !res.flags.smallTeamBoundaryTriggered);
  els.floorWarning.classList.toggle('is-hidden', !res.flags.irreducibleFloorWarning);

  const surge = res.models.copilotSurge;
  const hotl = res.models.nexusclawHotl;
  const oa = res.models.serialOa;

  els.kpiSurgeLead.textContent = `${surge.leadTimeHours} h`;
  els.kpiSurgeDelta.textContent = `较串行 OA（${oa.leadTimeHours} h）${surge.deltaVsOaPct >= 0 ? '恶化 +' : '变化 '}${surge.deltaVsOaPct}% · rho ${surge.queue.rhoPct}%`;

  els.kpiHotlLead.textContent = `${hotl.leadTimeHours} h`;
  els.kpiHotlCut.textContent = `较 Copilot 涌入降 -${hotl.cutVsSurgePct}% · 绿通中位 9.34 min`;

  els.kpiRubberStamp.textContent = `${surge.rubberStampErrorPct}% → ${hotl.rubberStampErrorPct}%`;
  els.kpiRubberSub.textContent = `在途积压 Lq：${surge.queue.lqLittleLaw} 单 → ${hotl.queue.lqLittleLaw} 单`;

  els.kpiSpanLift.textContent = `${surge.spanMultiplier}x → ${hotl.spanMultiplier}x`;
  els.kpiHoursSaved.textContent = `主管审批工时释放 ${hotl.managerHoursSavedPct}%（保留 20% 人类领导力底线）`;

  const sev = SEVERITY_ZH[res.flags.severityCode] || SEVERITY_ZH.MODERATE_CONGESTION;
  els.paradoxCard.className =
    res.flags.severityCode === 'CRITICAL_APPROVAL_COLLAPSE'
      ? 'alert-card alert-card-danger'
      : res.flags.severityCode === 'COPILOT_PARADOX_ACTIVE'
        ? 'alert-card alert-card-warn'
        : 'alert-card';
  els.paradoxBadge.className = sev.cls;
  els.paradoxBadge.textContent = sev.badge;
  els.paradoxTitle.textContent = sev.title;
  els.paradoxBody.textContent = `根据 Erlang-C 排队方程与 Little 定律（Lq = lambda × Wq），当 ${res.input.copilotAdoptionPct}% 员工使用个人 Copilot 将产出放大 ${res.input.surgeMultiplier}x 时，送入 ${res.input.reviewersCount} 人审批池的有效负载放大 ${surge.effectiveVolumeMultiplier}x 且单次审阅冗长膨胀 ${surge.verbosePacketInflation}x，导致审批池利用率从 ${oa.queue.rhoPct}% 跃升至 ${surge.queue.rhoPct}%。改用 NexusClaw HOTL 绿通（${res.input.greenLanePct}% 自动闭环并附带预写回滚快照）后，仅 ${res.input.exceptionPolicyPct}% 真正例外进入人类审阅，审批池利用率降至 ${hotl.queue.rhoPct}%。`;

  renderComparisonTable(res);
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

function bindPair(rangeEl, inputEl) {
  rangeEl.addEventListener('input', () => {
    inputEl.value = rangeEl.value;
    recomputeAndRender();
  });
  inputEl.addEventListener('input', () => {
    rangeEl.value = inputEl.value;
    recomputeAndRender();
  });
}

for (const [id, btn] of Object.entries(PRESET_BUTTONS)) {
  btn.addEventListener('click', () => {
    applyPreset(id);
    els.statusLine.textContent = `已载入场景预设：${PRESET_ZH[id].label}`;
  });
}

els.presetSelect.addEventListener('change', () => applyPreset(els.presetSelect.value));
bindPair(els.rangeHeadcount, els.inputHeadcount);
bindPair(els.rangeAdoption, els.inputAdoption);
bindPair(els.rangeSurge, els.inputSurge);
bindPair(els.rangeTiers, els.inputTiers);
bindPair(els.rangeReviewers, els.inputReviewers);
bindPair(els.rangeException, els.inputException);

els.tabExportMd.addEventListener('click', () => setTab('md'));
els.tabExportJson.addEventListener('click', () => setTab('json'));
els.btnCopyExport.addEventListener('click', () => {
  copyText(activeTab === 'md' ? latestMd : latestJson, activeTab === 'md' ? 'Markdown 诊断简报' : 'JSON 诊断报告');
});
els.btnDownloadSvg.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-copilot-paradox-${latestResult.input.presetId}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 820×380 矢量排队诊断图 SVG。';
});
els.btnDownloadMd.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-copilot-paradox-${latestResult.input.presetId}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载高管 Markdown 诊断简报。';
});
els.btnDownloadJson.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-copilot-paradox-${latestResult.input.presetId}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载结构化 JSON 诊断报告。';
});
els.btnPrint.addEventListener('click', () => window.print());

setTab('md');
applyPreset('flg22_tier5_collapse');
