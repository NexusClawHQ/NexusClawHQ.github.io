// NexusClaw Tool #26 Core Engine: 90-Day Non-Invasive Overlay & HOTL Rollout Planner
// Zero external dependencies, Pure-EN (0 CJK), honest <25 staff / 1-2 week POC Dify/Coze/n8n boundary.

export const COMPANY_SIZES = {
  under_25: {
    id: 'under_25',
    labelEn: '<25 Staff (Flat Startup / Small Team)',
    isSmallBoundary: true,
    starterObjectsCount: 6,
    starterRolesCount: 2,
    connectorEffortDays: 3,
    governanceTier: 'Lightweight POC (Recommend Dify / Coze / n8n)',
  },
  '25_150': {
    id: '25_150',
    labelEn: '25-150 Staff (Growth Multi-Department)',
    isSmallBoundary: false,
    starterObjectsCount: 14,
    starterRolesCount: 4,
    connectorEffortDays: 6,
    governanceTier: 'Standard Overlay (Scoped RBAC + Reversible Rollback)',
  },
  '150_1000': {
    id: '150_1000',
    labelEn: '150-1,000 Staff (Multi-Region / Chain / Manufacturing)',
    isSmallBoundary: false,
    starterObjectsCount: 24,
    starterRolesCount: 7,
    connectorEffortDays: 10,
    governanceTier: 'Regional Isolation Overlay (5-Layer RBAC + Pre-Write Snapshots + Lineage)',
  },
  over_1000: {
    id: 'over_1000',
    labelEn: '1,000+ Staff (Enterprise Group / Cross-BU)',
    isSmallBoundary: false,
    starterObjectsCount: 36,
    starterRolesCount: 11,
    connectorEffortDays: 14,
    governanceTier: 'Multi-BU Federated Overlay (Region Walls + PII Scrubbing + Immutable Audit)',
  },
};

export const STACK_CONNECTORS = {
  feishu: {
    id: 'feishu',
    nameEn: 'Feishu (Lark)',
    category: 'IM & Collaboration',
    whitespaceNoteEn: 'Fills autonomous execution whitespace: keeps Feishu as human inbox & exception card surface while moving state out of ephemeral chats into 72 structured objects.',
    w1Mode: 'Read-only event listener for thread summaries & approval card webhooks',
    w5Mode: 'Interactive 1-page exception HITL decision cards with 1-click approve/rollback',
    w9Mode: 'Bi-directional digital employee briefs & automated turnover warm-handover triggers',
    ripAndReplace: false,
  },
  dingtalk: {
    id: 'dingtalk',
    nameEn: 'DingTalk',
    category: 'IM & Approval Portal',
    whitespaceNoteEn: 'Keeps DingTalk familiar to frontline stores & managers while eliminating manual group chasing and routing routine approvals to 24x7 HOTL green-lanes.',
    w1Mode: 'Read-only group workflow telemetry & approval latency shadow capture',
    w5Mode: 'Policy-bounded auto-clearance sidecar + DingTalk exception escalation cards',
    w9Mode: 'Role-bound morning action briefs & automated store/region alert dispatch',
    ripAndReplace: false,
  },
  weaver_oa: {
    id: 'weaver_oa',
    nameEn: 'Weaver OA (Fanwei)',
    category: 'Serial Approval OA',
    whitespaceNoteEn: 'Overlays Weaver serial multi-tier OA flows without rewriting legacy forms; auto-clears routine green-lane requests and stamps audit receipts back to OA.',
    w1Mode: 'Read-only OA workflow log ingestion to measure tier-depth queue collapse',
    w5Mode: 'Green-lane sidecar pre-checks routine quotes/POs and writes reversible receipts',
    w9Mode: '85%+ routine OA requests cleared in ~9 min; only true policy exceptions reach human tiers',
    ripAndReplace: false,
  },
  kingdee: {
    id: 'kingdee',
    nameEn: 'Kingdee ERP',
    category: 'ERP System of Record',
    whitespaceNoteEn: 'Non-invasive System of Action overlay over Kingdee Cloud/K3: ERP stays authoritative ledger while digital employees execute pre-validated reversible writes.',
    w1Mode: 'Read-only API/view sync of SKU, BOM, inventory, and sales-order objects',
    w5Mode: 'Reversible write-back gateway with pre-write snapshots (RBK-* rollback tickets)',
    w9Mode: 'End-to-end quote -> order -> factory work order -> 3-way AP autonomous flow',
    ripAndReplace: false,
  },
  sap: {
    id: 'sap',
    nameEn: 'SAP ERP / S/4HANA',
    category: 'Enterprise ERP SoR',
    whitespaceNoteEn: 'Preserves clean SAP core via RFC/OData API overlay; eliminates manual swivel-chair spreadsheets without touching ABAP customizations.',
    w1Mode: 'Read-only OData/RFC mirror of master data, MRP shortages, and credit blocks',
    w5Mode: 'Policy-gated sandboxed writes for standard sales orders and urgent PRs',
    w9Mode: 'Cross-BU ECN propagation, automated shortage mitigation, and lineage audit trail',
    ripAndReplace: false,
  },
  salesforce: {
    id: 'salesforce',
    nameEn: 'Salesforce / Enterprise CRM',
    category: 'CRM System of Record',
    whitespaceNoteEn: 'Eliminates the 240.95 h/rep/yr manual CRM logging tax by automatically syncing structured object state from meetings, quotes, and service events.',
    w1Mode: 'Read-only account, opportunity, and renewal object hydration',
    w5Mode: 'Automated zero-form preference & interaction enrichment with field-level RBAC',
    w9Mode: 'Day-1 zero-amnesia rep handover dossiers + renewal & deal-desk green-lane',
    ripAndReplace: false,
  },
  aliyun_dw: {
    id: 'aliyun_dw',
    nameEn: 'Aliyun Cloud DW (AnalyticDB / MaxCompute)',
    category: 'Cloud Data Warehouse',
    whitespaceNoteEn: 'Wakes up cold data warehouses into live regional action briefs (<0.62 h insight) behind strict physical regional isolation views.',
    w1Mode: 'Read-only region-scoped SQL views (zero cross-region table exposure)',
    w5Mode: 'On-demand Regional Commercial Analyst (DW-04) diagnostics & anomaly alerts',
    w9Mode: 'Automated daily field sales action briefs (DW-05) & mix-margin coaching loops',
    ripAndReplace: false,
  },
};

