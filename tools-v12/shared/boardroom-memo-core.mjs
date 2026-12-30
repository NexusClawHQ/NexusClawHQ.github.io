// NexusClaw Tool #30 Core Engine: 1-Page Executive Boardroom Memo Builder
// Pure-EN (0 CJK), zero external dependencies, FLG-21..25 Pentad citations + 820x320 Overlay Architecture SVG.

export const PENTAD_CITATIONS = {
  FLG21: {
    id: 'FLG-21',
    seed: 2026122911,
    runs: 15000,
    titleEn: 'Cross-Role Human-Relay Latency & Copilot Paradox',
    baselineEn: 'Human-Relay 142.20 h | Copilot Silo 134.78 h (Track O4 +22.5%)',
    nexusclawEn: '1.46 h (97.41x speedup), 4.00x span',
    humanBoundaryEn: '649 (12.98%) irreducible human judgment escalated',
  },
  FLG22: {
    id: 'FLG-22',
    seed: 2026123022,
    runs: 18000,
    titleEn: 'Multi-Tier Approval Collapse & Manager Span Erosion',
    baselineEn: 'Serial OA 84.18 h med / 94.59 h mean (189.44 h T5, 10.72% error) | IM+Copilot 142.83 h (+69.67%, 27.27% T5 err, 0.68x span)',
    nexusclawEn: '0.16 h (9.34 min) med / 3.25 h mean (-96.56%), 85.60% green-lane, 92.11% mgr hrs saved, 3.80x span',
    humanBoundaryEn: '797 (13.28%) irreducible human judgment escalated',
  },
  FLG23: {
    id: 'FLG-23',
    seed: 2026123023,
    runs: 14400,
    titleEn: '36-Month Organizational Memory Decay & Turnover Friction',
    baselineEn: 'IM Silos 21.69% retention (46.11 h stall, 61.70 d ramp) | Legacy CRM 46.61% (240.95 h/rep/yr form tax)',
    nexusclawEn: '95.17% retention (3.18 h stall, 7.89 d ramp = 7.82x faster, 217.48 h/rep/yr saved)',
    humanBoundaryEn: '499 (10.40%) tacit human relationship warm-handover boundary',
  },
  FLG24: {
    id: 'FLG-24',
    seed: 2026123024,
    runs: 27000,
    titleEn: 'Frontline Cloud DW Actionization & Multi-Region RBAC Isolation',
    baselineEn: 'Weekly BI 115.16 h med / 112.54 h mean (80.34% missed, 23.88% adoption) | Unwired Text-to-SQL 44.50 h (39.56% missed, 827/1,800 = 45.94% leaks)',
    nexusclawEn: '1.36 h med / 3.86 h mean (-96.57%), 1.03% missed, 90.84% queue saved, 91.62% adoption, 1,800/1,800 RBAC, 86.72% HOTL',
    humanBoundaryEn: '1,094 (12.16%) irreducible commercial judgment escalated',
  },
  FLG25: {
    id: 'FLG-25',
    seed: 2026123025,
    runs: 27000,
    titleEn: 'Cross-Company Supply, Dealer & Remote Video After-Sales Spine',
    baselineEn: 'WeChat/Email Relay 121.02 h mean (32.67% rework, 35.51% repeat visits) | Portal+Copilot 103.96 h (38.06% abandonment)',
    nexusclawEn: '7.84 h mean / 0.73 h med (-93.52%), 2.29% rework, C2 Remote Video FTR 65.91%, truck-roll avoidance -62.88%',
    humanBoundaryEn: '1,246 (13.84%) physical dispatch & dispute arbitration boundary',
  },
};

