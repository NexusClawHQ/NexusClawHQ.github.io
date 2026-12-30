// NexusClaw Tool #28 UI Controller: Frontline Data Warehouse Actionization ROI Studio
// Strict-CSP safe: zero inline style mutations, zero raw HTML writes, safe DOMParser SVG mounting.

import {
  DW_ACTION_PRESETS,
  buildDwActionJson,
  renderDwActionSvg,
  simulateDwActionization,
} from './dw-action-core.mjs';

const PRESET_ZH = {
  medical_regional_dw: {
    label: '某医疗设备企业大区数仓（6 大区 · 指标偏移与医院商机）',
    note: '脱敏生产原型（对齐 FLG-24 Track D1）：多区域云数仓物理隔离下，将周报 Excel 转为大区限定 OBJ-53 行动简报，杜绝跨大区数据互看。',
  },
  chain_store_conversion: {
    label: '连锁门店转化异常（8 大区 · 门店转化与漏单挽回）',
    note: '脱敏生产原型（对齐 FLG-24 Track D3，某头部定制家居企业门店漏斗）：商业窗口仅 36 h，周报 BI 错失率超 85%，SoA 行动简报 1.4 h 内直达店长。',
  },
  dealer_inventory_alert: {
    label: '经销商库存预警（6 大区 · DMS 动销与缺货预警）',
    note: '对齐 FLG-24 Track D2（OBJ-51/54）：持续监测经销商 DMS 动销速率，在 42 h 缺货窗口内自动推送补货建议卡并保留大区政策特批给人类总监。',
  },
  multi_plant_margin: {
    label: '多工厂毛利偏差（4 区域 · BOM 成本与毛利偏差）',
    note: '对齐 FLG-24 Track D4（OBJ-52/55）：将跨工厂周度成本复盘转为实时异常定位与可回滚价格预警，释放 90%+ BI 分析师手工切片排队。',
  },
};

const els = {
  presetBtnMedical: document.getElementById('preset-btn-medical'),
  presetBtnStore: document.getElementById('preset-btn-store'),
  presetBtnDealer: document.getElementById('preset-btn-dealer'),
  presetBtnPlant: document.getElementById('preset-btn-plant'),
  selectPreset: document.getElementById('select-preset'),
  presetAnchorNote: document.getElementById('preset-anchor-note'),
  rangeSalesRegions: document.getElementById('range-sales-regions'),
  inputSalesRegions: document.getElementById('input-sales-regions'),
  valSalesRegions: document.getElementById('val-sales-regions'),
  rangeFrontlineReps: document.getElementById('range-frontline-reps'),
  inputFrontlineReps: document.getElementById('input-frontline-reps'),
  valFrontlineReps: document.getElementById('val-frontline-reps'),
  rangeMonthlySignals: document.getElementById('range-monthly-signals'),
  inputMonthlySignals: document.getElementById('input-monthly-signals'),
  valMonthlySignals: document.getElementById('val-monthly-signals'),
  rangeBiLag: document.getElementById('range-bi-lag'),
  inputBiLag: document.getElementById('input-bi-lag'),
  valBiLag: document.getElementById('val-bi-lag'),
  rangeWindowHours: document.getElementById('range-window-hours'),
  inputWindowHours: document.getElementById('input-window-hours'),
  valWindowHours: document.getElementById('val-window-hours'),
  smallTeamBanner: document.getElementById('small-team-banner'),
  riskCardTitle: document.getElementById('risk-card-title'),
  riskCardBody: document.getElementById('risk-card-body'),
  kpiActionLatency: document.getElementById('kpi-action-latency'),
  kpiActionCut: document.getElementById('kpi-action-cut'),
  kpiMissedDrop: document.getElementById('kpi-missed-drop'),
  kpiCapturedGain: document.getElementById('kpi-captured-gain'),
  kpiAdoptionLift: document.getElementById('kpi-adoption-lift'),
  kpiAnalystSaved: document.getElementById('kpi-analyst-saved'),
  kpiHotlSplit: document.getElementById('kpi-hotl-split'),
  kpiHumanCommercial: document.getElementById('kpi-human-commercial'),
  svgStage: document.getElementById('dw-action-svg-stage'),
  comparisonTbody: document.getElementById('dw-comparison-tbody'),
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
  statusLine: document.getElementById('tool28-status'),
};

