/**
 * NexusClaw Module 75: Zero-Dependency HOTL vs Human-Relay Interactive Simulator Core
 * Grounded deterministically in FLG-21 (seed=2026122911, 5,000 workflows x 3 models).
 * Pure ASCII / Pure ESM: zero external runtime dependencies, zero DOM assumptions.
 */

export const FLG21_CANONICAL_SUMMARY = Object.freeze({
  seed: 2026122911,
  workflowsPerModel: 5000,
  totalSimulations: 15000,
  overallMedianHumanHours: 142.2,
  overallMedianCopilotHours: 134.78,
  overallMedianHotlHours: 1.46,
  overallCompressionVsHumanX: 97.41,
  overallCompressionVsCopilotX: 92.32,
  humanWaitReductionPct: 97.28,
  managerLoadReductionPct: 88.09,
  effectiveSpanMultiplier: 4.0,
  o4ParadoxSlowdownPct: 22.5,
  irreducibleHumanJudgmentCount: 649,
  irreducibleHumanJudgmentPct: 12.98,
  totalHumanEscalationsCount: 696,
  totalHumanEscalationsPct: 13.92,
  sqliteLineageRows: 23752,
  o2CrossRegionProbesBlocked: 175
});

export const EXCEPTION_CLASSES = Object.freeze({
  strategic_pricing_exception: Object.freeze({
    id: "strategic_pricing_exception",
    authorityRole: "vp_commercial",
    flg21Count: 151,
    hotlMedianHours: 18.74,
    humanRelayMedianHours: 98.04,
    rollbackHandle: "snap_price_4a92e1"
  }),
  ambiguous_cross_bu_resource_tradeoff: Object.freeze({
    id: "ambiguous_cross_bu_resource_tradeoff",
    authorityRole: "bu_general_manager",
    flg21Count: 143,
    hotlMedianHours: 20.22,
    humanRelayMedianHours: 147.26,
    rollbackHandle: "snap_bu_7c30b8"
  }),
  high_emotion_customer_deescalation: Object.freeze({
    id: "high_emotion_customer_deescalation",
    authorityRole: "customer_director",
    flg21Count: 136,
    hotlMedianHours: 20.75,
    humanRelayMedianHours: 193.01,
    rollbackHandle: "snap_cust_2f18d4"
  }),
  novel_legal_clause_negotiation: Object.freeze({
    id: "novel_legal_clause_negotiation",
    authorityRole: "legal_counsel",
    flg21Count: 106,
    hotlMedianHours: 20.89,
    humanRelayMedianHours: 71.56,
    rollbackHandle: "snap_legal_9e55a2"
  })
});

