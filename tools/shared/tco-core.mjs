/**
 * NexusClaw 6-Month & 12-Month TCO Engineering Calculator Core Engine
 * Transparent engineering man-month & hidden-cost model comparing:
 *  - DIY Multi-Agent / OSS Workflow
 *  - Governed Digital Workforce Platform
 *  - Lightweight SaaS / OSS Workflow Reference (Dify / Coze / n8n)
 * Pure ES module (zero dependencies, browser & Node.js 22+ compatible).
 */

export const COMPLEXITY_PROFILES = {
  simple_qa: {
    id: 'simple_qa',
    label: '简单问答 / 1-2 周验证 POC',
    desc: '单部门知识库问答、文档摘要或个人辅助提效，不涉及生产写回或跨区数据隔离。',
    diyBuildMonths: 0.6,
    diyBaseMaintPerMonth: 0.15,
    govLicenseMonthly: 2.2,
    govImplMonths: 0.35,
    govBaseMaintPerMonth: 0.08,
    lightweightSetupMonths: 0.2,
    lightweightMonthlyTotal: 0.35
  },
  workflow_copilot: {
    id: 'workflow_copilot',
    label: '部门级业务协同（读多写少）',
    desc: '对接 2-4 个业务系统 API 或数仓只读分析，存在部分敏感字段与基础审批需求。',
    diyBuildMonths: 2.8,
    diyBaseMaintPerMonth: 0.45,
    govLicenseMonthly: 3.4,
    govImplMonths: 0.8,
    govBaseMaintPerMonth: 0.16,
    lightweightSetupMonths: 1.0,
    lightweightMonthlyTotal: 0.95
  },
  enterprise_governance: {
    id: 'enterprise_governance',
    label: '跨区域核心生产系统（全治理）',
    desc: '多门店/多区域数仓行级隔离、结构化业务归档、门外 PII 脱敏及高危写回 HITL 审批。',
    diyBuildMonths: 5.2,
    diyBaseMaintPerMonth: 0.85,
    govLicenseMonthly: 4.8,
    govImplMonths: 1.4,
    govBaseMaintPerMonth: 0.24,
    lightweightSetupMonths: 2.6,
    lightweightMonthlyTotal: 1.8
  }
};

export const TCO_PRESETS = [
  {
    id: 'poc-lightweight',
    label: '场景 A：1-2 周内部知识库 POC',
    badge: '客观推荐轻量工具',
    description: '小团队快速验证内部制度/FAQ 检索，不触及客户隐私或生产写回。用于校验算法是否诚实推荐 Dify / Coze / n8n。',
    input: {
      scenarioComplexity: 'simple_qa',
      requiresMultiRegionRbac: false,
      requiresStructuredArchiving: false,
      requiresHitlWriteback: false,
      requiresPreModelPii: false,
      teamSize: 25,
      engineerMonthlyCost: 4.0,
      monthlyRegressions: 2,
      agentWorkflowCount: 1,
      selectedHorizon: 6
    }
  },
  {
    id: 'regional-bi-warehouse',
    label: '场景 B：医疗设备跨区域数仓 BI 协同',
    badge: '多区域行级隔离 + 脱敏',
    description: '某医疗设备企业阿里云数仓分区域分析与巡检工单协同，涉及华东/华南/华北数据隔离与出域前脱敏。',
    input: {
      scenarioComplexity: 'workflow_copilot',
      requiresMultiRegionRbac: true,
      requiresStructuredArchiving: true,
      requiresHitlWriteback: false,
      requiresPreModelPii: true,
      teamSize: 180,
      engineerMonthlyCost: 4.8,
      monthlyRegressions: 5,
      agentWorkflowCount: 4,
      selectedHorizon: 12
    }
  },
  {
    id: 'retail-full-governance',
    label: '场景 C：头部定制家居多门店归档与写回',
    badge: '全五层治理 + HITL 写回',
    description: '某头部定制家居企业全国多门店导购沉淀客户结构化档案、售后工单与退款写回审批，全量受控上线。',
    input: {
      scenarioComplexity: 'enterprise_governance',
      requiresMultiRegionRbac: true,
      requiresStructuredArchiving: true,
      requiresHitlWriteback: true,
      requiresPreModelPii: true,
      teamSize: 450,
      engineerMonthlyCost: 5.0,
      monthlyRegressions: 8,
      agentWorkflowCount: 6,
      selectedHorizon: 12
    }
  }
];

