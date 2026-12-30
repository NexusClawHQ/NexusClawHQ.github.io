// NexusClaw Tool #29 Core Engine: Enterprise Org-Velocity Maturity Scorecard (20 Questions x 5 Dimensions)
// Pure-EN (0 CJK), zero external dependencies, L1..L5 maturity rubric + 760x420 5-Axis Radar SVG.

export const MATURITY_DIMENSIONS = [
  {
    id: 'handoffs',
    shortLabelEn: 'Cross-Role Handoffs',
    nameEn: 'Cross-Role Handoffs & End-to-End Velocity',
    benchmarkRef: 'FLG-21 (142.20h -> 1.46h, 97.41x) & FLG-25 (121.02h -> 7.84h, -93.52%)',
    starterObjects: ['OBJ-01', 'OBJ-14', 'OBJ-33', 'OBJ-41'],
    starterRoles: ['DW-01', 'DW-06', 'DW-14', 'DW-22'],
  },
  {
    id: 'approvals',
    shortLabelEn: 'Approval Governance',
    nameEn: 'Approval Governance & HOTL Green-Lane',
    benchmarkRef: 'FLG-22 (Serial OA 84.18h med / 189.44h T5 -> HOTL 9.34 min med, 3.80x span)',
    starterObjects: ['OBJ-08', 'OBJ-15', 'OBJ-22', 'OBJ-29'],
    starterRoles: ['DW-02', 'DW-08', 'DW-11', 'DW-18'],
  },
  {
    id: 'memory',
    shortLabelEn: 'Org Memory & Turnover',
    nameEn: 'Organizational Memory & Turnover Resilience',
    benchmarkRef: 'FLG-23 (21.69% -> 95.17% 36m retention, 7.82x faster ramp, 217.48 h/rep/yr saved)',
    starterObjects: ['OBJ-03', 'OBJ-11', 'OBJ-38', 'OBJ-62'],
    starterRoles: ['DW-03', 'DW-09', 'DW-15', 'DW-24'],
  },
  {
    id: 'dw_action',
    shortLabelEn: 'Frontline DW Action',
    nameEn: 'Frontline Data Warehouse Actionization',
    benchmarkRef: 'FLG-24 (112.54h -> 3.86h, missed windows 80.34% -> 1.03%, 91.62% adoption)',
    starterObjects: ['OBJ-49', 'OBJ-50', 'OBJ-53', 'OBJ-55'],
    starterRoles: ['DW-04', 'DW-05', 'DW-17', 'DW-19'],
  },
  {
    id: 'trust_overlay',
    shortLabelEn: 'Trust & Overlay',
    nameEn: 'Trust Foundation & Non-Invasive Overlay Readiness',
    benchmarkRef: '72x26x161 SoA Overlay + 1,800/1,800 RBAC Isolation + Pre-Write Rollback Snapshots',
    starterObjects: ['OBJ-65', 'OBJ-68', 'OBJ-70', 'OBJ-72'],
    starterRoles: ['DW-20', 'DW-23', 'DW-25', 'DW-26'],
  },
];