export const MEMO_INDUSTRIES = {
  custom_home: {
    id: 'custom_home',
    nameEn: 'Custom Home Furnishing',
    topologyRefEn: 'Leading Custom Home Furnishing Enterprise (Showroom -> VR CAD -> Quote -> Factory -> Remote Video After-Sales)',
    defaultBottlenecks: ['cross_org_partner', 'turnover_memory'],
    starterObjects: ['OBJ-01', 'OBJ-08', 'OBJ-14', 'OBJ-33'],
    starterRoles: ['DW-01', 'DW-06', 'DW-14', 'DW-22'],
  },
  medical_device: {
    id: 'medical_device',
    nameEn: 'Medical Devices',
    topologyRefEn: 'Leading Medical Device Enterprise (Multi-Region Cloud DW -> Hospital Tender -> Price Corridor -> Field Service)',
    defaultBottlenecks: ['cold_dw_bi', 'approval_collapse'],
    starterObjects: ['OBJ-49', 'OBJ-53', 'OBJ-15', 'OBJ-29'],
    starterRoles: ['DW-04', 'DW-05', 'DW-17', 'DW-18'],
  },
  precision_mfg: {
    id: 'precision_mfg',
    nameEn: 'Precision Manufacturing',
    topologyRefEn: 'Multi-Plant OEM & Tier-1 Supplier ECN / BOM / Urgent Procurement Network',
    defaultBottlenecks: ['approval_collapse', 'cross_org_partner'],
    starterObjects: ['OBJ-15', 'OBJ-22', 'OBJ-41', 'OBJ-52'],
    starterRoles: ['DW-08', 'DW-11', 'DW-19', 'DW-22'],
  },
  chain_retail: {
    id: 'chain_retail',
    nameEn: 'Chain Retail & Franchise',
    topologyRefEn: 'Multi-Region Store Conversion Funnel, Franchise Replenishment & Store Manager Turnover',
    defaultBottlenecks: ['cold_dw_bi', 'turnover_memory'],
    starterObjects: ['OBJ-50', 'OBJ-51', 'OBJ-03', 'OBJ-38'],
    starterRoles: ['DW-04', 'DW-09', 'DW-15', 'DW-21'],
  },
  b2b_saas: {
    id: 'b2b_saas',
    nameEn: 'B2B Enterprise SaaS',
    topologyRefEn: 'High-Velocity Deal Desk, Legal Redline Queue & 36-Month AE-to-CS Account Spine',
    defaultBottlenecks: ['approval_collapse', 'turnover_memory'],
    starterObjects: ['OBJ-03', 'OBJ-08', 'OBJ-11', 'OBJ-62'],
    starterRoles: ['DW-02', 'DW-03', 'DW-18', 'DW-24'],
  },
  cross_border_brand: {
    id: 'cross_border_brand',
    nameEn: 'Cross-Border Commerce Brand',
    topologyRefEn: 'Multi-Region Channel Inventory, OEM Factory Sync & Multilingual Remote After-Sales',
    defaultBottlenecks: ['cold_dw_bi', 'cross_org_partner'],
    starterObjects: ['OBJ-33', 'OBJ-41', 'OBJ-51', 'OBJ-54'],
    starterRoles: ['DW-05', 'DW-14', 'DW-17', 'DW-22'],
  },
};

export const MEMO_HEADCOUNTS = {
  under_25: { id: 'under_25', labelEn: '<25 Staff (Small Team Gate)', under25: true, recommendedHorizon: '1-2 Weeks (Dify/Coze/n8n)' },
  '25_150': { id: '25_150', labelEn: '25-150 Staff (Growth Enterprise)', under25: false, recommendedHorizon: '90 Days (1-2 Priority Spines)' },
  '150_1000': { id: '150_1000', labelEn: '150-1,000 Staff (Mid-Large Enterprise)', under25: false, recommendedHorizon: '90 Days (Core Org-OS Overlay)' },
  over_1000: { id: 'over_1000', labelEn: '1,000+ Staff (Multi-BU Group)', under25: false, recommendedHorizon: '90 Days (Lighthouse BU -> Group Scale)' },
};