function clamp(val, min, max, fallback) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

export function normalizeTcoInput(raw = {}) {
  const complexity = COMPLEXITY_PROFILES[raw.scenarioComplexity]
    ? raw.scenarioComplexity
    : 'workflow_copilot';

  return {
    scenarioComplexity: complexity,
    requiresMultiRegionRbac: Boolean(raw.requiresMultiRegionRbac),
    requiresStructuredArchiving: Boolean(raw.requiresStructuredArchiving),
    requiresHitlWriteback: Boolean(raw.requiresHitlWriteback),
    requiresPreModelPii: Boolean(raw.requiresPreModelPii),
    teamSize: Math.round(clamp(raw.teamSize, 5, 5000, 120)),
    engineerMonthlyCost: round2(clamp(raw.engineerMonthlyCost, 2.0, 10.0, 4.5)),
    monthlyRegressions: Math.round(clamp(raw.monthlyRegressions, 1, 20, 4)),
    agentWorkflowCount: Math.round(clamp(raw.agentWorkflowCount, 1, 20, 3)),
    selectedHorizon: Number(raw.selectedHorizon) === 6 ? 6 : 12
  };
}

/**
 * Compute detailed TCO for a given horizon (6 or 12 months). All currency units are 万元 (10k CNY).
 */
function computeHorizonBreakdown(input, months) {
  const profile = COMPLEXITY_PROFILES[input.scenarioComplexity];
  const engRate = input.engineerMonthlyCost;
  const workflowFactor = 1 + (input.agentWorkflowCount - 1) * 0.22;
  const scaleFactor =
    input.teamSize <= 50
      ? 1.0
      : input.teamSize <= 200
        ? 1.12
        : input.teamSize <= 600
          ? 1.28
          : 1.45;

  const governanceFlags = [
    input.requiresMultiRegionRbac,
    input.requiresStructuredArchiving,
    input.requiresHitlWriteback,
    input.requiresPreModelPii
  ];
  const govFlagCount = governanceFlags.filter(Boolean).length;

  // Realistic engineering build cash-flow ramp across Months 1-4 (100% realized by Month 4+, exact for 6m & 12m)
  const diyRampSchedule = [0.25, 0.55, 0.8, 1.0];
  const diyUpfrontRamp = months <= 4 ? diyRampSchedule[months - 1] : 1.0;
  const govRampSchedule = [0.75, 1.0];
  const govUpfrontRamp = months <= 2 ? govRampSchedule[months - 1] : 1.0;
  const govBilledLicenseMonths = Math.max(3, months);

  // --- DIY Multi-Agent / OSS Workflow Costs (万元) ---
  const diyInitialBuildMm = profile.diyBuildMonths * (0.75 + 0.25 * workflowFactor) * diyUpfrontRamp;
  const diyInitialBuild = diyInitialBuildMm * engRate;

  const diyRbacMm = input.requiresMultiRegionRbac
    ? (1.8 * diyUpfrontRamp + 0.16 * months * scaleFactor)
    : (input.scenarioComplexity === 'enterprise_governance' ? 0.6 * diyUpfrontRamp : 0.1 * diyUpfrontRamp);
  const diyRbac = diyRbacMm * engRate;

  const diyPiiAuditMm = input.requiresPreModelPii
    ? (1.4 * diyUpfrontRamp + 0.12 * months)
    : 0.0;
  // External security assessment / pen-test / compliance remediation budget when PII or HITL required
  const diyComplianceExternal =
    (input.requiresPreModelPii ? 2.5 * diyUpfrontRamp : 0) +
    (input.requiresHitlWriteback ? 2.0 * diyUpfrontRamp : 0) +
    (months >= 12 && govFlagCount >= 2 ? 2.0 : 0);
  const diyPiiAndAudit = diyPiiAuditMm * engRate + diyComplianceExternal;

  const diyArchiveHitlMm =
    (input.requiresStructuredArchiving ? 1.5 * diyUpfrontRamp + 0.08 * months : 0) +
    (input.requiresHitlWriteback ? 1.7 * diyUpfrontRamp + 0.1 * months : 0);
  const diyArchiveHitl = diyArchiveHitlMm * engRate;

  // Monthly prompt regression, model upgrade drift, tool schema fixes
  const diyRegressionMm =
    (profile.diyBaseMaintPerMonth + input.monthlyRegressions * 0.045 * workflowFactor) * months;
  const diyRegression = diyRegressionMm * engRate;

  // Hidden cost: engineer turnover / prompt-glue knowledge handover risk (0 for simple POC)
  const diyTurnoverMm =
    input.scenarioComplexity === 'simple_qa' && govFlagCount === 0
      ? 0
      : (0.25 + govFlagCount * 0.28) * (months / 12) * Math.min(1.6, workflowFactor);
  const diyTurnover = diyTurnoverMm * engRate;

  // Infra & self-hosted observability/audit storage
  const diyInfraMonthly = 0.25 + 0.08 * input.agentWorkflowCount + (govFlagCount >= 2 ? 0.35 : 0.05) * scaleFactor;
  const diyInfra = diyInfraMonthly * months;

  // --- Governed Digital Workforce Platform Costs (万元) ---
  // Tiered platform license / subscription (minimum 1-quarter starter commitment reflected in early months)
  const govLicenseMonthly =
    profile.govLicenseMonthly * (scaleFactor * 0.72 + 0.28) +
    Math.max(0, input.agentWorkflowCount - 3) * 0.18;
  const govLicense = govLicenseMonthly * govBilledLicenseMonths;

  // Business integration & 3D metadata modeling (real engineering cost, never zero)
  const govIntegrationMm = profile.govImplMonths * (0.8 + 0.2 * workflowFactor) * govUpfrontRamp;
  const govIntegration = govIntegrationMm * engRate;

  // Declarative governance rule setup (5-layer RBAC, Pre-Model PII policy, HITL flows, Archiving schema)
  const govConfigMm =
    ((input.requiresMultiRegionRbac ? 0.3 : 0) +
      (input.requiresPreModelPii ? 0.2 : 0) +
      (input.requiresStructuredArchiving ? 0.3 : 0) +
      (input.requiresHitlWriteback ? 0.35 : 0)) *
    govUpfrontRamp;
  const govConfig = govConfigMm * engRate;

  // Ongoing regression ops aided by sandbox replay & declarative rule versioning
  const govOngoingMm =
    (profile.govBaseMaintPerMonth + input.monthlyRegressions * 0.014 * workflowFactor) * months;
  const govOngoing = govOngoingMm * engRate;

  // Turnover impact is bounded by declarative metadata instead of custom glue code
  const govTurnoverMm =
    input.scenarioComplexity === 'simple_qa' && govFlagCount === 0
      ? 0
      : 0.15 * (months / 12);
  const govTurnover = govTurnoverMm * engRate;

  const govInfraMonthly = 0.2 + 0.04 * input.agentWorkflowCount * scaleFactor;
  const govInfra = govInfraMonthly * months;

  // --- Lightweight Tool Reference (Dify / Coze / n8n) ---
  // Only realistic when governance requirements are light; if forced into heavy enterprise governance,
  // teams end up writing nearly all security/RBAC/HITL middleware externally anyway.
  const lwInit = profile.lightweightSetupMonths * engRate * govUpfrontRamp;
  const lwGovernancePatch =
    (input.requiresMultiRegionRbac ? diyRbac * 0.9 : 0) +
    (input.requiresPreModelPii ? diyPiiAndAudit * 0.92 : 0) +
    (input.requiresStructuredArchiving ? (1.3 * diyUpfrontRamp + 0.07 * months) * engRate : 0) +
    (input.requiresHitlWriteback ? (1.5 * diyUpfrontRamp + 0.09 * months) * engRate : 0);
  const lwOps =
    profile.lightweightMonthlyTotal * months +
    input.monthlyRegressions * 0.03 * workflowFactor * months * engRate;
  const lightweightTotal = lwInit + lwGovernancePatch + lwOps;

  const lineItems = [
    {
      key: 'initialBuild',
      label: '初始编排架构 / 业务系统适配',
      diy: round2(diyInitialBuild),
      governed: round2(govIntegration),
      note: 'DIY 需自研编排胶水与状态流；受控平台聚焦业务接口与元数据建模'
    },
    {
      key: 'rbacWarehouse',
      label: '多区域数仓权限与五层 RBAC',
      diy: round2(diyRbac),
      governed: round2((input.requiresMultiRegionRbac ? 0.3 * govUpfrontRamp : 0) * engRate),
      note: '含行级隔离谓词、字段掩码与组织变更同步维护'
    },
    {
      key: 'piiCompliance',
      label: '门外 PII 脱敏、合规审计与安全补丁',
      diy: round2(diyPiiAndAudit),
      governed: round2((input.requiresPreModelPii ? 0.2 * govUpfrontRamp : 0) * engRate),
      note: '包含非正则上下文网关、校验算法与审计/渗透整改成本'
    },
    {
      key: 'archiveHitl',
      label: '结构化业务归档与 HITL 写回/回滚',
      diy: round2(diyArchiveHitl),
      governed: round2(((input.requiresStructuredArchiving ? 0.3 : 0) + (input.requiresHitlWriteback ? 0.35 : 0)) * govUpfrontRamp * engRate),
      note: '含 Schema 抽取、审批 Diff 确认、幂等防重与异常回滚'
    },
    {
      key: 'regressionOps',
      label: '月度 Prompt 回归测试与漂移运维',
      diy: round2(diyRegression),
      governed: round2(govOngoing),
      note: `按月均 ${input.monthlyRegressions} 次迭代回归与 ${input.agentWorkflowCount} 个工作流估算`
    },
    {
      key: 'turnoverLoss',
      label: '隐性成本：人员流动与经验交接损耗',
      diy: round2(diyTurnover),
      governed: round2(govTurnover),
      note: '自研胶水代码强依赖核心开发者，声明式策略可降低交接损耗'
    },
    {
      key: 'platformAndInfra',
      label: '平台授权订阅与运行基础设施',
      diy: round2(diyInfra),
      governed: round2(govLicense + govInfra),
      note: '受控平台包含核心引擎授权费用，客观计入总持有成本'
    }
  ];

  const diyTotal = round2(lineItems.reduce((s, r) => s + r.diy, 0));
  const governedTotal = round2(lineItems.reduce((s, r) => s + r.governed, 0));
  const delta = round2(diyTotal - governedTotal);
  const savingsPct = diyTotal > 0 ? round2((delta / diyTotal) * 100) : 0;

  return {
    months,
    diyTotal,
    governedTotal,
    lightweightTotal: round2(lightweightTotal),
    delta,
    savingsPct,
    diyManMonths: round2(diyInitialBuildMm + diyRbacMm + diyPiiAuditMm + diyArchiveHitlMm + diyRegressionMm + diyTurnoverMm),
    governedManMonths: round2(govIntegrationMm + govConfigMm + govOngoingMm + govTurnoverMm),
    lineItems,
    _internal: {
      diyFixed: diyInitialBuild + (input.requiresMultiRegionRbac ? 1.8 * engRate : (input.scenarioComplexity === 'enterprise_governance' ? 0.6 * engRate : 0.1 * engRate)) + (input.requiresPreModelPii ? 1.4 * engRate + 2.5 : 0) + (input.requiresHitlWriteback ? 1.7 * engRate + 2.0 : 0) + (input.requiresStructuredArchiving ? 1.5 * engRate : 0),
      govFixed: govIntegration + govConfig,
      lwFixed: lwInit + (input.requiresMultiRegionRbac ? 1.8 * 0.9 * engRate : 0) + (input.requiresPreModelPii ? (1.4 * engRate + 2.5) * 0.92 : 0) + (input.requiresStructuredArchiving ? 1.3 * engRate : 0) + (input.requiresHitlWriteback ? 1.5 * engRate : 0)
    }
  };
}

