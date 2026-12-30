// NexusClaw Tool #28 Core Engine: Frontline Data Warehouse Actionization ROI Studio
// Pure-EN (0 CJK), zero external dependencies, deterministic FLG-24 calibrated engine.

export const FLG24_VERIFIED_ANCHOR = {
  benchmarkId: 'FLG-24',
  seed: 2026123024,
  signalCount: 9000,
  totalRuns: 27000,
  rbacProbes: 1800,
  scope: '9,000 multi-region DW commercial signals x 3 architectures = 27,000 runs + 1,800 adversarial cross-region RBAC probes',
  weeklyBi: {
    medianHours: 115.16,
    meanHours: 112.54,
    missedWindowPct: 80.34,
    adoptionPct: 23.88,
    analystQueueHours: 1906.09,
  },
  unwiredTextToSql: {
    medianHours: 44.5,
    meanHours: 51.39,
    missedWindowPct: 39.56,
    adoptionPct: 53.21,
    crossRegionLeaksCount: 827,
    crossRegionLeakRatePct: 45.94,
  },
  nexusclawSoaDw: {
    medianHours: 1.36,
    meanHours: 3.86,
    meanCutVsBiPct: 96.57,
    missedWindowPct: 1.03,
    analystQueueSavedPct: 90.84,
    adoptionPct: 91.62,
    rbacBlockedCount: 1800,
    rbacIsolationPct: 100.0,
    hotlGreenLanePct: 86.72,
    irreducibleCommercialCount: 1094,
    irreducibleCommercialPct: 12.16,
  },
};