export const MEMO_STACK_SYSTEMS = {
  feishu: { id: 'feishu', labelEn: 'Feishu', layerEn: 'IM & Decision Card Surface', roleEn: 'Keep intact as human surface' },
  dingtalk: { id: 'dingtalk', labelEn: 'DingTalk', layerEn: 'Frontline IM & Store Surface', roleEn: 'Keep intact as human surface' },
  weaver_oa: { id: 'weaver_oa', labelEn: 'Weaver OA', layerEn: 'Approval Workflow Ledger', roleEn: 'Bypass routine via HOTL green-lane' },
  kingdee_yonyou: { id: 'kingdee_yonyou', labelEn: 'Kingdee/Yonyou', layerEn: 'ERP System of Record', roleEn: 'Reversible API write-back + rollback' },
  sap: { id: 'sap', labelEn: 'SAP ERP', layerEn: 'Core Enterprise ERP', roleEn: 'Non-invasive OData/RFC overlay' },
  salesforce: { id: 'salesforce', labelEn: 'Salesforce', layerEn: 'CRM Account Ledger', roleEn: 'Eliminate 240.95 h/rep/yr form tax' },
  aliyun_dw: { id: 'aliyun_dw', labelEn: 'Aliyun Cloud DW', layerEn: 'Analytical Data Warehouse', roleEn: 'Continuous multi-region SoA watch' },
};