/**
 * Main TCO calculation entry point.
 * Always computes both 6-month and 12-month totals, 1..12 month cumulative curves,
 * break-even month, and an honest recommendation verdict.
 */
export function calculateTco(rawInput = {}) {
  const input = normalizeTcoInput(rawInput);
  const horizon6m = computeHorizonBreakdown(input, 6);
  const horizon12m = computeHorizonBreakdown(input, 12);

  // Build 1..12 month cumulative cost curve
  const monthlySeries = [];
  let breakEvenMonth = null;
  for (let m = 1; m <= 12; m += 1) {
    const step = computeHorizonBreakdown(input, m);
    if (breakEvenMonth === null && step.governedTotal <= step.diyTotal) {
      breakEvenMonth = m;
    }
    monthlySeries.push({
      month: m,
      diyCumulative: step.diyTotal,
      governedCumulative: step.governedTotal,
      lightweightCumulative: step.lightweightTotal
    });
  }

  const govFlagCount = [
    input.requiresMultiRegionRbac,
    input.requiresStructuredArchiving,
    input.requiresHitlWriteback,
    input.requiresPreModelPii
  ].filter(Boolean).length;

  const activeHorizon = input.selectedHorizon === 6 ? horizon6m : horizon12m;

  // Honest, objective decision engine
  let verdict;
  if (
    input.scenarioComplexity === 'simple_qa' &&
    govFlagCount <= 1 &&
    input.teamSize <= 80 &&
    !input.requiresHitlWriteback &&
    !input.requiresMultiRegionRbac
  ) {
    verdict = {
      code: 'recommend_lightweight',
      tone: 'ok',
      headline: '建议直接选用 Dify / Coze / n8n 等轻量工具或极简自研',
      summary: `当前场景属于轻量问答/快速验证区间（治理硬约束 ${govFlagCount} 项、团队 ${input.teamSize} 人）。在 ${activeHorizon.months} 个月周期内，轻量工具估算仅约 ${activeHorizon.lightweightTotal} 万元，显著低于引入企业级受控底座（${activeHorizon.governedTotal} 万元）。建议先用轻量编排在 1–2 周内验证业务闭环，切勿过早重投入。`,
      reasons: [
        '不涉及多区域数仓行级隔离或高危写回审批，企业级受控底座的授权与建模成本难以摊薄。',
        '轻量编排工具（Dify / Coze / n8n）生态成熟，1–2 名研发/业务人员数日即可上线试跑。',
        '若后续试点成功并准备接入核心 ERP/数仓写回与全员归档，再评估迁移至受控平台。'
      ]
    };
  } else if (activeHorizon.governedTotal > activeHorizon.diyTotal && govFlagCount <= 2) {
    verdict = {
      code: 'recommend_hybrid_diy',
      tone: 'warn',
      headline: `在 ${activeHorizon.months} 个月周期内，渐进式自建 / 混合治理更具成本优势`,
      summary: `按当前参数测算，${activeHorizon.months} 个月周期内自建方案估算 ${activeHorizon.diyTotal} 万元，受控平台估算 ${activeHorizon.governedTotal} 万元（差额 ${Math.abs(activeHorizon.delta)} 万元）。若团队具备现成安全研发人力，建议复用现有网关渐进式自建；若计划扩展至 12 个月以上或叠加更多高危写回场景，再对比回本节点。`,
      reasons: [
        breakEvenMonth
          ? `12 个月曲线测算显示，受控平台约在第 ${breakEvenMonth} 个月与自建方案成本持平。`
          : '在 12 个月窗口内，平台订阅与初期实施合计高于精简自建方案。',
        '建议优先补齐独立门外脱敏网关与审计日志，再视业务增长决定是否平台化。'
      ]
    };
  } else {
    const diffLabel =
      activeHorizon.delta >= 0
        ? `较纯自建减少约 ${activeHorizon.delta} 万元（约 ${activeHorizon.savingsPct}%）`
        : `较纯自建多投入约 ${Math.abs(activeHorizon.delta)} 万元，但大幅压缩安全交付周期`;
    verdict = {
      code: 'recommend_governed',
      tone: 'accent',
      headline: '建议采用受控数字员工平台架构（规避高昂安全自研与长期回归债务）',
      summary: `当前场景包含 ${govFlagCount} 项企业级硬治理约束、覆盖 ${input.teamSize} 人及 ${input.agentWorkflowCount} 个核心工作流。在 ${activeHorizon.months} 个月周期内，受控平台总持有成本估算 ${activeHorizon.governedTotal} 万元（投入 ${activeHorizon.governedManMonths} 人月），DIY 自建估算 ${activeHorizon.diyTotal} 万元（投入 ${activeHorizon.diyManMonths} 人月），${diffLabel}。`,
      reasons: [
        breakEvenMonth
          ? `累计成本曲线显示，受控平台约在第 ${breakEvenMonth} 个月进入成本优势区间（含平台授权与实施人月）。`
          : '虽然授权费用在首年占比较高，但可避免自研多区域数仓权限与 HITL 审批回滚带来的交付延期。',
        `自建方案在 ${activeHorizon.months} 个月内需持续承担约 ${activeHorizon.lineItems.find((i) => i.key === 'regressionOps').diy} 万元的月度 Prompt 回归与工具漂移运维，以及人员流动交接风险。`,
        '仍需客观看待实施成本：平台并非零代码即插即用，团队仍需预留真实人月完成 3D 元数据建模与存量系统联调。'
      ]
    };
  }

  return {
    input,
    govFlagCount,
    horizon6m,
    horizon12m,
    activeHorizon,
    monthlySeries,
    breakEvenMonth,
    verdict
  };
}