export const PRIMARY_BOTTLENECKS = {
  approval_collapse: {
    id: 'approval_collapse',
    nameEn: 'Multi-Tier Serial Approval Collapse & Copilot Queue Surge',
    benchmarkAnchorEn: 'FLG-22 (synthetic): 84.18 h Serial OA / 142.83 h Copilot Surge -> 0.16 h (9.34 min) HOTL green-lane, 92.11% manager hours saved, 3.80x span',
    priorityObjects: ['OBJ-12', 'OBJ-17', 'OBJ-18', 'OBJ-19', 'OBJ-20', 'OBJ-41', 'OBJ-58', 'OBJ-60'],
    priorityRoles: ['DW-09', 'DW-11', 'DW-16', 'DW-25'],
    irreducibleHumanFocusEn: 'Below-floor strategic discounts, novel legal liability redlines, and hard credit overrides remain 100% human-approved.',
  },
  human_relay_order: {
    id: 'human_relay_order',
    nameEn: 'Cross-Department Human Relay & Blind After-Sales Dispatch',
    benchmarkAnchorEn: 'FLG-21 (synthetic): 142.20 h Human-Relay (95.25% wait) -> 1.46 h Org-OS (97.41x), 72.40% O1 remote video dispatch avoidance',
    priorityObjects: ['OBJ-01', 'OBJ-02', 'OBJ-09', 'OBJ-10', 'OBJ-11', 'OBJ-25', 'OBJ-32', 'OBJ-33', 'OBJ-36'],
    priorityRoles: ['DW-01', 'DW-02', 'DW-03', 'DW-06', 'DW-07'],
    irreducibleHumanFocusEn: 'Load-bearing structural design changes, bespoke flagship estates, and high-emotion customer escalations stay human-led.',
  },
  turnover_memory: {
    id: 'turnover_memory',
    nameEn: 'Employee Turnover Cliffs & IM Chat Context Evaporation',
    benchmarkAnchorEn: 'FLG-23 (synthetic): 21.69% IM / 46.61% CRM -> 95.17% 72-Object Spine 36m fidelity, 7.82x faster ramp, 217.48 h/rep/yr CRM tax saved',
    priorityObjects: ['OBJ-04', 'OBJ-08', 'OBJ-10', 'OBJ-34', 'OBJ-54', 'OBJ-62', 'OBJ-71'],
    priorityRoles: ['DW-01', 'DW-05', 'DW-19', 'DW-24'],
    irreducibleHumanFocusEn: 'Approximately 10.40% of strategic accounts with deep tacit executive trust mandate 100% human warm-handover introductions.',
  },
  cold_dw_bi: {
    id: 'cold_dw_bi',
    nameEn: 'Cold Cloud Data Warehouse Queues & Regional BI Isolation',
    benchmarkAnchorEn: 'FLG-21 Track O2 (synthetic): 0.62 h on-demand regional BI insight behind strict regional isolation walls',
    priorityObjects: ['OBJ-05', 'OBJ-44', 'OBJ-49', 'OBJ-50', 'OBJ-51', 'OBJ-52', 'OBJ-53', 'OBJ-59'],
    priorityRoles: ['DW-04', 'DW-05', 'DW-17', 'DW-25', 'DW-26'],
    irreducibleHumanFocusEn: 'Territory realignments, distributor terminations, and cross-region visibility grants require executive COO/VP sign-off.',
  },
  ecn_supply_chain: {
    id: 'ecn_supply_chain',
    nameEn: 'Manufacturing ECN Cascades & Supply Chain Shortage War Rooms',
    benchmarkAnchorEn: 'Ontology Discrete Manufacturing Templates: automated CAD BOM -> ECN -> MES work order -> alternate supplier loop',
    priorityObjects: ['OBJ-11', 'OBJ-15', 'OBJ-16', 'OBJ-25', 'OBJ-26', 'OBJ-27', 'OBJ-28', 'OBJ-55'],
    priorityRoles: ['DW-08', 'DW-10', 'DW-12', 'DW-17'],
    irreducibleHumanFocusEn: 'Safety-critical engineering deviations, single-source supplier switches, and air-freight expedites above cap escalate to VP Engineering/Supply Chain.',
  },
};