export const MEMO_BOTTLENECKS = {
  human_relay_handoff: {
    id: 'human_relay_handoff',
    nameEn: 'Cross-Role Human-Relay Wait & Chat Context Loss',
    benchmarkKey: 'FLG21',
    objects: ['OBJ-01', 'OBJ-14'],
    roles: ['DW-01', 'DW-06'],
    outcomeTargetEn: 'Compress multi-hop handoffs (FLG-21 anchor: 142.20 h -> 1.46 h, 97.41x; 4.00x span)',
  },
  approval_collapse: {
    id: 'approval_collapse',
    nameEn: 'Multi-Tier Serial Approval Collapse & Copilot Overload',
    benchmarkKey: 'FLG22',
    objects: ['OBJ-08', 'OBJ-15'],
    roles: ['DW-02', 'DW-08'],
    outcomeTargetEn: 'Shift 85.60% routine requests to 9.34 min HOTL green-lane (FLG-22 anchor: 94.59 h -> 3.25 h mean, 3.80x span)',
  },
  turnover_memory: {
    id: 'turnover_memory',
    nameEn: 'Turnover Knowledge Decay & CRM Form Tax',
    benchmarkKey: 'FLG23',
    objects: ['OBJ-03', 'OBJ-62'],
    roles: ['DW-03', 'DW-24'],
    outcomeTargetEn: 'Preserve 95.17% 36m object memory & cut ramp 7.82x while saving 217.48 h/rep/yr (FLG-23 anchor)',
  },
  cold_dw_bi: {
    id: 'cold_dw_bi',
    nameEn: 'Cold Data Warehouse Lag & Cross-Region Isolation Gaps',
    benchmarkKey: 'FLG24',
    objects: ['OBJ-49', 'OBJ-53'],
    roles: ['DW-04', 'DW-17'],
    outcomeTargetEn: 'Deliver 1.36 h median region-scoped frontline briefs with 100% RBAC isolation (FLG-24 anchor: missed windows 80.34% -> 1.03%)',
  },
  cross_org_partner: {
    id: 'cross_org_partner',
    nameEn: 'Cross-Company Dealer / Factory / Remote Video After-Sales Friction',
    benchmarkKey: 'FLG25',
    objects: ['OBJ-33', 'OBJ-41'],
    roles: ['DW-14', 'DW-22'],
    outcomeTargetEn: 'Cut cross-org coordination -93.52% (121.02 h -> 7.84 h) & avoid 62.88% truck-rolls via 65.91% remote video FTR (FLG-25 anchor)',
  },
};

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateBoardroomMemo(rawInput = {}) {
  const industry = MEMO_INDUSTRIES[rawInput.industryId] || MEMO_INDUSTRIES.custom_home;
  const headcount = MEMO_HEADCOUNTS[rawInput.headcountId] || MEMO_HEADCOUNTS['150_1000'];

  const rawStack = Array.isArray(rawInput.stackIds) && rawInput.stackIds.length > 0
    ? rawInput.stackIds
    : ['feishu', 'weaver_oa', 'kingdee_yonyou', 'aliyun_dw'];
  const stackIds = [...new Set(rawStack.filter((id) => Boolean(MEMO_STACK_SYSTEMS[id])))];
  const stackSystems = stackIds.length > 0
    ? stackIds.map((id) => MEMO_STACK_SYSTEMS[id])
    : [MEMO_STACK_SYSTEMS.feishu, MEMO_STACK_SYSTEMS.kingdee_yonyou];

  const primaryId = MEMO_BOTTLENECKS[rawInput.bottleneck1Id]
    ? rawInput.bottleneck1Id
    : industry.defaultBottlenecks[0];
  let secondaryId = MEMO_BOTTLENECKS[rawInput.bottleneck2Id]
    ? rawInput.bottleneck2Id
    : industry.defaultBottlenecks[1];
  if (secondaryId === primaryId) {
    secondaryId = Object.keys(MEMO_BOTTLENECKS).find((k) => k !== primaryId) || 'approval_collapse';
  }

  const top2Bottlenecks = [MEMO_BOTTLENECKS[primaryId], MEMO_BOTTLENECKS[secondaryId]];
  const citedBenchmarks = top2Bottlenecks.map((b) => PENTAD_CITATIONS[b.benchmarkKey]);

  const combinedObjects = [...new Set([...top2Bottlenecks.flatMap((b) => b.objects), ...industry.starterObjects])].slice(0, 6);
  const combinedRoles = [...new Set([...top2Bottlenecks.flatMap((b) => b.roles), ...industry.starterRoles])].slice(0, 5);

  const under25Warning = {
    triggered: headcount.under25,
    recommendedStack: 'Dify / Coze / n8n',
    headlineEn: 'HONEST APPLICABILITY GATE (<25 STAFF): Recommend Dify / Coze / n8n Before Enterprise Org-OS',
    guidanceEn:
      'At fewer than 25 employees, cross-tier approval queues and multi-region DW isolation are rarely the primary constraint. Deploy lightweight workflow builders (Dify, Coze, n8n) in 1-2 weeks first; revisit NexusClaw once headcount crosses 25+ with persistent multi-department bottlenecks.',
  };

  const rollout90d = headcount.under25
    ? [
        { phase: 'Week 1', actionEn: 'Build 1-2 priority workflow automations in Dify / Coze / n8n over existing IM.' },
        { phase: 'Week 2', actionEn: 'Measure hours saved directly with team leads; avoid premature 72-object enterprise rollout.' },
      ]
    : [
        {
          phase: 'W1-W4 (Shadow Spine)',
          actionEn: `Attach read-only connectors to ${stackSystems.map((s) => s.labelEn).join(', ')} (zero rip-and-replace) and baseline ${top2Bottlenecks[0].nameEn}.`,
        },
        {
          phase: 'W5-W8 (Controlled HOTL)',
          actionEn: `Activate reversible green-lanes (${combinedObjects.slice(0, 3).join('/')}) with pre-write rollback snapshots & scoped RBAC isolation.`,
        },
        {
          phase: 'W9-W12 (Board KPI Scale)',
          actionEn: `Expand to ${combinedRoles.slice(0, 4).join('/')} at 85%+ HOTL coverage while routing 100% of irreducible human judgments with 1-page briefs.`,
        },
      ];

  return {
    schemaVersion: 'nexusclaw.boardroom-memo.v1',
    date: '2026-12-30',
    memoTitleEn: `Executive Boardroom Memo: Non-Invasive AI-Native Org-OS Overlay for ${industry.nameEn}`,
    methodologyNote:
      'Citations draw strictly from the deterministic synthetic FLG-21..25 Pentad (101,400 total runs) and desensitized industry topologies. Metrics represent reproducible simulation baselines, not guaranteed financial returns.',
    input: {
      industryId: industry.id,
      headcountId: headcount.id,
      stackIds: stackSystems.map((s) => s.id),
      bottleneck1Id: primaryId,
      bottleneck2Id: secondaryId,
    },
    profile: {
      industry,
      headcount,
      stackSystems,
      top2Bottlenecks,
      citedBenchmarks,
      starterObjects: combinedObjects,
      starterRoles: combinedRoles,
    },
    under25Warning,
    trustFoundationNoteEn:
      'Controllable Trust Foundation (<=15% supporting role): Multi-region RBAC isolation (1,800/1,800 in FLG-24), pre-model PII/margin masking, pre-write rollback snapshots, and immutable SHA-256 object lineage give CEOs/CIOs confidence to authorize HOTL green-lanes.',
    irreducibleHumanCovenantEn:
      'Irreducible Human-Judgment Covenant: Strategic pricing exceptions, novel legal clauses, high-emotion escalations, 10.40% tacit relationship handovers (FLG-23), and 13.84% physical site/dispute dispatch (FLG-25) remain 100% human-decided.',
    rollout90d,
    pentadRegistry: PENTAD_CITATIONS,
  };
}

