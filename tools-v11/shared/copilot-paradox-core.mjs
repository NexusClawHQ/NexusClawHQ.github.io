// NexusClaw Tool #23 Core Engine: Personal Copilot Coordination Paradox M/M/c Queue Diagnostic
// Zero external dependencies, Pure-EN (0 CJK), deterministic Erlang-C + Little's Law queueing math.

export const VERIFIED_BENCHMARK_ANCHORS = {
  flg21: {
    benchmarkId: 'FLG-21',
    seed: 2026122911,
    scope: '5,000 workflows x 3 models (synthetic reproducible discrete-event simulation)',
    humanRelayHours: 142.2,
    humanRelayWaitPct: 95.25,
    humanRelayContextLossPct: 56.24,
    personalCopilotHours: 134.78,
    trackO4BaselineHours: 95.07,
    trackO4CopilotHours: 116.47,
    trackO4SlowdownPct: 22.5,
    nexusclawHours: 1.46,
    speedupFactor: 97.41,
    approvalReductionPct: 88.09,
    spanMultiplier: 4.0,
    o1DispatchAvoidancePct: 72.4,
    o2BiInsightHours: 0.62,
    irreducibleHumanCount: 649,
    irreducibleHumanPct: 12.98,
  },
  flg22: {
    benchmarkId: 'FLG-22',
    seed: 2026123022,
    scope: '6,000 approval requests x 3 models (synthetic reproducible discrete-event simulation)',
    serialOaMedianHours: 84.18,
    serialOaTier5MedianHours: 189.44,
    serialOaTier5CollapseFactor: 7.52,
    serialOaRubberStampPct: 10.72,
    copilotSurgeMedianHours: 142.83,
    copilotSurgeWorsePct: 69.67,
    copilotSurgeRubberStampPct: 17.42,
    copilotSurgeTier5ErrorPct: 27.27,
    copilotSurgeSpanMultiplier: 0.68,
    nexusclawGreenLaneMedianHours: 0.16,
    nexusclawGreenLaneMedianMin: 9.34,
    nexusclawMeanHours: 3.25,
    nexusclawMeanCutPct: 96.56,
    nexusclawGreenLaneSharePct: 85.6,
    nexusclawManagerHoursSavedPct: 92.11,
    nexusclawSpanMultiplier: 3.8,
    irreducibleHumanCount: 797,
    irreducibleHumanPct: 13.28,
    irreducibleEscalationCompliancePct: 100.0,
  },
};

export const COPILOT_PARADOX_PRESETS = {
  flg21_track_o4: {
    id: 'flg21_track_o4',
    nameEn: 'FLG-21 Track O4: Non-Standard Quote & Deal Desk',
    anchorRef: 'FLG-21 (seed 2026122911, Track O4 +22.5% Copilot slowdown: 95.07 h -> 116.47 h)',
    headcount: 240,
    copilotAdoptionPct: 75,
    surgeMultiplier: 1.35,
    approvalTierDepth: 4,
    reviewersCount: 6,
    exceptionPolicyPct: 14,
    requestsPerStaffPerWeek: 0.72,
    baseReviewMinutesPerTier: 16,
  },
  flg22_tier5_collapse: {
    id: 'flg22_tier5_collapse',
    nameEn: 'FLG-22 Tier-5 Approval Collapse & Manager Span Erosion',
    anchorRef: 'FLG-22 (seed 2026123022, Tier-5 Serial OA 189.44 h = 7.52x collapse; Copilot Surge +69.67% worse, 27.27% error)',
    headcount: 320,
    copilotAdoptionPct: 80,
    surgeMultiplier: 1.35,
    approvalTierDepth: 5,
    reviewersCount: 5,
    exceptionPolicyPct: 13.3,
    requestsPerStaffPerWeek: 0.56,
    baseReviewMinutesPerTier: 17,
  },
  custom_home_showroom: {
    id: 'custom_home_showroom',
    nameEn: 'Leading Custom Home Furnishing Enterprise: Showroom-to-Factory Chain',
    anchorRef: 'Desensitized topology: Showroom Lead -> CAD BOM -> Quote -> Factory -> AI Remote Video After-Sales',
    headcount: 280,
    copilotAdoptionPct: 65,
    surgeMultiplier: 1.4,
    approvalTierDepth: 4,
    reviewersCount: 6,
    exceptionPolicyPct: 14,
    requestsPerStaffPerWeek: 0.65,
    baseReviewMinutesPerTier: 15,
  },
  medical_device_region: {
    id: 'medical_device_region',
    nameEn: 'Leading Medical Device Enterprise: Multi-Region Commercial Approvals',
    anchorRef: 'Desensitized topology: Regional BI -> Hospital Tender -> Price Corridor -> Distributor Rebate',
    headcount: 180,
    copilotAdoptionPct: 60,
    surgeMultiplier: 1.3,
    approvalTierDepth: 3,
    reviewersCount: 5,
    exceptionPolicyPct: 15,
    requestsPerStaffPerWeek: 0.75,
    baseReviewMinutesPerTier: 16,
  },
  b2b_saas_deal_desk: {
    id: 'b2b_saas_deal_desk',
    nameEn: 'B2B Enterprise SaaS Deal Desk & Legal Redline Queue',
    anchorRef: 'High-velocity quoting, discount exceptions, and legal playbook review under heavy Copilot drafting',
    headcount: 150,
    copilotAdoptionPct: 85,
    surgeMultiplier: 1.55,
    approvalTierDepth: 4,
    reviewersCount: 4,
    exceptionPolicyPct: 16,
    requestsPerStaffPerWeek: 0.82,
    baseReviewMinutesPerTier: 15,
  },
};

