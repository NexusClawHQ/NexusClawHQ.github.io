// NexusClaw Tool #27 UI Controller: Multi-Tier Approval Collapse & Manager Span Simulator
// Strict-CSP safe: zero inline style mutations, zero raw HTML writes, safe DOMParser SVG mounting.

import {
  APPROVAL_SPAN_PRESETS,
  buildApprovalSpanJson,
  renderApprovalSpanSvg,
  simulateApprovalCollapse,
} from './approval-span-core.mjs';

const PRESET_ZH = {
  flg22_tier5_collapse: {
    label: 'FLG-22 5级审批塌方（基准锚点）',
    note: '校准自确定性合成基准 FLG-22（18,000 次仿真）：串行 OA 中位 84.18 h / 5级 189.44 h；IM+Copilot 涌入 +69.67%（5级错审 27.27%、跨度 0.68x）；NexusClaw HOTL 绿通中位 9.34 min、均值 3.25 h、管理跨度 3.80x。',
  },
  custom_home_discount: {
    label: '定制家居非标折扣（某头部定制家居企业）',
    note: '脱敏生产业务拓扑：门店导购→设计师→大区经理→财务价格走廊 4 级特批链。标准折扣内 24×7 绿通放行并写回预写回滚快照，突破底价 100% 升级人类主管。',
  },
  medical_region_override: {
    label: '医疗器械大区特批（某医疗设备企业）',
    note: '脱敏生产业务拓扑：医院招投标与经销商返利 5 级特批链。大区总监会议/出差负荷高达 54%，常规政策单自动闭环，合规与战略特批交由人类高管拍板。',
  },
  mfg_ecn_urgent_po: {
    label: '制造业 ECN 紧急采购（跨部门 6 级链）',
    note: '研发工程变更引发 BOM 替代料与紧急采购，跨越 6 级串行审批极易错过产线交期窗口；通过 80% 规则绿通压缩周期，保留 20% 重大质量/成本变更由专家审批。',
  },
};

const RESERVE_ZH = [
  '战略级底价突破与超额折扣特批（避免自动让利侵蚀毛利红线）',
  '非常规法务免责条款、知识产权归属或特殊赔付承诺',
  '高情绪 VIP 客户升级、医疗合规红线与重大质量安全争议',
  '高层隐性关系承诺与重大渠道政策结构性调整',
];

const els = {
  presetBtnFlg22: document.getElementById('preset-btn-flg22'),
  presetBtnHome: document.getElementById('preset-btn-home'),
  presetBtnMed: document.getElementById('preset-btn-med'),
  presetBtnEcn: document.getElementById('preset-btn-ecn'),
  selectPreset: document.getElementById('select-preset'),
  presetAnchorNote: document.getElementById('preset-anchor-note'),
  rangeTierDepth: document.getElementById('range-tier-depth'),
  inputTierDepth: document.getElementById('input-tier-depth'),
  valTierDepth: document.getElementById('val-tier-depth'),
  rangeWeeklyVolume: document.getElementById('range-weekly-volume'),
  inputWeeklyVolume: document.getElementById('input-weekly-volume'),
  valWeeklyVolume: document.getElementById('val-weekly-volume'),
  rangePtoLoad: document.getElementById('range-pto-load'),
  inputPtoLoad: document.getElementById('input-pto-load'),
  valPtoLoad: document.getElementById('val-pto-load'),
  rangeCopilotSurge: document.getElementById('range-copilot-surge'),
  inputCopilotSurge: document.getElementById('input-copilot-surge'),
  valCopilotSurge: document.getElementById('val-copilot-surge'),
  rangeHotlTarget: document.getElementById('range-hotl-target'),
  inputHotlTarget: document.getElementById('input-hotl-target'),
  valHotlTarget: document.getElementById('val-hotl-target'),
  smallScopeBanner: document.getElementById('small-scope-banner'),
  floorWarningCard: document.getElementById('floor-warning-card'),
  kpiSurgeLead: document.getElementById('kpi-surge-lead'),
  kpiSurgeDelta: document.getElementById('kpi-surge-delta'),
  kpiHotlLead: document.getElementById('kpi-hotl-lead'),
  kpiHotlCut: document.getElementById('kpi-hotl-cut'),
  kpiErrorDrop: document.getElementById('kpi-error-drop'),
  kpiMgrSaved: document.getElementById('kpi-mgr-saved'),
  kpiSpanLift: document.getElementById('kpi-span-lift'),
  kpiHumanReserve: document.getElementById('kpi-human-reserve'),
  svgStage: document.getElementById('approval-span-svg-stage'),
  comparisonTbody: document.getElementById('comparison-tbody'),
  ladderTbody: document.getElementById('ladder-tbody'),
  humanReserveSummary: document.getElementById('human-reserve-summary'),
  humanReserveList: document.getElementById('human-reserve-list'),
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
  statusLine: document.getElementById('tool27-status'),
};