export const SCENARIOS = Object.freeze({
  custom_order: Object.freeze({
    id: "custom_order",
    trackCode: "O1",
    baseHuman: Object.freeze({
      medianHours: 190.25,
      activeHours: 7.92,
      queueWaitHours: 171.41,
      contextLossPct: 65.4,
      humanHops: 6,
      approvalTouches: 4
    }),
    baseCopilot: Object.freeze({
      medianHours: 168.14,
      activeHours: 6.12,
      queueWaitHours: 151.72,
      contextLossPct: 61.9,
      humanHops: 6,
      approvalTouches: 4
    }),
    baseHotl: Object.freeze({
      medianHours: 2.61,
      activeHours: 2.58,
      queueWaitHours: 0.4,
      contextLossPct: 0.7,
      humanHops: 0,
      approvalTouches: 0,
      rollbackHandle: "snap_ord_o1_88412"
    }),
    hops: Object.freeze([
      { stageCode: "capture_floorplan", humanH: 18.4, copilotH: 15.2, hotlH: 0.35, hotlActor: "digital_showroom_guide" },
      { stageCode: "vr_design_sync", humanH: 48.2, copilotH: 42.6, hotlH: 0.72, hotlActor: "digital_vr_archivist" },
      { stageCode: "bom_quote_gate", humanH: 54.6, copilotH: 49.8, hotlH: 0.44, hotlActor: "hotl_quote_policy_gate" },
      { stageCode: "video_after_sales", humanH: 69.05, copilotH: 60.54, hotlH: 1.1, hotlActor: "ai_video_triage_worker" }
    ])
  }),
  regional_bi: Object.freeze({
    id: "regional_bi",
    trackCode: "O2",
    baseHuman: Object.freeze({
      medianHours: 166.52,
      activeHours: 4.15,
      queueWaitHours: 168.16,
      contextLossPct: 39.7,
      humanHops: 5,
      approvalTouches: 3
    }),
    baseCopilot: Object.freeze({
      medianHours: 145.07,
      activeHours: 2.94,
      queueWaitHours: 147.35,
      contextLossPct: 36.6,
      humanHops: 5,
      approvalTouches: 3
    }),
    baseHotl: Object.freeze({
      medianHours: 0.62,
      activeHours: 0.82,
      queueWaitHours: 0.3,
      contextLossPct: 0.1,
      humanHops: 0,
      approvalTouches: 0,
      rollbackHandle: "snap_dw_o2_1175a"
    }),
    hops: Object.freeze([
      { stageCode: "field_query_intake", humanH: 22.0, copilotH: 18.4, hotlH: 0.08, hotlActor: "regional_sales_copilot" },
      { stageCode: "dw_rbac_scope_check", humanH: 41.2, copilotH: 36.8, hotlH: 0.04, hotlActor: "alicloud_dw_rbac_gate" },
      { stageCode: "analyst_sql_batch", humanH: 76.8, copilotH: 66.2, hotlH: 0.28, hotlActor: "scoped_bi_synthesizer" },
      { stageCode: "regional_action_sync", humanH: 26.52, copilotH: 23.67, hotlH: 0.22, hotlActor: "object_spine_dispatcher" }
    ])
  }),
  multi_role_rfp: Object.freeze({
    id: "multi_role_rfp",
    trackCode: "O4",
    baseHuman: Object.freeze({
      medianHours: 95.07,
      activeHours: 8.44,
      queueWaitHours: 12.41,
      contextLossPct: 63.6,
      humanHops: 7,
      approvalTouches: 5
    }),
    baseCopilot: Object.freeze({
      medianHours: 116.47,
      activeHours: 5.74,
      queueWaitHours: 17.54,
      contextLossPct: 87.3,
      humanHops: 7,
      approvalTouches: 5
    }),
    baseHotl: Object.freeze({
      medianHours: 1.72,
      activeHours: 1.79,
      queueWaitHours: 0.27,
      contextLossPct: 0.3,
      humanHops: 0,
      approvalTouches: 0,
      rollbackHandle: "snap_rfp_o4_5538c"
    }),
    hops: Object.freeze([
      { stageCode: "rfp_draft_assembly", humanH: 19.6, copilotH: 12.4, hotlH: 0.42, hotlActor: "object_rfp_builder" },
      { stageCode: "cross_role_reconcile", humanH: 28.4, copilotH: 46.8, hotlH: 0.48, hotlActor: "shared_object_validator" },
      { stageCode: "legal_deal_desk_queue", humanH: 31.2, copilotH: 42.1, hotlH: 0.46, hotlActor: "hotl_clause_policy_gate" },
      { stageCode: "final_submission_sync", humanH: 15.87, copilotH: 15.17, hotlH: 0.36, hotlActor: "digital_bid_coordinator" }
    ])
  })
});

export const TEAM_SCALES = Object.freeze({
  small_under_25: Object.freeze({ id: "small_under_25", queueMultiplier: 0.28, useLighterTools: true }),
  mid_200: Object.freeze({ id: "mid_200", queueMultiplier: 1.0, useLighterTools: false }),
  enterprise_1000: Object.freeze({ id: "enterprise_1000", queueMultiplier: 1.24, useLighterTools: false })
});

function round2(n) {
  return Math.round(n * 100) / 100;
}

/**
 * Deterministic 30-second HOTL vs Human-Relay organizational simulator.
 * @param {object} params
 * @returns {object}
 */
