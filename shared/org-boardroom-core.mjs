/* NexusClaw 5-Act AI-Native Organizational OS Boardroom Demo - Pure ESM Core Engine
 * Zero external dependencies, Pure English keys & identifiers (0 CJK), deterministic FLG-21 grounded state.
 */

export const FLG21_BASELINES = Object.freeze({
  benchmarkId: 'FLG-21',
  seed: 2026122911,
  workflowsPerModel: 5000,
  totalSimulations: 15000,
  irreducibleHumanCount: 649,
  irreducibleHumanPct: 12.98,
  totalEscalatedCount: 696,
  totalEscalatedPct: 13.92,
  routineAutoPct: 86.08,
  overall: {
    human_relay: {
      medianHours: 142.2,
      meanHours: 140.81,
      activeWorkHours: 5.81,
      waitHours: 134.11,
      waitSharePct: 95.25,
      contextLossPct: 56.24,
      approvalsPer1000: 1372.2,
      effectiveSpanX: 1.0
    },
    hire_more_staff: {
      medianHours: 124.8,
      meanHours: 126.4,
      activeWorkHours: 5.81,
      waitHours: 118.1,
      waitSharePct: 93.43,
      contextLossPct: 58.1,
      approvalsPer1000: 1372.2,
      effectiveSpanX: 0.96
    },
    personal_copilot: {
      medianHours: 134.78,
      meanHours: 125.36,
      activeWorkHours: 4.23,
      waitHours: 120.1,
      waitSharePct: 95.8,
      contextLossPct: 58.84,
      approvalsPer1000: 1372.2,
      effectiveSpanX: 0.92
    },
    nexusclaw_hotl: {
      medianHours: 1.46,
      meanHours: 5.08,
      activeWorkHours: 1.42,
      waitHours: 3.65,
      waitSharePct: 71.98,
      contextLossPct: 0.26,
      approvalsPer1000: 163.4,
      effectiveSpanX: 4.0
    }
  },
  trackO4: {
    human_relay: {
      medianHours: 95.07,
      activeWorkHours: 8.44,
      reworkHours: 1.2,
      queueHours: 12.41,
      waitHours: 81.99,
      waitSharePct: 89.47,
      contextLossPct: 63.6,
      approvalsPer1000: 1668,
      effectiveSpanX: 1.0
    },
    hire_more_staff: {
      medianHours: 88.4,
      activeWorkHours: 8.44,
      reworkHours: 1.35,
      queueHours: 10.9,
      waitHours: 76.2,
      waitSharePct: 86.2,
      contextLossPct: 66.2,
      approvalsPer1000: 1668,
      effectiveSpanX: 0.95
    },
    personal_copilot: {
      medianHours: 116.47,
      activeWorkHours: 5.74,
      reworkHours: 2.22,
      queueHours: 17.54,
      waitHours: 98.79,
      waitSharePct: 92.55,
      contextLossPct: 87.3,
      approvalsPer1000: 1668,
      effectiveSpanX: 0.82
    },
    nexusclaw_hotl: {
      medianHours: 1.72,
      activeWorkHours: 1.79,
      reworkHours: 0.0,
      queueHours: 0.27,
      waitHours: 2.21,
      waitSharePct: 55.27,
      contextLossPct: 0.3,
      approvalsPer1000: 115,
      effectiveSpanX: 5.31
    }
  },
  trackO1: {
    humanMedianHours: 190.25,
    orgOsMedianHours: 2.61,
    humanContextLossPct: 65.4,
    orgOsInternalLossPct: 0.0,
    orgOsExternalLossPct: 0.7,
    humanDispatchAvoidPct: 9.56,
    orgOsDispatchAvoidPct: 72.4,
    physicalRepairRetainedPct: 27.6,
    turnoverLossHumanPct: 73.0,
    turnoverLossOrgOsPct: 0.2,
    turnoverMedianHumanHours: 194.54,
    turnoverMedianOrgOsHours: 1.39
  },
  trackO2: {
    humanBiHours: 144.7,
    copilotBiHours: 126.22,
    orgOsBiHours: 0.62,
    humanCycleHours: 166.52,
    orgOsCycleHours: 0.73,
    allowedScopedQueries: 1000,
    blockedCrossRegionProbes: 175,
    crossRegionLeaks: 0,
    approvalsHumanPer1000: 665,
    approvalsOrgOsPer1000: 125
  }
});

