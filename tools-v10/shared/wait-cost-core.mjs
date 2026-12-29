// NexusClaw Tool #21: Enterprise Organizational Wait-Cost & Efficiency Friction Calculator Core
// Pure zero-dependency ESM. Queueing-theory diagnostic model (estimates only, no guaranteed promises).

export const WAIT_COST_PRESETS = {
  custom_furniture_chain: {
    id: 'custom_furniture_chain',
    name: '定制家居连锁（导购→设计→交付→售后）',
    shortName: '定制家居连锁 · 280人',
    referenceNote: '基于某头部定制家居企业脱敏多门店与工厂协同原型',
    headcount: 280,
    handoffs: 6,
    approvalLayers: 4,
    weeklyChasingHours: 8.5,
    monthlyCostCny: 18000,
    monthlyCostUsd: 2600,
    aiMode: 'personal_copilot_silo',
  },
  medical_device_regions: {
    id: 'medical_device_regions',
    name: '多区域医疗设备销售与数仓协同',
    shortName: '医疗设备多区域 · 180人',
    referenceNote: '基于某医疗设备企业脱敏大区销售与总部数仓协同原型',
    headcount: 180,
    handoffs: 4,
    approvalLayers: 3,
    weeklyChasingHours: 7.5,
    monthlyCostCny: 24000,
    monthlyCostUsd: 3400,
    aiMode: 'none_oa_chat',
  },
  b2b_manufacturing_quote: {
    id: 'b2b_manufacturing_quote',
    name: 'B2B 制造业非标报价→合同→排产交付',
    shortName: 'B2B 非标制造 · 450人',
    referenceNote: '典型离散制造非标工程报价、法务审批与排产交付长链条原型',
    headcount: 450,
    handoffs: 7,
    approvalLayers: 5,
    weeklyChasingHours: 10.0,
    monthlyCostCny: 20000,
    monthlyCostUsd: 2900,
    aiMode: 'partial_workflow_scripts',
  },
  small_team_poc: {
    id: 'small_team_poc',
    name: '25 人以下初创 / 轻量试点团队',
    shortName: '初创/轻量试点 · 18人',
    referenceNote: '扁平组织或 1–2 周内部概念验证（POC）轻量试点原型',
    headcount: 18,
    handoffs: 2,
    approvalLayers: 1,
    weeklyChasingHours: 3.5,
    monthlyCostCny: 22000,
    monthlyCostUsd: 3100,
    aiMode: 'personal_copilot_silo',
  },
};

export const AI_USAGE_MODES = {
  none_oa_chat: {
    id: 'none_oa_chat',
    label: '传统 OA + 微信/企微群人工接力',
    shortLabel: '传统 OA + 群聊',
    handoffMult: 1.0,
    approvalMult: 1.0,
    reportingMult: 1.0,
    turnoverMult: 1.0,
    spanPenalty: 0,
  },
  personal_copilot_silo: {
    id: 'personal_copilot_silo',
    label: '个人 Copilot / 独立对话框孤岛使用',
    shortLabel: '个人 Copilot 孤岛',
    handoffMult: 1.14,
    approvalMult: 1.22,
    reportingMult: 0.92,
    turnoverMult: 0.98,
    spanPenalty: 0.65,
  },
  partial_workflow_scripts: {
    id: 'partial_workflow_scripts',
    label: '局部轻量工作流脚本（未建业务对象底座）',
    shortLabel: '局部工作流脚本',
    handoffMult: 0.87,
    approvalMult: 0.9,
    reportingMult: 0.82,
    turnoverMult: 0.88,
    spanPenalty: -0.25,
  },
};

export const HONEST_POC_BANNER_HEADLINE =
  '无需上重型组织操作系统，建议直接用 Dify / Coze / n8n 轻量提效';

export const METHODOLOGY_DISCLAIMER =
  '模型估算声明：以上 90 天人效释放区间基于排队论（Little’s Law 与多级串行审批队列拥堵近似）估算，仅作高管诊断参考，并非保证型收益承诺；实际效果取决于业务对象底座梳理完整度与跨部门执行配合。';

function clamp(val, min, max, fallback) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