export const SCORECARD_QUESTIONS = [
  // Dimension 1: Cross-Role Handoffs (Q01-Q04)
  {
    id: 'Q01',
    dimensionId: 'handoffs',
    promptEn: 'How do multi-department tasks move from frontline intake to fulfillment or production?',
  },
  {
    id: 'Q02',
    dimensionId: 'handoffs',
    promptEn: 'What share of end-to-end cycle time is spent waiting in human relay queues versus active execution?',
  },
  {
    id: 'Q03',
    dimensionId: 'handoffs',
    promptEn: 'How are external partners (dealers, factories, installers, Tier-1 suppliers) synchronized on spec changes?',
  },
  {
    id: 'Q04',
    dimensionId: 'handoffs',
    promptEn: 'How does after-sales triage resolve field issues before dispatching physical technicians?',
  },
  // Dimension 2: Approval Governance (Q05-Q08)
  {
    id: 'Q05',
    dimensionId: 'approvals',
    promptEn: 'How many serial human approval tiers must routine within-policy quotes, discounts, or POs traverse?',
  },
  {
    id: 'Q06',
    dimensionId: 'approvals',
    promptEn: 'Has personal AI Copilot adoption overloaded downstream managers or Deal Desk / legal reviewers?',
  },
  {
    id: 'Q07',
    dimensionId: 'approvals',
    promptEn: 'What percentage of within-policy requests clear automatically in reversible HOTL green-lanes?',
  },
  {
    id: 'Q08',
    dimensionId: 'approvals',
    promptEn: 'How clearly separated are routine approvals from irreducible human judgments (strategic pricing, novel legal)?',
  },
  // Dimension 3: Org Memory & Turnover (Q09-Q12)
  {
    id: 'Q09',
    dimensionId: 'memory',
    promptEn: 'Where do customer commitments, pricing history, and delivery exceptions live over a 36-month lifecycle?',
  },
  {
    id: 'Q10',
    dimensionId: 'memory',
    promptEn: 'How quickly does a new hire reach full account context when taking over from a departing employee?',
  },
  {
    id: 'Q11',
    dimensionId: 'memory',
    promptEn: 'How much time do frontline reps spend manually transcribing chat/call updates into CRM or ERP forms?',
  },
  {
    id: 'Q12',
    dimensionId: 'memory',
    promptEn: 'How do you handle warm executive handovers for tacit customer relationships during turnover?',
  },
  // Dimension 4: Frontline DW Action (Q13-Q16)
  {
    id: 'Q13',
    dimensionId: 'dw_action',
    promptEn: 'How fast do Cloud DW anomalies (quota drift, store conversion drop, stockout) reach frontline owners?',
  },
  {
    id: 'Q14',
    dimensionId: 'dw_action',
    promptEn: 'What percentage of frontline reps act on BI insights before the commercial action window closes?',
  },
  {
    id: 'Q15',
    dimensionId: 'dw_action',
    promptEn: 'If teams use Text-to-SQL or AI query assistants, are cross-region RBAC boundaries enforced automatically?',
  },
  {
    id: 'Q16',
    dimensionId: 'dw_action',
    promptEn: 'Are DW alerts wired directly into CRM/ERP/IM action cards with 1-click write-back and tracking?',
  },
  // Dimension 5: Trust & Overlay Readiness (Q17-Q20)
  {
    id: 'Q17',
    dimensionId: 'trust_overlay',
    promptEn: 'Can your existing IM/OA/ERP/DW stack expose read-only webhooks/APIs without rip-and-replace?',
  },
  {
    id: 'Q18',
    dimensionId: 'trust_overlay',
    promptEn: 'Are autonomous write-backs protected by pre-write rollback snapshots and scoped policy ceilings?',
  },
  {
    id: 'Q19',
    dimensionId: 'trust_overlay',
    promptEn: 'Do multi-region and cross-partner workflows enforce PII masking and verifiable audit lineage?',
  },
  {
    id: 'Q20',
    dimensionId: 'trust_overlay',
    promptEn: 'Is executive leadership aligned on starting with a 30-day shadow object spine before enabling HOTL?',
  },
];

export const MATURITY_LEVELS = [
  {
    code: 'L1',
    nameEn: 'L1 Human-Relay',
    minScore: 20,
    maxScore: 35,
    nextCode: 'L2',
    nextNameEn: 'L2 Personal Copilot Silo (skip straight toward L4 Shadow Spine)',
    summaryEn: 'End-to-end execution is capped by serial human handoffs, IM chat relay, weekly Excel BI, and multi-tier OA queues.',
  },
  {
    code: 'L2',
    nameEn: 'L2 Personal Copilot Silo',
    minScore: 36,
    maxScore: 51,
    nextCode: 'L3',
    nextNameEn: 'L4 Shadow Object Spine (bypass fragile glue traps)',
    summaryEn: 'Individuals draft faster with standalone Copilots or unwired Text-to-SQL, triggering the MIT/DORA Coordination Paradox at human review bottlenecks.',
  },
  {
    code: 'L3',
    nameEn: 'L3 Fragile Point Triggers',
    minScore: 52,
    maxScore: 67,
    nextCode: 'L4',
    nextNameEn: 'L4 Shadow Object Spine',
    summaryEn: 'Point webhooks and RPA scripts automate isolated steps, yet lack shared business-object state, multi-region RBAC isolation, and reversible rollback.',
  },
  {
    code: 'L4',
    nameEn: 'L4 Shadow Object Spine',
    minScore: 68,
    maxScore: 83,
    nextCode: 'L5',
    nextNameEn: 'L5 AI-Native HOTL Org-OS',
    summaryEn: 'Structured business objects run in read-only shadow mode over existing ERP/CRM/DW/IM; ready to activate 85%+ reversible HOTL green-lanes.',
  },
  {
    code: 'L5',
    nameEn: 'L5 AI-Native HOTL Org-OS',
    minScore: 84,
    maxScore: 100,
    nextCode: 'L5+',
    nextNameEn: 'Cross-Org Ecosystem Scale (FLG-25 Partner Spine)',
    summaryEn: '24x7 HOTL green-lane execution with 100% exception HITL escalation, persistent 36-month object memory, and zero-leak multi-region DW actionization.',
  },
];