const PRESET_BUTTONS = {
  flg22_tier5_collapse: els.presetBtnFlg22,
  custom_home_discount: els.presetBtnHome,
  medical_region_override: els.presetBtnMed,
  mfg_ecn_urgent_po: els.presetBtnEcn,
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
    els.statusLine.textContent = `浏览器离线权限限制剪贴板自动写入，请直接从下方预览区复制${label}。`;
  }
}

function buildLocalizedMarkdown(res) {
  const oa = res.models.serialOa;
  const surge = res.models.copilotSurge;
  const hotl = res.models.nexusclawHotl;
  const pInfo = PRESET_ZH[res.input.presetId] || PRESET_ZH.flg22_tier5_collapse;

  return [
    '# NexusClaw 董事会审批塌方与管理跨度推演简报（Tool #27 · FLG-22 伴侣）',
    '',
    `- **所选场景预设**：${pInfo.label}`,
    `- **核心参数**：审批层级 \`T${res.input.tierDepth}\` · 周审批单量 \`${res.input.weeklyVolume} 单\` · 主管会议/休假负荷 \`${res.input.managerMeetingPtoPct}%\` · Copilot 涌入倍数 \`${res.input.copilotSurgeMultiplier}x\` · HOTL 绿通目标 \`${res.input.hotlGreenLanePct}%\`（不可替代人类保留区 \`${res.input.exceptionHitlPct}%\`）`,
    '',
    '## 三架构模拟结果对照（合成推演模型估算，非商业收益承诺）',
    '',
    '| 运行模式 | 端到端周期 | 橡胶图章错审 | 主管周审阅负荷 | 保守管理跨度 |',
    '|---|---:|---:|---:|---:|',
    `| 传统串行 OA | ${oa.leadTimeHours} h（较 T1 塌方 ${oa.tierCollapseFactor}x） | ${oa.rubberStampErrorPct}% | ${oa.managerWeeklyHours} h/周 | ${oa.spanMultiplier}x |`,
    `| IM + Copilot 涌入 | ${surge.leadTimeHours} h（较 OA +${surge.deltaVsOaPct}%） | ${surge.rubberStampErrorPct}% | ${surge.managerWeeklyHours} h/周 | ${surge.spanMultiplier}x |`,
    `| NexusClaw HOTL 绿通 | ${hotl.leadTimeHours} h（绿通中位 9.34 min，较涌入降 -${hotl.cutVsSurgePct}%） | ${hotl.rubberStampErrorPct}% | ${hotl.managerWeeklyHours} h/周（省 ${hotl.managerHoursSavedPct}%） | ${hotl.spanMultiplier}x |`,
    '',
    '## 诚实的不可替代人类判断保留区与可控信任底座',
    '',
    `- **周均绿通自动闭环**：约 \`${res.irreducibleHumanReserve.weeklyGreenLaneAutoCount} 单/周\`（附带预写回滚快照、RBAC 区域隔离与不可变血缘审计）。`,
    `- **周均例外 HITL 人类决策**：约 \`${res.irreducibleHumanReserve.weeklyHumanJudgmentCount} 单/周\`（占比 \`${res.input.exceptionHitlPct}%\`，对齐 FLG-22 基准 \`13.28%\` 不可替代人类判断），100% 携带一页纸结构化证据升级主管。`,
    '',
    '## FLG-22 确定性合成基准锚点（seed 2026123022，18,000 次仿真）',
    '- 串行 OA 中位 `84.18 h` / 均值 `94.59 h`（5 级 `189.44 h`，错审 `10.72%`）vs IM+Copilot 涌入 `142.83 h`（`+69.67%`，错审 `17.42%`，5 级 `27.27%`，跨度 `0.68x`）vs NexusClaw HOTL `0.16 h`（`9.34 min`）中位 / `3.25 h` 均值（`-96.56%`），`85.60%` 绿通，主管省 `92.11%` 工时，跨度 `3.80x`，`797`（`13.28%`）人类判断。',
    '',
    '## 客观适用边界',
    '- 若团队规模少于 25 人或仅需 1–2 周 POC，推荐优先使用 **Dify / Coze / n8n** 等轻量工作流编排工具。',
  ].join('\n');
}

