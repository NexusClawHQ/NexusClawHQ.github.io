// NexusClaw Tool #21: Organizational Wait-Cost & Efficiency Friction Calculator UI Controller
// Strict CSP safe: zero inline style mutations, zero raw HTML injection, DOMParser SVG rendering.

import {
  WAIT_COST_PRESETS,
  buildWaitCostJson,
  buildWaitCostMarkdown,
  calculateWaitCost,
  formatExactMoney,
  formatMoney,
  renderWaitCostSvg,
} from './wait-cost-core.mjs';

const els = {
  presetBtnFurniture: document.getElementById('preset-btn-furniture'),
  presetBtnMedical: document.getElementById('preset-btn-medical'),
  presetBtnB2b: document.getElementById('preset-btn-b2b'),
  presetBtnPoc: document.getElementById('preset-btn-poc'),
  presetSelect: document.getElementById('preset-select'),
  presetReferenceNote: document.getElementById('preset-reference-note'),
  inputHeadcount: document.getElementById('input-headcount'),
  rangeHeadcount: document.getElementById('range-headcount'),
  valHeadcount: document.getElementById('val-headcount'),
  inputHandoffs: document.getElementById('input-handoffs'),
  rangeHandoffs: document.getElementById('range-handoffs'),
  valHandoffs: document.getElementById('val-handoffs'),
  inputLayers: document.getElementById('input-layers'),
  rangeLayers: document.getElementById('range-layers'),
  valLayers: document.getElementById('val-layers'),
  inputChasing: document.getElementById('input-chasing'),
  rangeChasing: document.getElementById('range-chasing'),
  valChasing: document.getElementById('val-chasing'),
  inputMonthlyCost: document.getElementById('input-monthly-cost'),
  valMonthlyCost: document.getElementById('val-monthly-cost'),
  btnCurrencyCny: document.getElementById('btn-currency-cny'),
  btnCurrencyUsd: document.getElementById('btn-currency-usd'),
  aiModeOa: document.getElementById('ai-mode-oa'),
  aiModeCopilot: document.getElementById('ai-mode-copilot'),
  aiModeScripts: document.getElementById('ai-mode-scripts'),
  pocBanner: document.getElementById('poc-recommendation-banner'),
  pocBannerTitle: document.getElementById('poc-banner-title'),
  pocBannerBody: document.getElementById('poc-banner-body'),
  kpiTotalFriction: document.getElementById('kpi-total-friction'),
  kpiPayrollShare: document.getElementById('kpi-payroll-share'),
  kpiLostFte: document.getElementById('kpi-lost-fte'),
  kpiLostHours: document.getElementById('kpi-lost-hours'),
  kpi90dRange: document.getElementById('kpi-90d-range'),
  kpi90dSub: document.getElementById('kpi-90d-sub'),
  kpiSpanIndex: document.getElementById('kpi-span-index'),
  kpiHealthGrade: document.getElementById('kpi-health-grade'),
  paradoxCard: document.getElementById('paradox-card'),
  paradoxBadge: document.getElementById('paradox-badge'),
  paradoxTitle: document.getElementById('paradox-title'),
  paradoxBody: document.getElementById('paradox-body'),
  bucketsTbody: document.getElementById('buckets-tbody'),
  svgStage: document.getElementById('wait-cost-svg-stage'),
  methodologyDisclaimer: document.getElementById('methodology-disclaimer'),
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
  btnPrintReport: document.getElementById('btn-print-report'),
  statusLine: document.getElementById('wait-cost-status'),
};

const PRESET_BTNS = {
  custom_furniture_chain: els.presetBtnFurniture,
  medical_device_regions: els.presetBtnMedical,
  b2b_manufacturing_quote: els.presetBtnB2b,
  small_team_poc: els.presetBtnPoc,
};

let currentCurrency = 'CNY';
let activeExportTab = 'md';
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
    els.statusLine.textContent = `离线浏览器限制自动写入剪贴板，请直接从预览框选中复制${label}。`;
  }
}

function getSelectedAiMode() {
  if (els.aiModeCopilot.checked) return 'personal_copilot_silo';
  if (els.aiModeScripts.checked) return 'partial_workflow_scripts';
  return 'none_oa_chat';
}

function setSelectedAiMode(modeId) {
  els.aiModeOa.checked = modeId === 'none_oa_chat';
  els.aiModeCopilot.checked = modeId === 'personal_copilot_silo';
  els.aiModeScripts.checked = modeId === 'partial_workflow_scripts';
}

function syncPresetButtons(presetId) {
  for (const [id, btn] of Object.entries(PRESET_BTNS)) {
    btn.classList.toggle('btn-active', id === presetId);
    btn.setAttribute('aria-pressed', id === presetId ? 'true' : 'false');
  }
}