export const SCORECARD_ARCHETYPES = {
  l1_human_relay: {
    id: 'l1_human_relay',
    nameEn: 'L1 Human-Relay Baseline (Typical 150-1000 Staff Enterprise)',
    companySize: '150_1000',
    answers: {
      Q01: 1, Q02: 1, Q03: 1, Q04: 2,
      Q05: 1, Q06: 2, Q07: 1, Q08: 1,
      Q09: 1, Q10: 1, Q11: 2, Q12: 2,
      Q13: 1, Q14: 1, Q15: 2, Q16: 1,
      Q17: 2, Q18: 1, Q19: 2, Q20: 2,
    },
  },
  l2_copilot_silo: {
    id: 'l2_copilot_silo',
    nameEn: 'L2 Personal Copilot Silo (MIT/DORA Paradox Trap)',
    companySize: '150_1000',
    answers: {
      Q01: 2, Q02: 2, Q03: 2, Q04: 2,
      Q05: 2, Q06: 1, Q07: 2, Q08: 2,
      Q09: 2, Q10: 2, Q11: 2, Q12: 2,
      Q13: 2, Q14: 2, Q15: 1, Q16: 2,
      Q17: 3, Q18: 2, Q19: 2, Q20: 3,
    },
  },
  l3_fragile_triggers: {
    id: 'l3_fragile_triggers',
    nameEn: 'L3 Fragile Point Triggers (Disconnected RPA / Webhooks)',
    companySize: 'over_1000',
    answers: {
      Q01: 3, Q02: 3, Q03: 2, Q04: 3,
      Q05: 3, Q06: 3, Q07: 2, Q08: 3,
      Q09: 3, Q10: 3, Q11: 3, Q12: 3,
      Q13: 3, Q14: 2, Q15: 2, Q16: 3,
      Q17: 4, Q18: 3, Q19: 3, Q20: 4,
    },
  },
  l4_shadow_spine: {
    id: 'l4_shadow_spine',
    nameEn: 'L4 Shadow Object Spine (Ready for HOTL Green-Lane)',
    companySize: '150_1000',
    answers: {
      Q01: 4, Q02: 4, Q03: 3, Q04: 4,
      Q05: 4, Q06: 4, Q07: 3, Q08: 4,
      Q09: 4, Q10: 4, Q11: 4, Q12: 4,
      Q13: 4, Q14: 4, Q15: 4, Q16: 3,
      Q17: 5, Q18: 4, Q19: 4, Q20: 5,
    },
  },
  small_team_under25: {
    id: 'small_team_under25',
    nameEn: 'Small Team (<25 Staff) Honest Applicability Gate',
    companySize: 'under_25',
    answers: {
      Q01: 2, Q02: 3, Q03: 2, Q04: 2,
      Q05: 3, Q06: 3, Q07: 2, Q08: 2,
      Q09: 2, Q10: 2, Q11: 2, Q12: 3,
      Q13: 2, Q14: 2, Q15: 2, Q16: 2,
      Q17: 3, Q18: 2, Q19: 2, Q20: 2,
    },
  },
};

function clampScore(v) {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n)) return 2;
  return Math.min(5, Math.max(1, n));
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveLevel(totalScore) {
  for (const lvl of MATURITY_LEVELS) {
    if (totalScore >= lvl.minScore && totalScore <= lvl.maxScore) {
      return lvl;
    }
  }
  return MATURITY_LEVELS[0];
}