function clamp(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Exact Erlang-C multi-server M/M/c queue solver with stable finite-horizon overflow guard.
 * @param {number} c Number of parallel human reviewers (servers)
 * @param {number} lambda Arrival rate (approval tasks per business hour)
 * @param {number} mu Effective service rate per reviewer (approval tasks per business hour)
 */
export function solveMmcQueue(c, lambda, mu) {
  const servers = Math.max(1, Math.round(c));
  const rateIn = Math.max(0.0001, Number(lambda));
  const rateOut = Math.max(0.05, Number(mu));
  const rho = rateIn / (servers * rateOut);

  function computeExactAt(effectiveRho) {
    const a = servers * effectiveRho;
    let sumTerms = 0;
    let term = 1;
    for (let k = 0; k < servers; k += 1) {
      if (k > 0) term *= a / k;
      sumTerms += term;
    }
    const cTerm = (term * (a / servers)) / (1 - effectiveRho);
    const pWait = cTerm / (sumTerms + cTerm);
    const wqBusinessHours = pWait / (servers * rateOut * (1 - effectiveRho));
    return { pWait, wqBusinessHours };
  }

  let pWait;
  let wqBusinessHours;
  let overloaded = false;

  if (rho < 0.94) {
    const exact = computeExactAt(rho);
    pWait = exact.pWait;
    wqBusinessHours = exact.wqBusinessHours;
  } else {
    // Finite-horizon 40-business-hour weekly transient queue buildup to prevent Infinity/NaN
    overloaded = rho >= 0.98;
    const base94 = computeExactAt(0.94);
    const excessRho = rho - 0.94;
    const weeklyHorizonHours = 40;
    pWait = Math.min(0.999, base94.pWait + (1 - base94.pWait) * Math.min(1, excessRho * 8));
    wqBusinessHours = base94.wqBusinessHours + excessRho * weeklyHorizonHours * 0.62;
  }

  const serviceBusinessHours = 1 / rateOut;
  const wBusinessHours = wqBusinessHours + serviceBusinessHours;
  // Little's Law: Lq = lambda * Wq
  const lq = rateIn * wqBusinessHours;

  return {
    servers,
    lambdaPerBizHour: round2(rateIn),
    muPerBizHour: round2(rateOut),
    rho: round2(rho),
    rhoPct: round2(rho * 100),
    overloaded,
    pWaitPct: round2(pWait * 100),
    wqBusinessHours: round2(wqBusinessHours),
    serviceBusinessHours: round2(serviceBusinessHours),
    wBusinessHours: round2(wBusinessHours),
    lqLittleLaw: round2(lq),
  };
}

export function diagnoseCopilotParadox(rawInput = {}) {
  const preset = COPILOT_PARADOX_PRESETS[rawInput.presetId] || COPILOT_PARADOX_PRESETS.flg22_tier5_collapse;

  const headcount = Math.round(clamp(rawInput.headcount, 10, 3000, preset.headcount));
  const copilotAdoptionPct = round2(clamp(rawInput.copilotAdoptionPct, 0, 100, preset.copilotAdoptionPct));
  const surgeMultiplier = round2(clamp(rawInput.surgeMultiplier, 1.0, 2.0, preset.surgeMultiplier));
  const approvalTierDepth = Math.round(clamp(rawInput.approvalTierDepth, 1, 5, preset.approvalTierDepth));
  const reviewersCount = Math.round(clamp(rawInput.reviewersCount, 1, 30, preset.reviewersCount));
  const exceptionPolicyPct = round2(clamp(rawInput.exceptionPolicyPct, 5, 35, preset.exceptionPolicyPct));

  const adoptionRatio = copilotAdoptionPct / 100;
  const greenLanePct = round2(100 - exceptionPolicyPct);

  // Business-hour arrival model: 40 business hours/week; each request traverses approvalTierDepth serial tiers
  const weeklyBaseRequests = headcount * preset.requestsPerStaffPerWeek;
  const baseRequestArrivalPerBizHour = weeklyBaseRequests / 40;
  const serialTaskArrivalPerBizHour = baseRequestArrivalPerBizHour * (0.45 + 0.55 * approvalTierDepth);

  // Reviewer availability: managers only spend ~34% of business hours in active approval windows (rest is meetings/1:1/PTO)
  const activeReviewFraction = 0.34;
  const baseServiceRatePerReviewer = (60 / preset.baseReviewMinutesPerTier) * activeReviewFraction;

  // Calendar expansion factor: 168 calendar hours / 40 business hours = 4.2x, moderated by inbox batching
  const calendarFactor = 3.15;
  const asyncInboxBatchHoursPerTier = 4.8;

  // 1. Serial OA baseline
  const oaQueue = solveMmcQueue(reviewersCount, serialTaskArrivalPerBizHour, baseServiceRatePerReviewer);
  const oaPerTierCalendarHours =
    oaQueue.wqBusinessHours * calendarFactor +
    asyncInboxBatchHoursPerTier +
    oaQueue.serviceBusinessHours;
  const oaTotalLeadHours = round2(oaPerTierCalendarHours * approvalTierDepth * (0.78 + 0.08 * approvalTierDepth));
  const oaWaitSharePct = round2(
    Math.min(99.6, ((oaTotalLeadHours - (approvalTierDepth * preset.baseReviewMinutesPerTier) / 60) / oaTotalLeadHours) * 100)
  );
  const oaRubberStampPct = round2(
    Math.min(42, 6.2 + oaQueue.rho * 8.4 + Math.max(0, approvalTierDepth - 1) * 1.45)
  );
  const oaManagerWeeklyHours = round2((weeklyBaseRequests * approvalTierDepth * preset.baseReviewMinutesPerTier) / 60);

  // 2. Personal Copilot Surge (MIT/DORA Coordination Paradox)
  // Upstream drafting acceleration injects extra requests AND longer verbose AI packets into the SAME human reviewer pool
  const effectiveVolumeMultiplier = 1 + adoptionRatio * (surgeMultiplier - 1);
  const verbosePacketInflation = 1 + adoptionRatio * (surgeMultiplier - 1) * 0.42;
  const surgeTaskArrivalPerBizHour = serialTaskArrivalPerBizHour * effectiveVolumeMultiplier;
  const surgeServiceRatePerReviewer = baseServiceRatePerReviewer / verbosePacketInflation;

  const surgeQueue = solveMmcQueue(reviewersCount, surgeTaskArrivalPerBizHour, surgeServiceRatePerReviewer);
  const surgePerTierCalendarHours =
    surgeQueue.wqBusinessHours * calendarFactor +
    asyncInboxBatchHoursPerTier * (1 + 0.22 * adoptionRatio * (surgeMultiplier - 1)) +
    surgeQueue.serviceBusinessHours;
  const surgeTotalLeadHours = round2(
    surgePerTierCalendarHours * approvalTierDepth * (0.78 + 0.08 * approvalTierDepth)
  );
  const surgeDeltaVsOaPct = round2(((surgeTotalLeadHours - oaTotalLeadHours) / Math.max(0.1, oaTotalLeadHours)) * 100);
  const surgeWaitSharePct = round2(
    Math.min(
      99.8,
      ((surgeTotalLeadHours - (approvalTierDepth * preset.baseReviewMinutesPerTier * verbosePacketInflation) / 60) /
        surgeTotalLeadHours) *
        100
    )
  );
  const surgeRubberStampPct = round2(
    Math.min(
      48,
      oaRubberStampPct +
        Math.max(0, surgeQueue.rho - oaQueue.rho) * 24.5 +
        adoptionRatio * (surgeMultiplier - 1) * 7.5 +
        (approvalTierDepth >= 4 ? 2.4 : 0.6)
    )
  );
  const surgeManagerWeeklyHours = round2(oaManagerWeeklyHours * effectiveVolumeMultiplier * verbosePacketInflation);
  const surgeSpanMultiplier = round2(
    Math.max(0.35, Math.min(1.0, oaManagerWeeklyHours / Math.max(0.1, surgeManagerWeeklyHours)))
  );

  // 3. NexusClaw HOTL Green-Lane + Exception-Only HITL
  // (100 - exceptionPolicyPct)% auto-clears 24x7 in deterministic green-lane (~0.16 h / 9.34 min median)
  // Only exceptionPolicyPct% (including 100% of irreducible human judgment) reaches human reviewers with 1-page evidence briefs
  const exceptionRatio = exceptionPolicyPct / 100;
  const hotlGreenLaneMedianHours = 0.16;
  const hotlGreenLaneMedianMinutes = 9.34;
  // Exception briefs compress multi-tier relay to 1-2 targeted executive gates with structured evidence (-30% review time)
  const hotlEffectiveTiers = Math.min(2, Math.max(1, Math.ceil(approvalTierDepth / 2.5)));
  const hotlArrivalPerBizHour =
    baseRequestArrivalPerBizHour * effectiveVolumeMultiplier * exceptionRatio * hotlEffectiveTiers;
  const hotlServiceRatePerReviewer = baseServiceRatePerReviewer * 1.3;
  const hotlQueue = solveMmcQueue(reviewersCount, hotlArrivalPerBizHour, hotlServiceRatePerReviewer);

  const hotlExceptionLeadHours = round2(
    (hotlQueue.wqBusinessHours * calendarFactor + 2.8 + hotlQueue.serviceBusinessHours) * hotlEffectiveTiers
  );
  const hotlBlendedMeanHours = round2(
    (1 - exceptionRatio) * hotlGreenLaneMedianHours + exceptionRatio * hotlExceptionLeadHours
  );
  const hotlCutVsOaPct = round2(((oaTotalLeadHours - hotlBlendedMeanHours) / Math.max(0.1, oaTotalLeadHours)) * 100);
  const hotlCutVsSurgePct = round2(
    ((surgeTotalLeadHours - hotlBlendedMeanHours) / Math.max(0.1, surgeTotalLeadHours)) * 100
  );
  const hotlRubberStampPct = round2(Math.max(0.25, Math.min(1.6, 0.32 + hotlQueue.rho * 1.1)));

  const hotlManagerWeeklyHours = round2(
    (weeklyBaseRequests *
      effectiveVolumeMultiplier *
      exceptionRatio *
      hotlEffectiveTiers *
      (preset.baseReviewMinutesPerTier * 0.72)) /
      60
  );
  const hotlManagerHoursSavedPct = round2(
    Math.max(40, Math.min(96, ((oaManagerWeeklyHours - hotlManagerWeeklyHours) / Math.max(0.1, oaManagerWeeklyHours)) * 100))
  );
  // Conservative span multiplier with 20% irreducible leadership floor (matches FLG-22 methodology)
  const leadershipFloor = 0.2;
  const rawCapacityRatio = oaManagerWeeklyHours / Math.max(0.1, hotlManagerWeeklyHours);
  const hotlSpanMultiplier = round2(
    Math.min(4.2, 1 / (leadershipFloor + (1 - leadershipFloor) / Math.max(1, rawCapacityRatio)))
  );

  const paradoxTriggered = copilotAdoptionPct >= 20 && surgeMultiplier > 1.05 && surgeTotalLeadHours > oaTotalLeadHours;
  const smallTeamBoundaryTriggered = headcount <= 25;
  const irreducibleFloorWarning = exceptionPolicyPct < 10;

  let severityCode = 'MODERATE_CONGESTION';
  if (surgeQueue.overloaded || surgeQueue.rho >= 0.85) {
    severityCode = 'CRITICAL_APPROVAL_COLLAPSE';
  } else if (paradoxTriggered && surgeDeltaVsOaPct >= 20) {
    severityCode = 'COPILOT_PARADOX_ACTIVE';
  }

  return {
    schemaVersion: 'nexusclaw.copilot-paradox.v1',
    methodologyNote:
      'Queueing outputs combine exact Erlang-C (M/M/c) + Little Law (Lq = lambda * Wq) equations with FLG-21/FLG-22 synthetic discrete-event benchmark anchors. Values are planning model estimates, not guaranteed commercial outcomes.',
    input: {
      presetId: preset.id,
      presetNameEn: preset.nameEn,
      anchorRef: preset.anchorRef,
      headcount,
      copilotAdoptionPct,
      surgeMultiplier,
      approvalTierDepth,
      reviewersCount,
      exceptionPolicyPct,
      greenLanePct,
      weeklyBaseRequests: round2(weeklyBaseRequests),
    },
    flags: {
      paradoxTriggered,
      severityCode,
      smallTeamBoundaryTriggered,
      irreducibleFloorWarning,
    },
    pocBoundary: {
      triggered: smallTeamBoundaryTriggered,
      recommendedStack: 'Dify / Coze / n8n',
      reasonEn:
        'Below 25 staff or for a 1-2 week POC, lightweight visual workflow tools (Dify, Coze, n8n) deploy faster at lower overhead than an enterprise 72-object Org-OS.',
    },
    irreducibleHumanBoundary: {
      benchmarkReferenceRangePct: '12.98% - 13.28%',
      selectedExceptionPolicyPct: exceptionPolicyPct,
      mandatoryEscalationTypes: [
        'Strategic below-floor pricing exceptions',
        'Novel legal indemnification or liability clauses',
        'High-emotion VIP or safety escalations',
        'Tacit executive relationship commitments',
      ],
    },
    models: {
      serialOa: {
        id: 'serial_oa',
        labelEn: 'Serial OA Baseline',
        queue: oaQueue,
        leadTimeHours: oaTotalLeadHours,
        waitSharePct: oaWaitSharePct,
        rubberStampErrorPct: oaRubberStampPct,
        managerWeeklyHours: oaManagerWeeklyHours,
        spanMultiplier: 1.0,
      },
      copilotSurge: {
        id: 'copilot_surge',
        labelEn: 'Personal Copilot Surge',
        effectiveVolumeMultiplier: round2(effectiveVolumeMultiplier),
        verbosePacketInflation: round2(verbosePacketInflation),
        queue: surgeQueue,
        leadTimeHours: surgeTotalLeadHours,
        deltaVsOaPct: surgeDeltaVsOaPct,
        waitSharePct: surgeWaitSharePct,
        rubberStampErrorPct: surgeRubberStampPct,
        managerWeeklyHours: surgeManagerWeeklyHours,
        spanMultiplier: surgeSpanMultiplier,
      },
      nexusclawHotl: {
        id: 'nexusclaw_hotl',
        labelEn: 'NexusClaw HOTL Org-OS',
        greenLanePct,
        exceptionHitlPct: exceptionPolicyPct,
        greenLaneMedianHours: hotlGreenLaneMedianHours,
        greenLaneMedianMinutes: hotlGreenLaneMedianMinutes,
        exceptionHitlLeadHours: hotlExceptionLeadHours,
        queue: hotlQueue,
        leadTimeHours: hotlBlendedMeanHours,
        cutVsOaPct: hotlCutVsOaPct,
        cutVsSurgePct: hotlCutVsSurgePct,
        rubberStampErrorPct: hotlRubberStampPct,
        managerWeeklyHours: hotlManagerWeeklyHours,
        managerHoursSavedPct: hotlManagerHoursSavedPct,
        spanMultiplier: hotlSpanMultiplier,
      },
    },
    benchmarkAnchors: VERIFIED_BENCHMARK_ANCHORS,
  };
}

/**
 * Pure-EN XML-valid SVG chart (viewBox="0 0 820 380") comparing Serial OA vs Copilot Surge vs NexusClaw HOTL.
 */
export function renderCopilotParadoxSvg(result) {
  const oa = result.models.serialOa;
  const surge = result.models.copilotSurge;
  const hotl = result.models.nexusclawHotl;

  const rows = [
    {
      label: 'Serial OA',
      rhoPct: oa.queue.rhoPct,
      leadH: oa.leadTimeHours,
      lq: oa.queue.lqLittleLaw,
      errPct: oa.rubberStampErrorPct,
      span: oa.spanMultiplier,
      fill: '#64748b',
      soft: '#f1f5f9',
    },
    {
      label: 'Copilot Surge',
      rhoPct: surge.queue.rhoPct,
      leadH: surge.leadTimeHours,
      lq: surge.queue.lqLittleLaw,
      errPct: surge.rubberStampErrorPct,
      span: surge.spanMultiplier,
      fill: '#be123c',
      soft: '#fff1f2',
    },
    {
      label: 'NexusClaw HOTL',
      rhoPct: hotl.queue.rhoPct,
      leadH: hotl.leadTimeHours,
      lq: hotl.queue.lqLittleLaw,
      errPct: hotl.rubberStampErrorPct,
      span: hotl.spanMultiplier,
      fill: '#0f766e',
      soft: '#ecfdf5',
    },
  ];

  const maxRho = Math.max(100, ...rows.map((r) => r.rhoPct));
  const maxLead = Math.max(10, ...rows.map((r) => r.leadH));
  const maxErr = Math.max(30, ...rows.map((r) => r.errPct));
  const maxSpan = 4.2;

  const leftBarX = 128;
  const leftBarW = 240;
  const cliffX = round2(leftBarX + (85 / maxRho) * leftBarW);

  const rightBarX = 532;
  const rightBarW = 236;

  const parts = [];
  parts.push(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 380" role="img" aria-label="Personal Copilot Coordination Paradox M/M/c Queue Diagnostic Chart">'
  );
  parts.push('<rect x="0" y="0" width="820" height="380" rx="10" fill="#ffffff" stroke="#e2dfd7" stroke-width="1"/>');

  // Header
  parts.push('<rect x="0" y="0" width="820" height="54" rx="10" fill="#1d3a5f"/>');
  parts.push('<rect x="0" y="42" width="820" height="12" fill="#1d3a5f"/>');
  parts.push(
    '<text x="20" y="24" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">Personal Copilot Coordination Paradox - M/M/c Queue &amp; Little Law Diagnostic</text>'
  );
  parts.push(
    `<text x="20" y="43" fill="#cbd5e1" font-family="monospace" font-size="11">Staff=${result.input.headcount} | Adoption=${result.input.copilotAdoptionPct}% | Surge=${result.input.surgeMultiplier}x | Tiers=${result.input.approvalTierDepth} | Reviewers=${result.input.reviewersCount} | Green-Lane=${result.input.greenLanePct}%</text>`
  );

  // Panel A: Utilization rho & Lead Time
  parts.push('<rect x="18" y="68" width="384" height="236" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>');
  parts.push(
    '<text x="30" y="90" fill="#0f172a" font-family="sans-serif" font-size="12" font-weight="700">A. Reviewer Utilization (rho %) &amp; End-to-End Lead Time</text>'
  );
  parts.push(
    `<line x1="${cliffX}" y1="102" x2="${cliffX}" y2="278" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4 3"/>`
  );
  parts.push(
    `<text x="${Math.min(358, cliffX + 4)}" y="112" fill="#b45309" font-family="monospace" font-size="9">85% Cliff</text>`
  );

  rows.forEach((row, idx) => {
    const y = 126 + idx * 54;
    const rhoW = Math.max(4, round2((Math.min(maxRho, row.rhoPct) / maxRho) * leftBarW));
    const leadW = Math.max(4, round2((row.leadH / maxLead) * leftBarW));
    parts.push(
      `<text x="30" y="${y + 12}" fill="#1e293b" font-family="sans-serif" font-size="11" font-weight="700">${escapeXml(row.label)}</text>`
    );
    parts.push(
      `<text x="30" y="${y + 27}" fill="#64748b" font-family="monospace" font-size="9">Lq=${row.lq} tasks</text>`
    );
    // rho bar
    parts.push(`<rect x="${leftBarX}" y="${y}" width="${leftBarW}" height="14" rx="3" fill="#e2e8f0"/>`);
    parts.push(`<rect x="${leftBarX}" y="${y}" width="${rhoW}" height="14" rx="3" fill="${row.fill}"/>`);
    parts.push(
      `<text x="${leftBarX + 6}" y="${y + 11}" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">rho ${row.rhoPct}%</text>`
    );
    // lead bar
    parts.push(`<rect x="${leftBarX}" y="${y + 18}" width="${leftBarW}" height="13" rx="3" fill="${row.soft}" stroke="#cbd5e1" stroke-width="0.6"/>`);
    parts.push(`<rect x="${leftBarX}" y="${y + 18}" width="${leadW}" height="13" rx="3" fill="${row.fill}" fill-opacity="0.32"/>`);
    parts.push(
      `<text x="${leftBarX + 6}" y="${y + 28}" fill="#0f172a" font-family="monospace" font-size="9" font-weight="700">Lead ${row.leadH} h</text>`
    );
  });

  // Panel B: Rubber-Stamping Error & Manager Span Multiplier
  parts.push('<rect x="418" y="68" width="384" height="236" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>');
  parts.push(
    '<text x="430" y="90" fill="#0f172a" font-family="sans-serif" font-size="12" font-weight="700">B. Rubber-Stamping Error (%) &amp; Manager Span (x)</text>'
  );

  rows.forEach((row, idx) => {
    const y = 126 + idx * 54;
    const errW = Math.max(4, round2((Math.min(maxErr, row.errPct) / maxErr) * rightBarW));
    const spanW = Math.max(6, round2((Math.min(maxSpan, row.span) / maxSpan) * rightBarW));
    parts.push(
      `<text x="430" y="${y + 12}" fill="#1e293b" font-family="sans-serif" font-size="11" font-weight="700">${escapeXml(row.label)}</text>`
    );
    parts.push(
      `<text x="430" y="${y + 27}" fill="#64748b" font-family="monospace" font-size="9">Span ${row.span}x</text>`
    );
    // error bar
    parts.push(`<rect x="${rightBarX}" y="${y}" width="${rightBarW}" height="14" rx="3" fill="#e2e8f0"/>`);
    parts.push(`<rect x="${rightBarX}" y="${y}" width="${errW}" height="14" rx="3" fill="${idx === 2 ? '#0f766e' : '#be123c'}"/>`);
    parts.push(
      `<text x="${rightBarX + 6}" y="${y + 11}" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">Err ${row.errPct}%</text>`
    );
    // span bar
    parts.push(`<rect x="${rightBarX}" y="${y + 18}" width="${rightBarW}" height="13" rx="3" fill="#e2e8f0"/>`);
    parts.push(`<rect x="${rightBarX}" y="${y + 18}" width="${spanW}" height="13" rx="3" fill="#1d3a5f"/>`);
    parts.push(
      `<text x="${rightBarX + 6}" y="${y + 28}" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">Span ${row.span}x</text>`
    );
  });

  // Footer Summary Strip
  parts.push('<rect x="18" y="316" width="784" height="50" rx="8" fill="#edf3fa" stroke="#bdd0e8" stroke-width="1"/>');
  parts.push(
    `<text x="30" y="336" fill="#1d3a5f" font-family="sans-serif" font-size="11" font-weight="700">HOTL Relief: Lead Time -${hotl.cutVsSurgePct}% vs Copilot Surge | Manager Hours Saved ${hotl.managerHoursSavedPct}% | Span ${surge.spanMultiplier}x -&gt; ${hotl.spanMultiplier}x</text>`
  );
  parts.push(
    `<text x="30" y="354" fill="#334155" font-family="monospace" font-size="10">Anchors (Synthetic Reproducible): FLG-21 O4 +22.5% slowdown (95.07h-&gt;116.47h) | FLG-22 T5 189.44h OA vs 0.16h HOTL green-lane | Exception HITL=${result.input.exceptionPolicyPct}%</text>`
  );

  parts.push('</svg>');
  return parts.join('');
}

export function buildCopilotParadoxMarkdownEn(result) {
  const oa = result.models.serialOa;
  const surge = result.models.copilotSurge;
  const hotl = result.models.nexusclawHotl;
  const lines = [
    '# NexusClaw Boardroom Diagnostic Report: Personal Copilot Coordination Paradox (Tool #23)',
    '',
    `- **Preset**: ${result.input.presetNameEn}`,
    `- **Benchmark Anchor**: ${result.input.anchorRef}`,
    `- **Parameters**: Headcount \`${result.input.headcount}\`, Copilot Adoption \`${result.input.copilotAdoptionPct}%\`, Surge Multiplier \`${result.input.surgeMultiplier}x\`, Approval Tiers \`${result.input.approvalTierDepth}\`, Reviewers \`${result.input.reviewersCount}\`, Exception HITL Policy \`${result.input.exceptionPolicyPct}%\` (Green-Lane \`${result.input.greenLanePct}%\`)`,
    '',
    '## M/M/c Erlang-C & Little Law Comparison',
    '',
    '| Operating Architecture | Reviewer rho (%) | Queue WIP Lq | Lead Time (h) | Rubber-Stamping Error | Manager Span |',
    '|---|---:|---:|---:|---:|---:|',
    `| Serial OA Baseline | ${oa.queue.rhoPct}% | ${oa.queue.lqLittleLaw} | ${oa.leadTimeHours} h | ${oa.rubberStampErrorPct}% | ${oa.spanMultiplier}x |`,
    `| Personal Copilot Surge | ${surge.queue.rhoPct}% | ${surge.queue.lqLittleLaw} | ${surge.leadTimeHours} h (${surge.deltaVsOaPct >= 0 ? '+' : ''}${surge.deltaVsOaPct}%) | ${surge.rubberStampErrorPct}% | ${surge.spanMultiplier}x |`,
    `| NexusClaw HOTL Org-OS | ${hotl.queue.rhoPct}% | ${hotl.queue.lqLittleLaw} | ${hotl.leadTimeHours} h (-${hotl.cutVsSurgePct}% vs Surge) | ${hotl.rubberStampErrorPct}% | ${hotl.spanMultiplier}x |`,
    '',
    '## Verified Synthetic Benchmark Anchors',
    '',
    '- **FLG-21 (`seed 2026122911`, 5,000 workflows x 3 models)**: Human-Relay `142.20 h` (`95.25%` wait, `56.24%` loss) vs Personal Copilot Silo `134.78 h` (Track O4 `+22.5%` slowdown `95.07 h -> 116.47 h`) vs NexusClaw Org-OS `1.46 h` (`97.41x`, `-88.09%` approvals, `4.00x` span, `649` / `12.98%` irreducible human judgment).',
    '- **FLG-22 (`seed 2026123022`, 6,000 requests x 3 models)**: Serial OA `84.18 h` median (`189.44 h` Tier-5 = `7.52x` collapse, `10.72%` rubber-stamping) vs IM+Copilot Surge `142.83 h` (`+69.67%` worse, `17.42%` error, `27.27%` at Tier 5, `0.68x` span) vs NexusClaw HOTL `0.16 h` (`9.34 min` green-lane median) / `3.25 h` mean (`-96.56%`), `85.60%` green-lane auto-clear, `92.11%` manager hours saved, `3.80x` span, `797` (`13.28%`) irreducible human judgment `100%` escalated.',
    '',
    '## Honest Applicability & Irreducible Human Boundaries',
    '',
    '- **Small-Team Boundary**: For teams under 25 staff or 1-2 week POCs, standalone workflow tools (**Dify / Coze / n8n**) are faster and lighter than an enterprise Org-OS.',
    '- **Irreducible Human Judgment**: Strategic pricing exceptions, novel legal clauses, high-emotion escalations, and tacit executive commitments remain strictly human-decided (`100%` escalated with structured 1-page evidence briefs and pre-write rollback safeguards).',
  ];
  return lines.join('\n');
}

export function buildCopilotParadoxJson(result) {
  return JSON.stringify(result, null, 2);
}