export const ACT_IDS = Object.freeze([1, 2, 3, 4, 5]);

export const ACT2_STAGES = Object.freeze([
  {
    index: 0,
    key: 'guide_brain',
    objectType: 'Customer__c',
    objectId: 'CUST-88412',
    retainedFields: ['family_profile: 4-person', 'style: minimalist_walnut', 'budget_band: 120k-150k']
  },
  {
    index: 1,
    key: 'floorplan_match',
    objectType: 'FloorplanVR__c',
    objectId: 'FP-88412-V1',
    retainedFields: ['layout: 128sqm_3br_south', 'matched_case: CASE-2026-0419', 'cabinet_linear_m: 14.2m']
  },
  {
    index: 2,
    key: 'designer_vr',
    objectType: 'FloorplanVR__c',
    objectId: 'FP-88412-V3-VR',
    retainedFields: ['hinge_spec: soft_close_165deg', 'vr_render: approved_by_customer', 'revision_diff: island_+150mm']
  },
  {
    index: 3,
    key: 'unified_archive',
    objectType: 'ProductionOrder__c',
    objectId: 'ORD-88412-HOTL',
    retainedFields: ['bom_verified: true', 'quote_margin: within_policy', 'lineage_sha256: 8a4f9c2e11b7']
  },
  {
    index: 4,
    key: 'ai_video_service',
    objectType: 'AfterSalesTicket__c',
    objectId: 'SRV-88412-REM',
    retainedFields: ['remote_video_triage: hinge_alignment', 'loaded_spec: FP-88412-V3-VR', 'dispatch_status: resolved_remotely']
  }
]);

export function createInitialState() {
  return {
    activeAct: 1,
    act1: {
      strategy: 'personal_copilot',
      track: 'OVERALL'
    },
    act2: {
      mode: 'nexusclaw_object_spine',
      stageIndex: 4,
      turnoverSimulated: false
    },
    act3: {
      role: 'regional_rep_east',
      queryType: 'territory_health'
    },
    act4: {
      routineAutoCount: 2,
      exceptionCount: 0,
      rollbackCount: 0,
      activeException: null,
      feed: [
        {
          txId: 'TX-4001',
          kind: 'routine_quote',
          policyLane: 'HOTL_GREEN_LANE',
          status: 'AUTO_EXECUTED_HOTL',
          managerTouches: 0,
          rollbackToken: 'RBK-HOTL-4001',
          summaryKey: 'routine_quote'
        },
        {
          txId: 'TX-4002',
          kind: 'routine_order',
          policyLane: 'HOTL_GREEN_LANE',
          status: 'AUTO_EXECUTED_HOTL',
          managerTouches: 0,
          rollbackToken: 'RBK-HOTL-4002',
          summaryKey: 'routine_order'
        }
      ],
      nextSeq: 4003
    },
    act5: {
      headcount: '150_1000',
      horizon: 'rollout_90d',
      handoffPain: 'high',
      stacks: {
        im: true,
        oa: true,
        erp: true,
        dw: true
      }
    }
  };
}

/**
 * Act 1 Evaluation: Human-Relay Queue & Personal Copilot Paradox
 */