function clamp(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateRolloutPlan(rawInput = {}) {
  const sizeMeta = COMPANY_SIZES[rawInput.companySize] || COMPANY_SIZES['150_1000'];
  const rolloutGoal = rawInput.rolloutGoal === 'poc_1_2w' ? 'poc_1_2w' : 'overlay_90d';
  const bottleneck =
    PRIMARY_BOTTLENECKS[rawInput.primaryBottleneck] || PRIMARY_BOTTLENECKS.approval_collapse;
  const targetGreenLanePct = Math.round(clamp(rawInput.targetGreenLanePct, 70, 90, 85));
  const exceptionHitlPct = 100 - targetGreenLanePct;

  const requestedStack = Array.isArray(rawInput.stack) && rawInput.stack.length > 0
    ? rawInput.stack.filter((id) => Boolean(STACK_CONNECTORS[id]))
    : ['feishu', 'weaver_oa', 'kingdee'];

  const uniqueStackIds = [...new Set(requestedStack)];
  const connectors = uniqueStackIds.map((id) => STACK_CONNECTORS[id]);

  // Critical Honesty Feature: trigger lightweight tool banner if <25 staff OR 1-2 week POC
  const lightweightTriggered = sizeMeta.isSmallBoundary || rolloutGoal === 'poc_1_2w';
  const lightweightTriggerReasons = [];
  if (sizeMeta.isSmallBoundary) {
    lightweightTriggerReasons.push('Organization size is under 25 staff (<25 headcount boundary)');
  }
  if (rolloutGoal === 'poc_1_2w') {
    lightweightTriggerReasons.push('Target rollout horizon is a 1-2 week quick proof-of-concept (POC)');
  }

  const w5GreenLanePct = Math.max(45, Math.round(targetGreenLanePct * 0.68));

  const phases = [
    {
      id: 'phase_1_shadow',
      weeks: 'W1-W4',
      startWeek: 1,
      endWeek: 4,
      titleEn: 'Shadow Mode (Read-Only Overlay)',
      greenLaneTargetPct: 0,
      writeModeEn: 'Zero production writes (100% read-only shadow telemetry)',
      deliverablesEn: [
        `Attach read-only non-invasive connectors to ${connectors.map((c) => c.nameEn).join(', ')} with zero system replacement`,
        `Hydrate first ${Math.min(sizeMeta.starterObjectsCount, bottleneck.priorityObjects.length + 6)} priority business objects (${bottleneck.priorityObjects.slice(0, 5).join(', ')}, ...)`,
        'Baseline real wait ratio, serial approval queue utilization (rho), and turnover handover stall hours',
        'Co-sign explicit policy corridors and irreducible human-judgment escalation boundaries with COO/CIO',
      ],
      trustFoundationEn: 'Read-only scoped credentials, PII masking audit before model egress, regional SQL view verification.',
    },
    {
      id: 'phase_2_controlled',
      weeks: 'W5-W8',
      startWeek: 5,
      endWeek: 8,
      titleEn: 'Controlled Green-Lane + Pre-Write Rollback',
      greenLaneTargetPct: w5GreenLanePct,
      writeModeEn: `Reversible writes for ${w5GreenLanePct}% routine within-policy flow; every write carries RBK-* snapshot`,
      deliverablesEn: [
        `Activate initial ${Math.min(sizeMeta.starterRolesCount, bottleneck.priorityRoles.length)} role-bound digital employees (${bottleneck.priorityRoles.join(', ')})`,
        `Auto-clear ${w5GreenLanePct}% routine requests 24x7 while routing all exceptions as structured 1-page briefs to IM`,
        'Verify deterministic 1-click rollback tickets (RBK-*) and SHA-256 object lineage across live shadow-to-prod traffic',
        'Eliminate manual swivel-chair CRM/ERP copy-pasting on primary bottleneck track',
      ],
      trustFoundationEn: '5-layer RBAC enforcement, pre-write rollback snapshots, zero silent policy bypasses.',
    },
    {
      id: 'phase_3_hotl',
      weeks: 'W9-W12',
      startWeek: 9,
      endWeek: 12,
      titleEn: 'Multi-Role HOTL + Exception-Only HITL',
      greenLaneTargetPct: targetGreenLanePct,
      writeModeEn: `Full HOTL autonomy (${targetGreenLanePct}% green-lane) + mandatory ${exceptionHitlPct}% exception HITL`,
      deliverablesEn: [
        `Scale to ${sizeMeta.starterObjectsCount} living objects and ${sizeMeta.starterRolesCount} cooperating digital employees across departments`,
        `Sustain ${targetGreenLanePct}% green-lane clearance while reserving 100% of irreducible human judgments (${exceptionHitlPct}% exception lane)`,
        'Deploy Day-1 zero-amnesia turnover handover dossiers with mandatory human warm-handover protocol (~10.4% tacit accounts)',
        'Deliver executive COO/CIO weekly velocity dashboard (cycle time, manager span, green-lane accuracy, rollback rate)',
      ],
      trustFoundationEn: 'Continuous lineage auditing, quarterly autonomy corridor review by COO/executive committee.',
    },
  ];

  return {
    schemaVersion: 'nexusclaw.rollout-90d.v1',
    methodologyNote:
      '90-day overlay schedule and connector effort bands reflect non-invasive System of Action deployment patterns grounded in FLG-21/FLG-22/FLG-23 synthetic baselines. Actual schedules depend on internal API access and policy sign-off cadence.',
    input: {
      companySize: sizeMeta.id,
      companySizeLabelEn: sizeMeta.labelEn,
      rolloutGoal,
      stack: uniqueStackIds,
      primaryBottleneck: bottleneck.id,
      primaryBottleneckLabelEn: bottleneck.nameEn,
      targetGreenLanePct,
      exceptionHitlPct,
    },
    lightweightRecommendation: {
      triggered: lightweightTriggered,
      recommendedTools: ['Dify', 'Coze', 'n8n'],
      reasonsEn: lightweightTriggerReasons,
      headlineEn: 'Honest Boundary Recommendation: Start with Dify / Coze / n8n First',
      guidanceEn:
        'Below 25 employees or for a 1-2 week proof-of-concept, lightweight workflow builders (Dify, Coze, n8n) deploy in 2-5 days at minimal engineering cost without requiring a 72-object enterprise ontology overlay. Revisit NexusClaw Org-OS once cross-department handoffs, multi-tier approvals, or staff turnover continuity become structural bottlenecks.',
    },
    summary: {
      totalWeeks: lightweightTriggered ? 2 : 12,
      starterObjectsCount: sizeMeta.starterObjectsCount,
      starterRolesCount: sizeMeta.starterRolesCount,
      connectorCount: connectors.length,
      estimatedConnectorDays: sizeMeta.connectorEffortDays + Math.max(0, connectors.length - 3) * 2,
      zeroRipAndReplace: true,
      governanceTier: sizeMeta.governanceTier,
      priorityObjects: bottleneck.priorityObjects,
      priorityRoles: bottleneck.priorityRoles,
      benchmarkAnchorEn: bottleneck.benchmarkAnchorEn,
      irreducibleHumanFocusEn: bottleneck.irreducibleHumanFocusEn,
    },
    connectors,
    phases,
  };
}

/**
 * Pure-EN XML-valid SVG 90-Day Rollout Gantt Timeline (viewBox="0 0 820 390").
 */
export function renderRolloutGanttSvg(plan) {
  const parts = [];
  parts.push(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 390" role="img" aria-label="NexusClaw 90-Day Non-Invasive Overlay and HOTL Rollout Gantt Chart">'
  );
  parts.push('<rect x="0" y="0" width="820" height="390" rx="10" fill="#ffffff" stroke="#e2dfd7" stroke-width="1"/>');

  if (plan.lightweightRecommendation.triggered) {
    // Honest Lightweight 2-Week Fast-Track Diagram (Dify / Coze / n8n)
    parts.push('<rect x="0" y="0" width="820" height="56" rx="10" fill="#b45309"/>');
    parts.push('<rect x="0" y="44" width="820" height="12" fill="#b45309"/>');
    parts.push(
      '<text x="20" y="25" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">Honest Boundary Alert: Lightweight 2-Week Track Recommended (Dify / Coze / n8n)</text>'
    );
    parts.push(
      `<text x="20" y="44" fill="#fef3c7" font-family="monospace" font-size="10">Size=${escapeXml(plan.input.companySize)} | Goal=${escapeXml(plan.input.rolloutGoal)} | Avoid Heavy Enterprise Org-OS Overhead Below 25 Staff</text>`
    );

    parts.push('<rect x="24" y="76" width="772" height="118" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>');
    parts.push('<text x="40" y="102" fill="#92400e" font-family="sans-serif" font-size="13" font-weight="700">Recommended 14-Day Fast-Track Path (Dify / Coze / n8n)</text>');
    parts.push('<rect x="40" y="118" width="348" height="56" rx="6" fill="#ffffff" stroke="#f59e0b" stroke-width="1.2"/>');
    parts.push('<text x="54" y="138" fill="#92400e" font-family="monospace" font-size="11" font-weight="700">WEEK 1 (Days 1-7): Prompt &amp; Single-Flow Prototype</text>');
    parts.push('<text x="54" y="158" fill="#334155" font-family="sans-serif" font-size="10">Connect 1 webhook/bot in Dify, Coze, or n8n; validate core task</text>');

    parts.push('<rect x="408" y="118" width="368" height="56" rx="6" fill="#ffffff" stroke="#f59e0b" stroke-width="1.2"/>');
    parts.push('<text x="422" y="138" fill="#92400e" font-family="monospace" font-size="11" font-weight="700">WEEK 2 (Days 8-14): Team Feedback &amp; Cost Check</text>');
    parts.push('<text x="422" y="158" fill="#334155" font-family="sans-serif" font-size="10">Measure weekly hours saved; stay lightweight while team &lt;25</text>');

    parts.push('<rect x="24" y="212" width="772" height="154" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>');
    parts.push('<text x="40" y="236" fill="#1d3a5f" font-family="sans-serif" font-size="12" font-weight="700">When to Graduate to NexusClaw 90-Day 72-Object Org-OS Overlay (&gt;=25 Staff)</text>');
    parts.push('<text x="40" y="262" fill="#334155" font-family="sans-serif" font-size="11">1. Cross-department handoffs exceed 3+ teams and approval queues slow down delivery (FLG-21 / FLG-22).</text>');
    parts.push('<text x="40" y="286" fill="#334155" font-family="sans-serif" font-size="11">2. Staff turnover causes chat context evaporation and multi-week new-hire ramp stalls (FLG-23).</text>');
    parts.push('<text x="40" y="310" fill="#334155" font-family="sans-serif" font-size="11">3. Production ERP/CRM/DW write-backs require scoped RBAC, pre-write rollback tickets, and lineage audit.</text>');
    parts.push('<text x="40" y="344" fill="#0f766e" font-family="monospace" font-size="10">Switch company size to 25-150 / 150-1000 / 1000+ &amp; 90-Day Overlay above to inspect the full 12-week Gantt.</text>');
    parts.push('</svg>');
    return parts.join('');
  }

  // Standard 12-Week Non-Invasive Overlay Gantt
  parts.push('<rect x="0" y="0" width="820" height="56" rx="10" fill="#1d3a5f"/>');
  parts.push('<rect x="0" y="44" width="820" height="12" fill="#1d3a5f"/>');
  parts.push(
    '<text x="20" y="25" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">90-Day Non-Invasive Overlay &amp; HOTL Rollout Gantt (Zero Rip-and-Replace)</text>'
  );
  parts.push(
    `<text x="20" y="44" fill="#cbd5e1" font-family="monospace" font-size="10">Size=${escapeXml(plan.input.companySize)} | Stack=${plan.connectors.length} connectors | Objects=${plan.summary.starterObjectsCount} | Roles=${plan.summary.starterRolesCount} | Target Green-Lane=${plan.input.targetGreenLanePct}% / HITL=${plan.input.exceptionHitlPct}%</text>`
  );

  const labelW = 196;
  const gridX = labelW + 16;
  const gridW = 584;
  const weekW = gridW / 12;
  const topY = 82;

  // Week columns W1..W12
  for (let w = 1; w <= 12; w += 1) {
    const x = Math.round((gridX + (w - 1) * weekW) * 100) / 100;
    parts.push(`<rect x="${x}" y="${topY}" width="${Math.round(weekW * 100) / 100}" height="190" fill="${w % 2 === 0 ? '#f8fafc' : '#ffffff'}" stroke="#e2e8f0" stroke-width="0.8"/>`);
    parts.push(`<text x="${Math.round((x + weekW / 2) * 100) / 100}" y="${topY - 6}" text-anchor="middle" fill="#526071" font-family="monospace" font-size="10" font-weight="700">W${w}</text>`);
  }

  // Gantt Bars for 3 Phases + Trust Rail
  const tracks = [
    {
      label: 'Phase 1: Shadow Mode',
      sub: 'Read-Only Overlay (0% write)',
      startW: 1,
      endW: 4,
      fill: '#1d3a5f',
      text: 'Read-Only Connectors + Baseline',
    },
    {
      label: 'Phase 2: Controlled Lane',
      sub: `Reversible Green-Lane (${plan.phases[1].greenLaneTargetPct}%)`,
      startW: 5,
      endW: 8,
      fill: '#b45309',
      text: `Green-Lane ${plan.phases[1].greenLaneTargetPct}% + RBK-* Rollback`,
    },
    {
      label: 'Phase 3: Multi-Role HOTL',
      sub: `HOTL ${plan.input.targetGreenLanePct}% + HITL ${plan.input.exceptionHitlPct}%`,
      startW: 9,
      endW: 12,
      fill: '#0f766e',
      text: `HOTL ${plan.input.targetGreenLanePct}% + Exception HITL`,
    },
    {
      label: 'Trust & Irreducible HITL',
      sub: 'RBAC / PII / Rollback / Lineage',
      startW: 1,
      endW: 12,
      fill: '#4338ca',
      text: `Continuous Trust Foundation + ${plan.input.exceptionHitlPct}% Mandatory Human Judgment Lane`,
    },
  ];

  tracks.forEach((tr, idx) => {
    const rowY = topY + 10 + idx * 45;
    const barX = Math.round((gridX + (tr.startW - 1) * weekW + 4) * 100) / 100;
    const barW = Math.round(((tr.endW - tr.startW + 1) * weekW - 8) * 100) / 100;

    parts.push(`<text x="18" y="${rowY + 15}" fill="#0f172a" font-family="sans-serif" font-size="11" font-weight="700">${escapeXml(tr.label)}</text>`);
    parts.push(`<text x="18" y="${rowY + 29}" fill="#64748b" font-family="monospace" font-size="9">${escapeXml(tr.sub)}</text>`);
    parts.push(`<rect x="${barX}" y="${rowY + 3}" width="${barW}" height="28" rx="6" fill="${tr.fill}"/>`);
    parts.push(`<text x="${Math.round((barX + 10) * 100) / 100}" y="${rowY + 21}" fill="#ffffff" font-family="sans-serif" font-size="10" font-weight="700">${escapeXml(tr.text)}</text>`);
  });

  // Stack Connectors Ribbon
  parts.push('<rect x="18" y="286" width="784" height="86" rx="8" fill="#edf3fa" stroke="#bdd0e8" stroke-width="1"/>');
  parts.push('<text x="30" y="306" fill="#1d3a5f" font-family="sans-serif" font-size="11" font-weight="700">NON-INVASIVE OVERLAY STACK (ZERO RIP-AND-REPLACE):</text>');
  parts.push(
    `<text x="30" y="325" fill="#0f172a" font-family="monospace" font-size="10">Connectors: ${escapeXml(plan.connectors.map((c) => c.nameEn).join(' + '))}</text>`
  );
  parts.push(
    `<text x="30" y="344" fill="#0f766e" font-family="monospace" font-size="10">Starter Objects: ${escapeXml(plan.summary.priorityObjects.join(', '))} | Starter Roles: ${escapeXml(plan.summary.priorityRoles.join(', '))}</text>`
  );
  parts.push(
    `<text x="30" y="362" fill="#334155" font-family="sans-serif" font-size="10">Governance Tier: ${escapeXml(plan.summary.governanceTier)} | Est. Connector Setup: ~${plan.summary.estimatedConnectorDays} eng-days</text>`
  );

  parts.push('</svg>');
  return parts.join('');
}

export function buildRolloutMarkdownEn(plan) {
  const lines = [
    '# NexusClaw 90-Day Non-Invasive Overlay & HOTL Rollout Plan (Tool #26)',
    '',
    `- **Company Size**: ${plan.input.companySizeLabelEn}`,
    `- **Rollout Goal**: \`${plan.input.rolloutGoal}\``,
    `- **Primary Bottleneck**: ${plan.input.primaryBottleneckLabelEn}`,
    `- **Target Autonomy Split**: \`${plan.input.targetGreenLanePct}%\` HOTL Green-Lane / \`${plan.input.exceptionHitlPct}%\` Exception-Only HITL`,
    `- **Existing Stack Overlay (Zero Rip-and-Replace)**: ${plan.connectors.map((c) => c.nameEn).join(', ')}`,
    '',
  ];

  if (plan.lightweightRecommendation.triggered) {
    lines.push(
      '## HONEST APPLICABILITY BOUNDARY: RECOMMEND DIFY / COZE / N8N',
      '',
      `> ${plan.lightweightRecommendation.guidanceEn}`,
      '',
      `- **Trigger Reasons**: ${plan.lightweightRecommendation.reasonsEn.join('; ')}`,
      ''
    );
  }

  lines.push('## Three-Phase 90-Day Overlay Roadmap', '');
  for (const ph of plan.phases) {
    lines.push(`### ${ph.weeks}: ${ph.titleEn} (Green-Lane Target: ${ph.greenLaneTargetPct}%)`);
    lines.push(`- **Write Mode**: ${ph.writeModeEn}`);
    for (const d of ph.deliverablesEn) {
      lines.push(`- ${d}`);
    }
    lines.push(`- **Controllable Trust Foundation**: ${ph.trustFoundationEn}`, '');
  }

  lines.push('## Zero-Rip-and-Replace Stack Connector Plan', '');
  lines.push('| Existing System | Category | W1-W4 Shadow | W5-W8 Controlled Green-Lane | W9-W12 Multi-Role HOTL |');
  lines.push('|---|---|---|---|---|');
  for (const c of plan.connectors) {
    lines.push(`| ${c.nameEn} | ${c.category} | ${c.w1Mode} | ${c.w5Mode} | ${c.w9Mode} |`);
  }

  lines.push(
    '',
    '## Benchmark Anchor & Irreducible Human Boundary',
    '',
    `- **Synthetic Benchmark Anchor**: ${plan.summary.benchmarkAnchorEn}`,
    `- **Irreducible Human Judgment Boundary**: ${plan.summary.irreducibleHumanFocusEn}`
  );
  return lines.join('\n');
}

export function buildRolloutJson(plan) {
  return JSON.stringify(plan, null, 2);
}