/**
 * Pure-EN XML-valid Non-Invasive Overlay Architecture Diagram SVG (viewBox="0 0 820 320", 0 CJK).
 */
export function renderBoardroomOverlaySvg(memo) {
  const { industry, headcount, stackSystems, top2Bottlenecks, starterObjects, starterRoles } = memo.profile;
  const under25 = memo.under25Warning.triggered;

  const parts = [];
  parts.push(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 320" role="img" aria-label="NexusClaw Non-Invasive System of Action Overlay Architecture Diagram">'
  );
  parts.push('<rect x="0" y="0" width="820" height="320" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>');

  // Header Strip
  parts.push('<rect x="0" y="0" width="820" height="44" rx="10" fill="#1e293b"/>');
  parts.push('<rect x="0" y="34" width="820" height="10" fill="#1e293b"/>');
  parts.push(
    `<text x="18" y="21" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="700">Non-Invasive System of Action Overlay Architecture - ${escapeXml(industry.nameEn)} (${escapeXml(headcount.id)})</text>`
  );
  parts.push(
    `<text x="18" y="36" fill="#cbd5e1" font-family="monospace" font-size="10">Top Bottlenecks: ${escapeXml(top2Bottlenecks[0].benchmarkKey)} + ${escapeXml(top2Bottlenecks[1].benchmarkKey)} | Zero Rip-and-Replace | FLG-21..25 Pentad (101,400 runs)</text>`
  );

  // Layer 1 (Top): Outcomes & Irreducible Human-Judgment Gate
  const topFill = under25 ? '#fffbeb' : '#ecfdf5';
  const topStroke = under25 ? '#fcd34d' : '#a7f3d0';
  parts.push(`<rect x="18" y="56" width="784" height="66" rx="8" fill="${topFill}" stroke="${topStroke}" stroke-width="1.2"/>`);
  parts.push(
    `<text x="30" y="75" fill="${under25 ? '#92400e' : '#065f46'}" font-family="sans-serif" font-size="11" font-weight="700">${under25 ? 'LAYER 3: HONEST &lt;25 STAFF GATE -&gt; USE DIFY / COZE / N8N BEFORE ENTERPRISE ORG-OS' : 'LAYER 3: EXECUTIVE OUTCOMES + 100% IRREDUCIBLE HUMAN-JUDGMENT GATE'}</text>`
  );

  // Two outcome cards + Human Gate box
  parts.push('<rect x="30" y="83" width="256" height="30" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.9"/>');
  parts.push(
    `<text x="38" y="96" fill="#0f172a" font-family="monospace" font-size="9" font-weight="700">${escapeXml(PENTAD_CITATIONS[top2Bottlenecks[0].benchmarkKey].id)} Priority #1</text>`
  );
  parts.push(
    `<text x="38" y="108" fill="#047857" font-family="sans-serif" font-size="8.8">${escapeXml(PENTAD_CITATIONS[top2Bottlenecks[0].benchmarkKey].nexusclawEn.slice(0, 46))}</text>`
  );

  parts.push('<rect x="296" y="83" width="256" height="30" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.9"/>');
  parts.push(
    `<text x="304" y="96" fill="#0f172a" font-family="monospace" font-size="9" font-weight="700">${escapeXml(PENTAD_CITATIONS[top2Bottlenecks[1].benchmarkKey].id)} Priority #2</text>`
  );
  parts.push(
    `<text x="304" y="108" fill="#047857" font-family="sans-serif" font-size="8.8">${escapeXml(PENTAD_CITATIONS[top2Bottlenecks[1].benchmarkKey].nexusclawEn.slice(0, 46))}</text>`
  );

  parts.push('<rect x="562" y="83" width="228" height="30" rx="5" fill="#fffbeb" stroke="#fcd34d" stroke-width="0.9"/>');
  parts.push('<text x="570" y="96" fill="#92400e" font-family="monospace" font-size="9" font-weight="700">Irreducible Human Gate (10-14%)</text>');
  parts.push('<text x="570" y="108" fill="#78350f" font-family="sans-serif" font-size="8.6">Pricing, Legal, VIP, Tacit &amp; Field Safety</text>');

  // Connectors between Layer 2 and Layer 3
  parts.push('<line x1="160" y1="122" x2="160" y2="136" stroke="#3730a3" stroke-width="2"/>');
  parts.push('<line x1="410" y1="122" x2="410" y2="136" stroke="#3730a3" stroke-width="2"/>');
  parts.push('<line x1="670" y1="122" x2="670" y2="136" stroke="#b45309" stroke-width="2" stroke-dasharray="3 2"/>');

  // Layer 2 (Middle): NexusClaw System of Action Overlay
  parts.push('<rect x="18" y="136" width="784" height="86" rx="8" fill="#eef2ff" stroke="#818cf8" stroke-width="1.5"/>');
  parts.push(
    '<text x="30" y="155" fill="#312e81" font-family="sans-serif" font-size="11.5" font-weight="700">LAYER 2: NEXUSCLAW AI-NATIVE ORG-OS OVERLAY (72 OBJECTS x 26 DIGITAL ROLES + HOTL ENGINE)</text>'
  );

  parts.push('<rect x="30" y="164" width="250" height="48" rx="6" fill="#ffffff" stroke="#c7d2fe" stroke-width="1"/>');
  parts.push('<text x="40" y="180" fill="#3730a3" font-family="sans-serif" font-size="9.5" font-weight="700">Accessible Ontology (Nouns)</text>');
  parts.push(
    `<text x="40" y="195" fill="#0f172a" font-family="monospace" font-size="9">${escapeXml(starterObjects.join(' | '))}</text>`
  );
  parts.push('<text x="40" y="206" fill="#526071" font-family="sans-serif" font-size="8.3">Persistent 36m Object Memory Spine</text>');

  parts.push('<rect x="292" y="164" width="256" height="48" rx="6" fill="#ffffff" stroke="#c7d2fe" stroke-width="1"/>');
  parts.push('<text x="302" y="180" fill="#047857" font-family="sans-serif" font-size="9.5" font-weight="700">HOTL Digital Roles (Verbs, 85%+ Auto)</text>');
  parts.push(
    `<text x="302" y="195" fill="#0f172a" font-family="monospace" font-size="9">${escapeXml(starterRoles.join(' | '))}</text>`
  );
  parts.push('<text x="302" y="206" fill="#526071" font-family="sans-serif" font-size="8.3">24x7 Green-Lane + 1-Page Exception Briefs</text>');

  parts.push('<rect x="560" y="164" width="230" height="48" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>');
  parts.push('<text x="570" y="180" fill="#1e293b" font-family="sans-serif" font-size="9.5" font-weight="700">Controllable Trust Foundation (&lt;=15%)</text>');
  parts.push('<text x="570" y="194" fill="#334155" font-family="monospace" font-size="8.5">100% Region RBAC | Pre-Write Rollback</text>');
  parts.push('<text x="570" y="206" fill="#334155" font-family="monospace" font-size="8.5">PII Scrubbing | SHA-256 Lineage</text>');

  // Connectors between Layer 1 and Layer 2
  parts.push('<line x1="210" y1="222" x2="210" y2="236" stroke="#64748b" stroke-width="1.8"/>');
  parts.push('<line x1="410" y1="222" x2="410" y2="236" stroke="#64748b" stroke-width="1.8"/>');
  parts.push('<line x1="610" y1="222" x2="610" y2="236" stroke="#64748b" stroke-width="1.8"/>');

  // Layer 1 (Bottom): Existing Systems of Record (Zero Rip-and-Replace)
  parts.push('<rect x="18" y="236" width="784" height="72" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>');
  parts.push(
    '<text x="30" y="254" fill="#1e293b" font-family="sans-serif" font-size="11" font-weight="700">LAYER 1: EXISTING SYSTEMS OF RECORD &amp; IM SURFACES (ZERO RIP-AND-REPLACE - KEEP INTACT)</text>'
  );

  const count = Math.min(7, stackSystems.length);
  const gap = 8;
  const totalInnerW = 760;
  const boxW = Math.floor((totalInnerW - gap * (count - 1)) / count);
  stackSystems.slice(0, 7).forEach((sys, idx) => {
    const x = 30 + idx * (boxW + gap);
    parts.push(`<rect x="${x}" y="263" width="${boxW}" height="36" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>`);
    parts.push(
      `<text x="${x + boxW / 2}" y="279" text-anchor="middle" fill="#0f172a" font-family="sans-serif" font-size="9.5" font-weight="700">${escapeXml(sys.labelEn)}</text>`
    );
    parts.push(
      `<text x="${x + boxW / 2}" y="292" text-anchor="middle" fill="#047857" font-family="monospace" font-size="8">Keep Intact</text>`
    );
  });

  parts.push('</svg>');
  return parts.join('');
}