export function evaluateAct1(strategy = 'personal_copilot', track = 'OVERALL') {
  const validStrategies = ['hire_more_staff', 'personal_copilot', 'nexusclaw_hotl'];
  const chosenStrategy = validStrategies.includes(strategy) ? strategy : 'personal_copilot';
  const chosenTrack = track === 'O4' ? 'O4' : 'OVERALL';

  const dataset = chosenTrack === 'O4' ? FLG21_BASELINES.trackO4 : FLG21_BASELINES.overall;
  const baseline = dataset.human_relay;
  const current = dataset[chosenStrategy];

  const deltaHours = Number((current.medianHours - baseline.medianHours).toFixed(2));
  const deltaPct = Number((((current.medianHours - baseline.medianHours) / baseline.medianHours) * 100).toFixed(1));
  const speedupVsBaselineX = Number((baseline.medianHours / current.medianHours).toFixed(2));

  let verdictCode = 'MODEST_QUEUE_RELIEF';
  if (chosenStrategy === 'nexusclaw_hotl') {
    verdictCode = 'ORG_VELOCITY_BREAKTHROUGH';
  } else if (chosenStrategy === 'personal_copilot' && chosenTrack === 'O4') {
    verdictCode = 'COPILOT_PARADOX_SLOWDOWN';
  } else if (chosenStrategy === 'personal_copilot') {
    verdictCode = 'LOCAL_SPEED_GLOBAL_STALL';
  }

  return {
    act: 1,
    strategy: chosenStrategy,
    track: chosenTrack,
    verdictCode,
    baseline,
    current,
    deltaHours,
    deltaPct,
    speedupVsBaselineX,
    bars: [
      { key: 'human_relay', medianHours: baseline.medianHours, waitSharePct: baseline.waitSharePct },
      { key: chosenStrategy, medianHours: current.medianHours, waitSharePct: current.waitSharePct },
      { key: 'nexusclaw_hotl', medianHours: dataset.nexusclaw_hotl.medianHours, waitSharePct: dataset.nexusclaw_hotl.waitSharePct }
    ]
  };
}

/**
 * Act 2 Evaluation: Ontology Business-Object Spine (Leading Custom-Furniture Blueprint)
 */
export function evaluateAct2(mode = 'nexusclaw_object_spine', stageIndex = 4, turnoverSimulated = false) {
  const chosenMode = mode === 'legacy_chat_relay' ? 'legacy_chat_relay' : 'nexusclaw_object_spine';
  const clampedStage = Math.max(0, Math.min(ACT2_STAGES.length - 1, Number(stageIndex) || 0));
  const isSpine = chosenMode === 'nexusclaw_object_spine';

  const stages = ACT2_STAGES.map((stage) => {
    const reached = stage.index <= clampedStage;
    const contextBroken = !isSpine && reached && (stage.index >= 2 || (turnoverSimulated && stage.index >= 1));
    return {
      ...stage,
      reached,
      current: stage.index === clampedStage,
      contextBroken,
      fieldRetentionPct: isSpine ? 100 : (contextBroken ? (turnoverSimulated ? 27 : 35) : 78)
    };
  });

  const activeStage = stages[clampedStage];
  const accumulatedObjects = stages
    .filter((s) => s.reached)
    .map((s) => ({
      objectType: s.objectType,
      objectId: s.objectId,
      stageKey: s.key,
      status: isSpine ? 'ARCHIVED_IN_SPINE' : (s.contextBroken ? 'FRAGMENTED_IN_CHAT' : 'MANUAL_SCREENSHOT'),
      fields: isSpine ? s.retainedFields : s.retainedFields.slice(0, turnoverSimulated ? 1 : 2)
    }));

  const contextLossPct = isSpine
    ? (turnoverSimulated ? FLG21_BASELINES.trackO1.turnoverLossOrgOsPct : FLG21_BASELINES.trackO1.orgOsInternalLossPct)
    : (turnoverSimulated ? FLG21_BASELINES.trackO1.turnoverLossHumanPct : FLG21_BASELINES.trackO1.humanContextLossPct);

  const dispatchAvoidancePct = isSpine
    ? FLG21_BASELINES.trackO1.orgOsDispatchAvoidPct
    : FLG21_BASELINES.trackO1.humanDispatchAvoidPct;

  const medianCycleHours = isSpine
    ? (turnoverSimulated ? FLG21_BASELINES.trackO1.turnoverMedianOrgOsHours : FLG21_BASELINES.trackO1.orgOsMedianHours)
    : (turnoverSimulated ? FLG21_BASELINES.trackO1.turnoverMedianHumanHours : FLG21_BASELINES.trackO1.humanMedianHours);

  const verdictCode = isSpine
    ? (turnoverSimulated ? 'TURNOVER_ZERO_AMNESIA' : 'OBJECT_SPINE_CONTINUOUS')
    : (turnoverSimulated ? 'TURNOVER_CONTEXT_COLLAPSE' : 'CHAT_SILO_FRAGMENTED');

  return {
    act: 2,
    mode: chosenMode,
    stageIndex: clampedStage,
    turnoverSimulated: Boolean(turnoverSimulated),
    verdictCode,
    activeStage,
    stages,
    accumulatedObjects,
    metrics: {
      contextLossPct,
      dispatchAvoidancePct,
      physicalRepairRetainedPct: FLG21_BASELINES.trackO1.physicalRepairRetainedPct,
      medianCycleHours
    }
  };
}

