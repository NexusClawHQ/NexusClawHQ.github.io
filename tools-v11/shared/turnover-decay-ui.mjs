// NexusClaw Tool #25 UI Controller: Turnover Knowledge Decay & Chat Evaporation Calculator
// Strict-CSP safe: zero inline style mutations, zero raw HTML writes, DOMParser SVG rendering.

import {
  TURNOVER_DECAY_PRESETS,
  buildTurnoverDecayJson,
  calculateTurnoverDecay,
  renderTurnoverDecaySvg,
} from './turnover-decay-core.mjs';

const PRESET_ZH = {
  flg23_overall_25pct: {
    label: 'FLG-23 综合基准（25% 年离职率 · 36 个月长周期）',
    note: '对齐合成可复现基准 FLG-23（4,800 客户周期，seed 2026123023）：IM 群聊 36 个月保真仅 21.69%（断档 46.11 h / 爬坡 61.70 d），传统 CRM 46.61%（年手工填表税 240.95 h/人），NexusClaw 72 对象主干保持 95.17%（爬坡 7.89 d = 快 7.82x，节省 217.48 h/人/年）。',
  },
  m1_custom_home_35pct: {
    label: 'M1 某头部定制家居企业（35% 门店流动 · 量尺/VR/售后长周期）',
    note: '对齐 FLG-23 M1 轨道 35% 高离职队列：导购与设计师轮替导致 IM 聊天记录 36 个月衰减至 14.74%，NexusClaw 业务对象主干保持 93.23%。',
  },
  m2_medical_region_25pct: {
    label: 'M2 某医疗设备企业大区（25% 轮岗 · 传统 CRM 填表负担重）',
    note: '对齐 FLG-23 M2 轨道 25% 队列：传统 CRM 每年吞噬 253.52 h/人手工录入却仍遗失 51.94% 沟通背景，对象主干降至 25.04 h/人且保真 95.48%。',
  },
  m3_industrial_service_15pct: {
    label: 'M3 工业设备长周期售后（15% 低离职队列 · 36 个月维保断层）',
    note: '对齐 FLG-23 M3 轨道 15% 低离职队列：即便年离职率仅 15%，36 个月跨岗叠加仍使 IM 聊天上下文跌至 28.54%，对象主干稳定在 96.68%。',
  },
  m4_b2b_saas_renewal_25pct: {
    label: 'M4 B2B 企业客户续费（25% 流动 · 24 个月续费与偏好留存）',
    note: '对齐 FLG-23 M4 轨道 25% 队列：消除客户经理交接后客户反复重新解释历史承诺（73.44% 降至 4.88%），并显式保留 10.40% 高管隐性关系人工温热移交。',
  },
  small_team_boundary: {
    label: '25 人以下扁平小团队（触发轻量工具客观边界提示）',
    note: '一线人数 <= 25 时自动提示优先使用 Dify / Coze / n8n 等轻量工作流工具，避免过早引入重型企业对象主干。',
  },
};