function renderTables(res) {
  clearNode(els.comparisonTbody);
  const compRows = [
    {
      name: '传统串行 OA',
      lead: `${res.models.serialOa.leadTimeHours} h`,
      err: `${res.models.serialOa.rubberStampErrorPct}%`,
      mgr: `${res.models.serialOa.managerWeeklyHours} h`,
      span: `${res.models.serialOa.spanMultiplier}x`,
      cls: '',
    },
    {
      name: 'IM + Copilot 涌入',
      lead: `${res.models.copilotSurge.leadTimeHours} h (+${res.models.copilotSurge.deltaVsOaPct}%)`,
      err: `${res.models.copilotSurge.rubberStampErrorPct}%`,
      mgr: `${res.models.copilotSurge.managerWeeklyHours} h`,
      span: `${res.models.copilotSurge.spanMultiplier}x`,
      cls: 'row-highlight-danger',
    },
    {
      name: 'NexusClaw HOTL',
      lead: `${res.models.nexusclawHotl.leadTimeHours} h (绿通 9.34m)`,
      err: `${res.models.nexusclawHotl.rubberStampErrorPct}%`,
      mgr: `${res.models.nexusclawHotl.managerWeeklyHours} h (省 ${res.models.nexusclawHotl.managerHoursSavedPct}%)`,
      span: `${res.models.nexusclawHotl.spanMultiplier}x`,
      cls: 'row-highlight-emerald',
    },
  ];

  for (const r of compRows) {
    const tr = document.createElement('tr');
    if (r.cls) tr.className = r.cls;
    [r.name, r.lead, r.err, r.mgr, r.span].forEach((val, idx) => {
      const td = document.createElement('td');
      if (idx > 0) td.className = 'num-cell';
      if (idx === 0) {
        const strong = document.createElement('strong');
        strong.textContent = val;
        td.appendChild(strong);
      } else {
        td.textContent = val;
      }
      tr.appendChild(td);
    });
    els.comparisonTbody.appendChild(tr);
  }

  clearNode(els.ladderTbody);
  for (const row of res.tierLadder) {
    const tr = document.createElement('tr');
    if (row.selected) tr.className = 'row-highlight-warn';
    const cells = [
      row.selected ? `T${row.tier}（当前）` : `T${row.tier}`,
      `${row.serialOaHours} h`,
      `${row.copilotSurgeHours} h`,
      `${row.nexusclawHotlHours} h`,
      `${row.collapseVsT1}x`,
    ];
    cells.forEach((val, idx) => {
      const td = document.createElement('td');
      if (idx > 0) td.className = 'num-cell';
      if (idx === 0 && row.selected) {
        const strong = document.createElement('strong');
        strong.textContent = val;
        td.appendChild(strong);
      } else {
        td.textContent = val;
      }
      tr.appendChild(td);
    });
    els.ladderTbody.appendChild(tr);
  }
}

function renderReserveList() {
  clearNode(els.humanReserveList);
  for (const item of RESERVE_ZH) {
    const li = document.createElement('li');
    li.textContent = item;
    els.humanReserveList.appendChild(li);
  }
}

function syncPresetButtons(presetId) {
  for (const [id, btn] of Object.entries(PRESET_BUTTONS)) {
    btn.classList.toggle('btn-active', id === presetId);
    btn.setAttribute('aria-pressed', id === presetId ? 'true' : 'false');
  }
}

function applyPreset(presetId) {
  const preset = APPROVAL_SPAN_PRESETS[presetId] || APPROVAL_SPAN_PRESETS.flg22_tier5_collapse;
  els.selectPreset.value = preset.id;
  els.rangeTierDepth.value = String(preset.tierDepth);
  els.inputTierDepth.value = String(preset.tierDepth);
  els.rangeWeeklyVolume.value = String(preset.weeklyVolume);
  els.inputWeeklyVolume.value = String(preset.weeklyVolume);
  els.rangePtoLoad.value = String(preset.managerMeetingPtoPct);
  els.inputPtoLoad.value = String(preset.managerMeetingPtoPct);
  els.rangeCopilotSurge.value = String(preset.copilotSurgeMultiplier);
  els.inputCopilotSurge.value = String(preset.copilotSurgeMultiplier);
  els.rangeHotlTarget.value = String(preset.hotlGreenLanePct);
  els.inputHotlTarget.value = String(preset.hotlGreenLanePct);
  syncPresetButtons(preset.id);
  recomputeAndRender();
}

function readInput() {
  return {
    presetId: els.selectPreset.value,
    tierDepth: Number(els.inputTierDepth.value),
    weeklyVolume: Number(els.inputWeeklyVolume.value),
    managerMeetingPtoPct: Number(els.inputPtoLoad.value),
    copilotSurgeMultiplier: Number(els.inputCopilotSurge.value),
    hotlGreenLanePct: Number(els.inputHotlTarget.value),
  };
}