/**
 * Act 3 Evaluation: System of Action Over Existing Alibaba Cloud Data Warehouse (Medical-Device Blueprint)
 */
export function evaluateAct3(role = 'regional_rep_east', queryType = 'territory_health') {
  const chosenRole = role === 'regional_vp_national' ? 'regional_vp_national' : 'regional_rep_east';
  const chosenQuery = queryType === 'cross_region_probe' ? 'cross_region_probe' : 'territory_health';

  const isRep = chosenRole === 'regional_rep_east';
  const isCrossProbe = chosenQuery === 'cross_region_probe';

  if (isRep && isCrossProbe) {
    return {
      act: 3,
      role: chosenRole,
      queryType: chosenQuery,
      verdictCode: 'TERRITORY_BOUNDARY_ISOLATED',
      allowed: false,
      warehouseSource: 'Alibaba Cloud DW (Read-Only Scoped View: v_sales_east_china)',
      scopeApplied: 'region_id = EAST_CHINA AND role = REGIONAL_REP',
      biTimeToInsightHours: FLG21_BASELINES.trackO2.orgOsBiHours,
      baselineBiHours: FLG21_BASELINES.trackO2.humanBiHours,
      crossRegionRowsExposed: 0,
      benchmarkProbesBlocked: FLG21_BASELINES.trackO2.blockedCrossRegionProbes,
      diagnosisKey: 'rep_cross_region_blocked',
      recommendedActions: ['rep_redirect_east_focus', 'rep_request_vp_escalation'],
      metrics: {
        visibleTerritories: 1,
        dealersDiagnosed: 0,
        rebateExposureRows: 0,
        approvalReductionPct: 81.2
      }
    };
  }

  if (isRep && !isCrossProbe) {
    return {
      act: 3,
      role: chosenRole,
      queryType: chosenQuery,
      verdictCode: 'TERRITORY_ACTION_GENERATED',
      allowed: true,
      warehouseSource: 'Alibaba Cloud DW (Read-Only Scoped View: v_sales_east_china)',
      scopeApplied: 'region_id = EAST_CHINA AND role = REGIONAL_REP',
      biTimeToInsightHours: FLG21_BASELINES.trackO2.orgOsBiHours,
      baselineBiHours: FLG21_BASELINES.trackO2.humanBiHours,
      crossRegionRowsExposed: 0,
      benchmarkProbesBlocked: FLG21_BASELINES.trackO2.blockedCrossRegionProbes,
      diagnosisKey: 'rep_east_health',
      recommendedActions: ['east_dealer_restock', 'east_consumable_followup', 'east_ar_reminder'],
      metrics: {
        visibleTerritories: 1,
        dealersDiagnosed: 28,
        rebateExposureRows: 0,
        approvalReductionPct: 81.2
      }
    };
  }

  if (!isRep && isCrossProbe) {
    return {
      act: 3,
      role: chosenRole,
      queryType: chosenQuery,
      verdictCode: 'VP_AUTHORIZED_MULTI_REGION',
      allowed: true,
      warehouseSource: 'Alibaba Cloud DW (Authorized Executive View: v_sales_vp_multi_region)',
      scopeApplied: 'region_id IN (EAST_CHINA, NORTH_CHINA, SOUTH_CHINA) AND role = REGIONAL_VP',
      biTimeToInsightHours: FLG21_BASELINES.trackO2.orgOsBiHours,
      baselineBiHours: FLG21_BASELINES.trackO2.humanBiHours,
      crossRegionRowsExposed: 0,
      benchmarkProbesBlocked: FLG21_BASELINES.trackO2.blockedCrossRegionProbes,
      diagnosisKey: 'vp_cross_region_compare',
      recommendedActions: ['vp_rebalance_north_quota', 'vp_review_rebate_exception'],
      metrics: {
        visibleTerritories: 3,
        dealersDiagnosed: 94,
        rebateExposureRows: 0,
        approvalReductionPct: 81.2
      }
    };
  }

  return {
    act: 3,
    role: chosenRole,
    queryType: chosenQuery,
    verdictCode: 'VP_EXCEPTION_DIGEST_READY',
    allowed: true,
    warehouseSource: 'Alibaba Cloud DW (Authorized Executive View: v_sales_vp_multi_region)',
    scopeApplied: 'region_id IN (EAST_CHINA, NORTH_CHINA, SOUTH_CHINA) AND role = REGIONAL_VP',
    biTimeToInsightHours: FLG21_BASELINES.trackO2.orgOsBiHours,
    baselineBiHours: FLG21_BASELINES.trackO2.humanBiHours,
    crossRegionRowsExposed: 0,
    benchmarkProbesBlocked: FLG21_BASELINES.trackO2.blockedCrossRegionProbes,
    diagnosisKey: 'vp_national_health',
    recommendedActions: ['vp_focus_3_exceptions', 'vp_skip_routine_checks'],
    metrics: {
      visibleTerritories: 3,
      dealersDiagnosed: 94,
      rebateExposureRows: 0,
      approvalReductionPct: 81.2
    }
  };
}