const els = {
  presetBtnOverall: document.getElementById('preset-btn-overall'),
  presetBtnM1: document.getElementById('preset-btn-m1'),
  presetBtnM2: document.getElementById('preset-btn-m2'),
  presetBtnM3: document.getElementById('preset-btn-m3'),
  presetBtnM4: document.getElementById('preset-btn-m4'),
  presetBtnSmall: document.getElementById('preset-btn-small'),
  presetSelect: document.getElementById('preset-select'),
  presetNote: document.getElementById('preset-anchor-note'),
  rangeFrontline: document.getElementById('range-frontline'),
  inputFrontline: document.getElementById('input-frontline'),
  valFrontline: document.getElementById('val-frontline'),
  rangeTurnover: document.getElementById('range-turnover'),
  inputTurnover: document.getElementById('input-turnover'),
  valTurnover: document.getElementById('val-turnover'),
  rangeMonths: document.getElementById('range-months'),
  inputMonths: document.getElementById('input-months'),
  valMonths: document.getElementById('val-months'),
  rangeDeal: document.getElementById('range-deal'),
  inputDeal: document.getElementById('input-deal'),
  valDeal: document.getElementById('val-deal'),
  toolImRadio: document.getElementById('tool-im-chat'),
  toolCrmRadio: document.getElementById('tool-legacy-crm'),
  pocBanner: document.getElementById('poc-boundary-banner'),
  kpiFidelityLift: document.getElementById('kpi-fidelity-lift'),
  kpiFidelitySub: document.getElementById('kpi-fidelity-sub'),
  kpiRampSpeedup: document.getElementById('kpi-ramp-speedup'),
  kpiRampSub: document.getElementById('kpi-ramp-sub'),
  kpiLoggingSaved: document.getElementById('kpi-logging-saved'),
  kpiLoggingSub: document.getElementById('kpi-logging-sub'),
  kpiLeakageSaved: document.getElementById('kpi-leakage-saved'),
  kpiLeakageSub: document.getElementById('kpi-leakage-sub'),
  tacitAccountsCount: document.getElementById('tacit-accounts-count'),
  tacitProtocolBody: document.getElementById('tacit-protocol-body'),
  archTbody: document.getElementById('memory-arch-tbody'),
  svgStage: document.getElementById('turnover-decay-svg-stage'),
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
  statusLine: document.getElementById('tool25-status'),
};