export function evaluateOrgVelocityMaturity(rawInput = {}) {
  const companySize = ['under_25', '25_150', '150_1000', 'over_1000'].includes(rawInput.companySize)
    ? rawInput.companySize
    : '150_1000';
  const rawAnswers = rawInput.answers || SCORECARD_ARCHETYPES.l2_copilot_silo.answers;

  const normalizedAnswers = {};
  for (const q of SCORECARD_QUESTIONS) {
    normalizedAnswers[q.id] = clampScore(rawAnswers[q.id]);
  }

  const dimensionResults = MATURITY_DIMENSIONS.map((dim) => {
    const qs = SCORECARD_QUESTIONS.filter((q) => q.dimensionId === dim.id);
    const sum = qs.reduce((acc, q) => acc + normalizedAnswers[q.id], 0);
    const avg = round1(sum / qs.length);
    const score100 = Math.round((sum / (qs.length * 5)) * 100);
    const level = resolveLevel(score100);
    return {
      ...dim,
      rawSum: sum,
      maxSum: qs.length * 5,
      avgScore: avg,
      score100,
      levelCode: level.code,
      levelNameEn: level.nameEn,
    };
  });

  const totalRawScore = dimensionResults.reduce((acc, d) => acc + d.rawSum, 0);
  const overallScore100 = totalRawScore; // 20 questions * max 5 = 100 exact
  const overallLevel = resolveLevel(overallScore100);

  const sortedByWeakest = [...dimensionResults].sort((a, b) => a.score100 - b.score100);
  const topBottlenecks = sortedByWeakest.slice(0, 2);
  const smallTeamTriggered = companySize === 'under_25';

  const upgradePlan90d = smallTeamTriggered
    ? [
        {
          phase: 'Week 1',
          titleEn: 'Honest Scope Gate: Use Dify / Coze / n8n Instead of Heavy Org-OS',
          focusEn: 'Below 25 staff, map your top 2 recurring workflows directly in Dify, Coze, or n8n connected to Feishu/DingTalk.',
          deliverablesEn: [
            'Stand up 1-2 lightweight visual workflow automations without 72-object schema overhead',
            'Keep human approval inline via single-step IM confirmation cards',
          ],
        },
        {
          phase: 'Week 2',
          titleEn: 'Lightweight Logging & Simple Guardrails',
          focusEn: 'Record key customer quotes and order notes in a shared table to avoid chat loss while keeping overhead minimal.',
          deliverablesEn: [
            'Verify time saved with frontline staff before committing to enterprise platform spend',
            'Re-evaluate NexusClaw Org-OS only after team headcount exceeds 25+ with multi-tier approvals or multi-region DW isolation',
          ],
        },
      ]
    : [
        {
          phase: 'Days 1-30 (W1-W4)',
          titleEn: `Read-Only Shadow Object Spine for ${topBottlenecks[0].shortLabelEn}`,
          focusEn: `Non-invasively overlay ${topBottlenecks[0].starterObjects.join(', ')} over existing ERP/CRM/DW/IM with zero rip-and-replace to measure real queue wait & exception rates.`,
          deliverablesEn: [
            `Deploy shadow connectors & audit baseline against ${topBottlenecks[0].benchmarkRef}`,
            'Validate multi-region RBAC scoping, PII masking, and pre-write rollback snapshots (trust foundation)',
          ],
        },
        {
          phase: 'Days 31-60 (W5-W8)',
          titleEn: `Controlled HOTL Green-Lane Activation (${topBottlenecks[0].shortLabelEn} + ${topBottlenecks[1].shortLabelEn})`,
          focusEn: `Enable 70%-80% reversible green-lane execution with ${topBottlenecks[0].starterRoles.slice(0, 2).join('/')} & ${topBottlenecks[1].starterRoles.slice(0, 2).join('/')} while routing 100% exceptions with 1-page briefs.`,
          deliverablesEn: [
            `Activate pre-write rollback snapshots on ${topBottlenecks[1].starterObjects.slice(0, 2).join(', ')}`,
            'Lock irreducible human judgment list (strategic discounts, novel legal clauses, high-emotion escalations, tacit handover)',
          ],
        },
        {
          phase: 'Days 61-90 (W9-W12)',
          titleEn: `Scale to ${overallLevel.nextCode} Multi-Role HOTL + Exception-Only HITL`,
          focusEn: 'Expand green-lane coverage to 85%+ within policy ceilings, eliminate personal Copilot review bottlenecks, and institutionalize 36-month object memory.',
          deliverablesEn: [
            'Verify manager hours saved, missed commercial window reduction, and zero cross-region leakages in board KPI pack',
            'Extend System of Action spine to cross-company dealer, supplier, and remote video after-sales tracks (FLG-25)',
          ],
        },
      ];

  return {
    schemaVersion: 'nexusclaw.org-velocity-maturity.v1',
    methodologyNote:
      '20-question 5-dimension self-assessment grounded in the FLG-21..25 Pentad (101,400 deterministic synthetic simulations). Scores guide executive architecture sequencing rather than guaranteeing commercial ROI.',
    input: {
      companySize,
      answers: normalizedAnswers,
    },
    overall: {
      rawScore: totalRawScore,
      maxScore: 100,
      score100: overallScore100,
      levelCode: overallLevel.code,
      levelNameEn: overallLevel.nameEn,
      nextTargetEn: overallLevel.nextNameEn,
      summaryEn: overallLevel.summaryEn,
    },
    dimensions: dimensionResults,
    topBottlenecks,
    smallTeamBoundary: {
      triggered: smallTeamTriggered,
      recommendedTools: ['Dify', 'Coze', 'n8n'],
      reasonEn:
        'Organizations with fewer than 25 staff have short coordination paths; lightweight builders (Dify, Coze, n8n) deliver faster ROI than an enterprise 72-object Org-OS.',
    },
    upgradePlan90d,
  };
}