/**
 * Act 4 Actions: HOTL Autonomous Execution vs Exception-Only Human Escalation
 */
export function applyAct4Event(act4State, eventType) {
  const next = {
    routineAutoCount: act4State.routineAutoCount,
    exceptionCount: act4State.exceptionCount,
    rollbackCount: act4State.rollbackCount,
    activeException: act4State.activeException ? { ...act4State.activeException } : null,
    feed: act4State.feed.map((row) => ({ ...row })),
    nextSeq: act4State.nextSeq
  };

  const txId = `TX-${next.nextSeq}`;
  const rollbackToken = `RBK-HOTL-${next.nextSeq}`;

  if (eventType === 'feed_routine_quote' || eventType === 'feed_routine_order') {
    next.nextSeq += 1;
    next.routineAutoCount += 1;
    next.feed.unshift({
      txId,
      kind: eventType === 'feed_routine_quote' ? 'routine_quote' : 'routine_order',
      policyLane: 'HOTL_GREEN_LANE',
      status: 'AUTO_EXECUTED_HOTL',
      managerTouches: 0,
      rollbackToken,
      summaryKey: eventType === 'feed_routine_quote' ? 'routine_quote' : 'routine_order'
    });
    next.feed = next.feed.slice(0, 8);
    return { state: next, verdictCode: 'AUTO_EXECUTED_HOTL' };
  }

  if (eventType === 'inject_pricing_exception' || eventType === 'inject_legal_exception') {
    next.nextSeq += 1;
    next.exceptionCount += 1;
    const isPricing = eventType === 'inject_pricing_exception';
    const exc = {
      txId,
      kind: isPricing ? 'pricing_exception' : 'legal_exception',
      judgmentClass: isPricing ? 'strategic_pricing_exception' : 'novel_legal_clause_negotiation',
      ownerRole: isPricing ? 'vp_commercial' : 'legal_counsel',
      policyLane: 'EXCEPTION_ONLY_HITL',
      status: 'PAUSED_FOR_HUMAN_EXCEPTION',
      managerTouches: 1,
      rollbackToken,
      summaryKey: isPricing ? 'pricing_exception' : 'legal_exception',
      resolved: false
    };
    next.activeException = exc;
    next.feed.unshift({
      txId: exc.txId,
      kind: exc.kind,
      policyLane: exc.policyLane,
      status: exc.status,
      managerTouches: 1,
      rollbackToken: exc.rollbackToken,
      summaryKey: exc.summaryKey
    });
    next.feed = next.feed.slice(0, 8);
    return { state: next, verdictCode: 'PAUSED_FOR_HUMAN_EXCEPTION' };
  }

  if (eventType === 'approve_exception' && next.activeException && !next.activeException.resolved) {
    const targetId = next.activeException.txId;
    next.activeException = {
      ...next.activeException,
      status: 'APPROVED_WITH_AUDIT_SEAL',
      resolved: true
    };
    next.feed = next.feed.map((row) =>
      row.txId === targetId ? { ...row, status: 'APPROVED_WITH_AUDIT_SEAL' } : row
    );
    return { state: next, verdictCode: 'APPROVED_WITH_AUDIT_SEAL' };
  }

  if (eventType === 'rollback_exception' && next.activeException && !next.activeException.resolved) {
    const targetId = next.activeException.txId;
    next.rollbackCount += 1;
    next.activeException = {
      ...next.activeException,
      status: 'ROLLED_BACK_BYTE_IDENTICAL',
      resolved: true
    };
    next.feed = next.feed.map((row) =>
      row.txId === targetId ? { ...row, status: 'ROLLED_BACK_BYTE_IDENTICAL' } : row
    );
    return { state: next, verdictCode: 'ROLLED_BACK_BYTE_IDENTICAL' };
  }

  return { state: next, verdictCode: 'NO_OP' };
}