export function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function formatMoney(amount, currency = 'CNY') {
  const safe = Math.round(Number(amount) || 0);
  if (currency === 'USD') {
    if (safe >= 1000000) {
      return `$${(safe / 1000000).toFixed(2)}M`;
    }
    return `$${safe.toLocaleString('en-US')}`;
  }
  if (safe >= 10000) {
    const wan = safe / 10000;
    return `¥${wan >= 100 ? wan.toFixed(1) : wan.toFixed(2)} 万`;
  }
  return `¥${safe.toLocaleString('en-US')}`;
}

export function formatExactMoney(amount, currency = 'CNY') {
  const safe = Math.round(Number(amount) || 0);
  const symbol = currency === 'USD' ? '$' : '¥';
  return `${symbol}${safe.toLocaleString('en-US')}`;
}

export function calculateWaitCost(rawInput = {}) {
  const presetId =
    rawInput.presetId && WAIT_COST_PRESETS[rawInput.presetId]
      ? rawInput.presetId
      : 'custom_furniture_chain';
  const preset = WAIT_COST_PRESETS[presetId];

  const currency = rawInput.currency === 'USD' ? 'USD' : 'CNY';
  const defaultMonthly = currency === 'USD' ? preset.monthlyCostUsd : preset.monthlyCostCny;
  const maxMonthly = currency === 'USD' ? 60000 : 350000;
  const minMonthly = currency === 'USD' ? 400 : 2500;

  const headcount = Math.round(clamp(rawInput.headcount, 10, 5000, preset.headcount));
  const handoffs = Math.round(clamp(rawInput.handoffs, 1, 12, preset.handoffs));
  const approvalLayers = Math.round(clamp(rawInput.approvalLayers, 1, 6, preset.approvalLayers));
  const weeklyChasingHours = Number(
    clamp(rawInput.weeklyChasingHours, 1, 25, preset.weeklyChasingHours).toFixed(1)
  );
  const monthlyCostPerPerson = Math.round(
    clamp(rawInput.monthlyCostPerPerson, minMonthly, maxMonthly, defaultMonthly)
  );
  const aiModeId =
    rawInput.aiMode && AI_USAGE_MODES[rawInput.aiMode] ? rawInput.aiMode : preset.aiMode;
  const aiMode = AI_USAGE_MODES[aiModeId];

  const annualPayroll = headcount * monthlyCostPerPerson * 12;
  const hourlyCost = monthlyCostPerPerson / 174;
  const workWeeks = 50;

  // Bucket 1: Cross-dept handoff waiting & rework friction
  const baseHandoffHoursPerWeek = Math.min(
    10.5,
    handoffs * 0.42 + Math.pow(Math.max(0, handoffs - 2), 1.18) * 0.14
  );
  const handoffHoursAnnual = headcount * baseHandoffHoursPerWeek * workWeeks * aiMode.handoffMult;
  const handoffCost = Math.round(handoffHoursAnnual * hourlyCost);

  // Bucket 2: Multi-layer approval queue congestion (Kingman nonlinear queue buildup)
  const baseApprovalHoursPerWeek = Math.min(
    9.0,
    Math.pow(approvalLayers, 1.32) * 0.44 * (1 + handoffs * 0.03)
  );
  const approvalHoursAnnual = headcount * baseApprovalHoursPerWeek * workWeeks * aiMode.approvalMult;
  const approvalCost = Math.round(approvalHoursAnnual * hourlyCost);

  // Bucket 3: Manual data pulling, weekly reporting & alignment meetings
  // Weighted by 0.72 to avoid double counting handoff/approval overhead already isolated above.
  const reportingHoursAnnual =
    headcount * weeklyChasingHours * workWeeks * 0.72 * aiMode.reportingMult;
  const reportingCost = Math.round(reportingHoursAnnual * hourlyCost);

  // Bucket 4: Staff turnover & chat-window context discontinuity
  const turnoverRate = headcount <= 25 ? 0.09 : 0.14;
  const lostContextWeeksPerRole = Math.min(8.5, 2.4 + handoffs * 0.45);
  const teammateReworkFactor = 1.55;
  const turnoverHoursAnnual =
    headcount *
    turnoverRate *
    (lostContextWeeksPerRole * 40) *
    teammateReworkFactor *
    aiMode.turnoverMult;
  const turnoverCost = Math.round(turnoverHoursAnnual * hourlyCost);

  const totalAnnualFrictionCost = handoffCost + approvalCost + reportingCost + turnoverCost;
  const totalLostHoursAnnual = Math.round(
    handoffHoursAnnual + approvalHoursAnnual + reportingHoursAnnual + turnoverHoursAnnual
  );
  const payrollSharePct = Number(((totalAnnualFrictionCost / annualPayroll) * 100).toFixed(1));
  const equivalentHeadcountLost = Number((totalLostHoursAnnual / 2000).toFixed(1));

  const buckets = [
    {
      id: 'handoffWaitRework',
      code: '①',
      label: '跨岗位交接等待与返工损耗',
      shortLabel: '① 跨岗交接等待与返工',
      annualCost: handoffCost,
      annualHours: Math.round(handoffHoursAnnual),
      sharePct: Number(((handoffCost / totalAnnualFrictionCost) * 100).toFixed(1)),
      color: '#be123c',
      driverSummary: `${handoffs} 跳跨岗接力 × 信息二次转译与返工确认`,
    },
    {
      id: 'approvalQueueCongestion',
      code: '②',
      label: '层层审批队列拥堵成本',
      shortLabel: '② 层层审批队列拥堵',
      annualCost: approvalCost,
      annualHours: Math.round(approvalHoursAnnual),
      sharePct: Number(((approvalCost / totalAnnualFrictionCost) * 100).toFixed(1)),
      color: '#b45309',
      driverSummary: `${approvalLayers} 级串行审批 × 队列非线性排队放大`,
    },
    {
      id: 'manualReportingAlignment',
      code: '③',
      label: '人工拉数 / 拼周报 / 反复开会对齐成本',
      shortLabel: '③ 拉数/周报/对齐会议',
      annualCost: reportingCost,
      annualHours: Math.round(reportingHoursAnnual),
      sharePct: Number(((reportingCost / totalAnnualFrictionCost) * 100).toFixed(1)),
      color: '#1e3a5f',
      driverSummary: `人均 ${weeklyChasingHours} h/周 催办、拉数与状态同步`,
    },
    {
      id: 'turnoverKnowledgeLoss',
      code: '④',
      label: '人员流动与聊天框知识断层成本',
      shortLabel: '④ 流动与聊天框知识断层',
      annualCost: turnoverCost,
      annualHours: Math.round(turnoverHoursAnnual),
      sharePct: Number(((turnoverCost / totalAnnualFrictionCost) * 100).toFixed(1)),
      color: '#0f766e',
      driverSummary: `年化 ${(turnoverRate * 100).toFixed(0)}% 轮岗/流失 × 无结构化业务档案重建`,
    },
  ];

  // Honest POC / Small-team boundary trigger
  const pocLightweightRecommended = presetId === 'small_team_poc' || headcount <= 25;
  const pocRecommendation = {
    triggered: pocLightweightRecommended,
    headline: HONEST_POC_BANNER_HEADLINE,
    detail: pocLightweightRecommended
      ? `当前测算团队为 ${headcount} 人（${handoffs} 跳接力 / ${approvalLayers} 级审批），组织沟通半径较短。此规模或 1–2 周内部概念试点阶段引入重型组织级业务底座投入产出比偏低，建议直接采用 Dify / Coze / n8n 快速打通高频单点流程。`
      : `当前组织规模（${headcount} 人、${handoffs} 跳跨岗、${approvalLayers} 级审批）已出现明显跨部门排队拥堵；若仅做 1–2 周局部 POC 验证仍可用 Dify / Coze / n8n，但跨岗生产流转需引入统一业务对象底座。`,
  };

  // Copilot Paradox Diagnostic
  const copilotParadoxTriggered = aiModeId === 'personal_copilot_silo';
  const copilotParadox = {
    triggered: copilotParadoxTriggered,
    localDraftReductionPct: 45,
    approvalQueueInflationPct: copilotParadoxTriggered ? 22 : 0,
    handoffVerificationDragPct: copilotParadoxTriggered ? 14 : 0,
    headline: copilotParadoxTriggered
      ? '已触发「个人 Copilot 提速悖论」：个人起草提速 -45%，但审批队列反涨 +22%'
      : aiModeId === 'none_oa_chat'
        ? '当前为「传统 OA + 群聊人盯人」模式：瓶颈集中在人工催办与串行审批队列'
        : '当前为「局部脚本自动化」模式：缓解了单点通知，但缺乏跨岗共享业务对象底座',
    explanation: copilotParadoxTriggered
      ? '员工各自在独立聊天窗口用 AI 写方案、写报价与纪要，单人主动起草耗时下降约 45%；但由于产出未沉淀进统一的结构化业务对象底座、口径不统一且缺乏自动规则预审，大量未经校验的草稿直接涌入上游主管与跨部门交接队列，导致审批拥堵反涨 +22%、跨岗核对返工上升 +14%。'
      : aiModeId === 'none_oa_chat'
        ? '若下一步仅采购个人 Copilot 账号而不建立统一业务对象与规则分流机制，极易先出现「个人写得更快、主管审得更堵」的局部提速悖论。'
        : '现有轻量工作流脚本已减少约 13%–18% 的人工拉数与交接损耗，但在人员离职交接、多级例外审批与跨系统口径一致上仍存在结构性断层。',
  };

  // 90-Day Queueing-Theory Model Estimate Envelope (NOT guaranteed promise)
  const complexityBonus = Math.min(0.08, (handoffs - 2) * 0.008 + (approvalLayers - 1) * 0.01);
  const conservativeReductionRate = pocLightweightRecommended
    ? 0.18
    : Number(clamp(0.24 + complexityBonus * 0.55, 0.22, 0.3, 0.26).toFixed(2));
  const targetReductionRate = pocLightweightRecommended
    ? 0.28
    : Number(clamp(0.38 + complexityBonus, 0.36, 0.48, 0.42).toFixed(2));

  const conservativeAnnualSavings = Math.round(totalAnnualFrictionCost * conservativeReductionRate);
  const targetAnnualSavings = Math.round(totalAnnualFrictionCost * targetReductionRate);
  const conservativeQuarterSavings = Math.round(conservativeAnnualSavings / 4);
  const targetQuarterSavings = Math.round(targetAnnualSavings / 4);

  // Manager Span-of-Control Index
  const currentSpan = Number(
    clamp(
      11.8 - approvalLayers * 0.88 - handoffs * 0.29 - aiMode.spanPenalty,
      3.5,
      14.5,
      6.5
    ).toFixed(1)
  );
  const projectedSpan = Number(
    clamp(currentSpan * (1 + targetReductionRate * 0.92), currentSpan + 0.8, 16.5, 10.2).toFixed(1)
  );

  let healthGrade = '中度摩擦瓶颈';
  if (pocLightweightRecommended) {
    healthGrade = '轻量敏捷（建议轻量工具）';
  } else if (payrollSharePct >= 28 || approvalLayers >= 4 || handoffs >= 6) {
    healthGrade = '高拥堵警戒';
  }

  return {
    schemaVersion: 'nexusclaw.org-wait-cost.v1',
    input: {
      presetId,
      presetName: preset.name,
      referenceNote: preset.referenceNote,
      headcount,
      handoffs,
      approvalLayers,
      weeklyChasingHours,
      monthlyCostPerPerson,
      currency,
      aiMode: aiModeId,
      aiModeLabel: aiMode.label,
    },
    metrics: {
      annualPayroll,
      hourlyCost: Number(hourlyCost.toFixed(2)),
      totalAnnualFrictionCost,
      totalLostHoursAnnual,
      payrollSharePct,
      equivalentHeadcountLost,
      healthGrade,
    },
    buckets,
    pocRecommendation,
    copilotParadox,
    projection90Day: {
      isModelEstimateOnly: true,
      conservativeReductionPct: Math.round(conservativeReductionRate * 100),
      targetReductionPct: Math.round(targetReductionRate * 100),
      conservativeAnnualSavings,
      targetAnnualSavings,
      conservativeQuarterSavings,
      targetQuarterSavings,
      methodologyDisclaimer: METHODOLOGY_DISCLAIMER,
    },
    spanOfControl: {
      currentEffectiveSpan: currentSpan,
      projectedEffectiveSpan: projectedSpan,
      currentRatioLabel: `1 : ${currentSpan}`,
      projectedRatioLabel: `1 : ${projectedSpan}`,
      gainPct: Math.round(((projectedSpan - currentSpan) / currentSpan) * 100),
    },
  };
}