/**
 * Pure-EN XML-valid 5-Axis Radar SVG (viewBox="0 0 760 420", 0 CJK).
 */
export function renderMaturityRadarSvg(result) {
  const cx = 232;
  const cy = 228;
  const radius = 122;
  const dims = result.dimensions;
  const count = dims.length;

  function polarPoint(index, frac) {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
    return {
      x: round1(cx + radius * frac * Math.cos(angle)),
      y: round1(cy + radius * frac * Math.sin(angle)),
    };
  }

  const parts = [];
  parts.push(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" role="img" aria-label="Enterprise Org-Velocity 5-Axis Maturity Radar Chart">'
  );
  parts.push('<rect x="0" y="0" width="760" height="420" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>');

  // Header
  parts.push('<rect x="0" y="0" width="760" height="54" rx="10" fill="#1e293b"/>');
  parts.push('<rect x="0" y="42" width="760" height="12" fill="#1e293b"/>');
  parts.push(
    '<text x="20" y="24" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">Enterprise Org-Velocity Maturity Scorecard - 5-Axis Radar (L1 to L5)</text>'
  );
  parts.push(
    `<text x="20" y="43" fill="#cbd5e1" font-family="monospace" font-size="11">Score=${result.overall.score100}/100 | Current=${escapeXml(result.overall.levelNameEn)} | Size=${escapeXml(result.input.companySize)}</text>`
  );

  // Left Radar Stage Box
  parts.push('<rect x="16" y="68" width="432" height="336" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>');

  // 5 concentric pentagon rings (L1=20% .. L5=100%)
  const ringFracs = [0.2, 0.4, 0.6, 0.8, 1.0];
  ringFracs.forEach((frac, rIdx) => {
    const pts = [];
    for (let i = 0; i < count; i += 1) {
      const p = polarPoint(i, frac);
      pts.push(`${p.x},${p.y}`);
    }
    const isOuter = rIdx === ringFracs.length - 1;
    parts.push(
      `<polygon points="${pts.join(' ')}" fill="${isOuter ? '#ffffff' : 'none'}" fill-opacity="${isOuter ? '0.65' : '0'}" stroke="${isOuter ? '#94a3b8' : '#cbd5e1'}" stroke-width="${isOuter ? '1.3' : '0.9'}" stroke-dasharray="${rIdx === 3 ? '4 3' : 'none'}"/>`
    );
    parts.push(
      `<text x="${cx + 5}" y="${round1(cy - radius * frac + 10)}" fill="#64748b" font-family="monospace" font-size="8.5">L${rIdx + 1}</text>`
    );
  });

  // Spokes & Axis Labels
  const labelOffsets = [
    { dx: 0, dy: -16, anchor: 'middle' },
    { dx: 12, dy: -4, anchor: 'start' },
    { dx: 10, dy: 16, anchor: 'start' },
    { dx: -10, dy: 16, anchor: 'end' },
    { dx: -12, dy: -4, anchor: 'end' },
  ];

  dims.forEach((dim, i) => {
    const outer = polarPoint(i, 1.0);
    parts.push(`<line x1="${cx}" y1="${cy}" x2="${outer.x}" y2="${outer.y}" stroke="#cbd5e1" stroke-width="1"/>`);
    const off = labelOffsets[i];
    const lx = round1(outer.x + off.dx);
    const ly = round1(outer.y + off.dy);
    parts.push(
      `<text x="${lx}" y="${ly}" text-anchor="${off.anchor}" fill="#0f172a" font-family="sans-serif" font-size="10.5" font-weight="700">${escapeXml(dim.shortLabelEn)}</text>`
    );
    parts.push(
      `<text x="${lx}" y="${round1(ly + 12)}" text-anchor="${off.anchor}" fill="#3730a3" font-family="monospace" font-size="9.5" font-weight="700">${dim.score100}/100 (${dim.levelCode})</text>`
    );
  });

  // Target L5 Benchmark Ring (90%)
  const targetPts = [];
  for (let i = 0; i < count; i += 1) {
    const p = polarPoint(i, 0.9);
    targetPts.push(`${p.x},${p.y}`);
  }
  parts.push(
    `<polygon points="${targetPts.join(' ')}" fill="none" stroke="#047857" stroke-width="1.5" stroke-dasharray="5 3"/>`
  );

  // Actual Maturity Polygon
  const actualCoords = dims.map((dim, i) => polarPoint(i, Math.max(0.12, dim.score100 / 100)));
  const actualPts = actualCoords.map((p) => `${p.x},${p.y}`).join(' ');
  parts.push(
    `<polygon points="${actualPts}" fill="#3730a3" fill-opacity="0.24" stroke="#3730a3" stroke-width="2.4"/>`
  );
  actualCoords.forEach((p) => {
    parts.push(`<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#3730a3" stroke="#ffffff" stroke-width="1.5"/>`);
  });

  // Legend in bottom of left box
  parts.push('<rect x="30" y="376" width="12" height="10" rx="2" fill="#3730a3" fill-opacity="0.35" stroke="#3730a3" stroke-width="1.4"/>');
  parts.push('<text x="48" y="385" fill="#334155" font-family="sans-serif" font-size="10">Current Score</text>');
  parts.push('<line x1="146" y1="381" x2="170" y2="381" stroke="#047857" stroke-width="2" stroke-dasharray="5 3"/>');
  parts.push('<text x="176" y="385" fill="#065f46" font-family="sans-serif" font-size="10">L5 AI-Native HOTL Target (90%)</text>');

  // Right Executive Summary Card
  parts.push('<rect x="462" y="68" width="282" height="336" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>');
  parts.push('<rect x="476" y="82" width="254" height="66" rx="6" fill="#eef2ff" stroke="#c7d2fe" stroke-width="1"/>');
  parts.push('<text x="488" y="102" fill="#3730a3" font-family="monospace" font-size="10" font-weight="700">MATURITY DIAGNOSIS</text>');
  parts.push(
    `<text x="488" y="124" fill="#0f172a" font-family="sans-serif" font-size="15" font-weight="700">${escapeXml(result.overall.levelNameEn)}</text>`
  );
  parts.push(
    `<text x="488" y="140" fill="#334155" font-family="monospace" font-size="10">Overall Score: ${result.overall.score100} / 100</text>`
  );

  // Dimension bars on right card
  parts.push('<text x="476" y="170" fill="#0f172a" font-family="sans-serif" font-size="11" font-weight="700">5-Dimension Breakdown</text>');
  dims.forEach((dim, idx) => {
    const y = 182 + idx * 30;
    const barW = Math.max(8, round1((dim.score100 / 100) * 168));
    const barFill = dim.score100 < 45 ? '#be123c' : dim.score100 < 70 ? '#b45309' : '#047857';
    parts.push(
      `<text x="476" y="${y + 10}" fill="#334155" font-family="sans-serif" font-size="9.5" font-weight="600">${escapeXml(dim.shortLabelEn)}</text>`
    );
    parts.push(`<rect x="476" y="${y + 14}" width="168" height="8" rx="3" fill="#e2e8f0"/>`);
    parts.push(`<rect x="476" y="${y + 14}" width="${barW}" height="8" rx="3" fill="${barFill}"/>`);
    parts.push(
      `<text x="652" y="${y + 21}" fill="#0f172a" font-family="monospace" font-size="9.5" font-weight="700">${dim.score100}% (${dim.levelCode})</text>`
    );
  });

  // Top 2 Priority Bottlenecks or Small-Team Gate
  const boxFill = result.smallTeamBoundary.triggered ? '#fffbeb' : '#ecfdf5';
  const boxStroke = result.smallTeamBoundary.triggered ? '#fcd34d' : '#a7f3d0';
  parts.push(`<rect x="476" y="336" width="254" height="56" rx="6" fill="${boxFill}" stroke="${boxStroke}" stroke-width="1"/>`);
  if (result.smallTeamBoundary.triggered) {
    parts.push('<text x="488" y="355" fill="#92400e" font-family="sans-serif" font-size="10.5" font-weight="700">HONEST GATE: &lt;25 STAFF</text>');
    parts.push('<text x="488" y="371" fill="#78350f" font-family="monospace" font-size="9">Recommend Dify / Coze / n8n first</text>');
    parts.push('<text x="488" y="384" fill="#78350f" font-family="monospace" font-size="8.5">Skip heavy 72-object Org-OS overhead</text>');
  } else {
    parts.push('<text x="488" y="354" fill="#065f46" font-family="sans-serif" font-size="10" font-weight="700">TOP 2 PRIORITY UPGRADES (90D)</text>');
    parts.push(
      `<text x="488" y="370" fill="#0f172a" font-family="monospace" font-size="9">1. ${escapeXml(result.topBottlenecks[0].shortLabelEn)} (${result.topBottlenecks[0].score100}%)</text>`
    );
    parts.push(
      `<text x="488" y="384" fill="#0f172a" font-family="monospace" font-size="9">2. ${escapeXml(result.topBottlenecks[1].shortLabelEn)} (${result.topBottlenecks[1].score100}%)</text>`
    );
  }

  parts.push('</svg>');
  return parts.join('');
}