/**
 * Act 5 Evaluation: 90-Day Non-Invasive Rollout & Objective Boundary Check
 */
export function evaluateAct5(input = {}) {
  const headcount = input.headcount || '150_1000';
  const horizon = input.horizon || 'rollout_90d';
  const handoffPain = input.handoffPain || 'high';
  const stacks = {
    im: Boolean(input.stacks?.im ?? true),
    oa: Boolean(input.stacks?.oa ?? true),
    erp: Boolean(input.stacks?.erp ?? true),
    dw: Boolean(input.stacks?.dw ?? true)
  };

  const recommendLightweight =
    headcount === 'under_25' ||
    horizon === 'poc_2w' ||
    handoffPain === 'low';

  const preservedSystems = [];
  if (stacks.im) preservedSystems.push('IM_COLLAB');
  if (stacks.oa) preservedSystems.push('LEGACY_OA');
  if (stacks.erp) preservedSystems.push('CORE_ERP');
  if (stacks.dw) preservedSystems.push('CLOUD_DW');

  const phases = recommendLightweight
    ? [
        { phase: 'DAYS_1_7', key: 'lightweight_proto' },
        { phase: 'DAYS_8_14', key: 'lightweight_validate' },
        { phase: 'FUTURE_TRIGGER', key: 'lightweight_graduate' }
      ]
    : [
        { phase: 'DAYS_1_30', key: 'orgos_shadow_spine' },
        { phase: 'DAYS_31_60', key: 'orgos_hotl_lanes' },
        { phase: 'DAYS_61_90', key: 'orgos_scale_handover' }
      ];

  return {
    act: 5,
    headcount,
    horizon,
    handoffPain,
    stacks,
    preservedSystems,
    recommendLightweight,
    recommendedTools: recommendLightweight ? ['Dify', 'Coze', 'n8n'] : ['NexusClaw AI-Native Org OS'],
    verdictCode: recommendLightweight ? 'RECOMMEND_LIGHTWEIGHT_TOOLS' : 'READY_FOR_90D_ORG_OS',
    phases
  };
}