const PRESET_BUTTONS = {
  medical_regional_dw: els.presetBtnMedical,
  chain_store_conversion: els.presetBtnStore,
  dealer_inventory_alert: els.presetBtnDealer,
  multi_plant_margin: els.presetBtnPlant,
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
    els.statusLine.textContent = `离线浏览器限制自动写入剪贴板，请直接从预览区复制${label}。`;
  }
}

function buildLocalizedMarkdown(res) {
  const bi = res.architectures.weeklyBi;
  const sql = res.architectures.unwiredTextToSql;
  const soa = res.architectures.nexusclawSoaDw;
  const pInfo = PRESET_ZH[res.input.presetId] || PRESET_ZH.medical_regional_dw;

  return [
    '# NexusClaw 一线数仓行动化 ROI 与区域隔离诊断简报（Tool #28 · FLG-24 伴侣）',
    '',
    `- **场景预设**：${pInfo.label}`,
    `- **输入参数**：销售大区 \`${res.input.salesRegions} 个\` · 一线人数 \`${res.input.frontlineReps} 人\` · 月度信号量 \`${res.input.monthlySignals} 条/月\` · 现行 BI 滞后 \`${res.input.currentBiLagDays} 天\` · 商业窗口期 \`${res.input.commercialWindowHours} h\``,
    '',
    '## 三架构对比推演（确定性合成基准模型估算，非商业收益承诺）',
    '',
    '| 数仓运营模式 | 行动均值耗时 | 错失商业窗口 | 一线采纳率 | BI 分析师月队列 | 跨大区越权风险 |',
    '|---|---:|---:|---:|---:|---:|',
    `| 每周手工 BI / Excel | ${bi.meanHours} h | ${bi.missedWindowPct}% | ${bi.adoptionPct}% | ${bi.analystMonthlyHours} h | ${bi.crossRegionLeakRiskPct}% |`,
    `| 裸连 Text-to-SQL 对话机器人 | ${sql.meanHours} h | ${sql.missedWindowPct}% | ${sql.adoptionPct}% | ${sql.analystMonthlyHours} h | **${sql.crossRegionLeakRiskPct}%（高越权风险）** |`,
    `| NexusClaw 多区域 SoA 简报 | ${soa.meanHours} h（较 BI -${soa.cutVsBiPct}%） | ${soa.missedWindowPct}% | ${soa.adoptionPct}% | ${soa.analystMonthlyHours} h（省 ${soa.analystHoursSavedPct}%） | **0.00%（100% 区域 RBAC）** |`,
    '',
    '## 关键治理洞察与人类商业判断保留区',
    '',
    `1. **裸连 Text-to-SQL 越权警示**：在 ${res.input.salesRegions} 个需隔离大区下，未绑定业务对象 RBAC 边界的 Text-to-SQL 存在约 \`${sql.crossRegionLeakRiskPct}%\` 跨区越权泄露风险（月均潜在越权暴露约 \`${sql.projectedMonthlyLeaks} 次\`，对齐 FLG-24 \`827/1,800 = 45.94%\`）。`,
    `2. **冷数仓变行动引擎**：NexusClaw 将月均 \`${res.irreducibleCommercialBoundary.monthlyHotlBriefs} 条\` 常规异常转化为带区域边界与预写回滚快照的一线行动简报，月均多挽回有效商业动作约 \`${soa.incrementalCapturedSignalsMonthly} 次\`，并释放 BI 分析师排队约 \`${soa.analystHoursSavedMonthly} h/月\`。`,
    `3. **不可替代商业判断边界（12.16%）**：月均 \`${res.irreducibleCommercialBoundary.monthlyHumanCommercialDecisions} 条\` 涉及战略底价、重点医院/大客户续签与渠道结构调整的信号，100% 路由大区总监拍板。`,
    '',
    '## FLG-24 确定性合成基准锚点（27,000 次仿真 + 1,800 次探针，seed 2026123024）',
    '- 每周手工 BI `115.16 h` 中位 / `112.54 h` 均值（`80.34%` 错窗，`23.88%` 采纳）vs 裸连 Text-to-SQL `44.50 h`（`39.56%` 错窗，`827/1,800 = 45.94%` 跨区泄露）vs NexusClaw 多区域 SoA `1.36 h` 中位 / `3.86 h` 均值（`-96.57%`，`1.03%` 错窗，`90.84%` 队列减负，`91.62%` 采纳，`1,800/1,800` `100%` 区域隔离，`86.72%` HOTL，`1,094` / `12.16%` 商业判断）。',
    '',
    '## 客观适用边界',
    '- 若一线团队少于 25 人或仅需 1–2 周报表 POC，推荐优先使用 **Dify / Coze / n8n** 配置轻量定时查询提醒。',
  ].join('\n');
}