function syncCurrencyButtons() {
  els.btnCurrencyCny.classList.toggle('btn-active', currentCurrency === 'CNY');
  els.btnCurrencyUsd.classList.toggle('btn-active', currentCurrency === 'USD');
  els.btnCurrencyCny.setAttribute('aria-pressed', currentCurrency === 'CNY' ? 'true' : 'false');
  els.btnCurrencyUsd.setAttribute('aria-pressed', currentCurrency === 'USD' ? 'true' : 'false');
}

function applyPreset(presetId) {
  const preset = WAIT_COST_PRESETS[presetId] || WAIT_COST_PRESETS.custom_furniture_chain;
  els.presetSelect.value = preset.id;
  els.inputHeadcount.value = String(preset.headcount);
  els.rangeHeadcount.value = String(preset.headcount);
  els.inputHandoffs.value = String(preset.handoffs);
  els.rangeHandoffs.value = String(preset.handoffs);
  els.inputLayers.value = String(preset.approvalLayers);
  els.rangeLayers.value = String(preset.approvalLayers);
  els.inputChasing.value = String(preset.weeklyChasingHours);
  els.rangeChasing.value = String(preset.weeklyChasingHours);
  els.inputMonthlyCost.value = String(
    currentCurrency === 'USD' ? preset.monthlyCostUsd : preset.monthlyCostCny
  );
  setSelectedAiMode(preset.aiMode);
  syncPresetButtons(preset.id);
  recomputeAndRender();
}

function readCurrentInput() {
  return {
    presetId: els.presetSelect.value,
    headcount: Number(els.inputHeadcount.value),
    handoffs: Number(els.inputHandoffs.value),
    approvalLayers: Number(els.inputLayers.value),
    weeklyChasingHours: Number(els.inputChasing.value),
    monthlyCostPerPerson: Number(els.inputMonthlyCost.value),
    currency: currentCurrency,
    aiMode: getSelectedAiMode(),
  };
}

function renderBucketsTable(result) {
  clearNode(els.bucketsTbody);
  const cur = result.input.currency;

  for (const bucket of result.buckets) {
    const tr = document.createElement('tr');

    const tdName = document.createElement('td');
    const strong = document.createElement('strong');
    strong.textContent = `${bucket.code} ${bucket.label}`;
    tdName.appendChild(strong);
    tr.appendChild(tdName);

    const tdCost = document.createElement('td');
    tdCost.className = 'num-cell';
    tdCost.textContent = formatMoney(bucket.annualCost, cur);
    tr.appendChild(tdCost);

    const tdShare = document.createElement('td');
    tdShare.className = 'num-cell';
    tdShare.textContent = `${bucket.sharePct}%`;
    tr.appendChild(tdShare);

    const tdHours = document.createElement('td');
    tdHours.className = 'num-cell';
    tdHours.textContent = `${bucket.annualHours.toLocaleString('en-US')} h`;
    tr.appendChild(tdHours);

    const tdDriver = document.createElement('td');
    tdDriver.textContent = bucket.driverSummary;
    tr.appendChild(tdDriver);

    els.bucketsTbody.appendChild(tr);
  }
}

function recomputeAndRender() {
  const result = calculateWaitCost(readCurrentInput());
  latestResult = result;
  latestSvg = renderWaitCostSvg(result);
  latestMd = buildWaitCostMarkdown(result);
  latestJson = buildWaitCostJson(result);

  const cur = result.input.currency;

  // Reflect normalized values
  els.presetReferenceNote.textContent = result.input.referenceNote;
  els.valHeadcount.textContent = `${result.input.headcount} 人`;
  els.valHandoffs.textContent = `${result.input.handoffs} 跳`;
  els.valLayers.textContent = `${result.input.approvalLayers} 级`;
  els.valChasing.textContent = `${result.input.weeklyChasingHours} h/周`;
  els.valMonthlyCost.textContent = `${formatExactMoney(result.input.monthlyCostPerPerson, cur)} / 月`;

  // Honest POC banner
  els.pocBanner.classList.toggle('is-hidden', !result.pocRecommendation.triggered);
  els.pocBannerTitle.textContent = result.pocRecommendation.headline;
  els.pocBannerBody.textContent = result.pocRecommendation.detail;

  // KPI strip
  els.kpiTotalFriction.textContent = formatMoney(result.metrics.totalAnnualFrictionCost, cur);
  els.kpiPayrollShare.textContent = `占年总薪酬 ${result.metrics.payrollSharePct}%（精确估值 ${formatExactMoney(result.metrics.totalAnnualFrictionCost, cur)}）`;

  els.kpiLostFte.textContent = `${result.metrics.equivalentHeadcountLost} 人/年`;
  els.kpiLostHours.textContent = `年损耗约 ${result.metrics.totalLostHoursAnnual.toLocaleString('en-US')} 小时等待与返工工时`;

  els.kpi90dRange.textContent = `${formatMoney(result.projection90Day.conservativeAnnualSavings, cur)} ~ ${formatMoney(result.projection90Day.targetAnnualSavings, cur)}`;
  els.kpi90dSub.textContent = `排队论估算压降 ${result.projection90Day.conservativeReductionPct}%–${result.projection90Day.targetReductionPct}%（非保证承诺）`;

  els.kpiSpanIndex.textContent = `${result.spanOfControl.currentRatioLabel} → ${result.spanOfControl.projectedRatioLabel}`;
  els.kpiHealthGrade.textContent = `当前拥堵评级：${result.metrics.healthGrade}`;

  // Copilot Paradox card
  els.paradoxCard.classList.toggle('paradox-card-active', result.copilotParadox.triggered);
  els.paradoxBadge.textContent = result.copilotParadox.triggered
    ? '已触发悖论预警（审批队列 +22%）'
    : '结构性诊断说明';
  els.paradoxBadge.className = result.copilotParadox.triggered
    ? 'badge badge-danger'
    : 'badge badge-accent';
  els.paradoxTitle.textContent = result.copilotParadox.headline;
  els.paradoxBody.textContent = result.copilotParadox.explanation;

  // Table, SVG, Disclaimer, Exports
  renderBucketsTable(result);
  renderSvgSafely(els.svgStage, latestSvg);
  els.methodologyDisclaimer.textContent = result.projection90Day.methodologyDisclaimer;
  els.codeExportMd.textContent = latestMd;
  els.codeExportJson.textContent = latestJson;
}

