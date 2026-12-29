/* NexusClaw 5-Act Executive Boardroom Demo - Pure English Locale (0 CJK) */

export const LOCALE_EN = Object.freeze({
  lang: 'en',
  counterSep: ' / 5',
  acts: {
    1: {
      badge: 'ACT 1 | COPILOT PARADOX & QUEUE',
      tabNum: 'ACT 01',
      tabTitle: 'Human Relay & Copilot Paradox',
      title: 'Act 1: The Human-Relay Queue & Personal Copilot Coordination Paradox',
      subtitle: 'Compare Traditional OA + Chat (142.20 h median, 95.25% waiting) vs Hiring More Staff vs Personal Copilot Silos (+22.5% slower on O4) vs NexusClaw HOTL Org OS (1.46 h median).',
      framing: 'FLG-21 Synthetic Queueing Benchmark (5,000 workflows x 3 models = 15,000 runs): Active human work is under 5% of total cycle time. Local typing speed cannot break cross-department wait queues.',
      kpis: [
        { val: '142.20 h -> 1.46 h', lbl: 'Overall Median Cycle (97.41x)', tone: 'ok' },
        { val: '+22.5% Slower', lbl: 'Track O4 Copilot Paradox (95.07h -> 116.47h)', tone: 'danger' },
        { val: '134.11 h -> 3.65 h', lbl: 'Mean Human Wait Cut (-97.28%)', tone: 'ok' },
        { val: '1.00x -> 4.00x', lbl: 'Effective Manager Span (0.92x Copilot)', tone: 'amber' }
      ]
    },
    2: {
      badge: 'ACT 2 | ACCESSIBLE ONTOLOGY',
      tabNum: 'ACT 02',
      tabTitle: 'Business-Object Spine',
      title: 'Act 2: Accessible Enterprise Ontology Spine (Leading Custom-Furniture Blueprint)',
      subtitle: 'Walk live through Showroom Guide -> Floorplan Initial Match -> Designer VR Refinement -> Unified Object Archive -> AI Video Remote After-Sales without chat-box context loss.',
      framing: 'Grounded in an anonymized leading custom-furniture enterprise topology; FLG-21 O1 models 0.00% internal chat-box context loss and 72.40% on-site dispatch avoidance (27.60% physical hardware repairs honestly retained).',
      kpis: [
        { val: '0.00% Internal', lbl: 'Chat-Box Context Loss (vs 65.40% Legacy)', tone: 'ok' },
        { val: '72.40% Remote', lbl: 'Modeled O1 Dispatch Avoidance (vs 9.56%)', tone: 'ok' },
        { val: '190.25 h -> 2.61 h', lbl: 'O1 End-to-End Information Cycle', tone: 'ok' },
        { val: '73.0% -> 0.2%', lbl: 'O5 Staff Turnover Context Loss', tone: 'amber' }
      ]
    },
    3: {
      badge: 'ACT 3 | SYSTEM OF ACTION OVER DW',
      tabNum: 'ACT 03',
      tabTitle: 'Live DW Commercial Action',
      title: 'Act 3: System of Action Over Existing Alibaba Cloud DW (Medical-Device Blueprint)',
      subtitle: 'Switch between Regional Sales Rep and Regional VP to generate instant role-scoped commercial diagnoses directly over existing warehouse tables while silently isolating cross-region boundaries underneath.',
      framing: 'Grounded in an anonymized medical-device enterprise running Alibaba Cloud DW: zero rip-and-replace, compressing modeled BI time-to-insight from 144.70 h to 0.62 h while blocking 175 cross-region probes quietly.',
      kpis: [
        { val: '144.70 h -> 0.62 h', lbl: 'FLG-21 O2 Median BI Time-to-Insight', tone: 'ok' },
        { val: '166.52 h -> 0.73 h', lbl: 'O2 Data-to-Action Cycle (227.5x)', tone: 'ok' },
        { val: '175 Blocked / 0', lbl: 'Quiet Cross-Region Scope Isolation', tone: 'ok' },
        { val: '-81.20% Touches', lbl: 'O2 Manager Approvals (665 -> 125)', tone: 'amber' }
      ]
    },
    4: {
      badge: 'ACT 4 | HOTL + EXCEPTION HITL',
      tabNum: 'ACT 04',
      tabTitle: 'HOTL vs Exception Escalation',
      title: 'Act 4: HOTL Autonomous Execution vs. Exception-Only Human Escalation (Klarna / Ramp Pattern)',
      subtitle: 'Feed routine in-policy quotes and replenishment orders to watch machine-speed HOTL auto-flow with 0 manager pings, then inject a 25% strategic discount or novel legal clause to verify automatic pause and 1-click rollback.',
      framing: 'FLG-21 audits 649 (12.98%) irreducible human-judgment boundaries plus 47 dual-control rules (13.92% total): 100.00% escalated to human authorities with pre-assembled dossiers and 0 unauthorized auto-closures.',
      kpis: [
        { val: '86.08% Routine', lbl: 'HOTL Autonomous Lane (1.32 h Median)', tone: 'ok' },
        { val: '12.98% (649)', lbl: 'Irreducible Human Judgment (100% Escalated)', tone: 'amber' },
        { val: '-88.09% Load', lbl: 'Manager Approvals / 1k (1,372 -> 163)', tone: 'ok' },
        { val: '1-Click Rollback', lbl: 'Pre-Commit Object Snapshot Ready', tone: 'ok' }
      ]
    },
    5: {
      badge: 'ACT 5 | 90-DAY ROLLOUT & BOUNDARY',
      tabNum: 'ACT 05',
      tabTitle: '90-Day Rollout & Boundary',
      title: 'Act 5: 90-Day Rip-and-Replace-Free Rollout & Objective Applicability Check',
      subtitle: 'Test your organization profile live: verify honest lightweight-tool guidance (Dify/Coze/n8n) for under-25 teams or 1-2 week POCs, or generate a tailored 90-day overlay plan and exportable Boardroom Summary Markdown.',
      framing: 'Zero rip-and-replace: keep your existing IM, OA, ERP, and Cloud Data Warehouse while mounting NexusClaw incrementally across Days 1-30, 31-60, and 61-90.',
      kpis: [
        { val: '0 Rip & Replace', lbl: 'Existing IM / OA / ERP / DW Retained', tone: 'ok' },
        { val: '<25 / 2-Wk POC', lbl: 'Honest Dify / Coze / n8n Boundary', tone: 'amber' },
        { val: 'Days 1-30', lbl: 'Shadow Spine & Read-Only Pilot Gate', tone: 'ok' },
        { val: 'Markdown Export', lbl: 'Instant Offline Boardroom Leave-Behind', tone: 'ok' }
      ]
    }
  },
  verdicts: {
    MODEST_QUEUE_RELIEF: 'HIRING ONLY: WAIT SHARE STILL >86%',
    LOCAL_SPEED_GLOBAL_STALL: 'LOCAL DRAFT FASTER | GLOBAL WAIT 95.80%',
    COPILOT_PARADOX_SLOWDOWN: 'COPILOT PARADOX: +22.5% SLOWER ON O4',
    ORG_VELOCITY_BREAKTHROUGH: 'HOTL ORG OS: 97.41x MEDIAN COMPRESSION',
    OBJECT_SPINE_CONTINUOUS: 'OBJECT SPINE INTACT: 0.00% INTERNAL LOSS',
    TURNOVER_ZERO_AMNESIA: 'TURNOVER RESILIENT: 0.20% LOSS (O5)',
    CHAT_SILO_FRAGMENTED: 'CHAT SILO FRAGMENTED: 65.40% LOSS',
    TURNOVER_CONTEXT_COLLAPSE: 'TURNOVER AMNESIA: 73.00% LOSS',
    TERRITORY_ACTION_GENERATED: 'SCOPED COMMERCIAL ACTION GENERATED (0.62h)',
    TERRITORY_BOUNDARY_ISOLATED: 'CROSS-REGION PROBE QUIETLY ISOLATED (0 ROWS)',
    VP_AUTHORIZED_MULTI_REGION: 'REGIONAL VP MULTI-TERRITORY VIEW AUTHORIZED',
    VP_EXCEPTION_DIGEST_READY: 'VP EXCEPTION DIGEST READY (-81.2% NOISE)',
    AUTO_EXECUTED_HOTL: 'HOTL AUTO-EXECUTED | 0 MANAGER PINGS',
    PAUSED_FOR_HUMAN_EXCEPTION: 'PAUSED FOR HUMAN EXCEPTION DECISION',
    APPROVED_WITH_AUDIT_SEAL: 'HUMAN EXCEPTION APPROVED & ARCHIVED',
    ROLLED_BACK_BYTE_IDENTICAL: '1-CLICK ROLLBACK COMPLETE (STATE RESTORED)',
    NO_OP: 'READY',
    RECOMMEND_LIGHTWEIGHT_TOOLS: 'HONEST BOUNDARY: USE DIFY / COZE / N8N FIRST',
    READY_FOR_90D_ORG_OS: 'READY FOR 90-DAY NON-INVASIVE ORG OS ROLLOUT'
  },
  act1: {
    strategies: {
      human_relay: 'Traditional OA + IM Chat (Baseline)',
      hire_more_staff: 'Hire +30% More Staff (Same Relay)',
      personal_copilot: 'Individual Personal Copilot Silo',
      nexusclaw_hotl: 'NexusClaw HOTL Org OS'
    },
    tracks: {
      OVERALL: 'Overall 5,000 Workflows',
      O4: 'Track O4 Multi-Role RFP (Copilot Paradox)'
    },
    labels: {
      baselineCard: 'Baseline: Traditional Human-Relay OA + Chat',
      selectedCard: 'Selected Operating Strategy',
      medianCycle: 'Median End-to-End Cycle',
      waitShare: 'Human Wait Share',
      contextLoss: 'Cross-Role Context Loss',
      approvals: 'Manager Approvals / 1,000',
      span: 'Effective Manager Span',
      chartTitle: 'FLG-21 Median End-to-End Cycle Time Comparison (Hours, Lower Is Faster)'
    },
    narratives: {
      hire_more_staff: 'Adding +30% headcount trims active queue contention slightly, yet leaves business-hour gaps (88.46 h), weekly batch waits, and 58.1% chat-thread context loss intact. Hiring alone cannot fix a human-routed architecture.',
      personal_copilot_overall: 'Personal Copilot cuts individual drafting time from 5.81 h to 4.23 h, yet overall median cycle barely moves (142.20 h -> 134.78 h, 1.06x) because 95.80% of calendar time remains stuck in human approval and handoff queues.',
      personal_copilot_o4: 'THE COPILOT PARADOX (FLG-21 Track O4): Individual Copilot seats shrink personal drafting (8.44 h -> 5.74 h), but verbose unarchived drafts flood downstream Deal Desk and Legal queues (12.41 h -> 17.54 h), doubling rework (1.20 h -> 2.22 h) and slowing median turnaround by +22.5% (95.07 h -> 116.47 h)!',
      nexusclaw_hotl: 'Removing human relay hops via a shared Business-Object Spine and 24x7 HOTL digital workforce compresses overall median cycle from 142.20 h to 1.46 h (97.41x) and O4 from 116.47 h to 1.72 h, while cutting manager approval touches by 88.09%.'
    }
  },
  act2: {
    modes: {
      legacy_chat_relay: 'Traditional Chat-Group Relay',
      nexusclaw_object_spine: 'NexusClaw Business-Object Spine'
    },
    stages: {
      guide_brain: {
        name: '1. Showroom Guide Brain',
        spineNote: 'Captures preferences & objection playbook live onto Customer__c',
        legacyNote: 'Notes scattered in showroom associate personal chat'
      },
      floorplan_match: {
        name: '2. Floorplan Initial Match',
        spineNote: 'Auto-matches verified historical cases onto FloorplanVR__c',
        legacyNote: 'Manual screenshot hunting across shared drives'
      },
      designer_vr: {
        name: '3. Designer AI & VR Refinement',
        spineNote: 'Inherits full showroom context; versions VR render automatically',
        legacyNote: 'Designer re-asks dimensions; revision drift begins'
      },
      unified_archive: {
        name: '4. Unified Object Archive',
        spineNote: 'Customer, Guide, Designer & AI artifacts locked in one spine',
        legacyNote: 'Factory scheduler digs through 140 chat messages'
      },
      ai_video_service: {
        name: '5. AI Video Remote After-Sales',
        spineNote: 'Loads exact VR & hardware specs; 72.40% remote resolution',
        legacyNote: 'Blind technician dispatch (only 9.56% avoided)'
      }
    },
    dossierTitleSpine: 'Accumulated Business-Object Lineage Spine (Zero Internal Context Loss)',
    dossierTitleLegacy: 'Fragmented Chat & Screenshot Trail (High Drift & Rework Risk)',
    metricsLabels: {
      loss: 'Handoff Context Loss',
      avoid: 'Modeled On-Site Dispatch Avoidance',
      physical: 'Physical Hardware Repairs Retained',
      cycle: 'Modeled Median Coordination Cycle'
    }
  },
  act3: {
    roles: {
      regional_rep_east: 'East China Regional Sales Rep',
      regional_vp_national: 'Regional VP (Multi-Territory)'
    },
    queries: {
      territory_health: 'Diagnose Territory Health & Next Dealer Action',
      cross_region_probe: 'Inspect North China Dealer Rebates & Pricing'
    },
    diagnoses: {
      rep_east_health: {
        heading: 'East China Commercial Diagnosis (Generated in 0.62 h Modeled Cycle vs 144.70 h Weekly BI)',
        body: 'East China consumable sell-through stands at 91.4% of mid-month plan. Three Tier-1 distributors show 18-day replenishment lag while two hospital accounts accelerated pull-through by +14%. Zero waiting for Friday ops spreadsheets.'
      },
      rep_cross_region_blocked: {
        heading: 'Cross-Territory Request Quietly Isolated Underneath (0 North China Rows Exposed)',
        body: 'Your active role scope covers East China only. North China distributor rebate tiers and pricing terms remain isolated at the Alibaba Cloud DW view boundary—giving HQ confidence to keep real-time commercial intelligence open to 300+ field reps.'
      },
      vp_national_health: {
        heading: 'Multi-Territory Executive Exception Digest (81.2% Routine Noise Removed)',
        body: 'All 3 territories synthesized directly over Alibaba Cloud DW without ETL rebuild. Routine 87.5% distributor health checks ran autonomously; only 3 variance exceptions require Regional VP review today.'
      },
      vp_cross_region_compare: {
        heading: 'Authorized Multi-Territory Variance Comparison (East vs North vs South China)',
        body: 'Regional VP authority verified across 3 territories (94 distributors). North China Q4 rebate utilization is running 4.2 points ahead of East China due to two pending hospital tender renewals—structured action packet ready.'
      }
    },
    actions: {
      east_dealer_restock: 'Action 1 -> Trigger replenishment outreach to East-D14, East-D19, East-D22 (logged to DealerAction__c).',
      east_consumable_followup: 'Action 2 -> Schedule clinical follow-up for 2 high-growth hospital accounts ahead of quarter close.',
      east_ar_reminder: 'Action 3 -> Dispatch routine in-policy credit reminder (HOTL auto-logged, 0 VP interruption).',
      rep_redirect_east_focus: 'Guidance -> Continue diagnosing your 28 authorized East China distributors in real time.',
      rep_request_vp_escalation: 'Escalation -> Submit cross-region strategic comparison request to Regional VP if national account overlaps.',
      vp_rebalance_north_quota: 'VP Decision -> Review North China tender rebate variance and authorize quota rebalancing.',
      vp_review_rebate_exception: 'VP Decision -> Inspect 1 out-of-policy distributor rebate exception dossier with 1-click rollback.',
      vp_focus_3_exceptions: 'VP Focus -> Approve or reject the 3 escalated cross-territory exceptions; skip 91 routine accounts.',
      vp_skip_routine_checks: 'Time Reclaimed -> 81.2% of routine regional status checks handled autonomously by digital workforce.'
    },
    scopePrefix: 'Warehouse Source: ',
    boundaryPrefix: 'Quiet Underlying Scope: '
  },
  act4: {
    counters: {
      routineAuto: 'Routine HOTL Auto-Executed (0 Mgr Pings)',
      exceptions: 'High-Risk Exceptions Escalated',
      rollbacks: '1-Click Rollbacks Verified',
      benchmarkFloor: 'FLG-21 Irreducible Human Cases (100% Escalated)'
    },
    summaries: {
      routine_quote: 'In-policy quote: 6% standard discount, verified BOM & margin floor -> auto-archived',
      routine_order: 'Routine replenishment order within credit limit -> auto-scheduled to ERP',
      pricing_exception: '25% non-standard strategic discount (breaches 12% policy floor) -> paused for Commercial VP',
      legal_exception: 'Novel uncapped indemnity clause in distributor contract -> paused for Legal Counsel'
    },
    noExceptionText: 'No paused exception currently waiting. Click "Inject 25% Strategic Discount" or "Inject Novel Legal Clause" to verify automatic HOTL pause, pre-assembled decision packet, and 1-click rollback.',
    dossierLabels: {
      heading: 'Pre-Assembled Exception Decision Dossier',
      txId: 'Transaction ID',
      judgmentClass: 'FLG-21 Human-Judgment Class',
      owner: 'Assigned Human Authority',
      rollback: 'Pre-Staged 1-Click Rollback Token',
      status: 'Current Gate Status'
    }
  },
  act5: {
    verdictLightweightTitle: 'Honest Applicability Guidance: Start with Dify, Coze, or n8n First',
    verdictLightweightBody: 'Because your selected profile indicates a team under 25 people, a 1-2 week POC horizon, or low cross-department handoff friction, deploying an enterprise Business-Object Spine today would add unnecessary overhead. Validate rapidly with Dify, Coze, or n8n, and evaluate NexusClaw once multi-department queues or regional data boundaries emerge.',
    verdictOrgOsTitle: 'Strong Fit: 90-Day Rip-and-Replace-Free Org OS Overlay Recommended',
    verdictOrgOsBody: 'Your organization exhibits multi-role handoff congestion over existing enterprise systems. Mount NexusClaw non-invasively over your retained stack—starting with a 30-day read-only / shadow-spine pilot before enabling HOTL lanes and 1-click rollback.',
    stackLabels: {
      IM_COLLAB: 'IM / Collab (Teams / Slack / Feishu / DingTalk)',
      LEGACY_OA: 'OA / ITSM (ServiceNow / Weaver / Seeyon)',
      CORE_ERP: 'Core ERP (SAP / Oracle / Kingdee / Yonyou)',
      CLOUD_DW: 'Cloud Data Warehouse (Alibaba Cloud DW / Snowflake)'
    },
    phaseTitles: {
      lightweight_proto: 'Days 1-7: Rapid Prompt & Workflow Prototype',
      lightweight_validate: 'Days 8-14: Single-Team Usability Test',
      lightweight_graduate: 'Future Trigger: Upgrade When Scale Hits Queues',
      orgos_shadow_spine: 'Days 1-30: Shadow Object Spine & Read-Only DW Pilot',
      orgos_hotl_lanes: 'Days 31-60: Scoped HOTL Green Lanes & Exception Desk',
      orgos_scale_handover: 'Days 61-90: Multi-Department Scale & Turnover Continuity'
    },
    phaseDescs: {
      lightweight_proto: 'Build directly in Dify, Coze, or n8n with zero enterprise object modeling overhead.',
      lightweight_validate: 'Verify domain prompt utility with one squad before committing IT governance budget.',
      lightweight_graduate: 'Revisit NexusClaw when headcount exceeds 25-50 and cross-role handoffs or territory boundaries stall velocity.',
      orgos_shadow_spine: 'Connect 1 flagship workflow or 1 pilot DW territory in read-only / shadow-archive mode. Zero ERP disruption.',
      orgos_hotl_lanes: 'Route routine in-policy transactions onto HOTL green lanes with 1-click rollback; escalate the 12.98% irreducible exceptions to leaders.',
      orgos_scale_handover: 'Expand across territories, AI video remote service, and zero-loss veteran turnover handovers.'
    },
    copied: 'Summary Markdown copied to clipboard.',
    copyFallback: 'Clipboard unavailable in offline file mode; use Download Markdown or copy from the preview box.'
  },
  summary: {
    title: 'NexusClaw AI-Native Enterprise Org OS - Boardroom Live Demo Summary',
    evidenceNote: 'Evidence Discipline: Qualitative blueprints come from 2 anonymized enterprises (a leading custom-furniture enterprise and a medical-device enterprise); numeric throughput metrics cite the open deterministic FLG-21 synthetic queueing benchmark (seed=2026122911).',
    sec1Title: 'Act 1 - Human-Relay Queue & Copilot Paradox',
    selectedStrategy: 'Evaluated Strategy',
    medianComparison: 'Modeled Median Cycle Comparison',
    copilotParadoxLine: 'FLG-21 Track O4 Proof: Individual Copilot silos slow multi-role coordination by +22.5% (95.07 h -> 116.47 h), whereas NexusClaw Org OS compresses O4 to 1.72 h and Overall to 1.46 h.',
    sec2Title: 'Act 2 - Accessible Business-Object Spine (Custom-Furniture Blueprint)',
    modeLabel: 'Mode',
    turnoverLabel: 'Veteran Turnover Simulated',
    yes: 'Yes',
    no: 'No',
    contextLossLabel: 'Modeled Context Loss',
    dispatchAvoidLabel: 'Modeled On-Site Dispatch Avoidance',
    physicalRetained: 'Physical Hardware Repairs Retained',
    sec3Title: 'Act 3 - System of Action Over Alibaba Cloud DW (Medical-Device Blueprint)',
    roleLabel: 'Active Role',
    queryLabel: 'Evaluated Scenario',
    dwLatencyLabel: 'Modeled BI Time-to-Insight',
    verdictLabel: 'Verdict',
    sec4Title: 'Act 4 - HOTL Autonomous Flow vs. Exception-Only HITL',
    routineAutoLabel: 'Routine Transactions Auto-Executed',
    zeroManagerTouches: '0 manager interruptions',
    exceptionsLabel: 'High-Risk Exceptions Escalated',
    rollbacksLabel: '1-Click Rollbacks Executed',
    irreducibleLine: 'FLG-21 Governance Accounting: 649 (12.98%) irreducible human-judgment boundaries + 47 dual-control rules (13.92%) remain 100% human-owned.',
    sec5Title: 'Act 5 - 90-Day Non-Invasive Rollout & Applicability Verdict',
    recommendedStack: 'Recommended Path',
    preservedSystemsLabel: 'Existing Systems Preserved (Zero Rip-and-Replace)',
    none: 'None selected',
    phasesHeading: 'Recommended Phased Plan',
    boundaryFooter: 'Objective Boundary: Teams under 25 people or running a 1-2 week POC should start with Dify, Coze, or n8n before deploying an enterprise Organizational Operating System.'
  }
});