const PRESET_BTNS = {
  flg23_overall_25pct: els.presetBtnOverall,
  m1_custom_home_35pct: els.presetBtnM1,
  m2_medical_region_25pct: els.presetBtnM2,
  m3_industrial_service_15pct: els.presetBtnM3,
  m4_b2b_saas_renewal_25pct: els.presetBtnM4,
  small_team_boundary: els.presetBtnSmall,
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

function formatCnyWan(amount) {
  const n = Number(amount) || 0;
  if (n >= 100000000) return `¥${(n / 100000000).toFixed(2)} 亿`;
  if (n >= 10000) return `¥${(n / 10000).toFixed(1)} 万`;
  return `¥${Math.round(n).toLocaleString('en-US')}`;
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
  const a = res.architectures;
  const imp = res.impact;
  const pInfo = PRESET_ZH[res.input.presetId] || PRESET_ZH.flg23_overall_25pct;

  return [
    '# NexusClaw 董事会测算简报：离职断档与群聊知识蒸发损失（Tool #25）',
    '',
    `- **所选队列预设**：${pInfo.label}`,
    `- **输入参数**：一线人数 \`${res.input.frontlineHeadcount} 人\` · 年离职率 \`${res.input.annualTurnoverPct}%\` · 客户周期 \`${res.input.lifecycleMonths} 个月\` · 客单价 \`${formatCnyWan(res.input.avgDealValueCny)}\` · 当前记忆工具 \`${res.input.currentMemoryTool === 'legacy_crm' ? '传统 CRM 人工填报' : 'IM 微信/企微/飞书群聊 + 本地表格'}\``,
    '',
    '## 三种组织记忆架构对比（校准自 FLG-23 合成基准）',
    '',
    '| 组织记忆架构 | 周期末上下文保真度 | 单次离职断档耗时 | 新人爬坡天数 | 客户被迫重复解释率 | 人均年手工填报/翻找税 | 估算流失率 |',
    '|---|---:|---:|---:|---:|---:|---:|',
    `| IM 群聊与个人文件孤岛 | ${a.imChat.fidelityEndPct}% | ${a.imChat.stallHoursPerExit} h | ${a.imChat.rampDays} d | ${a.imChat.reexplainPct}% | ${a.imChat.manualHoursPerRepYr} h/人/年 | ${a.imChat.leakagePct}% |`,
    `| 传统 CRM 人工表单录入 | ${a.legacyCrm.fidelityEndPct}% | ${a.legacyCrm.stallHoursPerExit} h | ${a.legacyCrm.rampDays} d | ${a.legacyCrm.reexplainPct}% | ${a.legacyCrm.manualHoursPerRepYr} h/人/年 | ${a.legacyCrm.leakagePct}% |`,
    `| NexusClaw 72 业务对象主干 | ${a.nexusclawSpine.fidelityEndPct}% | ${a.nexusclawSpine.stallHoursPerExit} h | ${a.nexusclawSpine.rampDays} d | ${a.nexusclawSpine.reexplainPct}% | ${a.nexusclawSpine.manualHoursPerRepYr} h/人/年 | ${a.nexusclawSpine.leakagePct}% |`,
    '',
    '## 核心量化影响（合成模拟模型估算，非保证型商业承诺）',
    '',
    `- **年离职交接断档节省**：\`${imp.annualStallHoursSaved} h/年\`（预计年离职 \`${imp.annualExits}\` 人次）`,
    `- **新人接盘爬坡提速**：\`${imp.rampSpeedupFactor}x\`（每位新人缩短 \`${imp.rampDaysSavedPerHire} 天\`，全公司年省 \`${imp.totalAnnualRampDaysSaved} 人天\`）`,
    `- **手工录入/翻群隐性税释放**：人均 \`${imp.manualHoursSavedPerRepYr} h/年\`（全员 \`${imp.totalAnnualManualHoursSaved.toLocaleString('en-US')} h/年\`；较传统 CRM 省 \`${imp.crmTaxSavedPerRepYr} h/人/年\`）`,
    `- **估算运营流失压降**：\`-${imp.leakageReductionPct}%\`（模型估算可保护约 \`${formatCnyWan(imp.estimatedLeakageProtectedCny)}\` / 年）`,
    '',
    '## 诚实的隐性人际关系保留区（~10.40%）与适用边界',
    '',
    `- **强制人类温热交接区**：约 \`${res.tacitHumanReserve.reservePct}%\`（对应每年约 \`${res.tacitHumanReserve.tacitWarmHandoverAccountsAnnual}\` 个核心离职交接客户）属于高层信任、人情默契与复杂谈判隐性关系，必须执行 **100% 人类温热引荐**；72 对象主干负责首日无损交接事实档案，绝不宣称替代人类信任。`,
    '- **FLG-23 合成基准锚点（4,800 客户周期，seed 2026123023）**：IM 群聊 `21.69%`（断档 `46.11 h`，爬坡 `61.70 d`，重复解释 `73.44%`，流失 `14.82%`）vs 传统 CRM `46.61%`（填表税 `240.95 h/人/年`，爬坡 `42.46 d`）vs NexusClaw 72 对象主干 `95.17%`（断档 `3.18 h`，爬坡 `7.89 d = 7.82x`，较 CRM 省 `217.48 h/人/年`，流失 `-88.31%`，`499` / `10.40%` 隐性关系 `100%` 温热交接合规）。',
    '- **小团队客观边界**：一线少于 25 人或 1–2 周内部试点，推荐直接使用 **Dify / Coze / n8n**。',
  ].join('\n');
}

function renderArchTable(res) {
  clearNode(els.archTbody);
  const a = res.architectures;
  const rows = [
    {
      name: 'IM 微信/企微/飞书群聊孤岛',
      fid: `${a.imChat.fidelityEndPct}%`,
      stall: `${a.imChat.stallHoursPerExit} h/次`,
      ramp: `${a.imChat.rampDays} 天`,
      reex: `${a.imChat.reexplainPct}%`,
      tax: `${a.imChat.manualHoursPerRepYr} h/人/年`,
      leak: `${a.imChat.leakagePct}%`,
      cls: res.input.currentMemoryTool === 'im_chat' ? 'row-highlight-danger' : '',
    },
    {
      name: '传统 CRM 人工填报表单',
      fid: `${a.legacyCrm.fidelityEndPct}%`,
      stall: `${a.legacyCrm.stallHoursPerExit} h/次`,
      ramp: `${a.legacyCrm.rampDays} 天`,
      reex: `${a.legacyCrm.reexplainPct}%`,
      tax: `${a.legacyCrm.manualHoursPerRepYr} h/人/年`,
      leak: `${a.legacyCrm.leakagePct}%`,
      cls: res.input.currentMemoryTool === 'legacy_crm' ? 'row-highlight-danger' : '',
    },
    {
      name: 'NexusClaw 72 对象活体主干',
      fid: `${a.nexusclawSpine.fidelityEndPct}%`,
      stall: `${a.nexusclawSpine.stallHoursPerExit} h/次`,
      ramp: `${a.nexusclawSpine.rampDays} 天`,
      reex: `${a.nexusclawSpine.reexplainPct}%`,
      tax: `${a.nexusclawSpine.manualHoursPerRepYr} h/人/年`,
      leak: `${a.nexusclawSpine.leakagePct}%`,
      cls: 'row-highlight-teal',
    },
  ];

  for (const r of rows) {
    const tr = document.createElement('tr');
    if (r.cls) tr.className = r.cls;
    [r.name, r.fid, r.stall, r.ramp, r.reex, r.tax, r.leak].forEach((txt, idx) => {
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
    els.archTbody.appendChild(tr);
  }
}

function syncPresetButtons(presetId) {
  for (const [id, btn] of Object.entries(PRESET_BTNS)) {
    btn.classList.toggle('btn-active', id === presetId);
    btn.setAttribute('aria-pressed', id === presetId ? 'true' : 'false');
  }
}

function applyPreset(presetId) {
  const p = TURNOVER_DECAY_PRESETS[presetId] || TURNOVER_DECAY_PRESETS.flg23_overall_25pct;
  els.presetSelect.value = p.id;
  els.rangeFrontline.value = String(p.frontlineHeadcount);
  els.inputFrontline.value = String(p.frontlineHeadcount);
  els.rangeTurnover.value = String(p.annualTurnoverPct);
  els.inputTurnover.value = String(p.annualTurnoverPct);
  els.rangeMonths.value = String(p.lifecycleMonths);
  els.inputMonths.value = String(p.lifecycleMonths);
  els.rangeDeal.value = String(p.avgDealValueCny);
  els.inputDeal.value = String(p.avgDealValueCny);
  els.toolImRadio.checked = p.currentMemoryTool !== 'legacy_crm';
  els.toolCrmRadio.checked = p.currentMemoryTool === 'legacy_crm';
  syncPresetButtons(p.id);
  recomputeAndRender();
}

function readInput() {
  return {
    presetId: els.presetSelect.value,
    frontlineHeadcount: Number(els.inputFrontline.value),
    annualTurnoverPct: Number(els.inputTurnover.value),
    lifecycleMonths: Number(els.inputMonths.value),
    avgDealValueCny: Number(els.inputDeal.value),
    currentMemoryTool: els.toolCrmRadio.checked ? 'legacy_crm' : 'im_chat',
  };
}

function recomputeAndRender() {
  const res = calculateTurnoverDecay(readInput());
  latestResult = res;
  latestSvg = renderTurnoverDecaySvg(res);
  latestMd = buildLocalizedMarkdown(res);
  latestJson = buildTurnoverDecayJson(res);

  const pInfo = PRESET_ZH[res.input.presetId] || PRESET_ZH.flg23_overall_25pct;
  els.presetNote.textContent = pInfo.note;

  els.valFrontline.textContent = `${res.input.frontlineHeadcount} 人`;
  els.valTurnover.textContent = `${res.input.annualTurnoverPct}%`;
  els.valMonths.textContent = `${res.input.lifecycleMonths} 个月`;
  els.valDeal.textContent = formatCnyWan(res.input.avgDealValueCny);

  els.pocBanner.classList.toggle('is-hidden', !res.flags.smallTeamBoundaryTriggered);

  const imp = res.impact;
  const spine = res.architectures.nexusclawSpine;
  const baseArch =
    res.input.currentMemoryTool === 'legacy_crm'
      ? res.architectures.legacyCrm
      : res.architectures.imChat;

  els.kpiFidelityLift.textContent = `${baseArch.fidelityEndPct}% → ${spine.fidelityEndPct}%`;
  els.kpiFidelitySub.textContent = `${res.input.lifecycleMonths} 个月周期末上下文保真净升 +${imp.fidelityGainPctPoints} 百分点`;

  els.kpiRampSpeedup.textContent = `${imp.rampSpeedupFactor}x 提速`;
  els.kpiRampSub.textContent = `新人爬坡 ${baseArch.rampDays} 天 → ${spine.rampDays} 天（单次交接断档 ${baseArch.stallHoursPerExit} h → ${spine.stallHoursPerExit} h）`;

  els.kpiLoggingSaved.textContent = `${imp.manualHoursSavedPerRepYr} h/人/年`;
  els.kpiLoggingSub.textContent = `全员年释放 ${imp.totalAnnualManualHoursSaved.toLocaleString('en-US')} h · 较传统 CRM 省 ${imp.crmTaxSavedPerRepYr} h/人/年`;

  els.kpiLeakageSaved.textContent = `-${imp.leakageReductionPct}% 流失`;
  els.kpiLeakageSub.textContent = `模型估算保护 ${formatCnyWan(imp.estimatedLeakageProtectedCny)}/年（合成模拟估值）`;

  els.tacitAccountsCount.textContent = `每年约 ${res.tacitHumanReserve.tacitWarmHandoverAccountsAnnual} 个核心客户（占总盘 ${res.tacitHumanReserve.reservePct}%）`;
  els.tacitProtocolBody.textContent = `对齐 FLG-23 基准（499 / 4,800 = 10.40%）：涉及高管私人信任、复杂政商/大客户默契与情绪敏感谈判的账户，绝不能由 AI 静默接管。NexusClaw 在离职/轮岗第 1 天为接任者生成零遗漏的 72 对象结构化履历档案，并强制触发 100% 人类主管+离任骨干联合温热引荐流程。`;

  renderArchTable(res);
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

for (const [id, btn] of Object.entries(PRESET_BTNS)) {
  btn.addEventListener('click', () => {
    applyPreset(id);
    els.statusLine.textContent = `已切换队列预设：${PRESET_ZH[id].label}`;
  });
}

els.presetSelect.addEventListener('change', () => applyPreset(els.presetSelect.value));
bindPair(els.rangeFrontline, els.inputFrontline);
bindPair(els.rangeTurnover, els.inputTurnover);
bindPair(els.rangeMonths, els.inputMonths);
bindPair(els.rangeDeal, els.inputDeal);
els.toolImRadio.addEventListener('change', recomputeAndRender);
els.toolCrmRadio.addEventListener('change', recomputeAndRender);

els.tabExportMd.addEventListener('click', () => setTab('md'));
els.tabExportJson.addEventListener('click', () => setTab('json'));
els.btnCopyExport.addEventListener('click', () => {
  copyText(activeTab === 'md' ? latestMd : latestJson, activeTab === 'md' ? 'Markdown 断档测算简报' : 'JSON 测算数据');
});
els.btnDownloadSvg.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-turnover-decay-${latestResult.input.presetId}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 820×380 36个月记忆衰减曲线 SVG。';
});
els.btnDownloadMd.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-turnover-decay-${latestResult.input.presetId}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载高管 Markdown 测算简报。';
});
els.btnDownloadJson.addEventListener('click', () => {
  if (!latestResult) return;
  downloadFile(`nexusclaw-turnover-decay-${latestResult.input.presetId}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载结构化 JSON 测算报告。';
});
els.btnPrint.addEventListener('click', () => window.print());

setTab('md');
applyPreset('flg23_overall_25pct');
