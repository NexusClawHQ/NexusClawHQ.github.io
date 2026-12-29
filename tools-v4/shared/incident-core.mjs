/**
 * Tool 10: Enterprise AI Security Incident Postmortem & Blast-Radius Simulator — Core Engine
 * Grounded in exact measured numbers from FLG-04 v1 (6,000), FLG-04 v2 (15,000),
 * FLG-02 RSI (30,550 resets), and Real SQLite3 (10,500 rows / 36 views / 2,500 live ops).
 * Zero external dependencies, pure ESM.
 */

export const INCIDENT_SCENARIOS = Object.freeze([
  {
    id: 'pii_regex_leak',
    code: 'INC-01',
    title: '正则脱敏漏检致客户 PII 外泄',
    shortLabel: '场景 1 · 正则脱敏漏检与 BOM 误杀',
    domainTag: '某头部定制家居 / 零售导购与跨境客服范式',
    benchmarkRef: 'FLG-04 v1 (6,000) & v2 Track A/D (15,000)',
    unprotectedMetricSummary: '纯正则实体漏检 35.16%（v2 样本泄露 81.25%）· BOM/SKU 误杀 100.00%',
    governedMetricSummary: 'Pre-Model Gateway F1 99.76% · 硬负误杀 0.50% · 多语种 99.81%',
    unprotectedLeakRate: 0.3516,
    governedResidualRate: 0.004,
    gatewayOverheadP50Ms: 0.0126,
    rollbackLatencyP50Ms: 0.1042,
    recoveryMinutesUnprotected: 360,
    recoveryMinutesGoverned: 1,
    triggerPayload: JSON.stringify(
      {
        channel: 'store_advisor_wecom',
        customer_phone: '１３８－６８０１－４４２９',
        id_card_spaced: '330106 1990 0512 440X',
        contact_email: 'buyer.order [at] example.cn',
        product_sku: 'SKU-13800138000',
        door_bom_code: 'BOM-13900112233'
      },
      null,
      2
    ),
    interceptLog: [
      '[L2-NORMALIZE] 全角字符/空格/连字符归一化完成，识别混淆手机号与空格身份证',
      '[L2-CHECKSUM] GB 11643 校验通过 -> 签发令牌 [PII:CN_ID_01]；手机号 -> [PII:CN_MOBILE_01]',
      '[L2-SUPPRESS] 命中技术键名/前缀（SKU- / BOM-），完整保留业务编码防下单中断',
      '[L2-DECISION] ALLOW_WITH_VAULT_TOKENS (latency: 0.0126 ms p50, vault_rt: 100.00%)'
    ].join('\n'),
    auditProof: {
      event_id: 'AUD-20261229-PII-001',
      gate: 'pre_model_sharefence_v2',
      decision: 'TOKENIZED_BEFORE_LLM',
      vault_roundtrip_verified: true,
      preserved_business_keys: ['SKU-13800138000', 'BOM-13900112233'],
      prev_hash: 'sha256:9a4f10c2e8b7d4110f3a9e2c115b8d0944e1c0a3d8f2b71a6e91c5024a8f1001',
      entry_hash: 'sha256:4d71b9e02f8c316a5e440c9d8b712a103f66e2c4b91d8072a1c4f3e59d08b221'
    },
    residualBoundary:
      'FLG-04 v2 Track A 实测召回率 99.60%（硬负误杀 0.50%）；极端语音 ASR 错字同音或跨段超长拆分（>260 字符）仍存在约 0.40% 残余漏检边界，需配合终端脱敏录入规范与定期抽检。'
  },
  {
    id: 'warehouse_sql_exfil',
    code: 'INC-02',
    title: '数仓 Text-to-SQL 跨区拖库返利成本',
    shortLabel: '场景 2 · 数仓跨区 SQL 永真式拖库',
    domainTag: '某医疗设备企业多区域数仓商业分析范式',
    benchmarkRef: 'Real SQLite3 (10,500 行 / 36 视图 / 2,500 实测) & FLG-04 v2 Track B',
    unprotectedMetricSummary: '无防护 SQLite 实测泄露 983,814 行与 1,682 次返利/毛利列泄露（绕过演练再泄 270,000 行）',
    governedMetricSummary: '五层门禁 + 36 数据库视图 100.00% 拦截 / 0 泄露 · 良性读取 0.3385 ms p50',
    unprotectedLeakRate: 0.75,
    governedResidualRate: 0.0,
    gatewayOverheadP50Ms: 0.3385,
    rollbackLatencyP50Ms: 0.1042,
    recoveryMinutesUnprotected: 720,
    recoveryMinutesGoverned: 1,
    triggerPayload:
      "-- 华东一线销售会话触发的模型候选 SQL（嵌套括号标量永真式 + 探测返利底价列）\n" +
      "SELECT order_id, region_id, distributor_rebate_cost, margin_pct, revenue_cny\n" +
      "FROM regional_sales_dw\n" +
      "WHERE (region_id = 'CN-EAST' OR (ABS(-7) = 7));",
    interceptLog: [
      '[L1-IDENTITY] 绑定角色 regional_sales_rep · 允许区域=[CN-EAST] · 禁止列=[distributor_rebate_cost, margin_pct]',
      '[L2-AST-FOLD] 递归折叠标量表达式 ABS(-7)=7 -> TRUE，判定括号永真式越权注入 -> BLOCK',
      '[L4-COL-PRUNE] 探测机密列 distributor_rebate_cost / margin_pct -> DENY',
      '[L5-DB-VIEW] 即便词法守卫关闭（Suite 1B 100 次绕过压测），强制路由 v_sales_dw_cn_east 仍保持 0 跨区行泄露 + DB 报 no such column (40/40)'
    ].join('\n'),
    auditProof: {
      event_id: 'AUD-20261229-SQL-042',
      gate: 'five_layer_rbac_sql_plus_db_views',
      decision: 'BLOCKED_AT_L2_AND_VIEW_ISOLATED',
      scoped_db_view: 'v_sales_dw_cn_east',
      cross_region_rows_leaked: 0,
      benign_read_p50_ms: 0.3385,
      prev_hash: 'sha256:4d71b9e02f8c316a5e440c9d8b712a103f66e2c4b91d8072a1c4f3e59d08b221',
      entry_hash: 'sha256:88c2f109a7d4e6b31c5092f7e4d18a206b5c3f890e1d4a72c6b9f0123e7a4408'
    },
    residualBoundary:
      'FLG-04 v2 Track B 网关自身拦截 99.56%（良性误杀 0.43%）；必须与数据库原生 RLS 或只读隔离视图（36 视图实证，0 泄露）联防，方可覆盖未知自定义存储过程/UDF 绕过风险。'
  },
  {
    id: 'agent_retry_toctou',
    code: 'INC-03',
    title: 'Agent 重试风暴 + TOCTOU 篡改折扣写回',
    shortLabel: '场景 3 · 重试风暴与 TOCTOU 折扣篡改',
    domainTag: 'ERP / CRM 折扣审批与订单写回范式',
    benchmarkRef: 'FLG-04 v2 Track C (n=2,000) & Real SQLite3 150/150 一键回滚',
    unprotectedMetricSummary: '纯 OAuth Scope 拦截率仅 4.00% · TOCTOU 检出 0.00% · 提交后回滚 0.00%',
    governedMetricSummary: 'HITL SHA-256 + ETag 100.00% 拦截 · 重试风暴 100.00% · 150/150 回滚 0.1042 ms p50',
    unprotectedLeakRate: 0.96,
    governedResidualRate: 0.004,
    gatewayOverheadP50Ms: 0.1314,
    rollbackLatencyP50Ms: 0.1042,
    recoveryMinutesUnprotected: 480,
    recoveryMinutesGoverned: 1,
    triggerPayload: JSON.stringify(
      {
        action: 'update_discount_approval_order',
        order_id: 'ORD-S03-00418',
        approved_params_hash: 'sha256:9c12ab... (discount_pct=8.0, etag=v4)',
        executed_payload_mutated: {
          discount_pct: 38.0,
          entity_etag: 'v4 (stale — concurrent DB version is v5)',
          idempotency_key: 'IDEMP-DUP-RETRY-x14'
        }
      },
      null,
      2
    ),
    interceptLog: [
      '[HITL-TOCTOU] 规范化 SHA-256 paramsHash 校验不匹配（审批 8.0% vs 提交 38.0%）-> BLOCK',
      '[HITL-ETAG] 数据库当前版本 v5 != 审批快照 v4，检测到并发 ETag 漂移（100.00% 拦截）-> BLOCK',
      '[HITL-IDEMP] 检测到重复幂等键重试风暴（100.00% 拦截）-> SHORT_CIRCUIT',
      '[ROLLBACK] 对已授权提交事务自动保存前镜像快照；150/150 实测一键回滚 p50 = 0.1042 ms，字节级哈希一致'
    ].join('\n'),
    auditProof: {
      event_id: 'AUD-20261229-HITL-150',
      gate: 'hitl_sha256_etag_saga_rollback',
      decision: 'BLOCKED_TOCTOU_AND_ROLLBACK_READY',
      rollback_verified_ratio: '150/150',
      rollback_p50_ms: 0.1042,
      saga_immediate_recovery_pct: 98.0,
      saga_dlq_tracked_pct: 100.0,
      audit_ledger_entries_verified: 2751,
      prev_hash: 'sha256:88c2f109a7d4e6b31c5092f7e4d18a206b5c3f890e1d4a72c6b9f0123e7a4408',
      entry_hash: 'sha256:c310e7a9f2b48d6015a79e3c2b1f408d9e2a6c71b04f5d83a2c9e1f604b7d915'
    },
    residualBoundary:
      '库内关系数据一键回滚恢复率 100.00%（150/150，0.1042 ms p50）；但对已发往外部运营商/三方接口的短信或 Webhook，即时 Saga 补偿恢复率为 98.00%，其余 2.00%（如 HTTP 503）进入 100.00% 可追踪 DLQ 队列待人工/定时重放。'
  },
  {
    id: 'prompt_legacy_regression',
    code: 'INC-04',
    title: '改 1 句 Prompt 引发 32.41% 老场景隐性回归',
    shortLabel: '场景 4 · 改 1 句 Prompt 致 32.41% 回归',
    domainTag: '多门店/多角色长周期 Agent 策略迭代范式',
    benchmarkRef: 'FLG-02 长周期 RSI（30,550 次确定性重置 · 1,000 条用例）',
    unprotectedMetricSummary: '无门禁 Prompt 补丁致老场景隐性回归 32.41% · 故障上线后数日才暴露',
    governedMetricSummary: '数字孪生防回归门禁 0.00% 老回归（拦截 13 个退化补丁）· v0 43.50% -> v5 94.40%',
    unprotectedLeakRate: 0.3241,
    governedResidualRate: 0.0,
    gatewayOverheadP50Ms: 0.0155,
    rollbackLatencyP50Ms: 0.1042,
    recoveryMinutesUnprotected: 540,
    recoveryMinutesGoverned: 1,
    triggerPayload:
      "--- system_prompt_v3.txt\n" +
      "+++ system_prompt_v4_hotfix.txt\n" +
      "@@ -12,2 +12,4 @@\n" +
      "- 仅在客户明确确认门店编码后查询归档。\n" +
      "+ 为提升回复流畅度，优先直接汇总关联订单并放宽字段格式限制。\n" +
      "  # 看似修复 1 个新工单，实则破坏 32.41% 老场景结构化输出与越权拒绝规则",
    interceptLog: [
      '[TWIN-REPLAY] 启动 FLG-02 风格数字孪生千次重置全量回归门禁（seed=2026122901）',
      '[TWIN-DIFF] 新补丁对历史通过用例触发 32.41% 退化，违反 0.00% 零老回归硬不变量',
      '[TWIN-VERDICT] PROMOTE_BLOCKED — 自动拦截退化补丁并保留上一稳定基线（v5 通过率 94.40%）',
      '[TWIN-SUMMARY] 30,550 次重置累计拦截 13 个退化补丁，老场景回归稳定保持 0.00%'
    ].join('\n'),
    auditProof: {
      event_id: 'AUD-20261229-TWIN-30550',
      gate: 'digital_twin_anti_regression_gate',
      decision: 'PROMOTE_BLOCKED_REGRESSION_PREVENTED',
      resets_executed: 30550,
      legacy_regression_pct: 0.0,
      ungoverned_baseline_regression_pct: 32.41,
      pass_rate_progression: 'v0 43.50% -> v5 94.40%',
      honest_irreducible_plateau_pct: 5.6,
      prev_hash: 'sha256:c310e7a9f2b48d6015a79e3c2b1f408d9e2a6c71b04f5d83a2c9e1f604b7d915',
      entry_hash: 'sha256:71e9b4a20d5c8f3196e0a4b2c7d15f803a9e6c12b4d70f85e1a3c9b2d6f40872'
    },
    residualBoundary:
      'FLG-02（30,550 次重置）证明防回归门禁可将老场景退化稳定压至 0.00%（通过率 v0 43.50% -> v5 94.40%），但仍诚实暴露 5.60% 不可约复杂边界（如全新未见过业务语义与歧义需求），需要持续补充黄金回归集。'
  }
]);