export function renderWaitCostSvg(result) {
  const { input, metrics, buckets, pocRecommendation, copilotParadox, projection90Day, spanOfControl } =
    result;
  const cur = input.currency;
  const maxCost = Math.max(...buckets.map((b) => b.annualCost), 1);

  const barLines = buckets
    .map((b, idx) => {
      const y = 78 + idx * 36;
      const barWidth = Math.max(24, Math.round((b.annualCost / maxCost) * 320));
      const moneyStr = formatMoney(b.annualCost, cur);
      return [
        `  <text x="24" y="${y + 15}" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#1e293b">${escapeXml(b.shortLabel)}</text>`,
        `  <rect x="208" y="${y + 2}" width="320" height="18" rx="4" fill="#efede8" />`,
        `  <rect x="208" y="${y + 2}" width="${barWidth}" height="18" rx="4" fill="${b.color}" />`,
        `  <text x="538" y="${y + 15}" font-family="ui-monospace, Menlo, monospace" font-size="12" font-weight="700" fill="#0f172a">${escapeXml(moneyStr)} (${b.sharePct}%)</text>`,
      ].join('\n');
    })
    .join('\n');

  const leftCardBg = pocRecommendation.triggered
    ? '#fffbeb'
    : copilotParadox.triggered
      ? '#fff1f2'
      : '#eef3f9';
  const leftCardStroke = pocRecommendation.triggered
    ? '#b45309'
    : copilotParadox.triggered
      ? '#be123c'
      : '#1e3a5f';
  const leftCardTitle = pocRecommendation.triggered
    ? '诚实适用边界：建议轻量工具'
    : copilotParadox.triggered
      ? '个人 Copilot 提速悖论预警'
      : '组织流转形态诊断';
  const leftLine1 = pocRecommendation.triggered
    ? '无需上重型组织操作系统，建议直接用'
    : copilotParadox.triggered
      ? '单人起草 -45% 耗时 vs 审批队列 +22% 拥堵'
      : `当前模式：${input.aiModeLabel.slice(0, 18)}`;
  const leftLine2 = pocRecommendation.triggered
    ? 'Dify / Coze / n8n 轻量提效（团队 <= 25 人）'
    : copilotParadox.triggered
      ? '未沉淀至业务对象底座，跨岗核对返工 +14%'
      : `年损耗工时约 ${metrics.totalLostHoursAnnual.toLocaleString('en-US')} h（折合 ${metrics.equivalentHeadcountLost} 人/年）`;

  const totalStr = formatMoney(metrics.totalAnnualFrictionCost, cur);
  const saveRangeStr = `${formatMoney(projection90Day.conservativeAnnualSavings, cur)} ~ ${formatMoney(projection90Day.targetAnnualSavings, cur)}`;

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 340" role="img" aria-label="企业组织等待成本与人效损耗诊断图">',
    '  <rect x="0" y="0" width="760" height="340" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />',
    '  <rect x="0" y="0" width="760" height="58" rx="10" fill="#1e3a5f" />',
    '  <rect x="0" y="48" width="760" height="10" fill="#1e3a5f" />',
    `  <text x="24" y="26" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="15" font-weight="700" fill="#ffffff">NexusClaw 组织等待成本与人效损耗诊断 · ${escapeXml(input.presetName.slice(0, 22))}</text>`,
    `  <text x="24" y="46" font-family="ui-monospace, Menlo, monospace" font-size="11" fill="#cbd5e1">规模 ${input.headcount} 人 | ${input.handoffs} 跳跨岗接力 | ${input.approvalLayers} 级审批 | 占年薪酬 ${metrics.payrollSharePct}%</text>`,
    '  <rect x="572" y="11" width="166" height="36" rx="6" fill="#0f766e" />',
    `  <text x="655" y="26" text-anchor="middle" font-family="PingFang SC, sans-serif" font-size="10" fill="#ccfbf1">年隐性组织摩擦总成本</text>`,
    `  <text x="655" y="42" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="13" font-weight="700" fill="#ffffff">${escapeXml(totalStr)}</text>`,
    barLines,
    `  <rect x="24" y="232" width="346" height="82" rx="8" fill="${leftCardBg}" stroke="${leftCardStroke}" stroke-width="1.5" />`,
    `  <text x="38" y="254" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="${leftCardStroke}">${escapeXml(leftCardTitle)}</text>`,
    `  <text x="38" y="276" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="11" fill="#1e293b">${escapeXml(leftLine1)}</text>`,
    `  <text x="38" y="296" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="11" fill="#475569">${escapeXml(leftLine2)}</text>`,
    '  <rect x="386" y="232" width="350" height="82" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.5" />',
    '  <text x="400" y="254" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0f766e">90 天排队论模型估算区间（非保证承诺）</text>',
    `  <text x="400" y="276" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700" fill="#0f172a">年化释放估值：${escapeXml(saveRangeStr)} (${projection90Day.conservativeReductionPct}%~${projection90Day.targetReductionPct}%)</text>`,
    `  <text x="400" y="296" font-family="ui-monospace, Menlo, monospace" font-size="11" fill="#334155">管理跨度指数：${escapeXml(spanOfControl.currentRatioLabel)} -&gt; ${escapeXml(spanOfControl.projectedRatioLabel)} (+${spanOfControl.gainPct}%)</text>`,
    '  <text x="24" y="330" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="10" fill="#64748b">注：本图基于排队论与组织交接拥堵模型本地离线测算，不上传任何企业数据，亦不构成保证型收益承诺。</text>',
    '</svg>',
  ].join('\n');
}

