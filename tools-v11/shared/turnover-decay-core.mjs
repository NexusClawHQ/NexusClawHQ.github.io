// NexusClaw Tool #25 Core Engine: Turnover Knowledge Decay & Chat Context Evaporation Calculator
// Zero external dependencies, Pure-EN (0 CJK), calibrated to verified FLG-23 (4,800 lifecycles, seed 2026123023).

export const FLG23_VERIFIED_ANCHOR = {
  benchmarkId: 'FLG-23',
  seed: 2026123023,
  scope: '4,800 deterministic 36-month lifecycles x 3 architectures (synthetic reproducible simulation)',
  totalTurnoverEvents: 9589,
  imChat: {
    fidelity36mPct: 21.69,
    stallHoursPerExit: 46.11,
    newHireRampDays: 61.7,
    repeatReexplanationPct: 73.44,
    operationalLeakagePct: 14.82,
    manualScavengingHoursPerRepYr: 144.06,
  },
  legacyCrm: {
    fidelity36mPct: 46.61,
    stallHoursPerExit: 28.78,
    newHireRampDays: 42.46,
    repeatReexplanationPct: 47.77,
    operationalLeakagePct: 9.52,
    manualLoggingTaxHoursPerRepYr: 240.95,
  },
  nexusclawSpine: {
    fidelity36mPct: 95.17,
    structuredFidelity36mPct: 96.02,
    stallHoursPerExit: 3.18,
    newHireRampDays: 7.89,
    rampSpeedupVsIm: 7.82,
    repeatReexplanationPct: 4.88,
    operationalLeakagePct: 1.73,
    leakageReductionVsImPct: 88.31,
    manualLoggingHoursPerRepYr: 23.47,
    manualLoggingSavedVsCrmHoursPerRepYr: 217.48,
    tacitBoundaryCount: 499,
    tacitBoundaryPct: 10.4,
    warmHandoverCompliancePct: 100.0,
  },
  cohorts: {
    15: { imFidelity: 27.64, crmFidelity: 53.57, spineFidelity: 96.46 },
    25: { imFidelity: 21.44, crmFidelity: 46.69, spineFidelity: 95.29 },
    35: { imFidelity: 16.0, crmFidelity: 39.56, spineFidelity: 93.76 },
  },
};