function renderComparisonTable(res) {
  clearNode(els.comparisonTbody);
  const bi = res.architectures.weeklyBi;
  const sql = res.architectures.unwiredTextToSql;
  const soa = res.architectures.nexusclawSoaDw;

  const rows = [
    {
      name: '每周手工 BI / Excel',
      mean: `${bi.meanHours} h`,
      miss: `${bi.missedWindowPct}%`,
      adopt: `${bi.adoptionPct}%`,
      queue: `${bi.analystMonthlyHours} h/月`,
      leak: `${bi.crossRegionLeakRiskPct}%`,
      cls: '',
    },
    {
      name: '裸连 Text-to-SQL（未接行动层）',
      mean: `${sql.meanHours} h`,
      miss: `${sql.missedWindowPct}%`,
      adopt: `${sql.adoptionPct}%`,
      queue: `${sql.analystMonthlyHours} h/月`,
      leak: `${sql.crossRegionLeakRiskPct}%（月约 ${sql.projectedMonthlyLeaks} 次越权风险）`,
      cls: 'row-highlight-danger',
    },
    {
      name: 'NexusClaw 多区域 SoA 一线简报',
      mean: `${soa.meanHours} h（中位 ${soa.medianHours} h）`,
      miss: `${soa.missedWindowPct}%`,
      adopt: `${soa.adoptionPct}%`,
      queue: `${soa.analystMonthlyHours} h/月（省 ${soa.analystHoursSavedPct}%）`,
      leak: '0.00%（100% 大区 RBAC 隔离）',
      cls: 'row-highlight-emerald',
    },
  ];

  for (const r of rows) {
    const tr = document.createElement('tr');
    if (r.cls) tr.className = r.cls;
    [r.name, r.mean, r.miss, r.adopt, r.queue, r.leak].forEach((txt, idx) => {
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
  const preset = DW_ACTION_PRESETS[presetId] || DW_ACTION_PRESETS.medical_regional_dw;
  els.selectPreset.value = preset.id;
  els.rangeSalesRegions.value = String(preset.salesRegions);
  els.inputSalesRegions.value = String(preset.salesRegions);
  els.rangeFrontlineReps.value = String(preset.frontlineReps);
  els.inputFrontlineReps.value = String(preset.frontlineReps);
  els.rangeMonthlySignals.value = String(preset.monthlySignals);
  els.inputMonthlySignals.value = String(preset.monthlySignals);
  els.rangeBiLag.value = String(preset.currentBiLagDays);
  els.inputBiLag.value = String(preset.currentBiLagDays);
  els.rangeWindowHours.value = String(preset.commercialWindowHours);
  els.inputWindowHours.value = String(preset.commercialWindowHours);
  syncPresetButtons(preset.id);
  recomputeAndRender();
}

function readInput() {
  return {
    presetId: els.selectPreset.value,
    salesRegions: Number(els.inputSalesRegions.value),
    frontlineReps: Number(els.inputFrontlineReps.value),
    monthlySignals: Number(els.inputMonthlySignals.value),
    currentBiLagDays: Number(els.inputBiLag.value),
    commercialWindowHours: Number(els.inputWindowHours.value),
  };
}

function recomputeAndRender() {
  const res = simulateDwActionization(readInput());
  latestResult = res;
  latestSvg = renderDwActionSvg(res);
  latestMd = buildLocalizedMarkdown(res);
  latestJson = buildDwActionJson(res);

  const pInfo = PRESET_ZH[res.input.presetId] || PRESET_ZH.medical_regional_dw;
  els.presetAnchorNote.textContent = pInfo.note;

  els.valSalesRegions.textContent = `${res.input.salesRegions} 大区`;
  els.valFrontlineReps.textContent = `${res.input.frontlineReps} 人`;
  els.valMonthlySignals.textContent = `${res.input.monthlySignals} 条/月`;
  els.valBiLag.textContent = `${res.input.currentBiLagDays} 天`;
  els.valWindowHours.textContent = `${res.input.commercialWindowHours} h`;

  els.smallTeamBanner.classList.toggle('is-hidden', !res.flags.smallTeamBoundaryTriggered);

  const bi = res.architectures.weeklyBi;
  const sql = res.architectures.unwiredTextToSql;
  const soa = res.architectures.nexusclawSoaDw;

  els.riskCardTitle.textContent = `在 ${res.input.salesRegions} 个隔离大区下，裸连 Text-to-SQL 跨区越权风险达 ${sql.crossRegionLeakRiskPct}%（月均约 ${sql.projectedMonthlyLeaks} 次潜在越权暴露）`;
  els.riskCardBody.textContent = `在 FLG-24 基准 1,800 次对抗探针中，未绑定对象级 RBAC 的 Text-to-SQL 泄露 827 次（45.94%），且仍错失 39.56% 商业窗口；NexusClaw 在云数仓之上叠加多区域 SoA 业务对象与 RBAC 隔离底座，实现 1,800/1,800 零跨区泄露，并将一线行动耗时压至 ${soa.medianHours} h 中位 / ${soa.meanHours} h 均值。`;

  els.kpiActionLatency.textContent = `${bi.meanHours}h → ${soa.meanHours}h`;
  els.kpiActionCut.textContent = `较周报 BI 压缩 -${soa.cutVsBiPct}% · 较裸连 SQL 压缩 -${soa.cutVsSqlPct}%`;

  els.kpiMissedDrop.textContent = `${bi.missedWindowPct}% → ${soa.missedWindowPct}%`;
  els.kpiCapturedGain.textContent = `月均净增有效落单/挽回商业信号 +${soa.incrementalCapturedSignalsMonthly} 条`;

  els.kpiAdoptionLift.textContent = `${bi.adoptionPct}% → ${soa.adoptionPct}%`;
  els.kpiAnalystSaved.textContent = `释放 BI 分析师队列 ${soa.analystHoursSavedPct}%（约 ${soa.analystHoursSavedMonthly} h/月）`;

  els.kpiHotlSplit.textContent = `${res.irreducibleCommercialBoundary.hotlGreenLanePct}% / ${res.irreducibleCommercialBoundary.commercialJudgmentPct}%`;
  els.kpiHumanCommercial.textContent = `月均 ${res.irreducibleCommercialBoundary.monthlyHotlBriefs} 条自动简报 · ${res.irreducibleCommercialBoundary.monthlyHumanCommercialDecisions} 条交大区总监`;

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
    els.statusLine.textContent = `已切换数仓预设：${PRESET_ZH[id].label}`;
  });
}

els.selectPreset.addEventListener('change', () => applyPreset(els.selectPreset.value));
bindPair(els.rangeSalesRegions, els.inputSalesRegions);
bindPair(els.rangeFrontlineReps, els.inputFrontlineReps);
bindPair(els.rangeMonthlySignals, els.inputMonthlySignals);
bindPair(els.rangeBiLag, els.inputBiLag);
bindPair(els.rangeWindowHours, els.inputWindowHours);

els.tabExportMd.addEventListener('click', () => setTab('md'));
els.tabExportJson.addEventListener('click', () => setTab('json'));
els.btnCopyExport.addEventListener('click', () => {
  copyText(activeTab === 'md' ? latestMd : latestJson, activeTab === 'md' ? 'Markdown 数仓报告' : 'JSON 诊断数据');
});
els.btnDownloadSvg.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-dw-actionization-${latestResult.input.presetId}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 820×380 数仓行动化对比矢量图 SVG。';
});
els.btnDownloadMd.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-dw-actionization-${latestResult.input.presetId}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载 Markdown 数仓行动化报告。';
});
els.btnDownloadJson.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-dw-actionization-${latestResult.input.presetId}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载 JSON 数仓诊断数据。';
});
els.btnPrint.addEventListener('click', () => window.print());

setTab('md');
applyPreset('medical_regional_dw');