export function buildWaitCostMarkdown(result) {
  const { input, metrics, buckets, pocRecommendation, copilotParadox, projection90Day, spanOfControl } =
    result;
  const cur = input.currency;

  const lines = [
    '# 企业组织等待成本与人效损耗高管诊断报告（NexusClaw Tool #21）',
    '',
    `> **适用边界声明**：${pocRecommendation.triggered ? `${pocRecommendation.headline}。` : ''}若团队规模低于 25 人或仅做 1–2 周局部 POC，优先采用 **Dify / Coze / n8n** 等轻量编排工具更具性价比。`,
    '',
    '## 一、组织基线输入',
    `- **行业与预设原型**：${input.presetName}（${input.referenceNote}）`,
    `- **参与协同人数**：${input.headcount} 人`,
    `- **单条业务链跨岗接力次数**：${input.handoffs} 跳`,
    `- **串行审批层级**：${input.approvalLayers} 级`,
    `- **人均每周催办 / 拉数 / 对齐 / 返工工时**：${input.weeklyChasingHours} 小时/周`,
    `- **人均综合月人力成本**：${formatExactMoney(input.monthlyCostPerPerson, cur)}（币种：${cur}）`,
    `- **当前 AI 使用形态**：${input.aiModeLabel}`,
    '',
    '## 二、年度隐性组织摩擦总账',
    `- **年度隐性摩擦总成本**：**${formatMoney(metrics.totalAnnualFrictionCost, cur)}**（精确值：${formatExactMoney(metrics.totalAnnualFrictionCost, cur)}）`,
    `- **占年度总薪酬比例**：**${metrics.payrollSharePct}%**（折合全职人效损耗约 **${metrics.equivalentHeadcountLost} 人/年**，年损耗 **${metrics.totalLostHoursAnnual.toLocaleString('en-US')} 小时**）`,
    `- **组织拥堵评级**：${metrics.healthGrade}`,
    `- **管理者有效管理跨度指数**：当前 \`${spanOfControl.currentRatioLabel}\` → 业务对象底座重构后模型估值 \`${spanOfControl.projectedRatioLabel}\``,
    '',
    '| 摩擦成本分项 | 年度损耗估值 | 年损耗工时 | 占比 | 核心驱动因素 |',
    '| :--- | ---: | ---: | ---: | :--- |',
    ...buckets.map(
      (b) =>
        `| ${b.code} ${b.label} | ${formatMoney(b.annualCost, cur)} | ${b.annualHours.toLocaleString('en-US')} h | ${b.sharePct}% | ${b.driverSummary} |`
    ),
    '',
    '## 三、个人 Copilot 提速悖论诊断',
    `- **结论**：${copilotParadox.headline}`,
    `- **机制拆解**：${copilotParadox.explanation}`,
    '',
    '## 四、90 天人效改善估算区间（排队论模型估算，非保证承诺）',
    `- **保守估算（-${projection90Day.conservativeReductionPct}% 摩擦损耗）**：年化释放约 ${formatMoney(projection90Day.conservativeAnnualSavings, cur)}（单季约 ${formatMoney(projection90Day.conservativeQuarterSavings, cur)}）`,
    `- **目标估算（-${projection90Day.targetReductionPct}% 摩擦损耗）**：年化释放约 ${formatMoney(projection90Day.targetAnnualSavings, cur)}（单季约 ${formatMoney(projection90Day.targetQuarterSavings, cur)}）`,
    `- **方法论声明**：${projection90Day.methodologyDisclaimer}`,
    '',
  ];

  return lines.join('\n');
}

export function buildWaitCostJson(result) {
  return JSON.stringify(result, null, 2);
}