function setExportTab(tab) {
  activeExportTab = tab;
  const isMd = tab === 'md';
  els.tabExportMd.classList.toggle('tab-btn-active', isMd);
  els.tabExportJson.classList.toggle('tab-btn-active', !isMd);
  els.panelExportMd.classList.toggle('is-hidden', !isMd);
  els.panelExportJson.classList.toggle('is-hidden', isMd);
}

function bindPairedRange(rangeEl, inputEl) {
  rangeEl.addEventListener('input', () => {
    inputEl.value = rangeEl.value;
    recomputeAndRender();
  });
  inputEl.addEventListener('input', () => {
    rangeEl.value = inputEl.value;
    recomputeAndRender();
  });
}

// Event bindings
for (const [presetId, btn] of Object.entries(PRESET_BTNS)) {
  btn.addEventListener('click', () => {
    applyPreset(presetId);
    els.statusLine.textContent = `已切换行业原型：${WAIT_COST_PRESETS[presetId].name}`;
  });
}

els.presetSelect.addEventListener('change', () => {
  applyPreset(els.presetSelect.value);
});

bindPairedRange(els.rangeHeadcount, els.inputHeadcount);
bindPairedRange(els.rangeHandoffs, els.inputHandoffs);
bindPairedRange(els.rangeLayers, els.inputLayers);
bindPairedRange(els.rangeChasing, els.inputChasing);
els.inputMonthlyCost.addEventListener('input', recomputeAndRender);

els.btnCurrencyCny.addEventListener('click', () => {
  if (currentCurrency !== 'CNY') {
    const prevUsd = Number(els.inputMonthlyCost.value) || 2600;
    currentCurrency = 'CNY';
    els.inputMonthlyCost.value = String(Math.round((prevUsd * 7.0) / 500) * 500);
    syncCurrencyButtons();
    recomputeAndRender();
  }
});

els.btnCurrencyUsd.addEventListener('click', () => {
  if (currentCurrency !== 'USD') {
    const prevCny = Number(els.inputMonthlyCost.value) || 18000;
    currentCurrency = 'USD';
    els.inputMonthlyCost.value = String(Math.max(500, Math.round(prevCny / 7.0 / 100) * 100));
    syncCurrencyButtons();
    recomputeAndRender();
  }
});

for (const radio of [els.aiModeOa, els.aiModeCopilot, els.aiModeScripts]) {
  radio.addEventListener('change', recomputeAndRender);
}

els.tabExportMd.addEventListener('click', () => setExportTab('md'));
els.tabExportJson.addEventListener('click', () => setExportTab('json'));

els.btnCopyExport.addEventListener('click', () => {
  if (activeExportTab === 'md') {
    copyText(latestMd, '高管 Markdown 诊断报告');
  } else {
    copyText(latestJson, '结构化 JSON 诊断数据');
  }
});

els.btnDownloadSvg.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-org-wait-cost-${latestResult.input.presetId}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 760×340 矢量瓶颈诊断 SVG。';
});

els.btnDownloadMd.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-org-wait-cost-${latestResult.input.presetId}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载高管 Markdown 诊断报告。';
});

els.btnDownloadJson.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-org-wait-cost-${latestResult.input.presetId}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载结构化 JSON 诊断报告。';
});

els.btnPrintReport.addEventListener('click', () => {
  window.print();
});

// Initialize
syncCurrencyButtons();
setExportTab('md');
applyPreset('custom_furniture_chain');