export function simulateOrgWorkflow(params = {}) {
  const scenarioId = Object.prototype.hasOwnProperty.call(SCENARIOS, params.scenarioId)
    ? params.scenarioId
    : "multi_role_rfp";
  const teamScaleId = Object.prototype.hasOwnProperty.call(TEAM_SCALES, params.teamScale)
    ? params.teamScale
    : "mid_200";
  const exceptionTriggered = Boolean(params.exceptionTriggered);
  const exceptionClassId = Object.prototype.hasOwnProperty.call(EXCEPTION_CLASSES, params.exceptionClass)
    ? params.exceptionClass
    : "strategic_pricing_exception";

  const scenario = SCENARIOS[scenarioId];
  const scale = TEAM_SCALES[teamScaleId];
  const exc = EXCEPTION_CLASSES[exceptionClassId];
  const qm = scale.queueMultiplier;

  const humanMedian = round2(scenario.baseHuman.medianHours * qm);
  const humanQueue = round2(scenario.baseHuman.queueWaitHours * qm);
  const copilotMedian = round2(scenario.baseCopilot.medianHours * qm);
  const copilotQueue = round2(scenario.baseCopilot.queueWaitHours * qm);

  const hotlMedian = exceptionTriggered
    ? round2(Math.max(scenario.baseHotl.medianHours, exc.hotlMedianHours * (teamScaleId === "small_under_25" ? 0.5 : 1.0)))
    : round2(scenario.baseHotl.medianHours);

  const hotlQueue = exceptionTriggered ? round2(hotlMedian - scenario.baseHotl.activeHours) : scenario.baseHotl.queueWaitHours;
  const hotlApprovalTouches = exceptionTriggered ? 1 : 0;
  const hotlHumanHops = exceptionTriggered ? 1 : 0;
  const hotlLaneStatus = exceptionTriggered ? "EXCEPTION_ESCALATED_TO_HUMAN" : "HOTL_GREEN_LANE_AUTONOMOUS";

  const paradoxDeltaPct = round2(((copilotMedian - humanMedian) / humanMedian) * 100);
  const isSlowerThanHumanRelay = copilotMedian > humanMedian;
  const compressionVsHumanX = round2(humanMedian / Math.max(hotlMedian, 0.1));
  const compressionVsCopilotX = round2(copilotMedian / Math.max(hotlMedian, 0.1));
  const waitReductionPct = round2(Math.max(0, (1 - hotlQueue / Math.max(humanQueue, 0.1)) * 100));

  const maxHours = Math.max(humanMedian, copilotMedian, hotlMedian, 1);

  const hopTimeline = scenario.hops.map((hop, idx) => {
    const isFinalGate = idx === scenario.hops.length - 2;
    const hotlStageH = exceptionTriggered && isFinalGate ? round2(hotlMedian - scenario.baseHotl.medianHours + hop.hotlH) : hop.hotlH;
    const hotlActor = exceptionTriggered && isFinalGate ? exc.authorityRole : hop.hotlActor;
    return {
      stageCode: hop.stageCode,
      humanHours: round2(hop.humanH * qm),
      copilotHours: round2(hop.copilotH * qm),
      hotlHours: round2(hotlStageH),
      hotlActor,
      rollbackReady: !exceptionTriggered || !isFinalGate
    };
  });

  return {
    scenarioId,
    trackCode: scenario.trackCode,
    teamScale: teamScaleId,
    exceptionTriggered,
    exceptionClass: exceptionTriggered ? exc.id : "none",
    humanRelay: {
      medianHours: humanMedian,
      activeHours: scenario.baseHuman.activeHours,
      queueWaitHours: humanQueue,
      contextLossPct: scenario.baseHuman.contextLossPct,
      humanHops: scenario.baseHuman.humanHops,
      approvalTouches: scenario.baseHuman.approvalTouches,
      barPct: Math.min(100, Math.max(2, Math.round((humanMedian / maxHours) * 100)))
    },
    copilotSilo: {
      medianHours: copilotMedian,
      activeHours: scenario.baseCopilot.activeHours,
      queueWaitHours: copilotQueue,
      contextLossPct: scenario.baseCopilot.contextLossPct,
      humanHops: scenario.baseCopilot.humanHops,
      approvalTouches: scenario.baseCopilot.approvalTouches,
      coordinationParadoxDeltaPct: paradoxDeltaPct,
      isSlowerThanHumanRelay,
      barPct: Math.min(100, Math.max(2, Math.round((copilotMedian / maxHours) * 100)))
    },
    hotlOrgOs: {
      medianHours: hotlMedian,
      activeHours: scenario.baseHotl.activeHours,
      queueWaitHours: Math.max(0, hotlQueue),
      contextLossPct: scenario.baseHotl.contextLossPct,
      humanHops: hotlHumanHops,
      approvalTouches: hotlApprovalTouches,
      laneStatus: hotlLaneStatus,
      escalatedAuthority: exceptionTriggered ? exc.authorityRole : "none",
      rollbackHandle: exceptionTriggered ? exc.rollbackHandle : scenario.baseHotl.rollbackHandle,
      autoClosed: !exceptionTriggered,
      compressionVsHumanX,
      compressionVsCopilotX,
      waitReductionPct,
      barPct: Math.min(100, Math.max(2, Math.round((hotlMedian / maxHours) * 100)))
    },
    boundaryAdvice: {
      useLighterTools: scale.useLighterTools,
      recommendedStack: scale.useLighterTools ? "Dify / Coze / n8n" : "NexusClaw AI-Native Org OS (HOTL + SoA Spine)"
    },
    hopTimeline
  };
}