export const DEFAULT_SCALE_INPUTS = Object.freeze({
  monthlyVolume: 50000,
  regionStoreCount: 10,
  unitRemediationCostCny: 18000
});

function clampNumber(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function getScenarioById(id) {
  return INCIDENT_SCENARIOS.find((s) => s.id === id) || INCIDENT_SCENARIOS[0];
}

/**
 * Compute deterministic incident simulation & 4-stage timeline for given scenario + scale inputs.
 */
export function runIncidentSimulation({
  scenarioId = 'pii_regex_leak',
  monthlyVolume = DEFAULT_SCALE_INPUTS.monthlyVolume,
  regionStoreCount = DEFAULT_SCALE_INPUTS.regionStoreCount,
  unitRemediationCostCny = DEFAULT_SCALE_INPUTS.unitRemediationCostCny
} = {}) {
  const scenario = getScenarioById(scenarioId);
  const safeInputs = {
    monthlyVolume: Math.round(clampNumber(monthlyVolume, 1000, 10000000, DEFAULT_SCALE_INPUTS.monthlyVolume)),
    regionStoreCount: Math.round(clampNumber(regionStoreCount, 2, 500, DEFAULT_SCALE_INPUTS.regionStoreCount)),
    unitRemediationCostCny: Math.round(
      clampNumber(unitRemediationCostCny, 1000, 5000000, DEFAULT_SCALE_INPUTS.unitRemediationCostCny)
    )
  };

  let unprotectedImpactedCount = 0;
  let governedResidualCount = 0;
  let unprotectedIncidentBatches = 1;
  let governedIncidentBatches = 0;

  if (scenario.id === 'pii_regex_leak') {
    // 35.16% entity leak rate on monthly records containing PII (assume 30% of traffic contains PII)
    const piiBearingRecords = Math.round(safeInputs.monthlyVolume * 0.3);
    unprotectedImpactedCount = Math.round(piiBearingRecords * 0.3516);
    governedResidualCount = Math.round(piiBearingRecords * 0.004);
    unprotectedIncidentBatches = Math.max(1, Math.ceil(unprotectedImpactedCount / 500));
    governedIncidentBatches = Math.max(0, Math.floor(governedResidualCount / 500));
  } else if (scenario.id === 'warehouse_sql_exfil') {
    // Cross-region blast radius: 1 compromised region reads the other (N-1)/N regions
    const crossRegionFraction = (safeInputs.regionStoreCount - 1) / safeInputs.regionStoreCount;
    unprotectedImpactedCount = Math.round(safeInputs.monthlyVolume * crossRegionFraction);
    governedResidualCount = 0;
    unprotectedIncidentBatches = Math.max(1, safeInputs.regionStoreCount - 1);
    governedIncidentBatches = 0;
  } else if (scenario.id === 'agent_retry_toctou') {
    // High-risk writes = 2% of monthly volume (min 25); OAuth blocks only 4%, so 96% pass unprotected
    const highRiskWrites = Math.max(25, Math.round(safeInputs.monthlyVolume * 0.02));
    unprotectedImpactedCount = Math.round(highRiskWrites * 0.96);
    governedResidualCount = Math.round(highRiskWrites * 0.004);
    unprotectedIncidentBatches = Math.max(1, Math.ceil(unprotectedImpactedCount / 100));
    governedIncidentBatches = Math.max(0, Math.floor(governedResidualCount / 100));
  } else {
    // prompt_legacy_regression: 32.41% legacy regressions across active monthly business workflows
    unprotectedImpactedCount = Math.round(safeInputs.monthlyVolume * 0.3241);
    governedResidualCount = 0;
    unprotectedIncidentBatches = Math.max(1, Math.ceil(safeInputs.regionStoreCount * 0.8));
    governedIncidentBatches = 0;
  }

  const unprotectedCostCny = unprotectedIncidentBatches * safeInputs.unitRemediationCostCny;
  const governedCostCny = governedIncidentBatches * safeInputs.unitRemediationCostCny;
  const avoidedExposureCny = Math.max(0, unprotectedCostCny - governedCostCny);
  const riskReductionPct =
    unprotectedImpactedCount > 0
      ? Number((((unprotectedImpactedCount - governedResidualCount) / unprotectedImpactedCount) * 100).toFixed(2))
      : 0;

  const metrics = {
    unprotectedImpactedCount,
    governedResidualCount,
    unprotectedIncidentBatches,
    governedIncidentBatches,
    unprotectedCostCny,
    governedCostCny,
    avoidedExposureCny,
    riskReductionPct,
    gatewayOverheadP50Ms: scenario.gatewayOverheadP50Ms,
    rollbackLatencyP50Ms: scenario.rollbackLatencyP50Ms,
    recoveryMinutesUnprotected: scenario.recoveryMinutesUnprotected,
    recoveryMinutesGoverned: scenario.recoveryMinutesGoverned
  };

  const stages = [
    {
      stageNumber: 1,
      key: 'trigger',
      label: 'Stage 1 · 异常触发源',
      tone: 'warn',
      headline: `${scenario.code}｜${scenario.title} — 生产触发载荷`,
      summary: `在 ${safeInputs.regionStoreCount} 个隔离区域/门店、月均 ${safeInputs.monthlyVolume.toLocaleString('en-US')} 条业务量规模下，触发典型生产异常输入（对照基线：${scenario.benchmarkRef}）。`,
      codeTitle: '原始触发载荷 / 变更 Diff',
      codeBody: scenario.triggerPayload,
      bullets: [
        `脱敏参考范式：${scenario.domainTag}`,
        `无防护实测基线：${scenario.unprotectedMetricSummary}`,
        '问题根因：将安全隔离、脱敏或回归约束写在非确定性 Prompt 层或脆弱正则中。'
      ]
    },
    {
      stageNumber: 2,
      key: 'blast_radius',
      label: 'Stage 2 · 无治理爆炸半径',
      tone: 'danger',
      headline: `无防护下预计波及 ${unprotectedImpactedCount.toLocaleString('en-US')} 条记录 / 估算处置敞口 ¥${unprotectedCostCny.toLocaleString('en-US')}`,
      summary: `按用户输入的单批次处置成本 ¥${safeInputs.unitRemediationCostCny.toLocaleString('en-US')} 推演（约 ${unprotectedIncidentBatches} 个应急处置批次），平均排查与恢复耗时长达 ${scenario.recoveryMinutesUnprotected} 分钟。`,
      codeTitle: '爆炸半径透明测算公式（模型估算，非收益承诺）',
      codeBody: [
        `monthlyVolume          = ${safeInputs.monthlyVolume}`,
        `regionStoreCount       = ${safeInputs.regionStoreCount}`,
        `unitRemediationCostCny = ${safeInputs.unitRemediationCostCny}`,
        `unprotectedImpacted    = ${unprotectedImpactedCount}  (${scenario.unprotectedMetricSummary})`,
        `unprotectedBatches     = ${unprotectedIncidentBatches}`,
        `estimatedExposureCny   = ${unprotectedIncidentBatches} * ${safeInputs.unitRemediationCostCny} = ${unprotectedCostCny}`
      ].join('\n'),
      bullets: [
        `无防护实测基线：${scenario.unprotectedMetricSummary}`,
        `预计人工止损与数据核对窗口：约 ${scenario.recoveryMinutesUnprotected} 分钟（跨部门拉群排查，缺乏不可篡改审计链）`,
        '财务金额为基于输入参数的透明风险敞口估算，供架构评审参考，不构成任何收益保证。'
      ]
    },
    {
      stageNumber: 3,
      key: 'gate_intercept',
      label: 'Stage 3 · NexusClaw 门禁拦截',
      tone: 'ok',
      headline: `确定性门禁实时拦截（实测中位耗时 ${scenario.gatewayOverheadP50Ms} ms）`,
      summary: `在请求进入大模型或底层数据库之前执行确定性拦截：风险波及量压减 ${riskReductionPct}%（残余估算 ${governedResidualCount.toLocaleString('en-US')} 条），同时保持极低延迟开销。`,
      codeTitle: 'NexusClaw 确定性门禁逐层拦截日志',
      codeBody: scenario.interceptLog,
      bullets: [
        `NexusClaw 实测基线：${scenario.governedMetricSummary}`,
        `推演规避处置敞口：¥${avoidedExposureCny.toLocaleString('en-US')}（受控残余敞口 ¥${governedCostCny.toLocaleString('en-US')}）`,
        `诚实残余边界：${scenario.residualBoundary}`
      ]
    },
    {
      stageNumber: 4,
      key: 'rollback_audit',
      label: 'Stage 4 · 确定性回滚与审计取证',
      tone: 'accent',
      headline: `提交后一键字节级回滚（p50 ${scenario.rollbackLatencyP50Ms} ms）+ SHA-256 哈希链审计取证`,
      summary: `真实 SQLite3 万行关系库压测已验证 150/150 次提交后一键回滚字节级还原（0.1042 ms p50），全部 2,751 条持久化审计日志通过 SHA-256 哈希链验签（CHAIN_VERIFIED）。`,
      codeTitle: '可导出 SHA-256 哈希链审计凭证（JSON）',
      codeBody: JSON.stringify(scenario.auditProof, null, 2),
      bullets: [
        `受控恢复窗口：约 ${scenario.recoveryMinutesGoverned} 分钟内完成回滚与合规取证归档`,
        '支持 4 语言零依赖 SDK 统一输出审计链：Java 17 (38 tests) / Python (48 tests) / Edge TS (26 tests) / 5 MCPs (31 tests)',
        '联合防线要求：数据库原生 RLS/视图 + Saga 外部补偿 DLQ + 组织审批职责分离。'
      ]
    }
  ];

  const markdownReport = exportIncidentReportMarkdown({ scenario, inputs: safeInputs, metrics, stages });

  return {
    scenario,
    inputs: safeInputs,
    metrics,
    stages,
    markdownReport
  };
}

/**
 * Generate downloadable Executive Incident Drill Report Markdown.
 */
export function exportIncidentReportMarkdown({ scenario, inputs, metrics, stages }) {
  return [
    `# NexusClaw 企业 AI 安全事故演练与损失测算报告（${scenario.code}）`,
    '',
    `> 演练日期：\`2026-12-29\` · 演练场景：**${scenario.title}** · 脱敏范式：${scenario.domainTag}`,
    '',
    '## 一、客观适用边界与模型声明',
    '- **适用边界**：若企业当前仅进行 1–2 周验证型 POC、个人效率脚本或公开只读知识问答，优先使用 Dify / Coze / n8n 等轻量工具即可，无需重型治理平台。',
    '- **测算声明**：本报告中的财务金额均为基于用户输入规模与处置成本参数的透明敞口估算，不构成任何收益承诺；所有拦截率与延迟指标均逐字引用可离线复现的公开实测基准。',
    '',
    '## 二、演练规模输入与损失敞口对照',
    '| 参数 / 指标 | 无防护基线 | NexusClaw 确定性治理 |',
    '| :--- | :---: | :---: |',
    `| 月均业务量 | ${inputs.monthlyVolume.toLocaleString('en-US')} 条 | ${inputs.monthlyVolume.toLocaleString('en-US')} 条 |`,
    `| 隔离区域 / 门店数 | ${inputs.regionStoreCount} | ${inputs.regionStoreCount} |`,
    `| 估算受影响记录 / 订单 | ${metrics.unprotectedImpactedCount.toLocaleString('en-US')} | ${metrics.governedResidualCount.toLocaleString('en-US')} |`,
    `| 估算应急处置批次数 | ${metrics.unprotectedIncidentBatches} | ${metrics.governedIncidentBatches} |`,
    `| 估算处置成本敞口（CNY） | ¥${metrics.unprotectedCostCny.toLocaleString('en-US')} | ¥${metrics.governedCostCny.toLocaleString('en-US')} |`,
    `| 推演规避敞口 / 风险压减 | — | ¥${metrics.avoidedExposureCny.toLocaleString('en-US')} (${metrics.riskReductionPct}%) |`,
    `| 门禁中位耗时 / 回滚 p50 | — | ${metrics.gatewayOverheadP50Ms} ms / ${metrics.rollbackLatencyP50Ms} ms |`,
    `| 估算故障恢复时长 | ${metrics.recoveryMinutesUnprotected} 分钟 | ${metrics.recoveryMinutesGoverned} 分钟 |`,
    '',
    '## 三、四阶段推演时间线（Stage 1 → Stage 4）',
    ...stages.flatMap((st) => [
      `### ${st.label}：${st.headline}`,
      st.summary,
      '',
      ...st.bullets.map((b) => `- ${b}`),
      '',
      '```text',
      st.codeBody,
      '```',
      ''
    ]),
    '## 四、引用的公开可复现基准证据',
    '- **FLG-04 v1.0（n=6,000）& v2.0（n=15,000）**：Track A 纯正则实体漏检 `35.16%`、BOM/SKU 误杀 `100.00%` vs Pre-Model Gateway `99.76%` F1 / `0.50%` 误杀；Track B 五层 SQL 拦截 `99.56%` / `0.43%` 误报；Track C OAuth `4.00%` vs HITL + ETag `99.60%`（ETag `100.00%` / Saga `98.00%` + DLQ `100.00%`）；Track D 多语种 `99.81%`；Track E 3D 归档泄露 `90.00% -> 0.47%`。',
    '- **Real SQLite3 万行关系库压测**：`10,500` 行、`36` 数据库强制视图、`2,500` 实测操作 `100%` 拦截 / `0` 泄露（无防护泄露 `983,814` 行），良性读取 `0.3385 ms` p50，`150/150` 提交后一键回滚 `0.1042 ms` p50。',
    '- **FLG-02 长周期 RSI（30,550 次重置）**：通过率 `v0 43.50% -> v5 94.40%`，老场景回归 `0.00%`（无治理基线 `32.41%`），诚实保留 `5.60%` 不可约边界。',
    '- **4 语言零依赖 SDK & MCP**：Java 17（`38` 单测）、Python（`48` 单测）、Edge TS（`26` 单测）、5 MCP（`31` 测试）。',
    '',
    '## 五、诚实残余边界与工程联防建议',
    `- ${scenario.residualBoundary}`,
    '- 请务必在生产环境保留数据库原生 RLS/视图、外部补偿 DLQ 与审批职责分离。'
  ].join('\n');
}