export function buildMaturityMarkdownEn(result) {
  const lines = [
    '# NexusClaw Boardroom Report: Enterprise Org-Velocity Maturity Scorecard (Tool #29)',
    '',
    `- **Overall Maturity**: **${result.overall.levelNameEn}** (\`${result.overall.score100} / 100\`)`,
    `- **Company Size**: \`${result.input.companySize}\``,
    `- **Next Target Level**: ${result.overall.nextTargetEn}`,
    '',
  ];

  if (result.smallTeamBoundary.triggered) {
    lines.push(
      '> **HONEST APPLICABILITY WARNING (<25 STAFF)**: Recommend **Dify / Coze / n8n** first. Lightweight visual workflow builders deliver faster payback for teams under 25 staff than deploying an enterprise 72-object Org-OS.',
      ''
    );
  }

  lines.push(
    '## Five-Dimension Maturity Breakdown',
    '',
    '| Dimension | Score (0-100) | Level | Verified Pentad Anchor |',
    '|---|---:|---|---|',
    ...result.dimensions.map(
      (d) => `| ${d.shortLabelEn} | ${d.score100}% | ${d.levelNameEn} | ${d.benchmarkRef} |`
    ),
    '',
    '## Customized Upgrade Plan',
    '',
    ...result.upgradePlan90d.flatMap((p) => [
      `### ${p.phase}: ${p.titleEn}`,
      `- ${p.focusEn}`,
      ...p.deliverablesEn.map((item) => `  - ${item}`),
      '',
    ]),
    '## Honest Applicability & Irreducible Human Boundaries',
    '- Small teams (`<25` staff) or `1-2` week POCs should prioritize **Dify / Coze / n8n**.',
    '- Strategic pricing exceptions, novel legal terms, high-emotion escalations, tacit executive handovers (`10.40%` in `FLG-23`), and physical/dispute dispatch (`13.84%` in `FLG-25`) remain strictly human-decided.'
  );

  return lines.join('\n');
}

export function buildMaturityJson(result) {
  return JSON.stringify(result, null, 2);
}