export function generateTcoMarkdown(result) {
  const { input, horizon6m, horizon12m, activeHorizon, breakEvenMonth, verdict } = result;
  const profile = COMPLEXITY_PROFILES[input.scenarioComplexity];
  const flags = [
    input.requiresMultiRegionRbac ? '多区域数仓/五层 RBAC' : null,
    input.requiresStructuredArchiving ? '结构化业务归档' : null,
    input.requiresHitlWriteback ? '高危写回 HITL 审批与回滚' : null,
    input.requiresPreModelPii ? '门外 PII 脱敏与审计' : null
  ].filter(Boolean);

  const rows = activeHorizon.lineItems
    .map((item) => `| ${item.label} | ${item.diy.toFixed(2)} | ${item.governed.toFixed(2)} | ${item.note} |`)
    .join('\n');

  return `# 企业 AI Agent TCO 工程测算报告

## 1. 客观选型结论
- **建议方向**：${verdict.headline}
- **结论摘要**：${verdict.summary}
- **回本平衡点（12 个月窗口）**：${breakEvenMonth ? `第 ${breakEvenMonth} 个月` : '12 个月内未交叉（轻量/自建成本更低）'}

## 2. 输入参数基线
- 场景复杂度：${profile.label}
- 企业治理硬约束：${flags.length > 0 ? flags.join('、') : '无强制安全/合规硬约束'}
- 使用团队规模：${input.teamSize} 人
- 工程师综合人月成本：${input.engineerMonthlyCost.toFixed(1)} 万元/人月
- 上线工作流数量：${input.agentWorkflowCount} 个
- 月均迭代回归次数：${input.monthlyRegressions} 次/月

## 3. 6 个月与 12 个月总持有成本汇总（单位：万元）
| 对比维度 | 6 个月 TCO | 12 个月 TCO |
| :--- | ---: | ---: |
| 自建 Multi-Agent / OSS 编排 | ${horizon6m.diyTotal.toFixed(2)}（${horizon6m.diyManMonths} 人月） | ${horizon12m.diyTotal.toFixed(2)}（${horizon12m.diyManMonths} 人月） |
| 受控数字员工平台方案 | ${horizon6m.governedTotal.toFixed(2)}（${horizon6m.governedManMonths} 人月） | ${horizon12m.governedTotal.toFixed(2)}（${horizon12m.governedManMonths} 人月） |
| 轻量工具参考（Dify/Coze/n8n） | ${horizon6m.lightweightTotal.toFixed(2)} | ${horizon12m.lightweightTotal.toFixed(2)} |

## 4. ${activeHorizon.months} 个月分项成本拆解（单位：万元）
| 成本分项 | 自建 DIY | 受控平台 | 工程说明 |
| :--- | ---: | ---: | :--- |
${rows}
| **合计** | **${activeHorizon.diyTotal.toFixed(2)}** | **${activeHorizon.governedTotal.toFixed(2)}** | — |

> 注：本测算模型全部在本地浏览器执行，各项人月系数均公开透明，仅供技术选型与预算评审参考；对于 1–2 周验证型 POC 或个人效率任务，优先推荐 Dify / Coze / n8n 等轻量工具。
`;
}