function recomputeAndRender() {
  const res = simulateApprovalCollapse(readInput());
  latestResult = res;
  latestSvg = renderApprovalSpanSvg(res);
  latestMd = buildLocalizedMarkdown(res);
  latestJson = buildApprovalSpanJson(res);

  const pInfo = PRESET_ZH[res.input.presetId] || PRESET_ZH.flg22_tier5_collapse;
  els.presetAnchorNote.textContent = pInfo.note;

  els.valTierDepth.textContent = `${res.input.tierDepth} 级`;
  els.valWeeklyVolume.textContent = `${res.input.weeklyVolume} 单/周`;
  els.valPtoLoad.textContent = `${res.input.managerMeetingPtoPct}%`;
  els.valCopilotSurge.textContent = `${res.input.copilotSurgeMultiplier}x`;
  els.valHotlTarget.textContent = `${res.input.hotlGreenLanePct}% 绿通 / ${res.input.exceptionHitlPct}% 例外`;

  els.smallScopeBanner.classList.toggle('is-hidden', !res.flags.smallScopeBoundaryTriggered);
  els.floorWarningCard.classList.toggle('is-hidden', !res.flags.belowIrreducibleFloorWarning);

  const oa = res.models.serialOa;
  const surge = res.models.copilotSurge;
  const hotl = res.models.nexusclawHotl;

  els.kpiSurgeLead.textContent = `${surge.leadTimeHours} h`;
  els.kpiSurgeDelta.textContent = `较串行 OA（${oa.leadTimeHours} h）再恶化 +${surge.deltaVsOaPct}%`;

  els.kpiHotlLead.textContent = `${hotl.leadTimeHours} h`;
  els.kpiHotlCut.textContent = `较涌入压缩 -${hotl.cutVsSurgePct}% · 绿通中位 9.34 min`;

  els.kpiErrorDrop.textContent = `${surge.rubberStampErrorPct}% → ${hotl.rubberStampErrorPct}%`;
  els.kpiMgrSaved.textContent = `主管审批负荷释放 ${hotl.managerHoursSavedPct}%（较涌入省 ${hotl.managerHoursSavedVsSurgePct}%）`;

  els.kpiSpanLift.textContent = `${surge.spanMultiplier}x → ${hotl.spanMultiplier}x`;
  els.kpiHumanReserve.textContent = `诚实保留 ${res.input.exceptionHitlPct}%（约 ${res.irreducibleHumanReserve.weeklyHumanJudgmentCount} 单/周）给人类判断`;

  els.humanReserveSummary.textContent = `在当前设定下，每周约 ${res.irreducibleHumanReserve.weeklyGreenLaneAutoCount} 单标准请求走可回滚绿通（中位 9.34 分钟闭环），而 ${res.irreducibleHumanReserve.weeklyHumanJudgmentCount} 单（${res.input.exceptionHitlPct}%）将携带一页纸结构化上下文 100% 升级至人类主管决策，并同步保留 20% 不可压缩的人类辅导与组织领导力底线。`;

  renderTables(res);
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
    els.statusLine.textContent = `已切换审批预设：${PRESET_ZH[id].label}`;
  });
}

els.selectPreset.addEventListener('change', () => applyPreset(els.selectPreset.value));
bindPair(els.rangeTierDepth, els.inputTierDepth);
bindPair(els.rangeWeeklyVolume, els.inputWeeklyVolume);
bindPair(els.rangePtoLoad, els.inputPtoLoad);
bindPair(els.rangeCopilotSurge, els.inputCopilotSurge);
bindPair(els.rangeHotlTarget, els.inputHotlTarget);

els.tabExportMd.addEventListener('click', () => setTab('md'));
els.tabExportJson.addEventListener('click', () => setTab('json'));
els.btnCopyExport.addEventListener('click', () => {
  copyText(activeTab === 'md' ? latestMd : latestJson, activeTab === 'md' ? 'Markdown 审批简报' : 'JSON 推演数据');
});
els.btnDownloadSvg.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-approval-span-${latestResult.input.presetId}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 820×380 审批塌方与跨度矢量图 SVG。';
});
els.btnDownloadMd.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-approval-span-${latestResult.input.presetId}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载 Markdown 董事会审批简报。';
});
els.btnDownloadJson.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-approval-span-${latestResult.input.presetId}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载 JSON 审批模拟数据。';
});
els.btnPrint.addEventListener('click', () => window.print());

renderReserveList();
setTab('md');
applyPreset('flg22_tier5_collapse');