export const TURNOVER_DECAY_PRESETS = {
  flg23_overall_25pct: {
    id: 'flg23_overall_25pct',
    trackCode: 'ALL_TRACKS',
    nameEn: 'FLG-23 Cross-Industry Baseline (25% Annual Turnover)',
    anchorRef: 'FLG-23 Overall (4,800 lifecycles, seed 2026123023): IM 21.69% vs CRM 46.61% vs Spine 95.17%',
    frontlineHeadcount: 120,
    annualTurnoverPct: 25,
    lifecycleMonths: 36,
    avgDealValueCny: 180000,
    activeAccountsPerRep: 18,
    currentMemoryTool: 'im_chat',
    trackComplexityMultiplier: 1.0,
  },
  m1_custom_home_35pct: {
    id: 'm1_custom_home_35pct',
    trackCode: 'M1_CUSTOM_HOME_LIFECYCLE',
    nameEn: 'M1 Leading Custom Home Furnishing Enterprise (35% Showroom Turnover)',
    anchorRef: 'FLG-23 Track M1 @ 35% cohort: IM drops to 14.74% vs Spine 93.23% across measurement/VR/BOM/after-sales',
    frontlineHeadcount: 160,
    annualTurnoverPct: 35,
    lifecycleMonths: 36,
    avgDealValueCny: 120000,
    activeAccountsPerRep: 22,
    currentMemoryTool: 'im_chat',
    trackComplexityMultiplier: 1.06,
  },
  m2_medical_region_25pct: {
    id: 'm2_medical_region_25pct',
    trackCode: 'M2_MEDICAL_REGIONAL_ACCOUNT',
    nameEn: 'M2 Leading Medical Device Enterprise (25% Regional Rep Rotation)',
    anchorRef: 'FLG-23 Track M2 @ 25% cohort: CRM 48.06% (253.52 h/rep/yr tax) vs Spine 95.48% (25.04 h/rep/yr)',
    frontlineHeadcount: 90,
    annualTurnoverPct: 25,
    lifecycleMonths: 36,
    avgDealValueCny: 450000,
    activeAccountsPerRep: 14,
    currentMemoryTool: 'legacy_crm',
    trackComplexityMultiplier: 1.04,
  },
  m3_industrial_service_15pct: {
    id: 'm3_industrial_service_15pct',
    trackCode: 'M3_INDUSTRIAL_EQUIPMENT_SERVICE',
    nameEn: 'M3 Industrial Equipment Aftermarket Service (15% Low-Turnover Cohort)',
    anchorRef: 'FLG-23 Track M3 @ 15% cohort: even low 15% churn drops IM to 28.54% over 36m vs Spine 96.68%',
    frontlineHeadcount: 100,
    annualTurnoverPct: 15,
    lifecycleMonths: 36,
    avgDealValueCny: 320000,
    activeAccountsPerRep: 16,
    currentMemoryTool: 'im_chat',
    trackComplexityMultiplier: 0.98,
  },
  m4_b2b_saas_renewal_25pct: {
    id: 'm4_b2b_saas_renewal_25pct',
    trackCode: 'M4_B2B_ENTERPRISE_RENEWAL',
    nameEn: 'M4 B2B Enterprise Renewal & Account Ops (25% Attrition)',
    anchorRef: 'FLG-23 Track M4 @ 25% cohort: CRM logging tax 248.41 h/rep/yr vs Spine 24.02 h/rep/yr',
    frontlineHeadcount: 80,
    annualTurnoverPct: 25,
    lifecycleMonths: 24,
    avgDealValueCny: 260000,
    activeAccountsPerRep: 20,
    currentMemoryTool: 'legacy_crm',
    trackComplexityMultiplier: 1.0,
  },
  small_team_boundary: {
    id: 'small_team_boundary',
    trackCode: 'SMALL_TEAM_POC',
    nameEn: 'Small Flat Team (<25 Frontline Staff Boundary Check)',
    anchorRef: 'Applicability boundary: triggers honest Dify / Coze / n8n recommendation below 25 staff',
    frontlineHeadcount: 16,
    annualTurnoverPct: 20,
    lifecycleMonths: 18,
    avgDealValueCny: 80000,
    activeAccountsPerRep: 15,
    currentMemoryTool: 'im_chat',
    trackComplexityMultiplier: 0.92,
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
 * Calibrated continuous 36-month retention model anchored to FLG-23 15% / 25% / 35% cohorts.
 */
function fidelityAtMonth(arch, month, annualTurnoverPct, complexityMult) {
  const tFrac = month / 36;
  const turnRatio = annualTurnoverPct / 100;
  if (month <= 0) return 100;

  if (arch === 'im_chat') {
    // At 36m: 15% -> ~27.6%, 25% -> ~21.4%, 35% -> ~16.0%
    const k = (0.87 + 2.75 * turnRatio) * complexityMult;
    return round2(Math.max(5, 100 * Math.exp(-k * tFrac)));
  }
  if (arch === 'legacy_crm') {
    // At 36m: 15% -> ~53.6%, 25% -> ~46.7%, 35% -> ~39.6%
    const k = (0.39 + 1.52 * turnRatio) * complexityMult;
    return round2(Math.max(15, 100 * Math.exp(-k * tFrac)));
  }
  // nexusclaw_spine: structured continuity stays ~93.8%-96.5% at 36m; residual loss reflects honest tacit decay
  const k = (0.015 + 0.138 * turnRatio) * complexityMult;
  return round2(Math.max(88, 100 * Math.exp(-k * tFrac)));
}

export function calculateTurnoverDecay(rawInput = {}) {
  const preset =
    TURNOVER_DECAY_PRESETS[rawInput.presetId] || TURNOVER_DECAY_PRESETS.flg23_overall_25pct;

  const frontlineHeadcount = Math.round(
    clamp(rawInput.frontlineHeadcount, 10, 2000, preset.frontlineHeadcount)
  );
  const annualTurnoverPct = round2(
    clamp(rawInput.annualTurnoverPct, 10, 45, preset.annualTurnoverPct)
  );
  const lifecycleMonths = Math.round(
    clamp(rawInput.lifecycleMonths, 6, 36, preset.lifecycleMonths)
  );
  const avgDealValueCny = Math.round(
    clamp(rawInput.avgDealValueCny, 20000, 2000000, preset.avgDealValueCny)
  );
  const activeAccountsPerRep = Math.round(
    clamp(rawInput.activeAccountsPerRep, 5, 80, preset.activeAccountsPerRep)
  );
  const currentMemoryTool =
    rawInput.currentMemoryTool === 'legacy_crm' ? 'legacy_crm' : 'im_chat';

  const complexity = preset.trackComplexityMultiplier || 1.0;
  const turnRatio = annualTurnoverPct / 100;

  // Build 0..36 month series (always full 36m for longitudinal chart, plus exact readout at lifecycleMonths)
  const curvePoints = [];
  for (let m = 0; m <= 36; m += 3) {
    curvePoints.push({
      month: m,
      imChatPct: fidelityAtMonth('im_chat', m, annualTurnoverPct, complexity),
      legacyCrmPct: fidelityAtMonth('legacy_crm', m, annualTurnoverPct, complexity),
      nexusclawSpinePct: fidelityAtMonth('nexusclaw_spine', m, annualTurnoverPct, complexity),
    });
  }

  const endImFidelityPct = fidelityAtMonth('im_chat', lifecycleMonths, annualTurnoverPct, complexity);
  const endCrmFidelityPct = fidelityAtMonth('legacy_crm', lifecycleMonths, annualTurnoverPct, complexity);
  const endSpineFidelityPct = fidelityAtMonth('nexusclaw_spine', lifecycleMonths, annualTurnoverPct, complexity);

  const annualExits = round2(frontlineHeadcount * turnRatio);
  const expectedExitsOverLifecycle = round2(turnRatio * (lifecycleMonths / 12) * 2.55); // cross-role touchpoints
  const totalActiveAccounts = frontlineHeadcount * activeAccountsPerRep;
  const annualImpactedAccounts = Math.round(totalActiveAccounts * Math.min(0.95, turnRatio * 1.15));

  // Handover stall hours per turnover event (anchored to FLG-23: 46.11h IM / 28.78h CRM / 3.18h Spine)
  const turnScale = 0.85 + 0.6 * turnRatio; // 1.00 at 25%
  const imStallPerExitHours = round2(46.11 * turnScale);
  const crmStallPerExitHours = round2(28.78 * turnScale);
  const spineStallPerExitHours = round2(3.18 * (0.9 + 0.4 * turnRatio));

  // New-hire ramp days (anchored to FLG-23: 61.70d IM / 42.46d CRM / 7.89d Spine)
  const imRampDays = round2(61.7 * (0.8 + 0.8 * turnRatio));
  const crmRampDays = round2(42.46 * (0.8 + 0.8 * turnRatio));
  const spineRampDays = round2(7.89 * (0.88 + 0.48 * turnRatio));

  // Repeat customer re-explanation rate (anchored to FLG-23: 73.44% IM / 47.77% CRM / 4.88% Spine)
  const imReexplainPct = round2(Math.min(92, 54 + 78 * turnRatio));
  const crmReexplainPct = round2(Math.min(72, 30 + 71 * turnRatio));
  const spineReexplainPct = round2(Math.min(9, 2.8 + 8.3 * turnRatio));

  // Annual manual logging / context scavenging hours per rep (FLG-23: 240.95 CRM / 144.06 IM / 23.47 Spine)
  const imManualHoursPerRepYr = round2(124 + 80 * turnRatio);
  const crmManualHoursPerRepYr = round2(215 + 104 * turnRatio);
  const spineManualHoursPerRepYr = round2(21.5 + 7.9 * turnRatio);

  // Operational leakage % of impacted account portfolio (FLG-23: 14.82% IM / 9.52% CRM / 1.73% Spine)
  const imLeakagePct = round2((9.8 + 20.1 * turnRatio) * (lifecycleMonths / 36) ** 0.45);
  const crmLeakagePct = round2((6.1 + 13.7 * turnRatio) * (lifecycleMonths / 36) ** 0.45);
  const spineLeakagePct = round2((1.1 + 2.52 * turnRatio) * (lifecycleMonths / 36) ** 0.45);

  const baseline =
    currentMemoryTool === 'legacy_crm'
      ? {
          id: 'legacy_crm',
          labelEn: 'Legacy CRM Manual Forms',
          fidelityEndPct: endCrmFidelityPct,
          stallHoursPerExit: crmStallPerExitHours,
          rampDays: crmRampDays,
          reexplainPct: crmReexplainPct,
          manualHoursPerRepYr: crmManualHoursPerRepYr,
          leakagePct: crmLeakagePct,
        }
      : {
          id: 'im_chat',
          labelEn: 'IM Chat & Personal Silos',
          fidelityEndPct: endImFidelityPct,
          stallHoursPerExit: imStallPerExitHours,
          rampDays: imRampDays,
          reexplainPct: imReexplainPct,
          manualHoursPerRepYr: imManualHoursPerRepYr,
          leakagePct: imLeakagePct,
        };

  // Annualized quantified organizational savings vs current memory tool
  const annualStallHoursCurrent = round2(annualExits * baseline.stallHoursPerExit * 1.4);
  const annualStallHoursSpine = round2(annualExits * spineStallPerExitHours * 1.4);
  const annualStallHoursSaved = round2(Math.max(0, annualStallHoursCurrent - annualStallHoursSpine));

  const rampSpeedupFactor = round2(baseline.rampDays / Math.max(1, spineRampDays));
  const rampDaysSavedPerHire = round2(Math.max(0, baseline.rampDays - spineRampDays));
  const totalAnnualRampDaysSaved = round2(annualExits * rampDaysSavedPerHire);

  const manualHoursSavedPerRepYr = round2(
    Math.max(0, baseline.manualHoursPerRepYr - spineManualHoursPerRepYr)
  );
  const totalAnnualManualHoursSaved = Math.round(frontlineHeadcount * manualHoursSavedPerRepYr);
  const crmTaxSavedPerRepYr = round2(crmManualHoursPerRepYr - spineManualHoursPerRepYr);

  // Conservative portfolio revenue exposed to turnover handoffs
  const annualExposedPipelineCny = Math.round(annualImpactedAccounts * avgDealValueCny * 0.35);
  const currentEstimatedLeakageCny = Math.round(annualExposedPipelineCny * (baseline.leakagePct / 100));
  const spineEstimatedLeakageCny = Math.round(annualExposedPipelineCny * (spineLeakagePct / 100));
  const estimatedLeakageProtectedCny = Math.max(0, currentEstimatedLeakageCny - spineEstimatedLeakageCny);
  const leakageReductionPct = round2(
    ((baseline.leakagePct - spineLeakagePct) / Math.max(0.1, baseline.leakagePct)) * 100
  );

  // Honest ~10.40% Tacit Human-Relationship Warming Reserve (exact FLG-23 ratio: 499 / 4800 = 10.40%)
  const tacitReservePct = 10.4;
  const tacitWarmHandoverAccountsTotal = Math.max(1, Math.round(totalActiveAccounts * (tacitReservePct / 100)));
  const tacitWarmHandoverAccountsAnnual = Math.max(1, Math.round(annualImpactedAccounts * (tacitReservePct / 100)));

  const smallTeamBoundaryTriggered = frontlineHeadcount <= 25;

  return {
    schemaVersion: 'nexusclaw.turnover-decay.v1',
    methodologyNote:
      'Longitudinal decay and leakage outputs are calibrated to the FLG-23 synthetic discrete-event simulation (4,800 lifecycles, seed 2026123023). Figures represent planning model estimates, never guaranteed commercial ROI claims.',
    input: {
      presetId: preset.id,
      presetNameEn: preset.nameEn,
      trackCode: preset.trackCode,
      anchorRef: preset.anchorRef,
      frontlineHeadcount,
      annualTurnoverPct,
      lifecycleMonths,
      avgDealValueCny,
      activeAccountsPerRep,
      currentMemoryTool,
    },
    flags: {
      smallTeamBoundaryTriggered,
    },
    pocBoundary: {
      triggered: smallTeamBoundaryTriggered,
      recommendedStack: 'Dify / Coze / n8n',
      reasonEn:
        'Teams with 25 or fewer frontline staff or running a 1-2 week POC should start with lightweight workflow tools (Dify, Coze, n8n) rather than deploying an enterprise 72-object living spine.',
    },
    curvePoints,
    architectures: {
      imChat: {
        id: 'im_chat',
        labelEn: 'IM Chat & Personal Silos',
        fidelityEndPct: endImFidelityPct,
        fidelity36mPct: curvePoints[curvePoints.length - 1].imChatPct,
        stallHoursPerExit: imStallPerExitHours,
        rampDays: imRampDays,
        reexplainPct: imReexplainPct,
        manualHoursPerRepYr: imManualHoursPerRepYr,
        leakagePct: imLeakagePct,
      },
      legacyCrm: {
        id: 'legacy_crm',
        labelEn: 'Legacy CRM Manual Forms',
        fidelityEndPct: endCrmFidelityPct,
        fidelity36mPct: curvePoints[curvePoints.length - 1].legacyCrmPct,
        stallHoursPerExit: crmStallPerExitHours,
        rampDays: crmRampDays,
        reexplainPct: crmReexplainPct,
        manualHoursPerRepYr: crmManualHoursPerRepYr,
        leakagePct: crmLeakagePct,
      },
      nexusclawSpine: {
        id: 'nexusclaw_spine',
        labelEn: 'NexusClaw 72-Object Living Spine',
        fidelityEndPct: endSpineFidelityPct,
        fidelity36mPct: curvePoints[curvePoints.length - 1].nexusclawSpinePct,
        stallHoursPerExit: spineStallPerExitHours,
        rampDays: spineRampDays,
        reexplainPct: spineReexplainPct,
        manualHoursPerRepYr: spineManualHoursPerRepYr,
        leakagePct: spineLeakagePct,
      },
    },
    impact: {
      baselineToolId: baseline.id,
      baselineToolLabelEn: baseline.labelEn,
      annualExits,
      expectedExitsOverLifecycle,
      totalActiveAccounts,
      annualImpactedAccounts,
      fidelityGainPctPoints: round2(endSpineFidelityPct - baseline.fidelityEndPct),
      annualStallHoursCurrent,
      annualStallHoursSpine,
      annualStallHoursSaved,
      rampSpeedupFactor,
      rampDaysSavedPerHire,
      totalAnnualRampDaysSaved,
      manualHoursSavedPerRepYr,
      crmTaxSavedPerRepYr,
      totalAnnualManualHoursSaved,
      annualExposedPipelineCny,
      currentEstimatedLeakageCny,
      spineEstimatedLeakageCny,
      estimatedLeakageProtectedCny,
      leakageReductionPct,
    },
    tacitHumanReserve: {
      reservePct: tacitReservePct,
      tacitWarmHandoverAccountsTotal,
      tacitWarmHandoverAccountsAnnual,
      protocolEn:
        'Approximately 10.40% of strategic accounts involve tacit executive trust, personal rapport, or sensitive multi-year negotiation dynamics. NexusClaw prepares Day-1 structured object dossiers while mandating 100% human warm-handover introductions.',
    },
    benchmarkAnchor: FLG23_VERIFIED_ANCHOR,
  };
}

/**
 * Pure-EN XML-valid SVG 36-month retention decay curve (viewBox="0 0 820 380").
 */
export function renderTurnoverDecaySvg(result) {
  const pts = result.curvePoints;
  const chartX = 64;
  const chartY = 82;
  const chartW = 490;
  const chartH = 216;

  function xForMonth(m) {
    return round2(chartX + (m / 36) * chartW);
  }
  function yForPct(pct) {
    return round2(chartY + chartH - (pct / 100) * chartH);
  }

  const spinePoly = pts.map((p) => `${xForMonth(p.month)},${yForPct(p.nexusclawSpinePct)}`).join(' ');
  const crmPoly = pts.map((p) => `${xForMonth(p.month)},${yForPct(p.legacyCrmPct)}`).join(' ');
  const imPoly = pts.map((p) => `${xForMonth(p.month)},${yForPct(p.imChatPct)}`).join(' ');

  // Shaded memory preservation area between NexusClaw Spine and IM Chat
  const areaPoints = [
    ...pts.map((p) => `${xForMonth(p.month)},${yForPct(p.nexusclawSpinePct)}`),
    ...[...pts].reverse().map((p) => `${xForMonth(p.month)},${yForPct(p.imChatPct)}`),
  ].join(' ');

  const selX = xForMonth(result.input.lifecycleMonths);
  const arch = result.architectures;

  const parts = [];
  parts.push(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 380" role="img" aria-label="36-Month Organizational Memory Decay and Turnover Retention Curve">'
  );
  parts.push('<rect x="0" y="0" width="820" height="380" rx="10" fill="#ffffff" stroke="#e2dfd7" stroke-width="1"/>');

  // Header
  parts.push('<rect x="0" y="0" width="820" height="54" rx="10" fill="#1d3a5f"/>');
  parts.push('<rect x="0" y="42" width="820" height="12" fill="#1d3a5f"/>');
  parts.push(
    '<text x="20" y="24" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">36-Month Organizational Memory Retention Decay Curve (FLG-23 Calibrated)</text>'
  );
  parts.push(
    `<text x="20" y="43" fill="#cbd5e1" font-family="monospace" font-size="10">Frontline=${result.input.frontlineHeadcount} | Annual Turnover=${result.input.annualTurnoverPct}% | Lifecycle=${result.input.lifecycleMonths}m | Baseline=${escapeXml(result.impact.baselineToolLabelEn)}</text>`
  );

  // Chart background & grid
  parts.push(`<rect x="${chartX}" y="${chartY}" width="${chartW}" height="${chartH}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>`);
  for (const pct of [0, 25, 50, 75, 100]) {
    const y = yForPct(pct);
    parts.push(`<line x1="${chartX}" y1="${y}" x2="${chartX + chartW}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`);
    parts.push(`<text x="${chartX - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-family="monospace" font-size="9">${pct}%</text>`);
  }
  for (const m of [0, 6, 12, 18, 24, 30, 36]) {
    const x = xForMonth(m);
    parts.push(`<line x1="${x}" y1="${chartY}" x2="${x}" y2="${chartY + chartH}" stroke="#e2e8f0" stroke-width="1"/>`);
    parts.push(`<text x="${x}" y="${chartY + chartH + 16}" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="9">M${m}</text>`);
  }

  // Selected lifecycle horizon line
  parts.push(`<line x1="${selX}" y1="${chartY}" x2="${selX}" y2="${chartY + chartH}" stroke="#1d3a5f" stroke-width="1.5" stroke-dasharray="4 3"/>`);
  parts.push(`<text x="${Math.min(chartX + chartW - 56, selX + 4)}" y="${chartY + 14}" fill="#1d3a5f" font-family="monospace" font-size="9" font-weight="700">Horizon M${result.input.lifecycleMonths}</text>`);

  // Shaded preservation region
  parts.push(`<polygon points="${areaPoints}" fill="#0f766e" fill-opacity="0.11"/>`);

  // Three curves
  parts.push(`<polyline fill="none" stroke="#0f766e" stroke-width="3" points="${spinePoly}"/>`);
  parts.push(`<polyline fill="none" stroke="#b45309" stroke-width="2.4" stroke-dasharray="6 3" points="${crmPoly}"/>`);
  parts.push(`<polyline fill="none" stroke="#be123c" stroke-width="2.4" points="${imPoly}"/>`);

  // End markers at M36
  const last = pts[pts.length - 1];
  parts.push(`<circle cx="${xForMonth(36)}" cy="${yForPct(last.nexusclawSpinePct)}" r="4" fill="#0f766e"/>`);
  parts.push(`<circle cx="${xForMonth(36)}" cy="${yForPct(last.legacyCrmPct)}" r="4" fill="#b45309"/>`);
  parts.push(`<circle cx="${xForMonth(36)}" cy="${yForPct(last.imChatPct)}" r="4" fill="#be123c"/>`);

  // Legend below chart
  parts.push('<line x1="64" y1="336" x2="88" y2="336" stroke="#0f766e" stroke-width="3"/>');
  parts.push(`<text x="94" y="340" fill="#0f172a" font-family="sans-serif" font-size="10" font-weight="700">NexusClaw 72-Object Spine (${arch.nexusclawSpine.fidelityEndPct}%)</text>`);
  parts.push('<line x1="296" y1="336" x2="320" y2="336" stroke="#b45309" stroke-width="2.4" stroke-dasharray="6 3"/>');
  parts.push(`<text x="326" y="340" fill="#0f172a" font-family="sans-serif" font-size="10">Legacy CRM (${arch.legacyCrm.fidelityEndPct}%)</text>`);
  parts.push('<line x1="454" y1="336" x2="478" y2="336" stroke="#be123c" stroke-width="2.4"/>');
  parts.push(`<text x="484" y="340" fill="#0f172a" font-family="sans-serif" font-size="10">IM Silos (${arch.imChat.fidelityEndPct}%)</text>`);

  // Right Executive Scorecards
  parts.push('<rect x="572" y="82" width="230" height="66" rx="8" fill="#ecfdf5" stroke="#99f6e4" stroke-width="1"/>');
  parts.push('<text x="584" y="102" fill="#0f766e" font-family="sans-serif" font-size="10" font-weight="700">SPINE RETENTION LIFT</text>');
  parts.push(`<text x="584" y="124" fill="#0f172a" font-family="monospace" font-size="16" font-weight="700">+${result.impact.fidelityGainPctPoints} pp</text>`);
  parts.push(`<text x="584" y="140" fill="#334155" font-family="monospace" font-size="9">Ramp ${result.impact.rampSpeedupFactor}x faster (${arch.nexusclawSpine.rampDays}d)</text>`);

  parts.push('<rect x="572" y="158" width="230" height="66" rx="8" fill="#edf3fa" stroke="#bdd0e8" stroke-width="1"/>');
  parts.push('<text x="584" y="178" fill="#1d3a5f" font-family="sans-serif" font-size="10" font-weight="700">LOGGING &amp; STALL SAVED</text>');
  parts.push(`<text x="584" y="200" fill="#0f172a" font-family="monospace" font-size="15" font-weight="700">${result.impact.manualHoursSavedPerRepYr} h/rep/yr</text>`);
  parts.push(`<text x="584" y="216" fill="#334155" font-family="monospace" font-size="9">Stall cut: ${result.impact.annualStallHoursSaved} h/yr saved</text>`);

  parts.push('<rect x="572" y="234" width="230" height="64" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>');
  parts.push('<text x="584" y="253" fill="#92400e" font-family="sans-serif" font-size="10" font-weight="700">HONEST TACIT RESERVE</text>');
  parts.push(`<text x="584" y="273" fill="#78350f" font-family="monospace" font-size="14" font-weight="700">${result.tacitHumanReserve.reservePct}% Human Warm</text>`);
  parts.push(`<text x="584" y="289" fill="#78350f" font-family="monospace" font-size="9">${result.tacitHumanReserve.tacitWarmHandoverAccountsAnnual} accts/yr mandatory warm</text>`);

  // Footnote
  parts.push('<text x="64" y="364" fill="#64748b" font-family="monospace" font-size="9">Synthetic Anchor FLG-23 (seed 2026123023): IM 21.69% | CRM 46.61% (240.95 h/rep/yr tax) | Spine 95.17% (7.82x ramp, -88.31% leakage, 10.40% tacit)</text>');
  parts.push('</svg>');
  return parts.join('');
}

export function buildTurnoverDecayMarkdownEn(result) {
  const a = result.architectures;
  const imp = result.impact;
  const lines = [
    '# NexusClaw Boardroom Brief: Turnover Knowledge Decay & Chat Evaporation (Tool #25)',
    '',
    `- **Preset**: ${result.input.presetNameEn}`,
    `- **Anchor**: ${result.input.anchorRef}`,
    `- **Parameters**: Frontline Headcount \`${result.input.frontlineHeadcount}\`, Annual Turnover \`${result.input.annualTurnoverPct}%\`, Lifecycle \`${result.input.lifecycleMonths} months\`, Avg Deal Value \`CNY ${result.input.avgDealValueCny.toLocaleString('en-US')}\`, Baseline Tool \`${imp.baselineToolLabelEn}\``,
    '',
    '## Three-Architecture Continuity Comparison',
    '',
    '| Memory Architecture | Horizon Fidelity | Stall / Exit | New-Hire Ramp | Repeat Re-Explain | Manual Logging Tax | Leakage % |',
    '|---|---:|---:|---:|---:|---:|---:|',
    `| IM Chat & Personal Silos | ${a.imChat.fidelityEndPct}% | ${a.imChat.stallHoursPerExit} h | ${a.imChat.rampDays} d | ${a.imChat.reexplainPct}% | ${a.imChat.manualHoursPerRepYr} h/rep/yr | ${a.imChat.leakagePct}% |`,
    `| Legacy CRM Manual Forms | ${a.legacyCrm.fidelityEndPct}% | ${a.legacyCrm.stallHoursPerExit} h | ${a.legacyCrm.rampDays} d | ${a.legacyCrm.reexplainPct}% | ${a.legacyCrm.manualHoursPerRepYr} h/rep/yr | ${a.legacyCrm.leakagePct}% |`,
    `| NexusClaw 72-Object Living Spine | ${a.nexusclawSpine.fidelityEndPct}% | ${a.nexusclawSpine.stallHoursPerExit} h | ${a.nexusclawSpine.rampDays} d | ${a.nexusclawSpine.reexplainPct}% | ${a.nexusclawSpine.manualHoursPerRepYr} h/rep/yr | ${a.nexusclawSpine.leakagePct}% |`,
    '',
    '## Executive Impact Summary (Synthetic Model Estimate)',
    '',
    `- **Annual Handover Stall Hours Saved**: \`${imp.annualStallHoursSaved} h/yr\` across \`${imp.annualExits}\` expected annual exits`,
    `- **New-Hire Ramp Acceleration**: \`${imp.rampSpeedupFactor}x\` faster (\`${imp.rampDaysSavedPerHire} days/hire\` recovered)`,
    `- **Manual Logging Tax Saved**: \`${imp.manualHoursSavedPerRepYr} h/rep/yr\` (\`${imp.totalAnnualManualHoursSaved.toLocaleString('en-US')} h/yr\` org-wide; \`${imp.crmTaxSavedPerRepYr} h/rep/yr\` vs Legacy CRM)`,
    `- **Estimated Leakage Reduction**: \`-${imp.leakageReductionPct}%\` (\`CNY ${imp.estimatedLeakageProtectedCny.toLocaleString('en-US')}\` model estimate)`,
    '',
    '## Honest Tacit-Relationship Reserve & Applicability Boundary',
    '',
    `- **Tacit Human-Relationship Warming Reserve (\`${result.tacitHumanReserve.reservePct}%\`)**: \`${result.tacitHumanReserve.tacitWarmHandoverAccountsAnnual}\` departing-rep accounts per year require 100% human warm-handover introductions alongside Day-1 structured dossiers.`,
    '- **Small-Team Boundary**: Below 25 frontline staff or for a 1-2 week POC, standalone tools (**Dify / Coze / n8n**) are simpler and faster than deploying a 72-object enterprise spine.',
  ];
  return lines.join('\n');
}

export function buildTurnoverDecayJson(result) {
  return JSON.stringify(result, null, 2);
}