export const DW_ACTION_PRESETS = {
  medical_regional_dw: {
    id: 'medical_regional_dw',
    nameEn: 'Leading Medical Device Enterprise: Multi-Region Cloud DW Actionization',
    trackRef: 'FLG-24 Track D1 (OBJ-49/53): Regional Quota Drift & Hospital Account Signals',
    salesRegions: 6,
    frontlineReps: 240,
    monthlySignals: 750,
    currentBiLagDays: 5,
    commercialWindowHours: 48,
    minutesPerManualSqlRequest: 42,
  },
  chain_store_conversion: {
    id: 'chain_store_conversion',
    nameEn: 'Leading Custom Home / Chain Retail: Store Conversion Drop Signals',
    trackRef: 'FLG-24 Track D3 (OBJ-50/53): Store Showroom Funnel & Quote-to-Close Anomalies',
    salesRegions: 8,
    frontlineReps: 420,
    monthlySignals: 1200,
    currentBiLagDays: 6,
    commercialWindowHours: 36,
    minutesPerManualSqlRequest: 36,
  },
  dealer_inventory_alert: {
    id: 'dealer_inventory_alert',
    nameEn: 'Channel Distribution Network: Dealer Sell-Out & Stockout Churn Alerts',
    trackRef: 'FLG-24 Track D2 (OBJ-51/54): DMS Sell-Out Velocity & Stockout Replenishment',
    salesRegions: 6,
    frontlineReps: 180,
    monthlySignals: 640,
    currentBiLagDays: 5,
    commercialWindowHours: 42,
    minutesPerManualSqlRequest: 38,
  },
  multi_plant_margin: {
    id: 'multi_plant_margin',
    nameEn: 'Multi-Plant Manufacturing: BOM Cost & Regional Gross Margin Variance',
    trackRef: 'FLG-24 Track D4 (OBJ-52/55): Multi-Plant Margin Drift & Cost-Recovery Actions',
    salesRegions: 4,
    frontlineReps: 120,
    monthlySignals: 480,
    currentBiLagDays: 7,
    commercialWindowHours: 60,
    minutesPerManualSqlRequest: 48,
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

function logisticPct(ratio, midpoint, steepness, minPct, maxPct) {
  const val = 1 / (1 + Math.exp(-steepness * (ratio - midpoint)));
  return round2(minPct + (maxPct - minPct) * val);
}

export function simulateDwActionization(rawInput = {}) {
  const preset = DW_ACTION_PRESETS[rawInput.presetId] || DW_ACTION_PRESETS.medical_regional_dw;

  const salesRegions = Math.round(clamp(rawInput.salesRegions, 2, 12, preset.salesRegions));
  const frontlineReps = Math.round(clamp(rawInput.frontlineReps, 20, 1500, preset.frontlineReps));
  const monthlySignals = Math.round(clamp(rawInput.monthlySignals, 40, 3000, preset.monthlySignals));
  const currentBiLagDays = round2(clamp(rawInput.currentBiLagDays, 1, 14, preset.currentBiLagDays));
  const commercialWindowHours = round2(clamp(rawInput.commercialWindowHours, 12, 96, preset.commercialWindowHours));

  const regionComplexity = 0.88 + salesRegions * 0.025;

  // 1. Weekly Manual BI / Excel Pack
  // Batch extraction wait (lagDays * 24 * 0.82) + analyst slicing queue across regions
  const biMeanHours = round2(currentBiLagDays * 19.6 * regionComplexity + Math.min(18, (monthlySignals / 750) * 6.5));
  const biMedianHours = round2(biMeanHours * 1.02);
  const biWindowRatio = biMeanHours / commercialWindowHours;
  const biMissedWindowPct = logisticPct(biWindowRatio, 1.35, 1.55, 14.0, 95.5);
  const biAdoptionPct = round2(Math.max(12.0, Math.min(48.0, 38.0 - biMissedWindowPct * 0.18 - salesRegions * 0.35)));
  const biAnalystMonthlyHours = round2(
    ((monthlySignals * preset.minutesPerManualSqlRequest) / 60) * (0.62 + salesRegions * 0.065)
  );
  const biCapturedSignalsMonthly = Math.round(monthlySignals * ((100 - biMissedWindowPct) / 100) * (biAdoptionPct / 100));

  // 2. Unwired Text-to-SQL Chatbot (Personal Analytics Copilot Paradox)
  // Drafts SQL faster, but lacks Action-Layer push and lacks enforced multi-region RBAC object scoping
  const sqlMeanHours = round2(
    Math.max(16.0, biMeanHours * 0.42 + 6.8 + salesRegions * 0.65)
  );
  const sqlMedianHours = round2(sqlMeanHours * 0.87);
  const sqlWindowRatio = sqlMeanHours / commercialWindowHours;
  const sqlMissedWindowPct = logisticPct(sqlWindowRatio, 1.15, 1.85, 9.5, 76.0);
  const sqlAdoptionPct = round2(Math.max(28.0, Math.min(68.0, 64.5 - sqlMissedWindowPct * 0.28)));
  const sqlAnalystMonthlyHours = round2(biAnalystMonthlyHours * 0.483);
  const sqlCapturedSignalsMonthly = Math.round(
    monthlySignals * ((100 - sqlMissedWindowPct) / 100) * (sqlAdoptionPct / 100)
  );

  // Explicit Cross-Region RBAC Leak Risk (anchored to FLG-24 827/1,800 = 45.94% across 6 regions)
  const unwiredCrossRegionLeakPct = round2(
    Math.min(72.0, Math.max(24.0, 45.94 * ((salesRegions - 1) / salesRegions) / (5 / 6)))
  );
  const monthlyAdHocQueries = Math.round(frontlineReps * 2.4 + monthlySignals * 0.35);
  const projectedMonthlyCrossRegionLeaks = Math.max(
    1,
    Math.round(monthlyAdHocQueries * 0.14 * (unwiredCrossRegionLeakPct / 100))
  );

  // 3. NexusClaw Multi-Region SoA Frontline Briefs (OBJ-49..56 + DW-04/05/17)
  // Continuous DW anomaly watch -> region-scoped OBJ-53 action cards with 1-click write-back & rollback
  const hotlGreenLanePct = FLG24_VERIFIED_ANCHOR.nexusclawSoaDw.hotlGreenLanePct;
  const commercialJudgmentPct = FLG24_VERIFIED_ANCHOR.nexusclawSoaDw.irreducibleCommercialPct;
  const soaMedianHours = round2(1.22 + salesRegions * 0.024);
  const soaMeanHours = round2(3.55 + salesRegions * 0.052 + (monthlySignals / 3000) * 0.25);
  const soaCutVsBiPct = round2(((biMeanHours - soaMeanHours) / Math.max(0.1, biMeanHours)) * 100);
  const soaCutVsSqlPct = round2(((sqlMeanHours - soaMeanHours) / Math.max(0.1, sqlMeanHours)) * 100);
  const soaMissedWindowPct = round2(
    Math.max(0.45, Math.min(4.8, 1.03 * (48 / Math.max(12, commercialWindowHours)) * 0.85 + 0.15))
  );
  const soaAdoptionPct = round2(Math.max(87.5, Math.min(95.5, 92.4 - salesRegions * 0.12)));
  const soaAnalystMonthlyHours = round2(biAnalystMonthlyHours * 0.0916);
  const soaAnalystHoursSavedPct = round2(
    ((biAnalystMonthlyHours - soaAnalystMonthlyHours) / Math.max(0.1, biAnalystMonthlyHours)) * 100
  );
  const soaAnalystHoursSavedMonthly = round2(biAnalystMonthlyHours - soaAnalystMonthlyHours);
  const soaCapturedSignalsMonthly = Math.round(
    monthlySignals * ((100 - soaMissedWindowPct) / 100) * (soaAdoptionPct / 100)
  );
  const incrementalCapturedSignalsMonthly = Math.max(0, soaCapturedSignalsMonthly - biCapturedSignalsMonthly);
  const monthlyHotlBriefs = Math.round(monthlySignals * (hotlGreenLanePct / 100));
  const monthlyHumanCommercialDecisions = Math.max(1, Math.round(monthlySignals * (commercialJudgmentPct / 100)));

  const smallTeamBoundaryTriggered = frontlineReps < 25;

  return {
    schemaVersion: 'nexusclaw.dw-actionization.v1',
    methodologyNote:
      'Multi-region DW actionization model calibrated to deterministic synthetic benchmark FLG-24 (9,000 signals x 3 architectures + 1,800 RBAC probes, seed 2026123024). Outputs are planning estimates, not guaranteed commercial revenue claims.',
    input: {
      presetId: preset.id,
      presetNameEn: preset.nameEn,
      trackRef: preset.trackRef,
      salesRegions,
      frontlineReps,
      monthlySignals,
      currentBiLagDays,
      commercialWindowHours,
    },
    flags: {
      crossRegionLeakRiskHigh: unwiredCrossRegionLeakPct >= 30,
      biWindowMissCritical: biMissedWindowPct >= 60,
      smallTeamBoundaryTriggered,
    },
    pocBoundary: {
      triggered: smallTeamBoundaryTriggered,
      recommendedStack: 'Dify / Coze / n8n',
      reasonEn:
        'Teams under 25 staff or running a 1-2 week reporting POC can wire scheduled SQL alerts faster with Dify, Coze, or n8n without enterprise multi-region Org-OS governance.',
    },
    crossRegionRiskAlert: {
      code: 'UNWIRED_TEXT_TO_SQL_LEAK_RISK',
      unwiredLeakRatePct: unwiredCrossRegionLeakPct,
      benchmarkLeakRatePct: FLG24_VERIFIED_ANCHOR.unwiredTextToSql.crossRegionLeakRatePct,
      benchmarkLeaksCount: FLG24_VERIFIED_ANCHOR.unwiredTextToSql.crossRegionLeaksCount,
      benchmarkProbeTotal: FLG24_VERIFIED_ANCHOR.rbacProbes,
      projectedMonthlyLeakEvents: projectedMonthlyCrossRegionLeaks,
      nexusclawIsolationPct: 100.0,
      nexusclawLeakEvents: 0,
    },
    irreducibleCommercialBoundary: {
      hotlGreenLanePct,
      commercialJudgmentPct,
      monthlyHotlBriefs,
      monthlyHumanCommercialDecisions,
      escalationExamples: [
        'Multi-region strategic pricing floor exceptions',
        'Key hospital or enterprise tender renegotiations',
        'Structural distributor tier or rebate policy shifts',
        'Unexplained multi-plant BOM cost anomalies requiring audit sign-off',
      ],
    },
    architectures: {
      weeklyBi: {
        labelEn: 'Weekly Manual BI / Excel',
        medianHours: biMedianHours,
        meanHours: biMeanHours,
        missedWindowPct: biMissedWindowPct,
        adoptionPct: biAdoptionPct,
        analystMonthlyHours: biAnalystMonthlyHours,
        capturedSignalsMonthly: biCapturedSignalsMonthly,
        crossRegionLeakRiskPct: 9.94,
      },
      unwiredTextToSql: {
        labelEn: 'Unwired Text-to-SQL',
        medianHours: sqlMedianHours,
        meanHours: sqlMeanHours,
        missedWindowPct: sqlMissedWindowPct,
        adoptionPct: sqlAdoptionPct,
        analystMonthlyHours: sqlAnalystMonthlyHours,
        capturedSignalsMonthly: sqlCapturedSignalsMonthly,
        crossRegionLeakRiskPct: unwiredCrossRegionLeakPct,
        projectedMonthlyLeaks: projectedMonthlyCrossRegionLeaks,
      },
      nexusclawSoaDw: {
        labelEn: 'NexusClaw Multi-Region SoA DW',
        medianHours: soaMedianHours,
        meanHours: soaMeanHours,
        cutVsBiPct: soaCutVsBiPct,
        cutVsSqlPct: soaCutVsSqlPct,
        missedWindowPct: soaMissedWindowPct,
        adoptionPct: soaAdoptionPct,
        analystMonthlyHours: soaAnalystMonthlyHours,
        analystHoursSavedMonthly: soaAnalystHoursSavedMonthly,
        analystHoursSavedPct: soaAnalystHoursSavedPct,
        capturedSignalsMonthly: soaCapturedSignalsMonthly,
        incrementalCapturedSignalsMonthly,
        crossRegionLeakRiskPct: 0.0,
        rbacIsolationPct: 100.0,
      },
    },
    benchmarkAnchor: FLG24_VERIFIED_ANCHOR,
  };
}

/**
 * Pure-EN XML-valid SVG (viewBox="0 0 820 380") comparing Weekly Manual BI vs Unwired Text-to-SQL vs NexusClaw SoA DW.
 */
export function renderDwActionSvg(result) {
  const bi = result.architectures.weeklyBi;
  const sql = result.architectures.unwiredTextToSql;
  const soa = result.architectures.nexusclawSoaDw;

  const rows = [
    {
      label: 'Weekly BI/Excel',
      meanH: bi.meanHours,
      missedPct: bi.missedWindowPct,
      adoptPct: bi.adoptionPct,
      leakPct: bi.crossRegionLeakRiskPct,
      fill: '#64748b',
    },
    {
      label: 'Unwired Text2SQL',
      meanH: sql.meanHours,
      missedPct: sql.missedWindowPct,
      adoptPct: sql.adoptionPct,
      leakPct: sql.crossRegionLeakRiskPct,
      fill: '#be123c',
    },
    {
      label: 'NexusClaw SoA DW',
      meanH: soa.meanHours,
      missedPct: soa.missedWindowPct,
      adoptPct: soa.adoptionPct,
      leakPct: soa.crossRegionLeakRiskPct,
      fill: '#047857',
    },
  ];

  const maxH = Math.max(result.input.commercialWindowHours * 1.2, bi.meanHours, sql.meanHours, 48);
  const leftBarX = 144;
  const leftBarW = 228;
  const winX = round2(leftBarX + Math.min(1, result.input.commercialWindowHours / maxH) * leftBarW);

  const rightBarX = 542;
  const rightBarW = 230;

  const parts = [];
  parts.push(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 380" role="img" aria-label="Frontline Data Warehouse Actionization and Multi-Region Isolation Comparison Chart">'
  );
  parts.push('<rect x="0" y="0" width="820" height="380" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>');

  // Header
  parts.push('<rect x="0" y="0" width="820" height="54" rx="10" fill="#1e293b"/>');
  parts.push('<rect x="0" y="42" width="820" height="12" fill="#1e293b"/>');
  parts.push(
    '<text x="20" y="24" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">Frontline DW Actionization ROI &amp; Multi-Region Isolation Studio (FLG-24 Companion)</text>'
  );
  parts.push(
    `<text x="20" y="43" fill="#cbd5e1" font-family="monospace" font-size="11">Regions=${result.input.salesRegions} | Reps=${result.input.frontlineReps} | Signals=${result.input.monthlySignals}/mo | BI Lag=${result.input.currentBiLagDays}d | Action Window=${result.input.commercialWindowHours}h</text>`
  );

  // Panel A: Time-to-Action vs Commercial Window
  parts.push('<rect x="18" y="68" width="384" height="232" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>');
  parts.push(
    '<text x="30" y="90" fill="#0f172a" font-family="sans-serif" font-size="12" font-weight="700">A. Time-to-Action (h) vs Commercial Window</text>'
  );
  parts.push(
    `<line x1="${winX}" y1="102" x2="${winX}" y2="274" stroke="#b45309" stroke-width="1.6" stroke-dasharray="4 3"/>`
  );
  parts.push(
    `<text x="${Math.min(314, Math.max(leftBarX, winX - 24))}" y="112" fill="#b45309" font-family="monospace" font-size="9" font-weight="700">Window ${result.input.commercialWindowHours}h</text>`
  );

  rows.forEach((row, idx) => {
    const y = 124 + idx * 54;
    const hW = Math.max(6, round2((Math.min(maxH, row.meanH) / maxH) * leftBarW));
    const missW = Math.max(4, round2((row.missedPct / 100) * leftBarW));

    parts.push(
      `<text x="30" y="${y + 12}" fill="#0f172a" font-family="sans-serif" font-size="11" font-weight="700">${escapeXml(row.label)}</text>`
    );
    parts.push(
      `<text x="30" y="${y + 27}" fill="#526071" font-family="monospace" font-size="9">Missed ${row.missedPct}%</text>`
    );

    parts.push(`<rect x="${leftBarX}" y="${y}" width="${leftBarW}" height="14" rx="3" fill="#e2e8f0"/>`);
    parts.push(`<rect x="${leftBarX}" y="${y}" width="${hW}" height="14" rx="3" fill="${row.fill}"/>`);
    parts.push(
      `<text x="${leftBarX + 6}" y="${y + 10.5}" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">${row.meanH} h mean</text>`
    );

    parts.push(`<rect x="${leftBarX}" y="${y + 18}" width="${leftBarW}" height="12" rx="3" fill="#fff1f2" stroke="#cbd5e1" stroke-width="0.5"/>`);
    parts.push(`<rect x="${leftBarX}" y="${y + 18}" width="${missW}" height="12" rx="3" fill="${idx === 2 ? '#047857' : '#b45309'}" fill-opacity="0.72"/>`);
    parts.push(
      `<text x="${leftBarX + 6}" y="${y + 27}" fill="#0f172a" font-family="monospace" font-size="8.5" font-weight="700">Window Miss ${row.missedPct}%</text>`
    );
  });

  // Panel B: Rep Adoption & Cross-Region RBAC Leak Risk
  parts.push('<rect x="418" y="68" width="384" height="232" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>');
  parts.push(
    '<text x="430" y="90" fill="#0f172a" font-family="sans-serif" font-size="12" font-weight="700">B. Frontline Adoption (%) &amp; Cross-Region Leak Risk</text>'
  );

  // Explicit Cross-Region Leak Alert Pill inside Panel B
  parts.push('<rect x="430" y="98" width="360" height="22" rx="4" fill="#fff1f2" stroke="#fecdd3" stroke-width="1"/>');
  parts.push(
    `<text x="438" y="113" fill="#9f1239" font-family="monospace" font-size="9.2" font-weight="700">ALERT: Unwired Text2SQL Leak Risk ${sql.crossRegionLeakRiskPct}% vs NexusClaw 0.00% RBAC</text>`
  );

  rows.forEach((row, idx) => {
    const y = 132 + idx * 52;
    const adoptW = Math.max(6, round2((row.adoptPct / 100) * rightBarW));
    const leakW = Math.max(4, round2((Math.min(100, row.leakPct) / 100) * rightBarW));

    parts.push(
      `<text x="430" y="${y + 12}" fill="#0f172a" font-family="sans-serif" font-size="11" font-weight="700">${escapeXml(row.label)}</text>`
    );
    parts.push(
      `<text x="430" y="${y + 26}" fill="${idx === 1 ? '#be123c' : idx === 2 ? '#047857' : '#526071'}" font-family="monospace" font-size="9">Leak ${row.leakPct}%</text>`
    );

    parts.push(`<rect x="${rightBarX}" y="${y}" width="${rightBarW}" height="14" rx="3" fill="#e2e8f0"/>`);
    parts.push(`<rect x="${rightBarX}" y="${y}" width="${adoptW}" height="14" rx="3" fill="#3730a3"/>`);
    parts.push(
      `<text x="${rightBarX + 6}" y="${y + 10.5}" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">Adopt ${row.adoptPct}%</text>`
    );

    parts.push(`<rect x="${rightBarX}" y="${y + 18}" width="${rightBarW}" height="12" rx="3" fill="#e2e8f0"/>`);
    parts.push(`<rect x="${rightBarX}" y="${y + 18}" width="${leakW}" height="12" rx="3" fill="${idx === 2 ? '#047857' : '#be123c'}"/>`);
    parts.push(
      `<text x="${rightBarX + 6}" y="${y + 27}" fill="${idx === 2 ? '#065f46' : '#0f172a'}" font-family="monospace" font-size="8.5" font-weight="700">${idx === 2 ? '0.00% Leak (100% Scoped RBAC)' : `Cross-Region Leak Risk ${row.leakPct}%`}</text>`
    );
  });

  // Footer Summary & FLG-24 Anchor Strip
  parts.push('<rect x="18" y="312" width="784" height="54" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>');
  parts.push(
    `<text x="30" y="333" fill="#065f46" font-family="sans-serif" font-size="11" font-weight="700">SoA DW Gain: Latency -${soa.cutVsBiPct}% vs BI | Analyst Queue Saved ${soa.analystHoursSavedPct}% (${soa.analystHoursSavedMonthly}h/mo) | +${soa.incrementalCapturedSignalsMonthly} Captured Signals/mo</text>`
  );
  parts.push(
    '<text x="30" y="352" fill="#334155" font-family="monospace" font-size="9.5">Synthetic Anchor FLG-24 (27,000 runs + 1,800 probes): BI 112.54h (80.34% miss) | Text2SQL 44.50h (827/1800 leaks) | SoA 1.36h med / 3.86h mean / 100% RBAC / 12.16% human</text>'
  );

  parts.push('</svg>');
  return parts.join('');
}

export function buildDwActionMarkdownEn(result) {
  const bi = result.architectures.weeklyBi;
  const sql = result.architectures.unwiredTextToSql;
  const soa = result.architectures.nexusclawSoaDw;
  return [
    '# NexusClaw Executive Simulation Report: Frontline DW Actionization ROI (Tool #28)',
    '',
    `- **Preset**: ${result.input.presetNameEn} (${result.input.trackRef})`,
    `- **Parameters**: Sales Regions \`${result.input.salesRegions}\` | Frontline Reps \`${result.input.frontlineReps}\` | Monthly Signals \`${result.input.monthlySignals}\` | Current BI Lag \`${result.input.currentBiLagDays} d\` | Commercial Window \`${result.input.commercialWindowHours} h\``,
    '',
    '## Three-Architecture Comparison',
    '',
    '| Architecture | Mean Action Time | Missed Window Rate | Rep Adoption | Analyst Hours/mo | Cross-Region Leak Risk |',
    '|---|---:|---:|---:|---:|---:|',
    `| Weekly Manual BI / Excel | ${bi.meanHours} h | ${bi.missedWindowPct}% | ${bi.adoptionPct}% | ${bi.analystMonthlyHours} h | ${bi.crossRegionLeakRiskPct}% |`,
    `| Unwired Text-to-SQL Chatbot | ${sql.meanHours} h | ${sql.missedWindowPct}% | ${sql.adoptionPct}% | ${sql.analystMonthlyHours} h | **${sql.crossRegionLeakRiskPct}% (HIGH RISK)** |`,
    `| NexusClaw Multi-Region SoA DW | ${soa.meanHours} h (-${soa.cutVsBiPct}% vs BI) | ${soa.missedWindowPct}% | ${soa.adoptionPct}% | ${soa.analystMonthlyHours} h (-${soa.analystHoursSavedPct}%) | **0.00% (100% RBAC)** |`,
    '',
    '## Verified Synthetic Anchor (`FLG-24`, `seed = 2026123024`, `27,000` runs + `1,800` probes)',
    '',
    '- Weekly Manual BI/Excel `115.16 h` median / `112.54 h` mean (`80.34%` missed windows, `23.88%` adoption).',
    '- Unwired Text-to-SQL `44.50 h` median (`39.56%` missed, `827/1,800` = `45.94%` cross-region probe leaks).',
    '- NexusClaw Multi-Region SoA DW `1.36 h` median / `3.86 h` mean (`-96.57%`, `1.03%` missed, `90.84%` analyst queue saved, `91.62%` adoption, `1,800/1,800` `100%` RBAC isolation, `86.72%` HOTL, `1,094` / `12.16%` commercial judgment escalated to human directors).',
    '',
    '## Honest Applicability & Irreducible Commercial Boundaries',
    '',
    '- **Small-Team Boundary**: For teams under `25` staff or `1-2` week reporting POCs, standalone workflow builders (**Dify / Coze / n8n**) are lighter and faster.',
    '- **Irreducible Commercial Judgment (`12.16%`)**: Regional pricing floor overrides, hospital/VIP contract renegotiations, and structural channel policy shifts remain strictly human-decided.',
  ].join('\n');
}

export function buildDwActionJson(result) {
  return JSON.stringify(result, null, 2);
}