export function buildBoardroomMemoMarkdownEn(memo) {
  const { industry, headcount, stackSystems, top2Bottlenecks, citedBenchmarks, starterObjects, starterRoles } = memo.profile;
  const lines = [
    `# ${memo.memoTitleEn}`,
    '',
    `- **TO**: Board of Directors / Executive Committee`,
    `- **FROM**: CEO / COO / CIO`,
    `- **DATE**: ${memo.date}`,
    `- **INDUSTRY**: ${industry.nameEn} (${industry.topologyRefEn})`,
    `- **HEADCOUNT**: ${headcount.labelEn}`,
    `- **EXISTING STACK (KEEP INTACT)**: ${stackSystems.map((s) => s.labelEn).join(', ')}`,
    `- **TOP 2 BOTTLENECKS**: (1) ${top2Bottlenecks[0].nameEn}; (2) ${top2Bottlenecks[1].nameEn}`,
    '',
  ];

  if (memo.under25Warning.triggered) {
    lines.push(
      `> **${memo.under25Warning.headlineEn}**: ${memo.under25Warning.guidanceEn}`,
      ''
    );
  }

  lines.push(
    '## 1. Strategic Framing: AI-Native Enterprise Org-OS (Non-Invasive Overlay)',
    '',
    `- Keep existing ${stackSystems.map((s) => s.labelEn).join(' / ')} intact as human surfaces and systems of record while overlaying NexusClaw's structured business-object spine (${starterObjects.join(', ')}) and role-bound digital employees (${starterRoles.join(', ')}).`,
    '- Target outcome: Break the MIT/DORA Personal Copilot Coordination Paradox by shifting routine within-policy execution to 24x7 HOTL green-lanes while preserving 100% human decision authority on irreducible exceptions.',
    '',
    '## 2. Verified FLG-21..25 Pentad Evidence (101,400 Deterministic Synthetic Simulations)',
    '',
    ...citedBenchmarks.map(
      (b) =>
        `- **${b.id}** (\`seed ${b.seed}\`, \`${b.runs}\` runs — ${b.titleEn}): Legacy \`${b.baselineEn}\` -> NexusClaw **${b.nexusclawEn}** | Irreducible Human Boundary: \`${b.humanBoundaryEn}\`.`
    ),
    '',
    '## 3. Execution Plan & Controllable Trust Covenant',
    '',
    ...memo.rollout90d.map((r) => `- **${r.phase}**: ${r.actionEn}`),
    '',
    `- ${memo.trustFoundationNoteEn}`,
    `- ${memo.irreducibleHumanCovenantEn}`,
    '- **Applicability Boundary**: Teams under 25 staff or running 1-2 week POCs should prioritize **Dify / Coze / n8n**.',
    `- **Transparency**: ${memo.methodologyNote}`
  );

  return lines.join('\n');
}

export function buildBoardroomMemoJson(memo) {
  return JSON.stringify(memo, null, 2);
}