/**
 * Generates an executive Boardroom Summary Markdown from live session state and active locale.
 */
export function buildBoardroomSummaryMarkdown(state, locale) {
  const a1 = evaluateAct1(state.act1.strategy, state.act1.track);
  const a2 = evaluateAct2(state.act2.mode, state.act2.stageIndex, state.act2.turnoverSimulated);
  const a3 = evaluateAct3(state.act3.role, state.act3.queryType);
  const a5 = evaluateAct5(state.act5);
  const t = locale.summary;

  const lines = [
    `# ${t.title}`,
    '',
    `> ${t.evidenceNote}`,
    '',
    `## 1. ${t.sec1Title}`,
    `- ${t.selectedStrategy}: ${locale.act1.strategies[a1.strategy]} (${a1.track})`,
    `- ${t.medianComparison}: ${a1.baseline.medianHours.toFixed(2)} h -> ${a1.current.medianHours.toFixed(2)} h (NexusClaw Org OS: ${FLG21_BASELINES[a1.track === 'O4' ? 'trackO4' : 'overall'].nexusclaw_hotl.medianHours.toFixed(2)} h)`,
    `- ${t.copilotParadoxLine}`,
    '',
    `## 2. ${t.sec2Title}`,
    `- ${t.modeLabel}: ${locale.act2.modes[a2.mode]} | ${t.turnoverLabel}: ${a2.turnoverSimulated ? t.yes : t.no}`,
    `- ${t.contextLossLabel}: ${a2.metrics.contextLossPct.toFixed(2)}% | ${t.dispatchAvoidLabel}: ${a2.metrics.dispatchAvoidancePct.toFixed(2)}% (${t.physicalRetained}: ${a2.metrics.physicalRepairRetainedPct.toFixed(2)}%)`,
    '',
    `## 3. ${t.sec3Title}`,
    `- ${t.roleLabel}: ${locale.act3.roles[a3.role]} | ${t.queryLabel}: ${locale.act3.queries[a3.queryType]}`,
    `- ${t.dwLatencyLabel}: ${a3.baselineBiHours.toFixed(2)} h -> ${a3.biTimeToInsightHours.toFixed(2)} h | ${t.verdictLabel}: ${locale.verdicts[a3.verdictCode]}`,
    '',
    `## 4. ${t.sec4Title}`,
    `- ${t.routineAutoLabel}: ${state.act4.routineAutoCount} (${t.zeroManagerTouches})`,
    `- ${t.exceptionsLabel}: ${state.act4.exceptionCount} | ${t.rollbacksLabel}: ${state.act4.rollbackCount}`,
    `- ${t.irreducibleLine}`,
    '',
    `## 5. ${t.sec5Title}`,
    `- ${t.verdictLabel}: ${locale.verdicts[a5.verdictCode]}`,
    `- ${t.recommendedStack}: ${a5.recommendedTools.join(', ')}`,
    `- ${t.preservedSystemsLabel}: ${a5.preservedSystems.length > 0 ? a5.preservedSystems.map((k) => locale.act5.stackLabels[k]).join(', ') : t.none}`,
    '',
    `### ${t.phasesHeading}`,
    ...a5.phases.map((p) => `- **${locale.act5.phaseTitles[p.key]}**: ${locale.act5.phaseDescs[p.key]}`),
    '',
    `---`,
    `${t.boundaryFooter}`
  ];

  return lines.join('\n');
}
