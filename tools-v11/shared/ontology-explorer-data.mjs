// NexusClaw Tool #24 Data & Graph Engine: 72 Business Objects x 26 Digital Employees x 161 Industry Templates
// Synchronized from Module 78 Accessible Enterprise Ontology Specification (Pure-EN, 0 CJK, zero external runtime dependencies).

export const ONTOLOGY_SUMMARY = {
  "specVersion": "1.0.0",
  "totalObjects": 72,
  "totalRoles": 26,
  "totalDomains": 9,
  "totalTemplates": 161,
  "totalVerticals": 10,
  "verticals": [
    {
      "key": "custom_home_furnishings",
      "label": "Custom Home & Furnishings",
      "count": 18
    },
    {
      "key": "medical_device_healthcare",
      "label": "Medical Devices & Healthcare",
      "count": 17
    },
    {
      "key": "discrete_manufacturing",
      "label": "Discrete & Industrial Manufacturing",
      "count": 17
    },
    {
      "key": "chain_retail_franchise",
      "label": "Chain Retail & Franchise Networks",
      "count": 16
    },
    {
      "key": "cross_border_ecommerce",
      "label": "Cross-Border E-Commerce & DTC",
      "count": 16
    },
    {
      "key": "b2b_enterprise_saas",
      "label": "B2B Enterprise SaaS & Revenue Ops",
      "count": 16
    },
    {
      "key": "coldchain_logistics",
      "label": "Cold-Chain & Freight Logistics",
      "count": 16
    },
    {
      "key": "biopharma_ivd_channel",
      "label": "Biopharma & IVD Channel Collaboration",
      "count": 15
    },
    {
      "key": "consumer_brand_distribution",
      "label": "Consumer Brand & Multi-Tier Distribution",
      "count": 15
    },
    {
      "key": "wealth_advisory_services",
      "label": "Wealth Advisory & Regulated Client Ops",
      "count": 15
    }
  ]
};

export const ONTOLOGY_DOMAINS = [
  {
    "key": "customer_lead",
    "label": "Customer & Lead Capture",
    "objectRange": "OBJ-01..OBJ-08"
  },
  {
    "key": "design_solution",
    "label": "Design, Engineering & Solution Architecture",
    "objectRange": "OBJ-09..OBJ-16"
  },
  {
    "key": "commercial_order",
    "label": "Commercial Quoting & Order Lifecycle",
    "objectRange": "OBJ-17..OBJ-24"
  },
  {
    "key": "fulfillment_supply",
    "label": "Fulfillment, Factory & Supply Chain",
    "objectRange": "OBJ-25..OBJ-32"
  },
  {
    "key": "field_aftersales",
    "label": "Field Service & After-Sales Resolution",
    "objectRange": "OBJ-33..OBJ-40"
  },
  {
    "key": "finance_dealdesk",
    "label": "Finance, Credit & Deal-Desk Operations",
    "objectRange": "OBJ-41..OBJ-48"
  },
  {
    "key": "regional_bi_action",
    "label": "Regional BI & Actionable Commercial Intelligence",
    "objectRange": "OBJ-49..OBJ-56"
  },
  {
    "key": "org_rules_governance",
    "label": "Organizational Rules, HOTL & Governance Spine",
    "objectRange": "OBJ-57..OBJ-64"
  },
  {
    "key": "partner_channel_ops",
    "label": "Partner, Dealer & Cross-Border Channel Operations",
    "objectRange": "OBJ-65..OBJ-72"
  }
];

export const ONTOLOGY_OBJECTS = [
  {
    "id": "OBJ-01",
    "name": "StoreLead",
    "domain": "customer_lead",
    "description": "Structured walk-in or showroom customer opportunity capturing contact intent, budget band, room scope, and assigned territory directly at intake.",
    "lifecycleStates": [
      "captured",
      "qualified",
      "floorplan_linked",
      "proposal_active",
      "converted",
      "archived"
    ],
    "ownerRoles": [
      "DW-01"
    ],
    "linkedObjects": [
      "OBJ-02",
      "OBJ-08",
      "OBJ-09",
      "OBJ-50"
    ],
    "externalSoRConnectors": [
      "CRM",
      "IM",
      "POS"
    ],
    "eliminatedHumanGlue": "Eliminates showroom reps pasting scattered chat screenshots and handwritten notes into CRM hours after the customer leaves.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-01",
      "summary": "Auto-qualify and assign territory showroom leads within standard regional SLA when contact identity and budget tier are complete.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.75,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "vip_executive_walkin",
        "condition": "Account flagged as flagship VIP or multi-property estate requiring senior relationship handling",
        "escalationRole": "showroom_store_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "duplicate_territory_conflict",
        "condition": "Lead overlaps an active account owned by another showroom or dealer",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-02",
    "name": "FloorplanRequirement",
    "domain": "customer_lead",
    "description": "Versioned spatial geometry, room dimensions, utility constraints, and lifestyle requirements captured for modular or custom design matching.",
    "lifecycleStates": [
      "uploaded",
      "dimensions_parsed",
      "constraints_verified",
      "matched",
      "locked_for_cad"
    ],
    "ownerRoles": [
      "DW-01",
      "DW-02"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-09",
      "OBJ-10",
      "OBJ-31"
    ],
    "externalSoRConnectors": [
      "CAD/VR",
      "IM",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates multi-day back-and-forth chat threads between store guides and designers clarifying missing wall measurements.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-02",
      "summary": "Auto-parse standard residential floorplans and trigger instant first-match retrieval when dimension confidence meets threshold.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.8
      }
    },
    "exceptionTriggers": [
      {
        "code": "structural_load_bearing_change",
        "condition": "Customer requests removal or modification of load-bearing walls or plumbing risers",
        "escalationRole": "lead_spatial_architect",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "unreadable_geometry_scan",
        "condition": "Uploaded blueprint or photo lacks minimum scale markers after automated recovery",
        "escalationRole": "showroom_store_manager",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-03",
    "name": "OmnichannelInquiry",
    "domain": "customer_lead",
    "description": "Unified inbound prospect or buyer inquiry normalized across web chat, social storefronts, marketplaces, and messaging channels.",
    "lifecycleStates": [
      "ingested",
      "intent_classified",
      "routed",
      "responded",
      "converted_or_closed"
    ],
    "ownerRoles": [
      "DW-01",
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-07",
      "OBJ-08",
      "OBJ-68"
    ],
    "externalSoRConnectors": [
      "IM",
      "CRM",
      "EcommercePlatform"
    ],
    "eliminatedHumanGlue": "Eliminates customer service reps manually copying multilingual questions between storefront inboxes and regional sales chats.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-03",
      "summary": "Classify, translate, and answer standard product, sizing, and delivery inquiries autonomously across active storefronts.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.78
      }
    },
    "exceptionTriggers": [
      {
        "code": "high_emotion_escalation",
        "condition": "Customer expresses severe dissatisfaction, legal threat, or public brand complaint",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "regulated_claim_question",
        "condition": "Inquiry requests off-catalog clinical, safety, or warranty commitment beyond published spec",
        "escalationRole": "director_global_ecommerce",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-04",
    "name": "AccountProfile",
    "domain": "customer_lead",
    "description": "Living B2B or key-account master entity consolidating org hierarchy, contract history, service health, and stakeholder context across systems.",
    "lifecycleStates": [
      "prospect",
      "active_evaluation",
      "contracted",
      "expanding",
      "renewal_watch"
    ],
    "ownerRoles": [
      "DW-05",
      "DW-24"
    ],
    "linkedObjects": [
      "OBJ-06",
      "OBJ-08",
      "OBJ-17",
      "OBJ-41",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "CloudDW"
    ],
    "eliminatedHumanGlue": "Eliminates account executives manually piecing together ERP billing, CRM notes, and support tickets before every client call.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-04",
      "summary": "Continuously enrich account profile fields from verified ERP, CRM, and field-service object updates within territory scope.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "strategic_parent_merge",
        "condition": "Corporate M&A or parent-subsidiary restructuring alters enterprise credit or contract scope",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "executive_sponsor_departure",
        "condition": "Primary executive buyer departs the client organization during active renewal or bid",
        "escalationRole": "vp_customer_success",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-05",
    "name": "RegionalDistributor",
    "domain": "customer_lead",
    "description": "Structured regional distributor entity linking territory rights, inventory sell-through velocity, credit standing, and compliance status.",
    "lifecycleStates": [
      "applicant",
      "onboarded",
      "active_tier",
      "remediation",
      "suspended"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-21"
    ],
    "linkedObjects": [
      "OBJ-21",
      "OBJ-51",
      "OBJ-65",
      "OBJ-70",
      "OBJ-72"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "CloudDW",
      "DMS"
    ],
    "eliminatedHumanGlue": "Eliminates regional managers emailing spreadsheets to HQ to check distributor sell-in versus sell-out balance.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-05",
      "summary": "Refresh distributor scorecards, stock health ratios, and tier eligibility automatically inside the manager's authorized region.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "territory_poaching_alert",
        "condition": "Cross-territory shipment or unauthorized price undercutting detected in channel telemetry",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "distributor_termination_review",
        "condition": "Consecutive quarterly compliance or payment failures breach franchise agreement floor",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-06",
    "name": "TenderOpportunity",
    "domain": "customer_lead",
    "description": "Formal institutional or hospital bidding opportunity tracking qualification milestones, technical specs, commercial pricing, and submission deadlines.",
    "lifecycleStates": [
      "identified",
      "go_no_go_cleared",
      "package_assembled",
      "submitted",
      "awarded_or_closed"
    ],
    "ownerRoles": [
      "DW-05",
      "DW-20"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-13",
      "OBJ-14",
      "OBJ-18",
      "OBJ-53"
    ],
    "externalSoRConnectors": [
      "CRM",
      "DMS",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates chaotic tender war-room chat groups where sales, clinical pre-sales, and finance track outdated bid matrices.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-06",
      "summary": "Auto-assemble qualification checklists and standard commercial bid templates when opportunity size and terms stay inside standard policy.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 250000,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "high_value_strategic_bid",
        "condition": "Total tender contract value exceeds delegated green-lane cap or requires custom financing",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "non_standard_bid_penalty",
        "condition": "Tender document includes liquidated damages or performance bond outside standard terms",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-07",
    "name": "CampaignAttribution",
    "domain": "customer_lead",
    "description": "Closed-loop attribution object connecting marketing campaign spend, omnichannel inquiries, showroom visits, and verified invoiced revenue.",
    "lifecycleStates": [
      "launched",
      "tracking_live",
      "midflight_rebalanced",
      "closed",
      "roi_reconciled"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-03",
      "OBJ-49",
      "OBJ-50",
      "OBJ-67"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "CRM",
      "AdPlatforms"
    ],
    "eliminatedHumanGlue": "Eliminates marketing analysts exporting five CSVs every Monday to reconcile ad clicks against regional showroom orders.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-07",
      "summary": "Recalculate channel attribution and shift minor campaign budget allocations within pre-approved guardrail bands.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 15000
      }
    },
    "exceptionTriggers": [
      {
        "code": "budget_reallocation_cap",
        "condition": "Recommended channel spend shift exceeds 15 percent of quarterly campaign budget",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "attribution_data_anomaly",
        "condition": "Sudden conversion drop suggests broken tracking tag or storefront outage",
        "escalationRole": "director_global_ecommerce",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-08",
    "name": "CustomerPreferenceGraph",
    "domain": "customer_lead",
    "description": "Persistent structured memory of customer aesthetic tastes, decision constraints, communication cadence, and past objections surviving staff turnover.",
    "lifecycleStates": [
      "initialized",
      "active_learning",
      "verified_by_order",
      "transferred_on_handover",
      "archived"
    ],
    "ownerRoles": [
      "DW-01",
      "DW-24"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-04",
      "OBJ-10",
      "OBJ-62"
    ],
    "externalSoRConnectors": [
      "CRM",
      "IM",
      "CAD/VR"
    ],
    "eliminatedHumanGlue": "Eliminates institutional memory loss when a showroom rep or account manager leaves and their personal chat history disappears.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-08",
      "summary": "Extract non-sensitive structured style, product, and scheduling preferences from verified interaction summaries automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.72
      }
    },
    "exceptionTriggers": [
      {
        "code": "privacy_erasure_request",
        "condition": "Customer submits formal data-subject deletion or opt-out instruction",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "conflicting_stakeholder_preference",
        "condition": "Procurement and executive buyer state mutually exclusive technical or commercial requirements",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-09",
    "name": "FloorplanFirstMatch",
    "domain": "design_solution",
    "description": "Rapid first-pass modular layout and cabinetry/fixture match generated directly from FloorplanRequirement and historical reference library.",
    "lifecycleStates": [
      "queued",
      "matched",
      "customer_previewed",
      "refined",
      "promoted_to_vr"
    ],
    "ownerRoles": [
      "DW-02"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-10",
      "OBJ-12"
    ],
    "externalSoRConnectors": [
      "CAD/VR",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates store reps waiting 48 hours for junior designers to sketch basic initial layouts before quoting ballpark budgets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-09",
      "summary": "Generate and deliver validated standard-module first-match previews in minutes when dimensional fit score exceeds floor.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.82
      }
    },
    "exceptionTriggers": [
      {
        "code": "low_fit_geometry_score",
        "condition": "Irregular room angles or ceiling heights yield fit confidence below green-lane floor",
        "escalationRole": "lead_spatial_architect",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "custom_millwork_request",
        "condition": "Customer requests bespoke architectural joinery outside standard factory catalog",
        "escalationRole": "chief_design_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-10",
    "name": "VrDesignProposal",
    "domain": "design_solution",
    "description": "Version-controlled interactive 3D/VR proposal linking visual renders, material finishes, customer revision comments, and pricing deltas.",
    "lifecycleStates": [
      "drafted",
      "rendered",
      "customer_review",
      "revision_locked",
      "approved_for_bom"
    ],
    "ownerRoles": [
      "DW-03"
    ],
    "linkedObjects": [
      "OBJ-02",
      "OBJ-08",
      "OBJ-09",
      "OBJ-11",
      "OBJ-12"
    ],
    "externalSoRConnectors": [
      "CAD/VR",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates version confusion across emailed PDFs and chat-group render screenshots during multi-round design iterations.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-10",
      "summary": "Synchronize standard catalog finish swaps and render revisions directly onto the proposal object without manual re-keying.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 5
      }
    },
    "exceptionTriggers": [
      {
        "code": "non_catalog_material_sourcing",
        "condition": "Selected veneer, stone, or hardware requires custom vendor procurement",
        "escalationRole": "chief_design_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "excessive_revision_loop",
        "condition": "Design exceeds four revision cycles without deposit commitment",
        "escalationRole": "showroom_store_manager",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-11",
    "name": "CadBomSpec",
    "domain": "design_solution",
    "description": "Production-grade Bill of Materials and CAD specification bridging approved designs directly into factory ERP and MES execution.",
    "lifecycleStates": [
      "generated",
      "engineering_checked",
      "costed",
      "released_to_factory",
      "superseded_by_ecn"
    ],
    "ownerRoles": [
      "DW-03",
      "DW-08"
    ],
    "linkedObjects": [
      "OBJ-10",
      "OBJ-12",
      "OBJ-15",
      "OBJ-25",
      "OBJ-26"
    ],
    "externalSoRConnectors": [
      "CAD/VR",
      "PLM",
      "ERP",
      "MES"
    ],
    "eliminatedHumanGlue": "Eliminates designers and manufacturing engineers manually re-typing part numbers from CAD drawings into ERP BOM tables.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-11",
      "summary": "Auto-compile and validate standard catalog CAD BOMs when manufacturability rules and tolerance checks pass.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.9
      }
    },
    "exceptionTriggers": [
      {
        "code": "manufacturability_rule_failure",
        "condition": "Panel span, hinge load, or CNC tolerance violates factory engineering rulebook",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "discontinued_component_in_bom",
        "condition": "BOM references an end-of-life SKU without pre-approved engineering substitute",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-12",
    "name": "SolutionQuoteBundle",
    "domain": "design_solution",
    "description": "Structured commercial quote combining verified BOM cost, service installation tiers, freight estimates, and policy margin guardrails.",
    "lifecycleStates": [
      "priced",
      "margin_verified",
      "sent_to_customer",
      "accepted",
      "expired"
    ],
    "ownerRoles": [
      "DW-03",
      "DW-09"
    ],
    "linkedObjects": [
      "OBJ-09",
      "OBJ-10",
      "OBJ-11",
      "OBJ-17",
      "OBJ-18"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "CPQ"
    ],
    "eliminatedHumanGlue": "Eliminates manual Excel quote sheets where stale unit prices silently erode gross margin before deal close.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-12",
      "summary": "Generate and release quotes automatically when net discount remains within standard list-price corridor and margin clears policy floor.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 12,
        "maxAmountUsd": 150000
      }
    },
    "exceptionTriggers": [
      {
        "code": "discount_above_floor",
        "condition": "Requested quote discount exceeds 12 percent policy corridor or drops gross margin below threshold",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "custom_payment_milestone",
        "condition": "Customer demands non-standard deferred acceptance or retention payment schedule",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-13",
    "name": "ClinicalDemoPlan",
    "domain": "design_solution",
    "description": "Regulated pre-sales evaluation plan specifying clinical trial units, hospital site readiness, application specialist scheduling, and compliance checklists.",
    "lifecycleStates": [
      "requested",
      "compliance_checked",
      "demo_scheduled",
      "completed",
      "converted_to_order"
    ],
    "ownerRoles": [
      "DW-20"
    ],
    "linkedObjects": [
      "OBJ-06",
      "OBJ-14",
      "OBJ-16",
      "OBJ-29",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "QMS"
    ],
    "eliminatedHumanGlue": "Eliminates email chains between regional medical reps, clinical specialists, and demo-pool warehouses booking evaluation hardware.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-13",
      "summary": "Reserve standard approved demo kits and generate hospital evaluation schedules when regulatory certificates are current.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 7
      }
    },
    "exceptionTriggers": [
      {
        "code": "novel_regulatory_liability",
        "condition": "Hospital evaluation agreement requires non-standard clinical study or off-label attestation",
        "escalationRole": "medical_affairs_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "demo_fleet_allocation_conflict",
        "condition": "Requested demo unit conflicts with a Tier-1 strategic tender evaluation",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-14",
    "name": "TechnicalRfpPackage",
    "domain": "design_solution",
    "description": "Structured enterprise RFP response package assembling verified architecture specs, compliance matrices, and delivery commitments without copy-paste drift.",
    "lifecycleStates": [
      "parsed",
      "evidence_mapped",
      "draft_compiled",
      "review_cleared",
      "submitted"
    ],
    "ownerRoles": [
      "DW-20",
      "DW-05"
    ],
    "linkedObjects": [
      "OBJ-06",
      "OBJ-13",
      "OBJ-16",
      "OBJ-19",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "CRM",
      "PLM",
      "DMS"
    ],
    "eliminatedHumanGlue": "Eliminates Copilot-generated verbose RFP drafts flooding legal and engineering reviewers with unverified product claims.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-14",
      "summary": "Auto-populate verified technical specification responses directly from authoritative PLM and certificate objects.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.85
      }
    },
    "exceptionTriggers": [
      {
        "code": "roadmap_commitment_requested",
        "condition": "RFP mandates legally binding delivery dates for unreleased product capabilities",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "custom_security_indemnity",
        "condition": "RFP questionnaire demands unlimited liability or custom audit rights",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-15",
    "name": "EngineeringChangeNotice",
    "domain": "design_solution",
    "description": "Canonical engineering revision object tracking part substitutions, tolerance updates, affected open work orders, and cost impacts across departments.",
    "lifecycleStates": [
      "initiated",
      "impact_traced",
      "propagated",
      "factory_cutover",
      "closed"
    ],
    "ownerRoles": [
      "DW-08"
    ],
    "linkedObjects": [
      "OBJ-11",
      "OBJ-16",
      "OBJ-25",
      "OBJ-26",
      "OBJ-44"
    ],
    "externalSoRConnectors": [
      "PLM",
      "ERP",
      "MES",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates 10-day cross-department ECN sign-off binders and manual factory bulletin emails that miss open customer orders.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-15",
      "summary": "Auto-propagate minor form-fit-function equivalent ECNs impacting at most 10 open work orders with margin delta under 2 percent.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAutoAffectedOrders": 10,
        "maxMarginDropPct": 2
      }
    },
    "exceptionTriggers": [
      {
        "code": "high_blast_radius_ecn",
        "condition": "ECN impacts more than 10 active factory work orders or alters customer-visible specification",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "regulatory_recertification_required",
        "condition": "Engineering modification invalidates existing safety, medical, or export certification",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-16",
    "name": "SampleValidationRecord",
    "domain": "design_solution",
    "description": "Structured engineering or clinical sample test record verifying dimensional accuracy, lab test metrics, and buyer sign-off before mass production.",
    "lifecycleStates": [
      "dispatched",
      "testing_in_progress",
      "results_logged",
      "validated",
      "rejected"
    ],
    "ownerRoles": [
      "DW-20",
      "DW-08"
    ],
    "linkedObjects": [
      "OBJ-13",
      "OBJ-14",
      "OBJ-15",
      "OBJ-25"
    ],
    "externalSoRConnectors": [
      "PLM",
      "QMS",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates lost lab reports and unrecorded verbal customer sample approvals delaying factory production release.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-16",
      "summary": "Advance sample validation and unlock production handoff automatically when all quantitative lab tolerances pass.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.92
      }
    },
    "exceptionTriggers": [
      {
        "code": "tolerance_deviation_waiver",
        "condition": "Sample falls marginally outside spec and customer proposes a formal engineering deviation",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "repeat_sample_failure",
        "condition": "Second consecutive validation batch fails quality acceptance criteria",
        "escalationRole": "plant_operations_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-17",
    "name": "StandardSalesOrder",
    "domain": "commercial_order",
    "description": "Policy-compliant commercial order carrying locked BOM references, credit clearance, delivery promise window, and ERP fulfillment linkage.",
    "lifecycleStates": [
      "created",
      "credit_cleared",
      "released_to_fulfillment",
      "delivered",
      "invoiced"
    ],
    "ownerRoles": [
      "DW-09"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-12",
      "OBJ-25",
      "OBJ-41",
      "OBJ-42"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "OMS"
    ],
    "eliminatedHumanGlue": "Eliminates serial four-level OA approval stamps on standard orders that already satisfy price-list and credit policy.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-17",
      "summary": "Release standard orders to factory and warehouse automatically when discount, credit limit, and BOM checks clear policy.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 12,
        "maxAmountUsd": 200000
      }
    },
    "exceptionTriggers": [
      {
        "code": "credit_limit_exceeded",
        "condition": "Order value pushes customer exposure above approved credit limit",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "order_value_above_cap",
        "condition": "Single order exceeds automated release cap and requires executive commercial visibility",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-18",
    "name": "NonStandardDiscountRequest",
    "domain": "commercial_order",
    "description": "Structured commercial exception object documenting competitive justification, margin impact, and customer lifetime value for above-corridor pricing.",
    "lifecycleStates": [
      "submitted",
      "margin_modeled",
      "pending_exception_review",
      "approved_or_countered",
      "closed"
    ],
    "ownerRoles": [
      "DW-09"
    ],
    "linkedObjects": [
      "OBJ-06",
      "OBJ-12",
      "OBJ-20",
      "OBJ-44"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates vague chat pleas for discounts by pre-assembling margin simulation and account history into one structured brief.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-18",
      "summary": "Auto-clear minor promotional adjustments up to 12 percent within pre-approved seasonal campaign bands; escalate all deeper concessions.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 12,
        "maxMarginDropPct": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "strategic_pricing_exception",
        "condition": "Requested discount breaches 12 percent policy corridor or compresses net margin below floor",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "multi_year_price_freeze",
        "condition": "Customer requests fixed pricing beyond 12 months without raw-material indexation",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-19",
    "name": "ContractRedlineVersion",
    "domain": "commercial_order",
    "description": "Clause-level diff object comparing counterparty legal redlines against approved corporate playbooks and fallback wording libraries.",
    "lifecycleStates": [
      "received",
      "clauses_classified",
      "playbook_reconciled",
      "legal_cleared",
      "executed"
    ],
    "ownerRoles": [
      "DW-11"
    ],
    "linkedObjects": [
      "OBJ-14",
      "OBJ-20",
      "OBJ-22",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "CLM",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates legal teams manually re-reading 40-page contracts just to confirm standard confidentiality and notice edits.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-19",
      "summary": "Accept pre-approved fallback wording for standard administrative clauses automatically and track clean diff lineage.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.9
      }
    },
    "exceptionTriggers": [
      {
        "code": "novel_legal_clause_negotiation",
        "condition": "Redline modifies liability caps, IP ownership, governing law, or indemnity structure",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "cross_border_data_transfer_clause",
        "condition": "Counterparty inserts bespoke cross-border data residency or audit obligations",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-20",
    "name": "DealDeskApprovalTicket",
    "domain": "commercial_order",
    "description": "Unified cross-functional commercial governance dossier consolidating pricing, credit, legal, and delivery exception checks into one single view.",
    "lifecycleStates": [
      "opened",
      "auto_checks_complete",
      "escalated_exception",
      "decided",
      "archived"
    ],
    "ownerRoles": [
      "DW-09",
      "DW-11"
    ],
    "linkedObjects": [
      "OBJ-17",
      "OBJ-18",
      "OBJ-19",
      "OBJ-41",
      "OBJ-63"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "CLM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates sequential four-department OA ticket chains where finance waits on legal while sales chases both in group chat.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-20",
      "summary": "Auto-close Deal Desk tickets in parallel when automated margin, credit, and clause checks all stay within policy thresholds.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 12,
        "maxAmountUsd": 200000
      }
    },
    "exceptionTriggers": [
      {
        "code": "dual_control_exception",
        "condition": "Deal combines both non-standard pricing and non-standard legal liability terms",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "quarter_end_revenue_recognition",
        "condition": "Custom acceptance language could alter IFRS/ASC revenue recognition timing",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-21",
    "name": "ChannelRebateAgreement",
    "domain": "commercial_order",
    "description": "Structured partner volume-rebate contract linking tiered sell-through targets directly to verified ERP invoices and quarterly settlement accruals.",
    "lifecycleStates": [
      "drafted",
      "active",
      "accruing",
      "reconciled",
      "settled"
    ],
    "ownerRoles": [
      "DW-18"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-42",
      "OBJ-47",
      "OBJ-72"
    ],
    "externalSoRConnectors": [
      "ERP",
      "DMS",
      "CloudDW"
    ],
    "eliminatedHumanGlue": "Eliminates end-of-quarter manual rebate spreadsheets and email disputes between distributors and finance.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-21",
      "summary": "Calculate monthly rebate accruals and release standard tier payouts when ERP invoice reconciliation matches 100 percent.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 100000
      }
    },
    "exceptionTriggers": [
      {
        "code": "retroactive_rebate_override",
        "condition": "Regional leader requests retroactive tier credit despite missed volume target",
        "escalationRole": "vp_channel_finance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "channel_stuffing_variance",
        "condition": "Spike in quarter-end sell-in accompanied by elevated return rate triggers audit flag",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-22",
    "name": "SubscriptionRenewalOrder",
    "domain": "commercial_order",
    "description": "Recurring SaaS or maintenance contract renewal object tracking usage expansion, uplift terms, invoice readiness, and churn signals.",
    "lifecycleStates": [
      "upcoming_90d",
      "usage_verified",
      "quote_issued",
      "renewed",
      "churned"
    ],
    "ownerRoles": [
      "DW-19"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-19",
      "OBJ-42",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "CRM",
      "BillingEngine",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates CS managers manually reconciling seat counts across billing portals and CRM 48 hours before renewal expiry.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-22",
      "summary": "Auto-generate and process standard flat or contractual-uplift renewals when account health score is green.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 10,
        "maxAmountUsd": 150000
      }
    },
    "exceptionTriggers": [
      {
        "code": "enterprise_downsell_risk",
        "condition": "Account requests seat contraction exceeding 15 percent or signals competitive displacement",
        "escalationRole": "vp_customer_success",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "custom_multiyear_optout",
        "condition": "Customer inserts convenience termination clause into multi-year renewal",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-23",
    "name": "CrossBorderCustomsOrder",
    "domain": "commercial_order",
    "description": "Export/import fulfillment order synchronizing HS codes, commercial invoices, origin certificates, carrier manifests, and duties across borders.",
    "lifecycleStates": [
      "manifest_built",
      "docs_verified",
      "customs_filed",
      "cleared",
      "delivered"
    ],
    "ownerRoles": [
      "DW-22",
      "DW-13"
    ],
    "linkedObjects": [
      "OBJ-29",
      "OBJ-48",
      "OBJ-68",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "ERP",
      "TMS",
      "CustomsBrokerAPI"
    ],
    "eliminatedHumanGlue": "Eliminates logistics coordinators manually re-typing packing lists into multiple broker portals and missing HS-code mismatches.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-23",
      "summary": "Generate and submit standard customs packets automatically when SKU HS codes and export certificates are verified current.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 120000
      }
    },
    "exceptionTriggers": [
      {
        "code": "tariff_classification_dispute",
        "condition": "Destination customs flags HS code ambiguity or sudden anti-dumping duty change",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "export_control_hold",
        "condition": "Destination entity or dual-use component triggers compliance screening hold",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-24",
    "name": "FranchiseReplenishmentOrder",
    "domain": "commercial_order",
    "description": "Automated store or franchise restocking order driven by live POS sell-through velocity, safety stock bands, and regional warehouse availability.",
    "lifecycleStates": [
      "forecasted",
      "policy_checked",
      "allocated",
      "shipped",
      "received"
    ],
    "ownerRoles": [
      "DW-21",
      "DW-10"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-26",
      "OBJ-30",
      "OBJ-51"
    ],
    "externalSoRConnectors": [
      "POS",
      "ERP",
      "WMS"
    ],
    "eliminatedHumanGlue": "Eliminates store managers spending Sunday nights filling out manual replenishment Excel templates.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-24",
      "summary": "Auto-approve and release replenishment orders when quantities match POS velocity bands and franchise credit is clear.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 50000,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "abnormal_stock_hoarding",
        "condition": "Requested order exceeds 2.5x historical seasonal sell-through velocity",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "franchise_credit_block",
        "condition": "Franchisee has overdue invoices exceeding policy grace period",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-25",
    "name": "FactoryWorkOrder",
    "domain": "fulfillment_supply",
    "description": "Shop-floor production execution object linking customer order priority, locked CAD BOM revision, machine slot allocation, and quality checkpoints.",
    "lifecycleStates": [
      "planned",
      "material_kitted",
      "in_production",
      "qa_passed",
      "packed_for_dispatch"
    ],
    "ownerRoles": [
      "DW-12"
    ],
    "linkedObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-17",
      "OBJ-26",
      "OBJ-30"
    ],
    "externalSoRConnectors": [
      "ERP",
      "MES",
      "WMS"
    ],
    "eliminatedHumanGlue": "Eliminates production planners reconciling paper shop travelers against ERP order updates every shift.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-25",
      "summary": "Release and resequence standard production slots automatically when material kitting is ready and promise shift is within 2 days.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 2
      }
    },
    "exceptionTriggers": [
      {
        "code": "strategic_order_bumping",
        "condition": "Schedule compression requires bumping another key-account order past contract SLA",
        "escalationRole": "plant_operations_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "overtime_shift_required",
        "condition": "Backlog surge exceeds standard shift capacity and requires paid weekend overtime",
        "escalationRole": "plant_operations_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-26",
    "name": "MaterialShortageAlert",
    "domain": "fulfillment_supply",
    "description": "Real-time inventory or component deficit object pinpointing impacted work orders, approved alternate SKUs, and days-of-cover remaining.",
    "lifecycleStates": [
      "detected",
      "alternates_evaluated",
      "mitigation_dispatched",
      "replenished",
      "resolved"
    ],
    "ownerRoles": [
      "DW-10"
    ],
    "linkedObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-25",
      "OBJ-27",
      "OBJ-55"
    ],
    "externalSoRConnectors": [
      "ERP",
      "WMS",
      "MES"
    ],
    "eliminatedHumanGlue": "Eliminates frantic morning standups discovering missing hardware only after panels reach the assembly line.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-26",
      "summary": "Auto-reallocate safety buffer stock or trigger pre-approved alternate SKU substitution when BOM equivalence is verified.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 30000,
        "maxLeadTimeDeltaDays": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "line_stop_imminent",
        "condition": "Zero stock across all hubs threatens factory line stoppage within 48 hours",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "unqualified_alternate_vendor",
        "condition": "Only available substitute component comes from a vendor outside the approved quality list",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-27",
    "name": "UrgentPurchaseRequisition",
    "domain": "fulfillment_supply",
    "description": "Fast-track procurement requisition generated directly from verified shortage or ECN demand with supplier price-contract validation.",
    "lifecycleStates": [
      "generated",
      "budget_checked",
      "po_issued",
      "acknowledged",
      "received"
    ],
    "ownerRoles": [
      "DW-10"
    ],
    "linkedObjects": [
      "OBJ-26",
      "OBJ-28",
      "OBJ-45",
      "OBJ-46"
    ],
    "externalSoRConnectors": [
      "ERP",
      "SRM"
    ],
    "eliminatedHumanGlue": "Eliminates buyers manually filling out emergency OA purchase forms while factory production waits idle.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-27",
      "summary": "Issue purchase orders automatically against active master supplier agreements up to delegated spend cap.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 25000
      }
    },
    "exceptionTriggers": [
      {
        "code": "expedite_freight_cap_exceeded",
        "condition": "Air-freight surcharge or spot-market price premium exceeds 15 percent over contract baseline",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "requisition_above_cap",
        "condition": "Total urgent procurement value exceeds delegated autonomous PO threshold",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-28",
    "name": "SupplierDeliveryMilestone",
    "domain": "fulfillment_supply",
    "description": "Inbound vendor shipment milestone tracking ASN confirmation, quality inspection pass, and downstream factory schedule impact.",
    "lifecycleStates": [
      "scheduled",
      "asn_confirmed",
      "in_transit",
      "qc_inspected",
      "dock_received"
    ],
    "ownerRoles": [
      "DW-10",
      "DW-12"
    ],
    "linkedObjects": [
      "OBJ-25",
      "OBJ-27",
      "OBJ-46",
      "OBJ-55"
    ],
    "externalSoRConnectors": [
      "SRM",
      "ERP",
      "WMS"
    ],
    "eliminatedHumanGlue": "Eliminates procurement expediters chasing supplier updates over personal messaging apps one PO at a time.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-28",
      "summary": "Absorb minor inbound ETA updates within 2-day buffer and automatically sync updated availability to factory scheduling.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 2
      }
    },
    "exceptionTriggers": [
      {
        "code": "incoming_qc_lot_rejection",
        "condition": "Received supplier lot fails incoming quality sampling threshold",
        "escalationRole": "plant_operations_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "chronic_supplier_delay",
        "condition": "Supplier misses committed delivery window by more than 5 days on critical-path SKU",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-29",
    "name": "ColdChainShipmentBatch",
    "domain": "fulfillment_supply",
    "description": "Temperature-monitored logistics batch for reagents, medical devices, or perishables tracking sensor telemetry, lane handoffs, and thermal compliance.",
    "lifecycleStates": [
      "packed_validated",
      "in_transit",
      "checkpoint_verified",
      "delivered",
      "qa_released"
    ],
    "ownerRoles": [
      "DW-13"
    ],
    "linkedObjects": [
      "OBJ-13",
      "OBJ-23",
      "OBJ-30",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "TMS",
      "IoTTelemetry",
      "WMS",
      "QMS"
    ],
    "eliminatedHumanGlue": "Eliminates dispatchers manually polling three carrier websites and texting drivers when ambient temperatures spike.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-29",
      "summary": "Auto-log compliant telemetry checkpoints and execute standard re-icing or hub reroutes when thermal excursion stays under 15 minutes.",
      "reversibleWrite": true,
      "thresholds": {
        "maxTempExcursionMinutes": 15
      }
    },
    "exceptionTriggers": [
      {
        "code": "coldchain_excursion_critical",
        "condition": "Batch temperature breaches validated stability window for more than 15 minutes",
        "escalationRole": "logistics_quality_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "customs_cold_storage_hold",
        "condition": "Port inspection delays batch beyond passive coolant autonomy limit",
        "escalationRole": "logistics_quality_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-30",
    "name": "WarehouseAllocationSlot",
    "domain": "fulfillment_supply",
    "description": "Coordinated dock, staging bay, and order-kitting slot linking completed factory output to installation trucks or regional distribution.",
    "lifecycleStates": [
      "requested",
      "reserved",
      "staged",
      "loaded",
      "dispatched"
    ],
    "ownerRoles": [
      "DW-13",
      "DW-07"
    ],
    "linkedObjects": [
      "OBJ-24",
      "OBJ-25",
      "OBJ-29",
      "OBJ-32"
    ],
    "externalSoRConnectors": [
      "WMS",
      "TMS",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates warehouse leads juggling verbal truck arrival estimates and double-booked installation staging zones.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-30",
      "summary": "Reserve and rebalance staging slots automatically as production finish timestamps and route plans update.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 2
      }
    },
    "exceptionTriggers": [
      {
        "code": "hub_capacity_saturation",
        "condition": "Regional warehouse staging occupancy exceeds 95 percent requiring overflow 3PL lease",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "partial_kit_shipment_request",
        "condition": "Sales requests shipping incomplete custom-home order before missing component arrives",
        "escalationRole": "regional_delivery_manager",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-31",
    "name": "SiteMeasurementAppointment",
    "domain": "fulfillment_supply",
    "description": "Precision on-site laser measurement booking synchronizing customer availability, field technician routing, and CAD update verification.",
    "lifecycleStates": [
      "requested",
      "confirmed",
      "on_site_captured",
      "cad_synced",
      "completed"
    ],
    "ownerRoles": [
      "DW-07"
    ],
    "linkedObjects": [
      "OBJ-02",
      "OBJ-10",
      "OBJ-32",
      "OBJ-34"
    ],
    "externalSoRConnectors": [
      "FSM",
      "CAD/VR",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates store reps acting as human switchboards rescheduling measurement visits between homeowners and field technicians.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-31",
      "summary": "Confirm appointments, optimize technician territory routing, and push verified measurements back into CAD automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true,
        "maxLeadTimeDeltaDays": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "site_not_ready_penalty",
        "condition": "Construction site lacks floor leveling or wall prep on repeat visit requiring fee waiver decision",
        "escalationRole": "regional_delivery_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "major_dimension_discrepancy",
        "condition": "Laser scan differs from initial floorplan by more than 10 percent impacting quoted price",
        "escalationRole": "chief_design_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-32",
    "name": "InstallationDispatchTask",
    "domain": "fulfillment_supply",
    "description": "End-to-end field installation crew dispatch object confirming complete kit arrival, crew certification, site readiness, and job completion.",
    "lifecycleStates": [
      "kitting_verified",
      "crew_assigned",
      "in_progress",
      "punchlist_open",
      "accepted"
    ],
    "ownerRoles": [
      "DW-07"
    ],
    "linkedObjects": [
      "OBJ-30",
      "OBJ-31",
      "OBJ-33",
      "OBJ-34"
    ],
    "externalSoRConnectors": [
      "FSM",
      "WMS",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates crews arriving on site only to discover missing panels or unconfirmed elevator access.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-32",
      "summary": "Dispatch certified installation crews automatically once 100 percent kit staging and customer slot confirmation are verified.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "site_damage_claim",
        "condition": "Property damage or utility strike reported during installation execution",
        "escalationRole": "regional_delivery_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "multi_visit_sla_breach",
        "condition": "Installation requires a third return visit triggering contractual delay compensation",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-33",
    "name": "RemoteVideoTriageSession",
    "domain": "field_aftersales",
    "description": "Guided visual and video diagnostic session resolving calibration, hinge adjustment, or software issues remotely before dispatching field engineers.",
    "lifecycleStates": [
      "initiated",
      "visual_captured",
      "root_cause_classified",
      "resolved_remotely",
      "escalated_to_dispatch"
    ],
    "ownerRoles": [
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-32",
      "OBJ-35",
      "OBJ-36",
      "OBJ-38",
      "OBJ-40"
    ],
    "externalSoRConnectors": [
      "VideoSupport",
      "CRM",
      "FSM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates blind on-site service truck rolls caused by vague phone symptoms and missing installation photos.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-33",
      "summary": "Guide remote resolution steps and close verified non-hardware tickets autonomously when visual diagnostic confidence meets floor.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.85
      }
    },
    "exceptionTriggers": [
      {
        "code": "safety_hazard_detected",
        "condition": "Visual feed reveals electrical hazard, structural instability, or clinical device safety risk",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "high_emotion_escalation",
        "condition": "Customer rejects remote triage and demands immediate executive intervention",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-34",
    "name": "InstallationAcceptanceRecord",
    "domain": "field_aftersales",
    "description": "Geo-stamped, photo-verified digital acceptance certificate confirming completed delivery and triggering warranty start and final invoicing.",
    "lifecycleStates": [
      "pending_inspection",
      "photos_verified",
      "customer_signed",
      "invoice_triggered",
      "archived"
    ],
    "ownerRoles": [
      "DW-07",
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-31",
      "OBJ-32",
      "OBJ-35",
      "OBJ-42"
    ],
    "externalSoRConnectors": [
      "FSM",
      "ERP",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates paper sign-off forms sitting in technician gloveboxes for weeks and delaying revenue invoicing.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-34",
      "summary": "Verify checklist photo completeness, activate warranty entitlement, and release ERP final billing automatically upon digital signature.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.88
      }
    },
    "exceptionTriggers": [
      {
        "code": "conditional_acceptance_dispute",
        "condition": "Customer signs with open aesthetic or functional defect holdback",
        "escalationRole": "regional_delivery_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "acceptance_signature_refusal",
        "condition": "Customer refuses acceptance sign-off citing unagreed scope change",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-35",
    "name": "WarrantyClaimObject",
    "domain": "field_aftersales",
    "description": "Structured entitlement and remediation object linking installation acceptance, failure evidence, parts replacement, and credit-note issuance.",
    "lifecycleStates": [
      "submitted",
      "entitlement_verified",
      "adjudicated",
      "remediation_dispatched",
      "closed"
    ],
    "ownerRoles": [
      "DW-15"
    ],
    "linkedObjects": [
      "OBJ-33",
      "OBJ-34",
      "OBJ-36",
      "OBJ-40",
      "OBJ-42"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "FSM"
    ],
    "eliminatedHumanGlue": "Eliminates multi-week email transfers between support, quality assurance, and finance verifying warranty dates and receipts.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-35",
      "summary": "Approve in-warranty standard part replacements or credit notes automatically up to policy value cap.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 5000
      }
    },
    "exceptionTriggers": [
      {
        "code": "goodwill_out_of_warranty",
        "condition": "Claim falls outside warranty term and rep requests commercial goodwill exception",
        "escalationRole": "customer_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "claim_value_above_cap",
        "condition": "Replacement or refund claim exceeds delegated autonomous adjudication cap",
        "escalationRole": "customer_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-36",
    "name": "SparePartDispatchTicket",
    "domain": "field_aftersales",
    "description": "Targeted replacement-part dispatch ticket linking diagnosed failure codes to nearest regional hub inventory and field engineer schedule.",
    "lifecycleStates": [
      "diagnosed",
      "stock_located",
      "dispatched",
      "installed",
      "core_returned"
    ],
    "ownerRoles": [
      "DW-14",
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-33",
      "OBJ-35",
      "OBJ-37",
      "OBJ-38"
    ],
    "externalSoRConnectors": [
      "WMS",
      "FSM",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates field technicians ordering wrong spare parts via voice notes and making two trips to every repair site.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-36",
      "summary": "Allocate and ship policy-covered spare parts from nearest regional warehouse when failure diagnosis is confirmed.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 4000,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "emergency_air_courier_cap",
        "condition": "Critical equipment downtime requires charter or air freight exceeding spend threshold",
        "escalationRole": "field_service_operations_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "serial_batch_defect_cluster",
        "condition": "Three or more identical part failures occur within the same manufacturing lot",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-37",
    "name": "FieldEngineerWorkLog",
    "domain": "field_aftersales",
    "description": "Structured on-site repair log capturing parts consumed, root-cause codes, calibration outputs, and technician time directly into the failure graph.",
    "lifecycleStates": [
      "checked_in",
      "work_logged",
      "calibration_verified",
      "signed_off",
      "synced_to_erp"
    ],
    "ownerRoles": [
      "DW-14"
    ],
    "linkedObjects": [
      "OBJ-36",
      "OBJ-38",
      "OBJ-39",
      "OBJ-42"
    ],
    "externalSoRConnectors": [
      "FSM",
      "ERP",
      "QMS"
    ],
    "eliminatedHumanGlue": "Eliminates illegible paper service tickets and missing field failure root causes that never reach engineering.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-37",
      "summary": "Normalize structured repair logs, deduct van-stock parts, and sync billable service hours automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "unplanned_out_of_scope_repair",
        "condition": "Engineer discovers unrelated customer-caused damage requiring paid quote approval",
        "escalationRole": "field_service_operations_manager",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "regulatory_adverse_event",
        "condition": "Medical device field failure meets mandatory regulatory reporting criteria",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-38",
    "name": "EquipmentFailureGraph",
    "domain": "field_aftersales",
    "description": "Cross-fleet reliability knowledge graph linking symptoms, part batches, failure modes, and verified remote or on-site remediation recipes.",
    "lifecycleStates": [
      "signal_ingested",
      "pattern_clustered",
      "recipe_published",
      "ecn_feedback_linked",
      "monitored"
    ],
    "ownerRoles": [
      "DW-14",
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-15",
      "OBJ-33",
      "OBJ-36",
      "OBJ-37",
      "OBJ-39"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "PLM",
      "FSM"
    ],
    "eliminatedHumanGlue": "Eliminates hard-won troubleshooting know-how staying locked inside senior engineers' heads across regional branches.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-38",
      "summary": "Update failure-to-remediation probability edges automatically from verified closed work logs and video triage sessions.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.8
      }
    },
    "exceptionTriggers": [
      {
        "code": "fleet_recall_threshold",
        "condition": "Failure cluster velocity crosses safety or quality recall review threshold",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "supplier_quality_claim",
        "condition": "Root-cause graph attributes systematic defect to Tier-1 component supplier",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-39",
    "name": "PreventiveMaintenancePlan",
    "domain": "field_aftersales",
    "description": "Proactive maintenance schedule triggered by runtime cycles, failure-graph predictions, and SLA contracts before unplanned downtime hits.",
    "lifecycleStates": [
      "scheduled",
      "parts_prepositioned",
      "customer_confirmed",
      "executed",
      "next_cycle_queued"
    ],
    "ownerRoles": [
      "DW-14"
    ],
    "linkedObjects": [
      "OBJ-37",
      "OBJ-38",
      "OBJ-22",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "FSM",
      "IoTTelemetry",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates service coordinators tracking hundreds of annual maintenance due dates in brittle calendar spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-39",
      "summary": "Schedule routine preventive maintenance visits and pre-allocate standard consumable kits automatically within regional routes.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "customer_pm_deferral_risk",
        "condition": "Client defers mandatory clinical or safety maintenance beyond warranty compliance window",
        "escalationRole": "field_service_operations_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "fleet_retrofit_budget",
        "condition": "Proactive component swap across multiple sites exceeds standard maintenance allowance",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-40",
    "name": "CustomerEscalationCase",
    "domain": "field_aftersales",
    "description": "High-priority service recovery dossier uniting timeline facts, financial exposure, and cross-department remediation actions for executive resolution.",
    "lifecycleStates": [
      "opened",
      "dossier_assembled",
      "executive_assigned",
      "remediation_active",
      "resolved"
    ],
    "ownerRoles": [
      "DW-15",
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-33",
      "OBJ-35",
      "OBJ-54",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "CRM",
      "IM",
      "FSM"
    ],
    "eliminatedHumanGlue": "Eliminates executives spending two hours asking five managers for the real story behind an angry client escalation.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-40",
      "summary": "Auto-compile complete object chronology and root-cause evidence within minutes, while reserving final customer recovery commitments for humans.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 1500
      }
    },
    "exceptionTriggers": [
      {
        "code": "high_emotion_customer_deescalation",
        "condition": "Escalation involves emotional executive complaint, social media exposure, or contract cancellation threat",
        "escalationRole": "customer_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "legal_demand_notice",
        "condition": "Customer threatens arbitration, regulatory complaint, or formal legal claim",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-41",
    "name": "CreditLimitEvaluation",
    "domain": "finance_dealdesk",
    "description": "Real-time customer credit exposure model evaluating payment history, open AR aging, and requested order volume before fulfillment release.",
    "lifecycleStates": [
      "requested",
      "scored",
      "approved_or_capped",
      "monitored",
      "under_review"
    ],
    "ownerRoles": [
      "DW-16"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-17",
      "OBJ-20",
      "OBJ-43"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "CreditBureauAPI"
    ],
    "eliminatedHumanGlue": "Eliminates sales waiting days for finance clerks to manually sum open ERP orders and aging buckets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-41",
      "summary": "Auto-approve credit extensions within corporate risk score floor and up to 15 percent temporary seasonal headroom.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 200000
      }
    },
    "exceptionTriggers": [
      {
        "code": "distressed_credit_override",
        "condition": "Account has 60+ day past-due balance yet sales requests shipment release",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "credit_exposure_above_cap",
        "condition": "Total customer credit line exceeds delegated automated limit",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-42",
    "name": "InvoiceReconciliationRecord",
    "domain": "finance_dealdesk",
    "description": "Automated three-way match object reconciling Sales Order terms, Installation Acceptance or Delivery proof, and ERP invoice ledger entries.",
    "lifecycleStates": [
      "pending_match",
      "matched",
      "variance_flagged",
      "posted",
      "paid"
    ],
    "ownerRoles": [
      "DW-16"
    ],
    "linkedObjects": [
      "OBJ-17",
      "OBJ-21",
      "OBJ-34",
      "OBJ-43",
      "OBJ-48"
    ],
    "externalSoRConnectors": [
      "ERP",
      "BillingEngine",
      "BankFeed"
    ],
    "eliminatedHumanGlue": "Eliminates accounts receivable teams manually matching PDF remittance advices against ERP invoice rows.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-42",
      "summary": "Auto-reconcile and post invoices when three-way amount variance is under 1 percent or small rounding tolerance.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 500000,
        "maxMarginDropPct": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "invoice_dispute_variance",
        "condition": "Customer short-pays invoice citing undelivered items or disputed pricing",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "duplicate_billing_anomaly",
        "condition": "Ledger match detects potential double-invoicing or unlinked credit memo",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-43",
    "name": "AccountsReceivableDunning",
    "domain": "finance_dealdesk",
    "description": "Context-aware receivable follow-up sequence coordinating polite reminders with active service escalations so angry clients are not blindsided.",
    "lifecycleStates": [
      "aging_detected",
      "reminder_sent",
      "promise_to_pay",
      "escalated_hold",
      "collected"
    ],
    "ownerRoles": [
      "DW-16"
    ],
    "linkedObjects": [
      "OBJ-40",
      "OBJ-41",
      "OBJ-42",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates awkward cross-department collisions where finance sends dunning letters during unresolved service outages.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-43",
      "summary": "Execute tiered L1/L2 payment reminders automatically when zero open critical service escalations exist on the account.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 100000
      }
    },
    "exceptionTriggers": [
      {
        "code": "hard_credit_freeze_key_account",
        "condition": "Overdue balance exceeds 90 days on a strategic key account requiring shipment suspension",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "bad_debt_restructuring",
        "condition": "Customer requests formal installment restructuring or partial debt write-off",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-44",
    "name": "MarginVarianceAlert",
    "domain": "finance_dealdesk",
    "description": "Early-warning margin drift object catching raw-material cost hikes, ECN cost adders, freight surges, or discount erosion before close.",
    "lifecycleStates": [
      "triggered",
      "drivers_attributed",
      "remediation_proposed",
      "acknowledged",
      "closed"
    ],
    "ownerRoles": [
      "DW-17"
    ],
    "linkedObjects": [
      "OBJ-15",
      "OBJ-18",
      "OBJ-52",
      "OBJ-56"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CloudDW",
      "CPQ"
    ],
    "eliminatedHumanGlue": "Eliminates discovering gross-margin erosion 20 days after month-end when financial statements finally close.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-44",
      "summary": "Log and attribute variance drivers automatically and refresh quote cost tables when margin drift stays within 3 percent.",
      "reversibleWrite": true,
      "thresholds": {
        "maxMarginDropPct": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "severe_margin_erosion",
        "condition": "Order batch or product line gross margin drops more than 3 percentage points below budget",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "negative_margin_order_block",
        "condition": "Combined discount and expedite cost pushes individual order below zero contribution margin",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-45",
    "name": "CostCenterBudgetTransfer",
    "domain": "finance_dealdesk",
    "description": "Structured budget reallocation request moving approved departmental funds cleanly across operational line items with full auditability.",
    "lifecycleStates": [
      "requested",
      "policy_validated",
      "transferred",
      "reconciled",
      "closed"
    ],
    "ownerRoles": [
      "DW-17"
    ],
    "linkedObjects": [
      "OBJ-27",
      "OBJ-46",
      "OBJ-56",
      "OBJ-60"
    ],
    "externalSoRConnectors": [
      "ERP",
      "FP&A"
    ],
    "eliminatedHumanGlue": "Eliminates multi-week FP&A email threads approving minor intra-department budget shifts.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-45",
      "summary": "Execute intra-BU budget transfers automatically up to delegated threshold when net department ceiling remains unchanged.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 25000
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_bu_resource_tradeoff",
        "condition": "Transfer shifts capital across distinct business units or alters headcount envelope",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "budget_ceiling_expansion",
        "condition": "Request increases total quarterly operating budget above board-approved forecast",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-46",
    "name": "VendorPaymentMilestone",
    "domain": "finance_dealdesk",
    "description": "Accounts payable release object verifying purchase order terms, supplier delivery QC pass, and tax invoice accuracy before disbursement.",
    "lifecycleStates": [
      "milestone_met",
      "three_way_verified",
      "scheduled_for_pay",
      "disbursed",
      "archived"
    ],
    "ownerRoles": [
      "DW-17"
    ],
    "linkedObjects": [
      "OBJ-27",
      "OBJ-28",
      "OBJ-45",
      "OBJ-48"
    ],
    "externalSoRConnectors": [
      "ERP",
      "SRM",
      "Treasury"
    ],
    "eliminatedHumanGlue": "Eliminates AP clerks manually chasing factory receiving slips and tax vouchers before every payment run.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-46",
      "summary": "Queue contracted vendor payments automatically when PO, QC dock receipt, and tax voucher match with zero variance.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 75000
      }
    },
    "exceptionTriggers": [
      {
        "code": "bank_account_change_fraud_check",
        "condition": "Vendor remittance bank details changed since last verified payout",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "payment_above_treasury_cap",
        "condition": "Single vendor disbursement exceeds automated AP batch cap",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-47",
    "name": "CommissionSettlementLedger",
    "domain": "finance_dealdesk",
    "description": "Transparent sales and partner commission ledger computed directly from reconciled invoice collection and margin realization objects.",
    "lifecycleStates": [
      "accrued",
      "collection_verified",
      "statement_published",
      "dispute_window_closed",
      "paid"
    ],
    "ownerRoles": [
      "DW-18"
    ],
    "linkedObjects": [
      "OBJ-21",
      "OBJ-42",
      "OBJ-72"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "Payroll"
    ],
    "eliminatedHumanGlue": "Eliminates sales ops spending five days every month manually calculating shadow commission spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-47",
      "summary": "Accrue and publish standard commission statements automatically once customer invoice payment clears bank feed.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 50000
      }
    },
    "exceptionTriggers": [
      {
        "code": "split_credit_arbitration",
        "condition": "Two sales territories dispute attribution split on a joint enterprise deal",
        "escalationRole": "vp_channel_finance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "commission_clawback_waiver",
        "condition": "Early customer churn triggers clawback rule and sales leader requests exception",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-48",
    "name": "TaxComplianceVoucher",
    "domain": "finance_dealdesk",
    "description": "Structured domestic VAT or cross-border customs tax voucher object validating entity IDs, tax rates, and statutory filing readiness.",
    "lifecycleStates": [
      "generated",
      "fields_validated",
      "matched_to_ledger",
      "filed",
      "archived"
    ],
    "ownerRoles": [
      "DW-17",
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-23",
      "OBJ-42",
      "OBJ-46",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "ERP",
      "TaxEngine",
      "CustomsBrokerAPI"
    ],
    "eliminatedHumanGlue": "Eliminates tax accountants manually cross-checking hundreds of cross-border invoice PDFs for mismatched tax IDs.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-48",
      "summary": "Validate and archive standard VAT and export rebate vouchers automatically when rate tables and entity IDs match.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.95
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_jurisdiction_tax_nexus",
        "condition": "New regional sales volume crosses local VAT or nexus registration threshold",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "statutory_audit_query",
        "condition": "External tax authority flags voucher discrepancy requiring formal response",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-49",
    "name": "RegionalSalesDiagnosis",
    "domain": "regional_bi_action",
    "description": "Role-scoped regional commercial diagnostic synthesized directly from cloud data warehouse tables into plain-language root causes and next actions.",
    "lifecycleStates": [
      "synthesized",
      "scope_verified",
      "published_to_region",
      "actions_assigned",
      "outcome_tracked"
    ],
    "ownerRoles": [
      "DW-04"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-07",
      "OBJ-50",
      "OBJ-52",
      "OBJ-53"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "CRM",
      "ERP",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates regional directors waiting 4 to 6 days for HQ BI analysts to write SQL queries and email static decks.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-49",
      "summary": "Run scoped regional warehouse diagnostics on demand and publish structured insights strictly inside the actor's authorized region.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true,
        "minConfidenceScore": 0.8
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_region_data_probe",
        "condition": "User or workflow requests comparative slices outside assigned RBAC regional boundary",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "structural_territory_collapse",
        "condition": "Regional revenue drops more than 20 percent YoY across multiple core hospital or store accounts",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-50",
    "name": "StoreConversionAnomaly",
    "domain": "regional_bi_action",
    "description": "Early-detection retail or showroom funnel anomaly identifying traffic-to-design or quote-to-close drop-offs by store and rep.",
    "lifecycleStates": [
      "detected",
      "root_cause_scored",
      "coaching_brief_issued",
      "remediated",
      "normalized"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-01"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-07",
      "OBJ-49",
      "OBJ-66"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "POS",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates discovering underperforming stores only during monthly regional review meetings.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-50",
      "summary": "Detect statistically significant store conversion drops and push targeted coaching checklists within the store's regional scope.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "suspected_channel_leakage",
        "condition": "High footfall paired with abnormally low POS booking suggests off-system side-dealing",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "store_closure_review",
        "condition": "Sustained three-month conversion collapse breaches store unit-economics viability",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-51",
    "name": "DistributorInventoryHealth",
    "domain": "regional_bi_action",
    "description": "Channel stock-aging, days-on-hand, and stockout risk signal balancing distributor sell-in against real downstream hospital or retail pull.",
    "lifecycleStates": [
      "computed",
      "risk_banded",
      "rebalance_proposed",
      "executed",
      "healthy"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-26"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-24",
      "OBJ-49",
      "OBJ-55"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "DMS",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates blind end-of-quarter channel stuffing caused by disconnected distributor inventory spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-51",
      "summary": "Compute channel days-on-hand and issue automated replenishment or stock-transfer recommendations inside regional scope.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "expiring_reagent_inventory",
        "condition": "Medical or perishable distributor inventory approaches shelf-life write-off window",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "channel_overstock_halt",
        "condition": "Distributor inventory exceeds 120 days-on-hand requiring sell-in quota adjustment",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-52",
    "name": "ProductMixMarginSignal",
    "domain": "regional_bi_action",
    "description": "SKU and product-line profitability signal highlighting high-margin upsell opportunities and margin-dilutive discount clusters by region.",
    "lifecycleStates": [
      "analyzed",
      "opportunity_ranked",
      "field_brief_linked",
      "campaign_adjusted",
      "archived"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-17"
    ],
    "linkedObjects": [
      "OBJ-44",
      "OBJ-49",
      "OBJ-53",
      "OBJ-56"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "ERP",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates field sales pushing low-margin legacy SKUs because margin analytics never left finance spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-52",
      "summary": "Publish scoped SKU margin rankings and bundle prompts to regional sales coaches without exposing confidential cross-region pricing.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true,
        "maxMarginDropPct": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "catalog_repricing_trigger",
        "condition": "Sustained raw-material inflation requires enterprise-wide list price revision",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "sku_sunset_decision",
        "condition": "Product line contribution margin remains below threshold for two consecutive quarters",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-53",
    "name": "FieldRepDailyActionBrief",
    "domain": "regional_bi_action",
    "description": "Morning action-ready briefing pushed to territory reps translating warehouse anomalies, open tenders, and renewal risks into concrete visit priorities.",
    "lifecycleStates": [
      "compiled",
      "delivered_to_rep",
      "visits_logged",
      "feedback_captured",
      "closed"
    ],
    "ownerRoles": [
      "DW-05"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-06",
      "OBJ-49",
      "OBJ-52",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "IM",
      "CRM",
      "CloudDW"
    ],
    "eliminatedHumanGlue": "Eliminates field reps starting every morning digging through BI portals, chat groups, and stale Excel target lists.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-53",
      "summary": "Generate and deliver role-scoped daily territory action briefs automatically before 08:00 local business time.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "executive_key_account_intervention",
        "condition": "Brief identifies urgent C-suite competitive threat requiring VP co-visit",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "compliance_visit_restriction",
        "condition": "Target medical institution has an active procurement blackout or compliance freeze",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-54",
    "name": "ChurnRiskEarlyWarning",
    "domain": "regional_bi_action",
    "description": "Composite retention risk signal fusing declining usage, open service escalations, overdue invoices, and stakeholder turnover.",
    "lifecycleStates": [
      "detected",
      "drivers_ranked",
      "playbook_active",
      "stabilized",
      "churned"
    ],
    "ownerRoles": [
      "DW-19"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-22",
      "OBJ-40",
      "OBJ-43",
      "OBJ-53"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "CRM",
      "BillingEngine",
      "FSM"
    ],
    "eliminatedHumanGlue": "Eliminates learning about customer churn only when the cancellation email lands 30 days before renewal.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-54",
      "summary": "Score account risk continuously and launch automated enablement or service-check outreach for medium-risk accounts.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 100000
      }
    },
    "exceptionTriggers": [
      {
        "code": "strategic_account_churn_alert",
        "condition": "Top-decile ARR account crosses critical churn risk score requiring executive save plan",
        "escalationRole": "vp_customer_success",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "multi_account_product_defect",
        "condition": "Cluster of churn warnings traces back to a systemic product regression",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-55",
    "name": "SupplyBottleneckForecast",
    "domain": "regional_bi_action",
    "description": "Forward-looking capacity and component constraint forecast connecting sales pipeline demand directly to factory and supplier lead times.",
    "lifecycleStates": [
      "modeled",
      "constraint_flagged",
      "buffer_adjusted",
      "mitigated",
      "archived"
    ],
    "ownerRoles": [
      "DW-26",
      "DW-10"
    ],
    "linkedObjects": [
      "OBJ-25",
      "OBJ-26",
      "OBJ-28",
      "OBJ-51",
      "OBJ-56"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "ERP",
      "MES",
      "SRM"
    ],
    "eliminatedHumanGlue": "Eliminates monthly S&OP spreadsheet wars where sales forecasts and factory capacity live in separate realities.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-55",
      "summary": "Refresh rolling 8-week capacity forecasts and adjust safety-stock triggers automatically within approved working-capital caps.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 100000
      }
    },
    "exceptionTriggers": [
      {
        "code": "capex_capacity_expansion",
        "condition": "Forecast shows sustained 120 percent utilization requiring new production tooling or shifts",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "cross_region_allocation_rationing",
        "condition": "Constrained supply forces priority rationing across competing regional markets",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-56",
    "name": "ExecutiveVelocityScorecard",
    "domain": "regional_bi_action",
    "description": "Live organizational speed dashboard measuring end-to-end cycle times, HOTL green-lane ratio, manager approval load, and handoff loss across domains.",
    "lifecycleStates": [
      "aggregated",
      "anomalies_highlighted",
      "published_to_execs",
      "rebalancing_logged",
      "archived"
    ],
    "ownerRoles": [
      "DW-26"
    ],
    "linkedObjects": [
      "OBJ-44",
      "OBJ-45",
      "OBJ-52",
      "OBJ-55",
      "OBJ-63",
      "OBJ-70"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "ERP",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates chief-of-staff teams spending two days every week manually assembling executive operational review slides.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-56",
      "summary": "Continuously recompute organizational latency, queue wait ratio, and manager span metrics across all 9 domains.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.9
      }
    },
    "exceptionTriggers": [
      {
        "code": "manager_span_overload",
        "condition": "Human exception escalation queue exceeds target manager span ceiling for two straight weeks",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "org_bottleneck_regression",
        "condition": "Domain median workflow cycle time degrades more than 25 percent against rolling baseline",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-57",
    "name": "HotlGreenLanePolicy",
    "domain": "org_rules_governance",
    "description": "Versioned machine-readable policy contract defining exact numeric thresholds and conditions under which digital workers execute autonomously.",
    "lifecycleStates": [
      "drafted",
      "simulated",
      "active",
      "under_review",
      "deprecated"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-58",
      "OBJ-60",
      "OBJ-61",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "PolicyRegistry",
      "ERP",
      "CRM"
    ],
    "eliminatedHumanGlue": "Replaces undocumented tribal approval norms with explicit, testable autonomous operating envelopes.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-57",
      "summary": "Evaluate runtime transitions deterministically against active green-lane policy version while requiring human approval to alter caps.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "autonomy_cap_expansion",
        "condition": "Proposal raises financial or legal autonomy thresholds beyond current executive charter",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "policy_conflict_detected",
        "condition": "Two overlapping green-lane rules yield contradictory verdicts on the same object",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-58",
    "name": "ExceptionEscalationRule",
    "domain": "org_rules_governance",
    "description": "Deterministic routing specification mapping policy breaches and ambiguity triggers to the exact human authority and SLA escalation path.",
    "lifecycleStates": [
      "defined",
      "validated",
      "active",
      "fallback_triggered",
      "retired"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-57",
      "OBJ-63",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "PolicyRegistry",
      "IM",
      "OA"
    ],
    "eliminatedHumanGlue": "Eliminates exception tickets bouncing between five managers because nobody knows who owns the sign-off.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-58",
      "summary": "Route exception dossiers immediately to primary human owner and auto-failover to designated deputy when SLA timer expires.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "unassigned_escalation_owner",
        "condition": "Both primary authority and backup deputy are out-of-office or vacated",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "sla_breach_critical_exception",
        "condition": "High-severity human exception sits unreviewed beyond contractual response SLA",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-59",
    "name": "MultiRegionRbacScope",
    "domain": "org_rules_governance",
    "description": "Role-and-region access boundary contract ensuring digital workers and regional users read and mutate strictly their authorized territory slices.",
    "lifecycleStates": [
      "provisioned",
      "active",
      "audited",
      "scoped_updated",
      "revoked"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-49",
      "OBJ-57",
      "OBJ-61",
      "OBJ-62"
    ],
    "externalSoRConnectors": [
      "IAM",
      "CloudDW",
      "CRM",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates manual DBA export gates by letting regional managers query live warehouse insights safely within hard region scopes.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-59",
      "summary": "Enforce strict region-tag equivalence on every scoped query and deterministically deny cross-region access probes.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_region_rbac_violation",
        "condition": "Actor attempts to read or mutate object belonging to an unauthorized region",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "temporary_cross_region_grant",
        "condition": "Executive requests time-boxed cross-region visibility during territory restructuring",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-60",
    "name": "PreWriteRollbackSnapshot",
    "domain": "org_rules_governance",
    "description": "Immutable pre-mutation state snapshot captured before every HOTL green-lane write so any autonomous action can be cleanly reversed in one step.",
    "lifecycleStates": [
      "captured",
      "write_committed",
      "verified",
      "rolled_back",
      "expired_archived"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-45",
      "OBJ-57",
      "OBJ-61"
    ],
    "externalSoRConnectors": [
      "ObjectLedger",
      "ERP",
      "CRM"
    ],
    "eliminatedHumanGlue": "Gives CIOs reversible safety nets so teams stop demanding pre-emptive human approvals on routine system updates.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-60",
      "summary": "Automatically capture deterministic pre-write snapshots and issue rollback tokens prior to every green-lane state mutation.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "irreversible_external_commit",
        "condition": "Downstream external payment or statutory filing cannot be reverted automatically once transmitted",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "rollback_conflict_detected",
        "condition": "Concurrent downstream mutation blocks clean single-step state rollback",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-61",
    "name": "ObjectLineageAuditEntry",
    "domain": "org_rules_governance",
    "description": "Tamper-evident SHA-256 hash-chained ledger entry linking every state transition, actor role, policy version, and rollback token.",
    "lifecycleStates": [
      "created",
      "hash_chained",
      "verified",
      "exported_for_audit",
      "archived"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-57",
      "OBJ-59",
      "OBJ-60",
      "OBJ-62"
    ],
    "externalSoRConnectors": [
      "ObjectLedger",
      "SIEM",
      "CloudDW"
    ],
    "eliminatedHumanGlue": "Eliminates multi-week manual audit evidence gathering across scattered IM screenshots and ERP change logs.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-61",
      "summary": "Append cryptographically chained lineage records deterministically for every autonomous execution, escalation, and boundary denial.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "lineage_chain_integrity_alert",
        "condition": "Verification scan detects a broken hash link or out-of-order ledger mutation",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "external_regulatory_audit_export",
        "condition": "Formal external audit requests full signed lineage archive across fiscal periods",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-62",
    "name": "RoleHandoverContinuityPack",
    "domain": "org_rules_governance",
    "description": "Auto-compiled transition package bundling open objects, customer preferences, pending commitments, and playbooks whenever a role changes hands.",
    "lifecycleStates": [
      "triggered",
      "objects_bundled",
      "reviewed",
      "accepted_by_successor",
      "completed"
    ],
    "ownerRoles": [
      "DW-24"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-59",
      "OBJ-61",
      "OBJ-71"
    ],
    "externalSoRConnectors": [
      "HRIS",
      "CRM",
      "IM",
      "ObjectLedger"
    ],
    "eliminatedHumanGlue": "Eliminates the 60-to-90-day organizational amnesia when a veteran rep, designer, or regional manager departs.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-62",
      "summary": "Compile active accounts, open exception histories, and customer preference graphs automatically upon scheduled role transfer.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.85
      }
    },
    "exceptionTriggers": [
      {
        "code": "involuntary_offboarding_freeze",
        "condition": "Immediate sensitive departure requires coordinated IAM lock and legal preservation",
        "escalationRole": "hr_operations_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "unassigned_strategic_accounts",
        "condition": "Departing leader owns flagship accounts with no named human successor",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-63",
    "name": "ManagerSpanThresholdPolicy",
    "domain": "org_rules_governance",
    "description": "Governance rule monitoring human manager exception volume to ensure leaders stay focused on strategy rather than approval rubber-stamping.",
    "lifecycleStates": [
      "calibrated",
      "monitoring",
      "saturation_warning",
      "policy_tuned",
      "archived"
    ],
    "ownerRoles": [
      "DW-25",
      "DW-26"
    ],
    "linkedObjects": [
      "OBJ-20",
      "OBJ-56",
      "OBJ-58",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "PolicyRegistry",
      "CloudDW",
      "HRIS"
    ],
    "eliminatedHumanGlue": "Prevents organizations from slipping back into approval bottlenecks as transaction volume scales.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-63",
      "summary": "Track exceptions per manager per week and flag noisy policies whose low rejection rate signals safe green-lane automation potential.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.85
      }
    },
    "exceptionTriggers": [
      {
        "code": "manager_span_ceiling_breached",
        "condition": "Human authority exceeds sustainable exception review hours for two consecutive cycles",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "rubber_stamp_drift_detected",
        "condition": "Human approver approves over 99 percent of escalations in under 5 seconds signaling miscalibrated policy",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-64",
    "name": "IrreducibleHumanJudgmentGate",
    "domain": "org_rules_governance",
    "description": "Explicit hard-coded organizational boundary reserving strategic pricing, novel legal liability, high-emotion escalations, and executive trust strictly for humans.",
    "lifecycleStates": [
      "registered",
      "enforced",
      "triggered_audit",
      "human_decided",
      "reviewed"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-19",
      "OBJ-40",
      "OBJ-57",
      "OBJ-58",
      "OBJ-63"
    ],
    "externalSoRConnectors": [
      "PolicyRegistry",
      "ObjectLedger"
    ],
    "eliminatedHumanGlue": "Eliminates ambiguity about what AI may automate versus what leadership explicitly owns, protecting brand and legal integrity.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-64",
      "summary": "Never auto-close objects flagged under an irreducible human-judgment class; always assemble a structured dossier and route to human authority.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "irreducible_human_judgment_mandatory",
        "condition": "Workflow invokes any of the 5 protected irreducible human-judgment classes",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "gate_bypass_attempt",
        "condition": "Configuration change attempts to remove mandatory human escalation from a protected class",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-65",
    "name": "DealerOnboardingDossier",
    "domain": "partner_channel_ops",
    "description": "Unified partner onboarding object coordinating legal entity verification, credit evaluation, storefront design, ERP setup, and initial training.",
    "lifecycleStates": [
      "application_received",
      "kyc_credit_cleared",
      "contracts_executed",
      "systems_provisioned",
      "live_partner"
    ],
    "ownerRoles": [
      "DW-21"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-41",
      "OBJ-66",
      "OBJ-71"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "DMS",
      "CLM"
    ],
    "eliminatedHumanGlue": "Eliminates 45-day dealer onboarding stalls across disconnected legal, finance, IT, and channel spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-65",
      "summary": "Advance standard dealer onboarding stages and provision DMS/ERP partner records automatically once KYC and credit clear.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "exclusive_territory_demand",
        "condition": "Prospective dealer demands multi-city exclusivity outside standard channel charter",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "kyc_compliance_flag",
        "condition": "Entity background or beneficial ownership check returns unresolved compliance warning",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-66",
    "name": "StoreLaunchReadinessCheck",
    "domain": "partner_channel_ops",
    "description": "Pre-opening store readiness object verifying display sample delivery, POS activation, staff certification, and opening promotional assets.",
    "lifecycleStates": [
      "planned",
      "fixtures_verified",
      "staff_certified",
      "launch_cleared",
      "opened"
    ],
    "ownerRoles": [
      "DW-21"
    ],
    "linkedObjects": [
      "OBJ-50",
      "OBJ-65",
      "OBJ-67",
      "OBJ-71"
    ],
    "externalSoRConnectors": [
      "POS",
      "DMS",
      "FSM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates regional ops managers chasing opening checklists across 15 store-launch chat groups.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-66",
      "summary": "Verify all digital readiness gates automatically and issue opening clearance once sample kits, POS, and certifications pass.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "launch_delay_penalty",
        "condition": "Display fixture or mall permit delay threatens committed grand-opening date",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "brand_standard_waiver",
        "condition": "Franchisee requests deviation from corporate showroom visual identity standards",
        "escalationRole": "chief_design_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-67",
    "name": "MarketingAssetApproval",
    "domain": "partner_channel_ops",
    "description": "Localized campaign creative and product claim approval object ensuring channel partners publish brand-consistent and legally compliant assets.",
    "lifecycleStates": [
      "submitted",
      "brand_claim_checked",
      "approved",
      "published",
      "expired"
    ],
    "ownerRoles": [
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-07",
      "OBJ-66",
      "OBJ-68",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "DAM",
      "EcommercePlatform",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates creative review bottlenecks where dozens of routine dealer price-card tweaks wait a week for HQ marketing sign-off.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-67",
      "summary": "Auto-approve templated regional promo assets when typography, logos, pricing corridors, and approved claim libraries match.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.9
      }
    },
    "exceptionTriggers": [
      {
        "code": "regulated_health_claim_copy",
        "condition": "Creative draft introduces unapproved clinical, therapeutic, or comparative performance claims",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "brand_crisis_communication",
        "condition": "Asset addresses sensitive public incident or executive brand positioning",
        "escalationRole": "director_global_ecommerce",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-68",
    "name": "CrossBorderListingSync",
    "domain": "partner_channel_ops",
    "description": "Multi-marketplace SKU catalog synchronization object aligning localized descriptions, pricing, stock counts, and regulatory badges across sites.",
    "lifecycleStates": [
      "staged",
      "localized",
      "compliance_verified",
      "synced_live",
      "delisted"
    ],
    "ownerRoles": [
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-03",
      "OBJ-23",
      "OBJ-67",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "PIM",
      "EcommercePlatform",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates merchandising teams manually pasting SKU prices and inventory counts into six overseas marketplace backends.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-68",
      "summary": "Synchronize standard SKU descriptions, currency-adjusted prices, and live stock availability across authorized storefronts automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "maxMarginDropPct": 2.5
      }
    },
    "exceptionTriggers": [
      {
        "code": "marketplace_policy_suspension",
        "condition": "Target marketplace flags listing compliance violation threatening storefront health",
        "escalationRole": "director_global_ecommerce",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "fx_margin_floor_breach",
        "condition": "Sudden exchange-rate swing pushes localized listing price below minimum margin floor",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-69",
    "name": "ComplianceCertificateExpiry",
    "domain": "partner_channel_ops",
    "description": "Proactive certificate lifecycle object tracking product safety marks, medical device registrations, export permits, and dealer licenses.",
    "lifecycleStates": [
      "valid",
      "renewal_window_180d",
      "dossier_submitted",
      "renewed",
      "expired_blocked"
    ],
    "ownerRoles": [
      "DW-23"
    ],
    "linkedObjects": [
      "OBJ-13",
      "OBJ-14",
      "OBJ-23",
      "OBJ-29",
      "OBJ-48",
      "OBJ-68"
    ],
    "externalSoRConnectors": [
      "QMS",
      "PLM",
      "ERP",
      "DMS"
    ],
    "eliminatedHumanGlue": "Eliminates emergency shipment holds triggered when an overlooked registration certificate quietly expires.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-69",
      "summary": "Track renewal countdowns, pre-assemble standard renewal packets at 180 days, and gate non-compliant shipments automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.98
      }
    },
    "exceptionTriggers": [
      {
        "code": "statutory_body_deficiency_notice",
        "condition": "Regulatory authority issues formal technical deficiency query requiring expert attestation",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "imminent_expiry_shipment_risk",
        "condition": "Certificate within 30 days of expiry threatens active contracted deliveries",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-70",
    "name": "PartnerPerformanceReview",
    "domain": "partner_channel_ops",
    "description": "Quarterly distributor and franchisee review object combining sell-through velocity, service satisfaction, compliance adherence, and rebate tiering.",
    "lifecycleStates": [
      "data_compiled",
      "scored",
      "shared_with_partner",
      "action_plan_signed",
      "closed"
    ],
    "ownerRoles": [
      "DW-21",
      "DW-26"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-56",
      "OBJ-72"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "DMS",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates channel managers spending two weeks before every quarterly business review manually gathering partner metrics.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-70",
      "summary": "Compile verified quarterly scorecards and recommend standard tier progressions automatically within regional scope.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "partner_downgrade_or_exit",
        "condition": "Consecutive bottom-quartile scores trigger formal probation or contract non-renewal",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "strategic_co_investment_grant",
        "condition": "Top-performing partner requests joint flagship showroom capital subsidy",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-71",
    "name": "TrainingCertificationRecord",
    "domain": "partner_channel_ops",
    "description": "Role-bound capability and product certification record verifying that showroom guides, installers, and partner reps hold current qualifications.",
    "lifecycleStates": [
      "assigned",
      "in_training",
      "exam_passed",
      "certified",
      "recertification_due"
    ],
    "ownerRoles": [
      "DW-23",
      "DW-24"
    ],
    "linkedObjects": [
      "OBJ-62",
      "OBJ-65",
      "OBJ-66",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "LMS",
      "HRIS",
      "DMS"
    ],
    "eliminatedHumanGlue": "Eliminates regional trainers manually chasing spreadsheets to verify which store reps completed new-product onboarding.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-71",
      "summary": "Assign role-specific onboarding modules, record passing scores, and unlock dispatch or store permissions automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.95
      }
    },
    "exceptionTriggers": [
      {
        "code": "uncertified_regulated_dispatch",
        "condition": "Attempt to assign clinical or high-voltage installation to technician with lapsed certification",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "repeated_certification_failure",
        "condition": "Partner store fails mandatory readiness certification twice prior to launch",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-72",
    "name": "ChannelDisputeResolution",
    "domain": "partner_channel_ops",
    "description": "Structured mediation record resolving cross-territory lead overlap, rebate variance, or damaged freight claims between channel partners and HQ.",
    "lifecycleStates": [
      "filed",
      "evidence_compiled",
      "policy_assessed",
      "settled_or_escalated",
      "closed"
    ],
    "ownerRoles": [
      "DW-21",
      "DW-18"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-47",
      "OBJ-70"
    ],
    "externalSoRConnectors": [
      "DMS",
      "CRM",
      "ERP",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates channel disputes festering in executive chat groups for weeks due to missing order timestamps and attribution logs.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-72",
      "summary": "Auto-compile objective ERP and attribution evidence and settle routine freight or minor rebate discrepancies under cap.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 5000,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_dealer_territory_arbitration",
        "condition": "Two flagship dealers dispute ownership of a high-value regional account",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "partner_legal_claim",
        "condition": "Channel partner files formal breach-of-contract or franchise arbitration notice",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  }
];

export const ONTOLOGY_ROLES = [
  {
    "id": "DW-01",
    "code": "store_guide_brain",
    "name": "Store-Guide Brain",
    "primaryDomain": "customer_lead",
    "mission": "Captures showroom and omnichannel walk-in context directly into versioned lead and preference objects so frontline reps stop losing customer intent in chat threads.",
    "ownedObjects": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-03",
      "OBJ-08",
      "OBJ-50"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-09",
      "OBJ-10",
      "OBJ-12",
      "OBJ-31"
    ],
    "verbs": [
      "capture_lead",
      "enrich_preference",
      "log_floorplan_requirement",
      "route_omnichannel_inquiry",
      "flag_store_anomaly"
    ],
    "greenLaneAutonomyPctTarget": 91,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "showroom_store_manager",
    "irreducibleHumanBoundary": "High-emotion VIP showroom complaints and bespoke executive relationship negotiations remain human-led.",
    "eliminatedCoordinationDrag": "Eliminates post-visit manual CRM data entry and fragmented IM photo relays between store reps and designers."
  },
  {
    "id": "DW-02",
    "code": "floorplan_matcher",
    "name": "Floorplan Matcher",
    "primaryDomain": "design_solution",
    "mission": "Matches incoming residential or commercial floorplan geometry against validated modular libraries in minutes instead of queuing for senior designers.",
    "ownedObjects": [
      "OBJ-02",
      "OBJ-09"
    ],
    "readableObjects": [
      "OBJ-01",
      "OBJ-08",
      "OBJ-10",
      "OBJ-11",
      "OBJ-31"
    ],
    "verbs": [
      "match_floorplan_geometry",
      "generate_first_match",
      "validate_dimension_constraints",
      "hand_off_to_vr_design"
    ],
    "greenLaneAutonomyPctTarget": 89,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "lead_spatial_architect",
    "irreducibleHumanBoundary": "Load-bearing structural modifications and bespoke non-modular architectural layouts require licensed human architect sign-off.",
    "eliminatedCoordinationDrag": "Eliminates 2-to-4-day wait queues where store customers wait for initial layout feasibility confirmation."
  },
  {
    "id": "DW-03",
    "code": "designer_vr_object_agent",
    "name": "Designer VR Copilot-to-Object Agent",
    "primaryDomain": "design_solution",
    "mission": "Converts VR design revisions and customer feedback into structured CAD BOM specifications and quote bundles with zero chat-scroll version drift.",
    "ownedObjects": [
      "OBJ-10",
      "OBJ-11",
      "OBJ-12"
    ],
    "readableObjects": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-08",
      "OBJ-09",
      "OBJ-15",
      "OBJ-17"
    ],
    "verbs": [
      "publish_vr_proposal",
      "compile_cad_bom",
      "assemble_quote_bundle",
      "sync_design_revision"
    ],
    "greenLaneAutonomyPctTarget": 86,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "chief_design_director",
    "irreducibleHumanBoundary": "Artistic creative direction for flagship bespoke estates and non-catalog material substitutions require human designer judgment.",
    "eliminatedCoordinationDrag": "Eliminates designer rework caused by stale PDFs, verbal change requests, and manual BOM copy-pasting into ERP."
  },
  {
    "id": "DW-04",
    "code": "regional_commercial_analyst",
    "name": "Regional Commercial Analyst",
    "primaryDomain": "regional_bi_action",
    "mission": "Transforms cold cloud data warehouse tables into role-scoped regional sales diagnostics, conversion alerts, and product-mix margin signals on demand.",
    "ownedObjects": [
      "OBJ-05",
      "OBJ-07",
      "OBJ-49",
      "OBJ-50",
      "OBJ-51",
      "OBJ-52"
    ],
    "readableObjects": [
      "OBJ-01",
      "OBJ-04",
      "OBJ-17",
      "OBJ-21",
      "OBJ-44",
      "OBJ-53",
      "OBJ-56"
    ],
    "verbs": [
      "synthesize_regional_diagnosis",
      "detect_conversion_anomaly",
      "score_distributor_inventory",
      "compute_mix_margin_signal",
      "attribute_campaign_roi"
    ],
    "greenLaneAutonomyPctTarget": 92,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "regional_commercial_director",
    "irreducibleHumanBoundary": "Strategic territory realignment, distributor contract termination, and quarterly quota resets remain executive human decisions.",
    "eliminatedCoordinationDrag": "Eliminates 3-to-5-day HQ BI ticket queues and ad-hoc spreadsheet exports for regional managers."
  },
  {
    "id": "DW-05",
    "code": "field_sales_action_coach",
    "name": "Field Sales Action Coach",
    "primaryDomain": "regional_bi_action",
    "mission": "Converts regional warehouse signals and account histories into prioritized daily field action briefs and pre-populated tender dossiers before reps enter client sites.",
    "ownedObjects": [
      "OBJ-04",
      "OBJ-06",
      "OBJ-14",
      "OBJ-53"
    ],
    "readableObjects": [
      "OBJ-05",
      "OBJ-08",
      "OBJ-13",
      "OBJ-49",
      "OBJ-51",
      "OBJ-52",
      "OBJ-54"
    ],
    "verbs": [
      "publish_daily_action_brief",
      "update_account_profile",
      "qualify_tender_opportunity",
      "coordinate_rfp_response"
    ],
    "greenLaneAutonomyPctTarget": 88,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "territory_sales_vp",
    "irreducibleHumanBoundary": "Net-new executive relationship building, strategic account sponsorships, and sensitive competitive concessions stay with human reps and leaders.",
    "eliminatedCoordinationDrag": "Eliminates manual pre-call CRM scavenging and inconsistent rookie field execution."
  },
  {
    "id": "DW-06",
    "code": "remote_video_aftersales_triage",
    "name": "AI Remote Video After-Sales Triage",
    "primaryDomain": "field_aftersales",
    "mission": "Guides customers and store staff through structured remote video diagnostics to resolve software, calibration, and adjustment issues before dispatching costly on-site crews.",
    "ownedObjects": [
      "OBJ-33",
      "OBJ-34",
      "OBJ-36",
      "OBJ-38",
      "OBJ-40"
    ],
    "readableObjects": [
      "OBJ-11",
      "OBJ-25",
      "OBJ-32",
      "OBJ-35",
      "OBJ-37",
      "OBJ-39"
    ],
    "verbs": [
      "conduct_video_triage",
      "classify_failure_mode",
      "verify_installation_acceptance",
      "trigger_spare_part_dispatch",
      "escalate_customer_case"
    ],
    "greenLaneAutonomyPctTarget": 85,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "customer_service_director",
    "irreducibleHumanBoundary": "High-emotion customer escalations, safety-hazard claims, and physical structural failures always escalate to human specialists and field crews.",
    "eliminatedCoordinationDrag": "Eliminates blind technician truck rolls triggered by incomplete phone notes and unstructured IM voice clips."
  },
  {
    "id": "DW-07",
    "code": "installation_coordinator",
    "name": "Installation Coordinator",
    "primaryDomain": "fulfillment_supply",
    "mission": "Synchronizes site measurement appointments, warehouse kitting slots, crew dispatch, and digital acceptance sign-off into a single continuous object timeline.",
    "ownedObjects": [
      "OBJ-30",
      "OBJ-31",
      "OBJ-32",
      "OBJ-34"
    ],
    "readableObjects": [
      "OBJ-02",
      "OBJ-11",
      "OBJ-17",
      "OBJ-25",
      "OBJ-33"
    ],
    "verbs": [
      "schedule_site_measurement",
      "reserve_warehouse_slot",
      "dispatch_installation_crew",
      "record_acceptance_signoff"
    ],
    "greenLaneAutonomyPctTarget": 90,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "regional_delivery_manager",
    "irreducibleHumanBoundary": "Site access disputes, building-code stop-work orders, and multi-crew penalty settlements require human delivery leadership.",
    "eliminatedCoordinationDrag": "Eliminates five-way phone tag between homeowners, store reps, warehouse staff, and third-party installation teams."
  },
  {
    "id": "DW-08",
    "code": "ecn_cross_dept_propagator",
    "name": "ECN Cross-Dept Propagator",
    "primaryDomain": "design_solution",
    "mission": "Propagates Engineering Change Notices deterministically across CAD BOMs, sample validations, active factory work orders, and commercial quotes with instant impact tracing.",
    "ownedObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-16"
    ],
    "readableObjects": [
      "OBJ-12",
      "OBJ-17",
      "OBJ-25",
      "OBJ-26",
      "OBJ-28",
      "OBJ-44"
    ],
    "verbs": [
      "ingest_ecn_delta",
      "propagate_bom_revision",
      "verify_sample_validation",
      "notify_downstream_orders"
    ],
    "greenLaneAutonomyPctTarget": 84,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_engineering",
    "irreducibleHumanBoundary": "Safety-critical engineering deviations, regulatory recertification triggers, and high-blast-radius ECNs impacting large open order backlogs require human engineering board approval.",
    "eliminatedCoordinationDrag": "Eliminates multi-week email and spreadsheet cascades where factories accidentally build obsolete revisions."
  },
  {
    "id": "DW-09",
    "code": "deal_desk_green_lane_agent",
    "name": "Deal Desk Green-Lane Agent",
    "primaryDomain": "commercial_order",
    "mission": "Clears standard quotes, policy-compliant sales orders, and routine pricing checks autonomously 24x7 while assembling one-page exception briefs for executive deal review.",
    "ownedObjects": [
      "OBJ-12",
      "OBJ-17",
      "OBJ-18",
      "OBJ-20"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-11",
      "OBJ-19",
      "OBJ-21",
      "OBJ-41",
      "OBJ-44"
    ],
    "verbs": [
      "validate_quote_margin",
      "release_standard_order",
      "evaluate_discount_request",
      "route_deal_desk_ticket"
    ],
    "greenLaneAutonomyPctTarget": 88,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_commercial",
    "irreducibleHumanBoundary": "Strategic below-floor pricing exceptions, multi-year price-lock commitments, and cross-BU bundle concessions require VP Commercial sign-off.",
    "eliminatedCoordinationDrag": "Eliminates 4-tier serial OA approval queues for routine quotes that already satisfy corporate margin policy."
  },
  {
    "id": "DW-10",
    "code": "supply_chain_shortage_resolver",
    "name": "Supply Chain Shortage Resolver",
    "primaryDomain": "fulfillment_supply",
    "mission": "Detects component shortages early, evaluates approved alternate suppliers and stock transfers, and issues policy-bounded urgent purchase requisitions without waiting for weekly MRP meetings.",
    "ownedObjects": [
      "OBJ-24",
      "OBJ-26",
      "OBJ-27",
      "OBJ-28",
      "OBJ-55"
    ],
    "readableObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-25",
      "OBJ-30",
      "OBJ-46"
    ],
    "verbs": [
      "detect_material_shortage",
      "issue_urgent_requisition",
      "track_supplier_milestone",
      "rebalance_franchise_replenishment",
      "forecast_supply_bottleneck"
    ],
    "greenLaneAutonomyPctTarget": 86,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_supply_chain",
    "irreducibleHumanBoundary": "Single-source supplier switching, air-freight expedites above delegated spend caps, and customer allocation trade-offs during force majeure require human executive approval.",
    "eliminatedCoordinationDrag": "Eliminates war-room spreadsheets and delayed procurement handoffs when upstream deliveries slip."
  },
  {
    "id": "DW-11",
    "code": "contract_redline_router",
    "name": "Contract Redline & Clause Router",
    "primaryDomain": "commercial_order",
    "mission": "Classifies incoming counterparty redlines against pre-approved clause playbooks, clearing standard wording edits automatically and routing only novel risk clauses to legal counsel.",
    "ownedObjects": [
      "OBJ-19",
      "OBJ-20"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-12",
      "OBJ-17",
      "OBJ-18",
      "OBJ-22"
    ],
    "verbs": [
      "parse_contract_redline",
      "approve_playbook_clause",
      "assemble_legal_exception_brief",
      "sync_deal_desk_status"
    ],
    "greenLaneAutonomyPctTarget": 82,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "general_legal_counsel",
    "irreducibleHumanBoundary": "Novel indemnification caps, non-standard IP ownership transfers, and cross-jurisdiction liability clauses always require qualified human legal counsel.",
    "eliminatedCoordinationDrag": "Eliminates multi-day legal inbox bottlenecks clogged by routine NDA and standard SLA wording edits."
  },
  {
    "id": "DW-12",
    "code": "factory_production_scheduler",
    "name": "Factory Production Scheduler",
    "primaryDomain": "fulfillment_supply",
    "mission": "Translates released sales orders and validated BOMs into scheduled factory work orders, dynamically absorbing minor schedule shifts within capacity buffers.",
    "ownedObjects": [
      "OBJ-25",
      "OBJ-28"
    ],
    "readableObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-17",
      "OBJ-26",
      "OBJ-30",
      "OBJ-55"
    ],
    "verbs": [
      "release_factory_work_order",
      "resequence_production_slot",
      "sync_supplier_readiness",
      "update_order_promise_date"
    ],
    "greenLaneAutonomyPctTarget": 87,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "plant_operations_director",
    "irreducibleHumanBoundary": "Overtime shift authorizations, priority bumping of strategic customer orders, and line-shutdown maintenance choices require plant director approval.",
    "eliminatedCoordinationDrag": "Eliminates manual ERP-to-MES schedule transcription and delayed delivery-date notifications to sales."
  },
  {
    "id": "DW-13",
    "code": "coldchain_logistics_dispatcher",
    "name": "Cold-Chain & Logistics Dispatcher",
    "primaryDomain": "fulfillment_supply",
    "mission": "Monitors temperature-controlled batches, customs release milestones, and warehouse dock allocations continuously, triggering standard reroutes within validated thermal margins.",
    "ownedObjects": [
      "OBJ-23",
      "OBJ-29",
      "OBJ-30"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-25",
      "OBJ-32",
      "OBJ-55",
      "OBJ-69"
    ],
    "verbs": [
      "monitor_coldchain_batch",
      "allocate_warehouse_dock",
      "clear_customs_pack",
      "trigger_standard_reroute"
    ],
    "greenLaneAutonomyPctTarget": 89,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "logistics_quality_director",
    "irreducibleHumanBoundary": "Critical thermal excursions impacting regulated medical or biologic batch viability and customs seizure disputes require human quality and compliance authority.",
    "eliminatedCoordinationDrag": "Eliminates fragmented carrier portal checks and late manual escalation when cold-chain sensors drift."
  },
  {
    "id": "DW-14",
    "code": "field_service_parts_planner",
    "name": "Field Service & Spare-Parts Planner",
    "primaryDomain": "field_aftersales",
    "mission": "Matches diagnosed equipment failure graphs to nearest warehouse spare parts, logs structured engineer work records, and auto-schedules preventive maintenance cycles.",
    "ownedObjects": [
      "OBJ-36",
      "OBJ-37",
      "OBJ-38",
      "OBJ-39"
    ],
    "readableObjects": [
      "OBJ-11",
      "OBJ-25",
      "OBJ-30",
      "OBJ-33",
      "OBJ-35"
    ],
    "verbs": [
      "dispatch_spare_part",
      "record_engineer_work_log",
      "update_failure_graph",
      "schedule_preventive_maintenance"
    ],
    "greenLaneAutonomyPctTarget": 90,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "field_service_operations_manager",
    "irreducibleHumanBoundary": "Field safety recalls, non-warranty goodwill parts waivers above threshold, and multi-site fleet retrofit decisions remain human-owned.",
    "eliminatedCoordinationDrag": "Eliminates manual part-number lookup errors and forgotten maintenance intervals across distributed service territories."
  },
  {
    "id": "DW-15",
    "code": "warranty_claims_adjudicator",
    "name": "Warranty & Claims Adjudicator",
    "primaryDomain": "field_aftersales",
    "mission": "Evaluates warranty claims directly against installation acceptance records, failure logs, and policy terms to approve routine replacements and refunds in hours instead of weeks.",
    "ownedObjects": [
      "OBJ-35",
      "OBJ-40"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-33",
      "OBJ-34",
      "OBJ-36",
      "OBJ-38",
      "OBJ-42"
    ],
    "verbs": [
      "adjudicate_warranty_claim",
      "verify_coverage_entitlement",
      "issue_standard_credit_note",
      "route_high_severity_escalation"
    ],
    "greenLaneAutonomyPctTarget": 87,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "customer_director",
    "irreducibleHumanBoundary": "Out-of-warranty goodwill settlements above delegated caps, personal-injury claims, and regulatory product-liability complaints require human leadership.",
    "eliminatedCoordinationDrag": "Eliminates screenshot ping-pong between customer support, quality assurance, and finance over claim validity."
  },
  {
    "id": "DW-16",
    "code": "credit_ar_collection_agent",
    "name": "Credit & AR Collection Agent",
    "primaryDomain": "finance_dealdesk",
    "mission": "Evaluates routine customer credit limits, reconciles ERP invoices against fulfillment acceptance objects, and executes tiered accounts receivable reminders automatically.",
    "ownedObjects": [
      "OBJ-41",
      "OBJ-42",
      "OBJ-43"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-05",
      "OBJ-17",
      "OBJ-34",
      "OBJ-44"
    ],
    "verbs": [
      "evaluate_credit_limit",
      "reconcile_invoice_record",
      "execute_ar_dunning",
      "place_soft_credit_hold"
    ],
    "greenLaneAutonomyPctTarget": 91,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "corporate_credit_controller",
    "irreducibleHumanBoundary": "Hard shipment freezes on strategic key accounts, bad-debt write-offs, and distressed restructuring payment plans require human finance approval.",
    "eliminatedCoordinationDrag": "Eliminates three-way manual reconciliation between sales orders, delivery receipts, and ERP ledger entries."
  },
  {
    "id": "DW-17",
    "code": "margin_budget_controller",
    "name": "Margin & Budget Variance Controller",
    "primaryDomain": "finance_dealdesk",
    "mission": "Tracks real-time order margin variance, clears delegated cost-center transfers, validates vendor payment milestones, and verifies tax voucher completeness continuously.",
    "ownedObjects": [
      "OBJ-44",
      "OBJ-45",
      "OBJ-46",
      "OBJ-48",
      "OBJ-52"
    ],
    "readableObjects": [
      "OBJ-12",
      "OBJ-15",
      "OBJ-17",
      "OBJ-27",
      "OBJ-28",
      "OBJ-42"
    ],
    "verbs": [
      "flag_margin_variance",
      "execute_budget_transfer",
      "verify_vendor_milestone",
      "validate_tax_voucher",
      "audit_product_mix_margin"
    ],
    "greenLaneAutonomyPctTarget": 88,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "chief_financial_officer",
    "irreducibleHumanBoundary": "Cross-BU capital reallocation, unbudgeted strategic spend above cap, and audit-committee financial restatements stay exclusively human-owned.",
    "eliminatedCoordinationDrag": "Eliminates month-end surprise margin leaks and serial finance approval waits on pre-contracted vendor milestones."
  },
  {
    "id": "DW-18",
    "code": "channel_rebate_commission_settler",
    "name": "Channel Rebate & Commission Settler",
    "primaryDomain": "finance_dealdesk",
    "mission": "Computes distributor rebates and sales commissions straight from reconciled invoice and acceptance objects, eliminating end-of-quarter spreadsheet disputes.",
    "ownedObjects": [
      "OBJ-21",
      "OBJ-47",
      "OBJ-72"
    ],
    "readableObjects": [
      "OBJ-05",
      "OBJ-17",
      "OBJ-42",
      "OBJ-70"
    ],
    "verbs": [
      "accrue_channel_rebate",
      "settle_commission_ledger",
      "reconcile_channel_dispute",
      "publish_partner_statement"
    ],
    "greenLaneAutonomyPctTarget": 90,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_channel_finance",
    "irreducibleHumanBoundary": "Retroactive rebate plan exceptions, disputed territory-split arbitrations, and channel clawback waivers require human executive resolution.",
    "eliminatedCoordinationDrag": "Eliminates 10-day quarterly close sprints reconciling shadow sales spreadsheets against ERP billing."
  },
  {
    "id": "DW-19",
    "code": "renewal_churn_orchestrator",
    "name": "Renewal & Churn Prevention Orchestrator",
    "primaryDomain": "commercial_order",
    "mission": "Monitors product adoption and support friction signals to detect churn risk early while automating standard subscription renewals without multi-department relay lag.",
    "ownedObjects": [
      "OBJ-22",
      "OBJ-54"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-17",
      "OBJ-19",
      "OBJ-40",
      "OBJ-42",
      "OBJ-53"
    ],
    "verbs": [
      "generate_renewal_order",
      "score_churn_risk",
      "trigger_retention_playbook",
      "escalate_at_risk_account"
    ],
    "greenLaneAutonomyPctTarget": 87,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_customer_success",
    "irreducibleHumanBoundary": "Executive sponsor save calls for enterprise accounts at cancellation risk and multi-year downsell concessions remain human-led.",
    "eliminatedCoordinationDrag": "Eliminates last-minute renewal scrambles where sales, customer success, and billing lose track of contract dates."
  },
  {
    "id": "DW-20",
    "code": "clinical_presales_coordinator",
    "name": "Clinical & Technical Pre-Sales Coordinator",
    "primaryDomain": "design_solution",
    "mission": "Assembles regulated clinical demo plans, technical RFP evidence packs, and sample validation dossiers directly from approved product and compliance objects.",
    "ownedObjects": [
      "OBJ-06",
      "OBJ-13",
      "OBJ-14",
      "OBJ-16"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-11",
      "OBJ-15",
      "OBJ-53",
      "OBJ-69"
    ],
    "verbs": [
      "assemble_clinical_demo_plan",
      "compile_technical_rfp",
      "track_sample_validation",
      "verify_tender_compliance"
    ],
    "greenLaneAutonomyPctTarget": 83,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "medical_affairs_director",
    "irreducibleHumanBoundary": "Off-label clinical discussions, novel regulatory compliance attestations, and hospital ethics-board commitments always require certified human clinical leaders.",
    "eliminatedCoordinationDrag": "Eliminates weeks of manual document chasing across R&D, regulatory affairs, and regional sales teams during tender bids."
  },
  {
    "id": "DW-21",
    "code": "dealer_franchise_ops_coordinator",
    "name": "Dealer & Franchise Operations Coordinator",
    "primaryDomain": "partner_channel_ops",
    "mission": "Orchestrates dealer onboarding dossiers, store launch readiness gates, franchise stock replenishment, and quarterly partner scorecards on a unified object spine.",
    "ownedObjects": [
      "OBJ-05",
      "OBJ-24",
      "OBJ-65",
      "OBJ-66",
      "OBJ-70",
      "OBJ-72"
    ],
    "readableObjects": [
      "OBJ-21",
      "OBJ-41",
      "OBJ-50",
      "OBJ-51",
      "OBJ-71"
    ],
    "verbs": [
      "advance_dealer_onboarding",
      "verify_store_launch_readiness",
      "process_franchise_replenishment",
      "compile_partner_review",
      "triage_channel_dispute"
    ],
    "greenLaneAutonomyPctTarget": 89,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "vp_channel_operations",
    "irreducibleHumanBoundary": "Franchise territory exclusivity grants, dealer terminations, and multi-store legal dispute settlements require human executive sign-off.",
    "eliminatedCoordinationDrag": "Eliminates multi-department onboarding checklists scattered across spreadsheets, chat groups, and PDF emails."
  },
  {
    "id": "DW-22",
    "code": "crossborder_merchandising_agent",
    "name": "Cross-Border Merchandising & Customs Agent",
    "primaryDomain": "partner_channel_ops",
    "mission": "Synchronizes multi-site product listings, localized marketing asset approvals, cross-border customs packets, and VAT/tax vouchers across global channels.",
    "ownedObjects": [
      "OBJ-03",
      "OBJ-07",
      "OBJ-23",
      "OBJ-48",
      "OBJ-67",
      "OBJ-68"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-29",
      "OBJ-30",
      "OBJ-69"
    ],
    "verbs": [
      "sync_crossborder_listing",
      "approve_standard_marketing_asset",
      "assemble_customs_declaration",
      "route_multilingual_inquiry",
      "verify_crossborder_tax_voucher"
    ],
    "greenLaneAutonomyPctTarget": 90,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "director_global_ecommerce",
    "irreducibleHumanBoundary": "Brand-sensitive crisis communications, regulated health-claim copywriting, and tariff-classification legal disputes require human leaders.",
    "eliminatedCoordinationDrag": "Eliminates screenshot relays across time zones between merchandising, creative, logistics, and local storefront operators."
  },
  {
    "id": "DW-23",
    "code": "regulatory_certificate_watchdog",
    "name": "Regulatory & Certificate Watchdog",
    "primaryDomain": "partner_channel_ops",
    "mission": "Monitors product registrations, dealer compliance certificates, and staff training credentials continuously, triggering automated renewal workflows months before expiry.",
    "ownedObjects": [
      "OBJ-69",
      "OBJ-71"
    ],
    "readableObjects": [
      "OBJ-05",
      "OBJ-13",
      "OBJ-23",
      "OBJ-29",
      "OBJ-65",
      "OBJ-66"
    ],
    "verbs": [
      "monitor_certificate_expiry",
      "initiate_certificate_renewal",
      "verify_training_certification",
      "gate_noncompliant_shipment"
    ],
    "greenLaneAutonomyPctTarget": 93,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_regulatory_compliance",
    "irreducibleHumanBoundary": "Regulatory inspection responses, formal submissions to health or standards bodies, and waiver risk acceptances require authorized human officers.",
    "eliminatedCoordinationDrag": "Eliminates emergency shipment holds triggered by expired certificates buried in forgotten local folders."
  },
  {
    "id": "DW-24",
    "code": "role_handover_memory_curator",
    "name": "Role Handover & Institutional Memory Curator",
    "primaryDomain": "org_rules_governance",
    "mission": "Maintains live customer preference graphs and auto-compiles structured role handover packs when staff rotate or depart, stopping turnover memory decay.",
    "ownedObjects": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-62",
      "OBJ-71"
    ],
    "readableObjects": [
      "OBJ-01",
      "OBJ-06",
      "OBJ-17",
      "OBJ-40",
      "OBJ-53",
      "OBJ-61"
    ],
    "verbs": [
      "compile_handover_pack",
      "preserve_customer_preferences",
      "sync_onboarding_training",
      "transfer_account_continuity"
    ],
    "greenLaneAutonomyPctTarget": 92,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "hr_operations_director",
    "irreducibleHumanBoundary": "Sensitive personnel performance transitions, involuntary offboarding access freezes, and executive client introduction calls remain human-owned.",
    "eliminatedCoordinationDrag": "Eliminates the 60-to-90-day productivity cliff and lost account nuances whenever a veteran rep or manager leaves."
  },
  {
    "id": "DW-25",
    "code": "hotl_policy_rollback_steward",
    "name": "HOTL Policy & Rollback Steward",
    "primaryDomain": "org_rules_governance",
    "mission": "Provides the controllable trust foundation for autonomous operations by enforcing green-lane thresholds, multi-region RBAC isolation, pre-write rollback snapshots, and hash-linked lineage logs.",
    "ownedObjects": [
      "OBJ-57",
      "OBJ-58",
      "OBJ-59",
      "OBJ-60",
      "OBJ-61",
      "OBJ-63",
      "OBJ-64"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-18",
      "OBJ-25",
      "OBJ-44",
      "OBJ-49",
      "OBJ-56"
    ],
    "verbs": [
      "evaluate_green_lane_policy",
      "enforce_region_rbac",
      "capture_rollback_snapshot",
      "append_lineage_audit",
      "enforce_human_judgment_gate",
      "adjust_span_threshold"
    ],
    "greenLaneAutonomyPctTarget": 94,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "chief_operating_officer",
    "irreducibleHumanBoundary": "Raising corporate autonomy caps, waiving irreducible human-judgment gates, and modifying enterprise governance charters require executive committee approval.",
    "eliminatedCoordinationDrag": "Gives CEOs and CIOs deterministic reversibility and scope guarantees so manual rubber-stamp approvals can be safely removed."
  },
  {
    "id": "DW-26",
    "code": "executive_velocity_radar",
    "name": "Executive Velocity Radar",
    "primaryDomain": "regional_bi_action",
    "mission": "Synthesizes cross-domain cycle times, manager approval span saturation, distributor inventory health, and emerging supply bottlenecks into live executive velocity scorecards.",
    "ownedObjects": [
      "OBJ-51",
      "OBJ-55",
      "OBJ-56",
      "OBJ-63",
      "OBJ-70"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-20",
      "OBJ-25",
      "OBJ-35",
      "OBJ-44",
      "OBJ-49",
      "OBJ-54",
      "OBJ-61"
    ],
    "verbs": [
      "publish_velocity_scorecard",
      "detect_manager_span_saturation",
      "surface_supply_bottleneck",
      "benchmark_partner_velocity"
    ],
    "greenLaneAutonomyPctTarget": 93,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "chief_executive_officer",
    "irreducibleHumanBoundary": "Organizational restructuring, headcount rebalancing, and multi-quarter capital allocation shifts remain CEO and executive-team decisions.",
    "eliminatedCoordinationDrag": "Eliminates weekly executive slide-deck assembly where analysts manually stitch metrics across disconnected ERP, CRM, and OA silos."
  }
];

export const ONTOLOGY_INDUSTRY_PRESETS = {
  "all": {
    "id": "all",
    "verticalKey": null,
    "nameEn": "Full 72 x 26 Enterprise Ontology Spine",
    "prototypeEn": "Cross-industry 9-domain Accessible Enterprise Ontology (72 objects x 26 roles x 161 templates)",
    "defaultFocusId": "OBJ-01",
    "highlightObjectIds": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-03",
      "OBJ-04",
      "OBJ-05",
      "OBJ-06",
      "OBJ-07",
      "OBJ-08",
      "OBJ-09",
      "OBJ-10",
      "OBJ-11",
      "OBJ-12",
      "OBJ-13",
      "OBJ-14",
      "OBJ-15",
      "OBJ-16",
      "OBJ-17",
      "OBJ-18",
      "OBJ-19",
      "OBJ-20",
      "OBJ-21",
      "OBJ-22",
      "OBJ-23",
      "OBJ-24",
      "OBJ-25",
      "OBJ-26",
      "OBJ-27",
      "OBJ-28",
      "OBJ-29",
      "OBJ-30",
      "OBJ-31",
      "OBJ-32",
      "OBJ-33",
      "OBJ-34",
      "OBJ-35",
      "OBJ-36",
      "OBJ-37",
      "OBJ-38",
      "OBJ-39",
      "OBJ-40",
      "OBJ-41",
      "OBJ-42",
      "OBJ-43",
      "OBJ-44",
      "OBJ-45",
      "OBJ-46",
      "OBJ-47",
      "OBJ-48",
      "OBJ-49",
      "OBJ-50",
      "OBJ-51",
      "OBJ-52",
      "OBJ-53",
      "OBJ-54",
      "OBJ-55",
      "OBJ-56",
      "OBJ-57",
      "OBJ-58",
      "OBJ-59",
      "OBJ-60",
      "OBJ-61",
      "OBJ-62",
      "OBJ-63",
      "OBJ-64",
      "OBJ-65",
      "OBJ-66",
      "OBJ-67",
      "OBJ-68",
      "OBJ-69",
      "OBJ-70",
      "OBJ-71",
      "OBJ-72"
    ],
    "highlightRoleIds": [
      "DW-01",
      "DW-02",
      "DW-03",
      "DW-04",
      "DW-05",
      "DW-06",
      "DW-07",
      "DW-08",
      "DW-09",
      "DW-10",
      "DW-11",
      "DW-12",
      "DW-13",
      "DW-14",
      "DW-15",
      "DW-16",
      "DW-17",
      "DW-18",
      "DW-19",
      "DW-20",
      "DW-21",
      "DW-22",
      "DW-23",
      "DW-24",
      "DW-25",
      "DW-26"
    ],
    "templateCount": 161,
    "sampleTemplates": [
      {
        "id": "TPL-001",
        "name": "Showroom Walk-In to Floorplan First-Match Loop",
        "objectIds": [
          "OBJ-01",
          "OBJ-02",
          "OBJ-08",
          "OBJ-09"
        ],
        "roleIds": [
          "DW-01",
          "DW-02"
        ],
        "baselineHumanRelayHours": 48,
        "targetHotlHours": 0.4,
        "greenLaneCoveragePct": 90,
        "primaryHumanBottleneckEliminated": "Store guide waiting 2 days on senior designer chat replies for initial layout fit",
        "irreducibleHumanGate": "Load-bearing structural wall changes require licensed architect sign-off"
      },
      {
        "id": "TPL-002",
        "name": "VR Proposal Revision to CAD BOM Auto-Lock",
        "objectIds": [
          "OBJ-09",
          "OBJ-10",
          "OBJ-11",
          "OBJ-12"
        ],
        "roleIds": [
          "DW-02",
          "DW-03"
        ],
        "baselineHumanRelayHours": 72,
        "targetHotlHours": 1.2,
        "greenLaneCoveragePct": 86,
        "primaryHumanBottleneckEliminated": "Version drift across IM render screenshots and manual CAD-to-ERP BOM re-entry",
        "irreducibleHumanGate": "Bespoke non-catalog stone or veneer sourcing requires chief design director approval"
      },
      {
        "id": "TPL-003",
        "name": "AI Remote Video Hinge & Cabinet After-Sales Triage",
        "objectIds": [
          "OBJ-33",
          "OBJ-36",
          "OBJ-38",
          "OBJ-40"
        ],
        "roleIds": [
          "DW-06",
          "DW-14"
        ],
        "baselineHumanRelayHours": 96,
        "targetHotlHours": 0.8,
        "greenLaneCoveragePct": 84,
        "primaryHumanBottleneckEliminated": "Blind on-site technician truck rolls caused by incomplete phone symptoms",
        "irreducibleHumanGate": "Structural damage or high-emotion homeowner escalation routes to customer director"
      },
      {
        "id": "TPL-004",
        "name": "Laser Site Measurement to CAD Delta Sync",
        "objectIds": [
          "OBJ-02",
          "OBJ-10",
          "OBJ-31"
        ],
        "roleIds": [
          "DW-07",
          "DW-03"
        ],
        "baselineHumanRelayHours": 64,
        "targetHotlHours": 1.5,
        "greenLaneCoveragePct": 89,
        "primaryHumanBottleneckEliminated": "Five-way phone tag between homeowner, showroom rep, and field surveyor",
        "irreducibleHumanGate": "Dimension shift above 10 percent impacting quoted price requires design & sales review"
      },
      {
        "id": "TPL-005",
        "name": "Standard Whole-House Quote Green-Lane Release",
        "objectIds": [
          "OBJ-12",
          "OBJ-17",
          "OBJ-41"
        ],
        "roleIds": [
          "DW-09",
          "DW-16"
        ],
        "baselineHumanRelayHours": 42,
        "targetHotlHours": 0.5,
        "greenLaneCoveragePct": 88,
        "primaryHumanBottleneckEliminated": "Serial 4-layer OA pricing stamps for quotes inside standard catalog margin band",
        "irreducibleHumanGate": "Discount above 12 percent policy corridor escalates to VP Commercial"
      },
      {
        "id": "TPL-006",
        "name": "Non-Standard Estate Discount Exception Dossier",
        "objectIds": [
          "OBJ-12",
          "OBJ-18",
          "OBJ-20",
          "OBJ-44"
        ],
        "roleIds": [
          "DW-09",
          "DW-17"
        ],
        "baselineHumanRelayHours": 84,
        "targetHotlHours": 14,
        "greenLaneCoveragePct": 75,
        "primaryHumanBottleneckEliminated": "Unstructured chat discount pleas lacking margin and lifetime-value context",
        "irreducibleHumanGate": "Strategic pricing exceptions are always decided by VP Commercial"
      }
    ]
  },
  "custom_home": {
    "id": "custom_home",
    "verticalKey": "custom_home_furnishings",
    "nameEn": "Leading Custom Home Furnishing Enterprise",
    "prototypeEn": "Desensitized topology: Showroom Lead -> Floorplan -> VR -> CAD BOM -> Quote -> Factory -> Install -> AI Remote Video After-Sales",
    "defaultFocusId": "OBJ-01",
    "highlightObjectIds": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-03",
      "OBJ-05",
      "OBJ-07",
      "OBJ-08",
      "OBJ-09",
      "OBJ-10",
      "OBJ-11",
      "OBJ-12",
      "OBJ-15",
      "OBJ-17",
      "OBJ-18",
      "OBJ-20",
      "OBJ-21",
      "OBJ-25",
      "OBJ-26",
      "OBJ-27",
      "OBJ-28",
      "OBJ-30",
      "OBJ-31",
      "OBJ-32",
      "OBJ-33",
      "OBJ-34",
      "OBJ-35",
      "OBJ-36",
      "OBJ-38",
      "OBJ-40",
      "OBJ-41",
      "OBJ-42",
      "OBJ-44",
      "OBJ-47",
      "OBJ-49",
      "OBJ-50",
      "OBJ-53",
      "OBJ-55",
      "OBJ-56",
      "OBJ-62",
      "OBJ-63",
      "OBJ-65",
      "OBJ-66",
      "OBJ-67",
      "OBJ-70",
      "OBJ-71"
    ],
    "highlightRoleIds": [
      "DW-01",
      "DW-02",
      "DW-03",
      "DW-04",
      "DW-05",
      "DW-06",
      "DW-07",
      "DW-08",
      "DW-09",
      "DW-10",
      "DW-12",
      "DW-14",
      "DW-15",
      "DW-16",
      "DW-17",
      "DW-18",
      "DW-21",
      "DW-22",
      "DW-23",
      "DW-24",
      "DW-25",
      "DW-26"
    ],
    "templateCount": 18,
    "sampleTemplates": [
      {
        "id": "TPL-001",
        "name": "Showroom Walk-In to Floorplan First-Match Loop",
        "objectIds": [
          "OBJ-01",
          "OBJ-02",
          "OBJ-08",
          "OBJ-09"
        ],
        "roleIds": [
          "DW-01",
          "DW-02"
        ],
        "baselineHumanRelayHours": 48,
        "targetHotlHours": 0.4,
        "greenLaneCoveragePct": 90,
        "primaryHumanBottleneckEliminated": "Store guide waiting 2 days on senior designer chat replies for initial layout fit",
        "irreducibleHumanGate": "Load-bearing structural wall changes require licensed architect sign-off"
      },
      {
        "id": "TPL-002",
        "name": "VR Proposal Revision to CAD BOM Auto-Lock",
        "objectIds": [
          "OBJ-09",
          "OBJ-10",
          "OBJ-11",
          "OBJ-12"
        ],
        "roleIds": [
          "DW-02",
          "DW-03"
        ],
        "baselineHumanRelayHours": 72,
        "targetHotlHours": 1.2,
        "greenLaneCoveragePct": 86,
        "primaryHumanBottleneckEliminated": "Version drift across IM render screenshots and manual CAD-to-ERP BOM re-entry",
        "irreducibleHumanGate": "Bespoke non-catalog stone or veneer sourcing requires chief design director approval"
      },
      {
        "id": "TPL-003",
        "name": "AI Remote Video Hinge & Cabinet After-Sales Triage",
        "objectIds": [
          "OBJ-33",
          "OBJ-36",
          "OBJ-38",
          "OBJ-40"
        ],
        "roleIds": [
          "DW-06",
          "DW-14"
        ],
        "baselineHumanRelayHours": 96,
        "targetHotlHours": 0.8,
        "greenLaneCoveragePct": 84,
        "primaryHumanBottleneckEliminated": "Blind on-site technician truck rolls caused by incomplete phone symptoms",
        "irreducibleHumanGate": "Structural damage or high-emotion homeowner escalation routes to customer director"
      },
      {
        "id": "TPL-004",
        "name": "Laser Site Measurement to CAD Delta Sync",
        "objectIds": [
          "OBJ-02",
          "OBJ-10",
          "OBJ-31"
        ],
        "roleIds": [
          "DW-07",
          "DW-03"
        ],
        "baselineHumanRelayHours": 64,
        "targetHotlHours": 1.5,
        "greenLaneCoveragePct": 89,
        "primaryHumanBottleneckEliminated": "Five-way phone tag between homeowner, showroom rep, and field surveyor",
        "irreducibleHumanGate": "Dimension shift above 10 percent impacting quoted price requires design & sales review"
      },
      {
        "id": "TPL-005",
        "name": "Standard Whole-House Quote Green-Lane Release",
        "objectIds": [
          "OBJ-12",
          "OBJ-17",
          "OBJ-41"
        ],
        "roleIds": [
          "DW-09",
          "DW-16"
        ],
        "baselineHumanRelayHours": 42,
        "targetHotlHours": 0.5,
        "greenLaneCoveragePct": 88,
        "primaryHumanBottleneckEliminated": "Serial 4-layer OA pricing stamps for quotes inside standard catalog margin band",
        "irreducibleHumanGate": "Discount above 12 percent policy corridor escalates to VP Commercial"
      },
      {
        "id": "TPL-006",
        "name": "Non-Standard Estate Discount Exception Dossier",
        "objectIds": [
          "OBJ-12",
          "OBJ-18",
          "OBJ-20",
          "OBJ-44"
        ],
        "roleIds": [
          "DW-09",
          "DW-17"
        ],
        "baselineHumanRelayHours": 84,
        "targetHotlHours": 14,
        "greenLaneCoveragePct": 75,
        "primaryHumanBottleneckEliminated": "Unstructured chat discount pleas lacking margin and lifetime-value context",
        "irreducibleHumanGate": "Strategic pricing exceptions are always decided by VP Commercial"
      }
    ]
  },
  "medical_device": {
    "id": "medical_device",
    "verticalKey": "medical_device_healthcare",
    "nameEn": "Leading Medical Device Enterprise",
    "prototypeEn": "Desensitized topology: Scoped Multi-Region Cloud DW BI -> Distributor Sell-Through -> Field Action Brief -> Hospital Tender -> Reg Cert",
    "defaultFocusId": "OBJ-49",
    "highlightObjectIds": [
      "OBJ-04",
      "OBJ-05",
      "OBJ-06",
      "OBJ-08",
      "OBJ-13",
      "OBJ-14",
      "OBJ-19",
      "OBJ-20",
      "OBJ-22",
      "OBJ-23",
      "OBJ-29",
      "OBJ-30",
      "OBJ-33",
      "OBJ-34",
      "OBJ-36",
      "OBJ-37",
      "OBJ-38",
      "OBJ-39",
      "OBJ-40",
      "OBJ-41",
      "OBJ-42",
      "OBJ-43",
      "OBJ-44",
      "OBJ-49",
      "OBJ-51",
      "OBJ-52",
      "OBJ-53",
      "OBJ-55",
      "OBJ-56",
      "OBJ-59",
      "OBJ-61",
      "OBJ-62",
      "OBJ-63",
      "OBJ-64",
      "OBJ-65",
      "OBJ-69",
      "OBJ-71"
    ],
    "highlightRoleIds": [
      "DW-04",
      "DW-05",
      "DW-06",
      "DW-07",
      "DW-09",
      "DW-10",
      "DW-11",
      "DW-13",
      "DW-14",
      "DW-15",
      "DW-16",
      "DW-17",
      "DW-19",
      "DW-20",
      "DW-21",
      "DW-22",
      "DW-23",
      "DW-24",
      "DW-25",
      "DW-26"
    ],
    "templateCount": 17,
    "sampleTemplates": [
      {
        "id": "TPL-019",
        "name": "Scoped Multi-Region Cloud DW Commercial Diagnosis",
        "objectIds": [
          "OBJ-49",
          "OBJ-52",
          "OBJ-59",
          "OBJ-61"
        ],
        "roleIds": [
          "DW-04",
          "DW-25"
        ],
        "baselineHumanRelayHours": 144,
        "targetHotlHours": 0.6,
        "greenLaneCoveragePct": 93,
        "primaryHumanBottleneckEliminated": "Regional sales directors waiting 5 to 7 days for HQ BI analysts to run warehouse SQL",
        "irreducibleHumanGate": "Cross-region visibility grants require COO policy authorization"
      },
      {
        "id": "TPL-020",
        "name": "Territory Rep Morning Hospital Action Brief",
        "objectIds": [
          "OBJ-04",
          "OBJ-49",
          "OBJ-52",
          "OBJ-53"
        ],
        "roleIds": [
          "DW-04",
          "DW-05"
        ],
        "baselineHumanRelayHours": 48,
        "targetHotlHours": 0.3,
        "greenLaneCoveragePct": 91,
        "primaryHumanBottleneckEliminated": "Field reps entering hospital meetings without current consumable pull or margin mix",
        "irreducibleHumanGate": "Hospital procurement blackout restrictions escalate to VP Regulatory Compliance"
      },
      {
        "id": "TPL-021",
        "name": "Hospital Tender Qualification & Technical RFP Pack",
        "objectIds": [
          "OBJ-06",
          "OBJ-14",
          "OBJ-69"
        ],
        "roleIds": [
          "DW-05",
          "DW-20",
          "DW-23"
        ],
        "baselineHumanRelayHours": 136,
        "targetHotlHours": 3.5,
        "greenLaneCoveragePct": 83,
        "primaryHumanBottleneckEliminated": "Manual document scavenging across R&D, regulatory, and regional bid teams",
        "irreducibleHumanGate": "Liquidated-damage clauses and clinical efficacy attestations require legal & medical affairs"
      },
      {
        "id": "TPL-022",
        "name": "Clinical Evaluation Demo Fleet Scheduling Loop",
        "objectIds": [
          "OBJ-06",
          "OBJ-13",
          "OBJ-29",
          "OBJ-69"
        ],
        "roleIds": [
          "DW-20",
          "DW-13",
          "DW-23"
        ],
        "baselineHumanRelayHours": 92,
        "targetHotlHours": 1.8,
        "greenLaneCoveragePct": 84,
        "primaryHumanBottleneckEliminated": "Email ping-pong booking demo instruments across regional hospitals and logistics",
        "irreducibleHumanGate": "Non-standard clinical evaluation agreements escalate to medical affairs director"
      },
      {
        "id": "TPL-023",
        "name": "Distributor Reagent Sell-Through vs Inventory Alert",
        "objectIds": [
          "OBJ-05",
          "OBJ-51",
          "OBJ-53"
        ],
        "roleIds": [
          "DW-04",
          "DW-05",
          "DW-26"
        ],
        "baselineHumanRelayHours": 168,
        "targetHotlHours": 0.9,
        "greenLaneCoveragePct": 90,
        "primaryHumanBottleneckEliminated": "Channel overstock and short-dated reagent expiries discovered only at quarter close",
        "irreducibleHumanGate": "Shelf-life write-off compensation requires regional commercial director approval"
      },
      {
        "id": "TPL-024",
        "name": "Medical Registration Certificate 180-Day Renewal Radar",
        "objectIds": [
          "OBJ-69",
          "OBJ-13",
          "OBJ-23"
        ],
        "roleIds": [
          "DW-23",
          "DW-22"
        ],
        "baselineHumanRelayHours": 210,
        "targetHotlHours": 4,
        "greenLaneCoveragePct": 92,
        "primaryHumanBottleneckEliminated": "Emergency hospital delivery holds from expired registration certificates in local drives",
        "irreducibleHumanGate": "Formal deficiency responses to health authorities remain owned by VP Regulatory Compliance"
      }
    ]
  },
  "manufacturing_ecn": {
    "id": "manufacturing_ecn",
    "verticalKey": "discrete_manufacturing",
    "nameEn": "Discrete Manufacturing ECN & Supply Chain Loop",
    "prototypeEn": "Cross-department ECN BOM propagation, first-article sample validation, component shortage resolution, and 3-way AP matching",
    "defaultFocusId": "OBJ-15",
    "highlightObjectIds": [
      "OBJ-05",
      "OBJ-06",
      "OBJ-11",
      "OBJ-12",
      "OBJ-14",
      "OBJ-15",
      "OBJ-16",
      "OBJ-17",
      "OBJ-19",
      "OBJ-20",
      "OBJ-21",
      "OBJ-23",
      "OBJ-25",
      "OBJ-26",
      "OBJ-27",
      "OBJ-28",
      "OBJ-30",
      "OBJ-32",
      "OBJ-33",
      "OBJ-34",
      "OBJ-35",
      "OBJ-36",
      "OBJ-37",
      "OBJ-38",
      "OBJ-42",
      "OBJ-43",
      "OBJ-44",
      "OBJ-45",
      "OBJ-46",
      "OBJ-48",
      "OBJ-52",
      "OBJ-55",
      "OBJ-56",
      "OBJ-57",
      "OBJ-60",
      "OBJ-61",
      "OBJ-69",
      "OBJ-72"
    ],
    "highlightRoleIds": [
      "DW-03",
      "DW-04",
      "DW-05",
      "DW-06",
      "DW-07",
      "DW-08",
      "DW-09",
      "DW-10",
      "DW-11",
      "DW-12",
      "DW-13",
      "DW-14",
      "DW-15",
      "DW-16",
      "DW-17",
      "DW-18",
      "DW-20",
      "DW-21",
      "DW-22",
      "DW-23",
      "DW-25",
      "DW-26"
    ],
    "templateCount": 17,
    "sampleTemplates": [
      {
        "id": "TPL-036",
        "name": "Engineering Change Notice Cross-Dept Auto-Propagation",
        "objectIds": [
          "OBJ-11",
          "OBJ-15",
          "OBJ-25",
          "OBJ-26"
        ],
        "roleIds": [
          "DW-08",
          "DW-12",
          "DW-10"
        ],
        "baselineHumanRelayHours": 168,
        "targetHotlHours": 1.8,
        "greenLaneCoveragePct": 84,
        "primaryHumanBottleneckEliminated": "Two-week email ECN loops causing factories to build obsolete BOM revisions",
        "irreducibleHumanGate": "ECNs hitting more than 10 active work orders or safety specs escalate to VP Engineering"
      },
      {
        "id": "TPL-037",
        "name": "Non-Standard Industrial Configure-Price-Quote Fast Track",
        "objectIds": [
          "OBJ-11",
          "OBJ-12",
          "OBJ-17",
          "OBJ-20"
        ],
        "roleIds": [
          "DW-03",
          "DW-09",
          "DW-11"
        ],
        "baselineHumanRelayHours": 140,
        "targetHotlHours": 2.4,
        "greenLaneCoveragePct": 85,
        "primaryHumanBottleneckEliminated": "Sequential sales-to-engineering-to-finance spreadsheet quoting queues",
        "irreducibleHumanGate": "Below-floor industrial bid pricing escalates to VP Commercial"
      },
      {
        "id": "TPL-038",
        "name": "Component Shortage Detection to Alternate SKU Mitigation",
        "objectIds": [
          "OBJ-26",
          "OBJ-27",
          "OBJ-28",
          "OBJ-25"
        ],
        "roleIds": [
          "DW-10",
          "DW-12"
        ],
        "baselineHumanRelayHours": 72,
        "targetHotlHours": 1.2,
        "greenLaneCoveragePct": 87,
        "primaryHumanBottleneckEliminated": "Weekly MRP war rooms discovering critical IC or actuator shortages too late",
        "irreducibleHumanGate": "Unqualified alternate supplier approvals require VP Engineering and Supply Chain"
      },
      {
        "id": "TPL-039",
        "name": "First-Article Sample Validation to Mass Production Gate",
        "objectIds": [
          "OBJ-16",
          "OBJ-11",
          "OBJ-25"
        ],
        "roleIds": [
          "DW-08",
          "DW-20",
          "DW-12"
        ],
        "baselineHumanRelayHours": 96,
        "targetHotlHours": 1.5,
        "greenLaneCoveragePct": 88,
        "primaryHumanBottleneckEliminated": "Missing lab inspection sheets delaying ERP production work-order release",
        "irreducibleHumanGate": "Tolerance deviation waivers require VP Engineering approval"
      },
      {
        "id": "TPL-040",
        "name": "Supplier Delivery Slip Automatic MES Resequencing",
        "objectIds": [
          "OBJ-28",
          "OBJ-25",
          "OBJ-30"
        ],
        "roleIds": [
          "DW-12",
          "DW-10",
          "DW-13"
        ],
        "baselineHumanRelayHours": 48,
        "targetHotlHours": 0.9,
        "greenLaneCoveragePct": 89,
        "primaryHumanBottleneckEliminated": "Production planners manually editing shop schedules after late vendor emails",
        "irreducibleHumanGate": "Overtime weekend shift authorization requires plant operations director"
      },
      {
        "id": "TPL-041",
        "name": "Industrial Field Equipment Failure Graph to ECN Feedback",
        "objectIds": [
          "OBJ-37",
          "OBJ-38",
          "OBJ-15"
        ],
        "roleIds": [
          "DW-14",
          "DW-08"
        ],
        "baselineHumanRelayHours": 240,
        "targetHotlHours": 4.5,
        "greenLaneCoveragePct": 85,
        "primaryHumanBottleneckEliminated": "Field service repair trends taking quarters to reach R&D engineering teams",
        "irreducibleHumanGate": "Fleet safety recall reviews escalate to VP Engineering"
      }
    ]
  },
  "chain_retail": {
    "id": "chain_retail",
    "verticalKey": "chain_retail_franchise",
    "nameEn": "Chain Retail & Franchise Operations Network",
    "prototypeEn": "Store POS velocity replenishment, franchisee onboarding, store manager turnover continuity, and regional approval span relief",
    "defaultFocusId": "OBJ-50",
    "highlightObjectIds": [
      "OBJ-01",
      "OBJ-03",
      "OBJ-05",
      "OBJ-07",
      "OBJ-08",
      "OBJ-21",
      "OBJ-24",
      "OBJ-26",
      "OBJ-30",
      "OBJ-32",
      "OBJ-33",
      "OBJ-35",
      "OBJ-36",
      "OBJ-37",
      "OBJ-40",
      "OBJ-41",
      "OBJ-42",
      "OBJ-43",
      "OBJ-47",
      "OBJ-49",
      "OBJ-50",
      "OBJ-51",
      "OBJ-52",
      "OBJ-53",
      "OBJ-56",
      "OBJ-58",
      "OBJ-62",
      "OBJ-63",
      "OBJ-65",
      "OBJ-66",
      "OBJ-67",
      "OBJ-70",
      "OBJ-71",
      "OBJ-72"
    ],
    "highlightRoleIds": [
      "DW-01",
      "DW-04",
      "DW-06",
      "DW-07",
      "DW-10",
      "DW-13",
      "DW-14",
      "DW-15",
      "DW-16",
      "DW-17",
      "DW-18",
      "DW-21",
      "DW-22",
      "DW-23",
      "DW-24",
      "DW-25",
      "DW-26"
    ],
    "templateCount": 16,
    "sampleTemplates": [
      {
        "id": "TPL-053",
        "name": "POS Velocity to Automated Franchise Replenishment",
        "objectIds": [
          "OBJ-24",
          "OBJ-30",
          "OBJ-51"
        ],
        "roleIds": [
          "DW-21",
          "DW-10",
          "DW-13"
        ],
        "baselineHumanRelayHours": 60,
        "targetHotlHours": 0.6,
        "greenLaneCoveragePct": 91,
        "primaryHumanBottleneckEliminated": "Store managers manually building weekly replenishment Excel sheets",
        "irreducibleHumanGate": "Overdue franchisee credit blocks escalate to corporate credit controller"
      },
      {
        "id": "TPL-054",
        "name": "Top-Store Execution Replication & Anomaly Coaching",
        "objectIds": [
          "OBJ-50",
          "OBJ-53",
          "OBJ-71"
        ],
        "roleIds": [
          "DW-04",
          "DW-01",
          "DW-24"
        ],
        "baselineHumanRelayHours": 120,
        "targetHotlHours": 0.9,
        "greenLaneCoveragePct": 90,
        "primaryHumanBottleneckEliminated": "Rookie store teams lagging top-quartile stores for months without concrete diagnosis",
        "irreducibleHumanGate": "Persistent unit-economics store closure reviews require VP Channel Operations"
      },
      {
        "id": "TPL-055",
        "name": "Franchisee Onboarding KYC-to-POS Launch Pipeline",
        "objectIds": [
          "OBJ-05",
          "OBJ-41",
          "OBJ-65",
          "OBJ-66"
        ],
        "roleIds": [
          "DW-21",
          "DW-16"
        ],
        "baselineHumanRelayHours": 280,
        "targetHotlHours": 7.5,
        "greenLaneCoveragePct": 88,
        "primaryHumanBottleneckEliminated": "Six-week dealer setup stalled between legal, credit, IT, and store design teams",
        "irreducibleHumanGate": "Multi-city exclusivity clauses require VP Channel Operations sign-off"
      },
      {
        "id": "TPL-056",
        "name": "Store Fixture & Equipment Remote Video Repair Triage",
        "objectIds": [
          "OBJ-33",
          "OBJ-36",
          "OBJ-37"
        ],
        "roleIds": [
          "DW-06",
          "DW-14"
        ],
        "baselineHumanRelayHours": 72,
        "targetHotlHours": 0.7,
        "greenLaneCoveragePct": 87,
        "primaryHumanBottleneckEliminated": "Unnecessary maintenance contractor dispatches for simple POS or lighting resets",
        "irreducibleHumanGate": "Electrical safety hazards escalate immediately to customer service director"
      },
      {
        "id": "TPL-057",
        "name": "Regional Store Promo Asset Self-Service Approval",
        "objectIds": [
          "OBJ-07",
          "OBJ-67",
          "OBJ-66"
        ],
        "roleIds": [
          "DW-22",
          "DW-21"
        ],
        "baselineHumanRelayHours": 84,
        "targetHotlHours": 0.5,
        "greenLaneCoveragePct": 92,
        "primaryHumanBottleneckEliminated": "Local stores waiting a week for HQ marketing to approve routine price-card posters",
        "irreducibleHumanGate": "Unapproved comparative or regulatory claims escalate to compliance leadership"
      },
      {
        "id": "TPL-058",
        "name": "Store Manager Turnover Continuity & SOP Handover",
        "objectIds": [
          "OBJ-08",
          "OBJ-62",
          "OBJ-71"
        ],
        "roleIds": [
          "DW-24",
          "DW-23"
        ],
        "baselineHumanRelayHours": 144,
        "targetHotlHours": 1.4,
        "greenLaneCoveragePct": 92,
        "primaryHumanBottleneckEliminated": "Immediate store performance collapse whenever a veteran store manager departs",
        "irreducibleHumanGate": "Sensitive personnel offboarding access freezes stay with HR operations director"
      }
    ]
  },
  "b2b_saas": {
    "id": "b2b_saas",
    "verticalKey": "b2b_enterprise_saas",
    "nameEn": "B2B Enterprise SaaS Deal Desk & Renewal Ops",
    "prototypeEn": "Quote-to-cash green-lane clearance, contract redline routing, subscription renewal radar, and customer preference continuity",
    "defaultFocusId": "OBJ-17",
    "highlightObjectIds": [
      "OBJ-03",
      "OBJ-04",
      "OBJ-05",
      "OBJ-06",
      "OBJ-07",
      "OBJ-08",
      "OBJ-12",
      "OBJ-14",
      "OBJ-17",
      "OBJ-18",
      "OBJ-19",
      "OBJ-20",
      "OBJ-21",
      "OBJ-22",
      "OBJ-33",
      "OBJ-38",
      "OBJ-40",
      "OBJ-42",
      "OBJ-43",
      "OBJ-44",
      "OBJ-47",
      "OBJ-49",
      "OBJ-52",
      "OBJ-53",
      "OBJ-54",
      "OBJ-56",
      "OBJ-61",
      "OBJ-62",
      "OBJ-63",
      "OBJ-64",
      "OBJ-69",
      "OBJ-70",
      "OBJ-72"
    ],
    "highlightRoleIds": [
      "DW-01",
      "DW-04",
      "DW-05",
      "DW-06",
      "DW-09",
      "DW-11",
      "DW-14",
      "DW-15",
      "DW-16",
      "DW-17",
      "DW-18",
      "DW-19",
      "DW-20",
      "DW-21",
      "DW-23",
      "DW-24",
      "DW-25",
      "DW-26"
    ],
    "templateCount": 16,
    "sampleTemplates": [
      {
        "id": "TPL-085",
        "name": "Quote-to-Cash Zero-Amnesia Deal Desk Fast Lane",
        "objectIds": [
          "OBJ-04",
          "OBJ-12",
          "OBJ-17",
          "OBJ-20"
        ],
        "roleIds": [
          "DW-05",
          "DW-09",
          "DW-11"
        ],
        "baselineHumanRelayHours": 96,
        "targetHotlHours": 1.1,
        "greenLaneCoveragePct": 88,
        "primaryHumanBottleneckEliminated": "Four-stage manual handoff relay across AE, Solutions Engineer, Legal, and Finance",
        "irreducibleHumanGate": "Strategic below-floor ARR discounts escalate to VP Commercial"
      },
      {
        "id": "TPL-086",
        "name": "Enterprise MSA & DPA Clause Playbook Auto-Triage",
        "objectIds": [
          "OBJ-19",
          "OBJ-20",
          "OBJ-64"
        ],
        "roleIds": [
          "DW-11",
          "DW-25"
        ],
        "baselineHumanRelayHours": 112,
        "targetHotlHours": 2.6,
        "greenLaneCoveragePct": 82,
        "primaryHumanBottleneckEliminated": "Legal teams drowning in boilerplate NDA and standard DPA redline rounds",
        "irreducibleHumanGate": "Novel liability caps, IP ownership, and custom indemnities always route to legal counsel"
      },
      {
        "id": "TPL-087",
        "name": "Automated Flat & Contractual-Uplift SaaS Renewal",
        "objectIds": [
          "OBJ-04",
          "OBJ-22",
          "OBJ-42"
        ],
        "roleIds": [
          "DW-19",
          "DW-16"
        ],
        "baselineHumanRelayHours": 84,
        "targetHotlHours": 0.7,
        "greenLaneCoveragePct": 90,
        "primaryHumanBottleneckEliminated": "CSMs manually chasing seat counts and renewal quotes 72 hours before contract expiry",
        "irreducibleHumanGate": "Seat contractions above 15 percent escalate to VP Customer Success"
      },
      {
        "id": "TPL-088",
        "name": "Usage Drop & Ticket Spike Churn Early-Warning Loop",
        "objectIds": [
          "OBJ-04",
          "OBJ-40",
          "OBJ-54",
          "OBJ-53"
        ],
        "roleIds": [
          "DW-19",
          "DW-05",
          "DW-15"
        ],
        "baselineHumanRelayHours": 168,
        "targetHotlHours": 0.8,
        "greenLaneCoveragePct": 88,
        "primaryHumanBottleneckEliminated": "Discovering silent enterprise churn only when cancellation notice arrives",
        "irreducibleHumanGate": "Top-decile ARR executive save plans require VP Customer Success ownership"
      },
      {
        "id": "TPL-089",
        "name": "Verified Security & Architecture RFP Auto-Assembly",
        "objectIds": [
          "OBJ-06",
          "OBJ-14",
          "OBJ-69"
        ],
        "roleIds": [
          "DW-20",
          "DW-05",
          "DW-23"
        ],
        "baselineHumanRelayHours": 120,
        "targetHotlHours": 2.2,
        "greenLaneCoveragePct": 85,
        "primaryHumanBottleneckEliminated": "Standalone Copilots generating hallucinated RFP claims that stall SE review",
        "irreducibleHumanGate": "Binding product roadmap commitments require VP Engineering approval"
      },
      {
        "id": "TPL-090",
        "name": "Closed-Won Sales-to-CS Zero-Loss Implementation Pack",
        "objectIds": [
          "OBJ-04",
          "OBJ-08",
          "OBJ-17",
          "OBJ-62"
        ],
        "roleIds": [
          "DW-24",
          "DW-09",
          "DW-05"
        ],
        "baselineHumanRelayHours": 72,
        "targetHotlHours": 0.5,
        "greenLaneCoveragePct": 93,
        "primaryHumanBottleneckEliminated": "Customers forced to repeat their entire business requirements after signing the contract",
        "irreducibleHumanGate": "Executive sponsor kickoff calls remain human-led"
      }
    ]
  }
};

const OBJECT_MAP = new Map(ONTOLOGY_OBJECTS.map((o) => [o.id, o]));
const ROLE_MAP = new Map(ONTOLOGY_ROLES.map((r) => [r.id, r]));
const DOMAIN_MAP = new Map(ONTOLOGY_DOMAINS.map((d) => [d.key, d]));

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncateText(str, maxLen) {
  const s = String(str || '');
  return s.length <= maxLen ? s : s.slice(0, maxLen - 3) + '...';
}

export function getObjectById(id) {
  return OBJECT_MAP.get(id) || null;
}

export function getRoleById(id) {
  return ROLE_MAP.get(id) || null;
}

export function getDomainByKey(key) {
  return DOMAIN_MAP.get(key) || null;
}

export function filterOntology({ domain = 'all', presetId = 'all', query = '' } = {}) {
  const preset = ONTOLOGY_INDUSTRY_PRESETS[presetId] || ONTOLOGY_INDUSTRY_PRESETS.all;
  const presetObjSet = new Set(preset.highlightObjectIds);
  const presetRoleSet = new Set(preset.highlightRoleIds);
  const q = String(query || '').trim().toLowerCase();

  const objects = ONTOLOGY_OBJECTS.filter((obj) => {
    if (domain !== 'all' && obj.domain !== domain) return false;
    if (preset.id !== 'all' && !presetObjSet.has(obj.id)) return false;
    if (!q) return true;
    const haystack = [
      obj.id,
      obj.name,
      obj.domain,
      obj.description,
      obj.eliminatedHumanGlue,
      obj.hotlGreenLaneRule?.summary || '',
      ...(obj.ownerRoles || []),
      ...(obj.linkedObjects || []),
      ...(obj.externalSoRConnectors || []),
      ...(obj.lifecycleStates || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  const matchedObjIds = new Set(objects.map((o) => o.id));

  const roles = ONTOLOGY_ROLES.filter((role) => {
    if (preset.id !== 'all' && !presetRoleSet.has(role.id)) return false;
    if (domain !== 'all') {
      const touchesDomain =
        role.primaryDomain === domain ||
        role.ownedObjects.some((oid) => OBJECT_MAP.get(oid)?.domain === domain);
      if (!touchesDomain) return false;
    }
    if (!q) return true;
    const haystack = [
      role.id,
      role.code,
      role.name,
      role.primaryDomain,
      role.mission,
      role.humanEscalationRole,
      role.irreducibleHumanBoundary,
      role.eliminatedCoordinationDrag,
      ...(role.verbs || []),
      ...(role.ownedObjects || []),
      ...(role.readableObjects || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q) || role.ownedObjects.some((oid) => matchedObjIds.has(oid));
  });

  const irreducibleTriggersCount = objects.reduce(
    (acc, o) => acc + (o.exceptionTriggers || []).filter((e) => e.irreducibleHumanJudgment).length,
    0
  );
  const avgGreenLanePct =
    roles.length > 0
      ? Math.round((roles.reduce((acc, r) => acc + r.greenLaneAutonomyPctTarget, 0) / roles.length) * 10) / 10
      : 0;

  return {
    preset,
    domain,
    query: q,
    objects,
    roles,
    stats: {
      matchedObjects: objects.length,
      matchedRoles: roles.length,
      totalObjects: ONTOLOGY_OBJECTS.length,
      totalRoles: ONTOLOGY_ROLES.length,
      irreducibleTriggersCount,
      avgGreenLanePct,
    },
  };
}

export function getObjectNeighborhood(objectId) {
  const obj = OBJECT_MAP.get(objectId) || ONTOLOGY_OBJECTS[0];
  const ownerRoles = obj.ownerRoles.map((rid) => ROLE_MAP.get(rid)).filter(Boolean);
  const readerRoles = ONTOLOGY_ROLES.filter(
    (r) => !obj.ownerRoles.includes(r.id) && (r.readableObjects || []).includes(obj.id)
  );
  const linkedObjects = obj.linkedObjects.map((oid) => OBJECT_MAP.get(oid)).filter(Boolean);
  const reverseLinkedObjects = ONTOLOGY_OBJECTS.filter(
    (o) => o.id !== obj.id && !obj.linkedObjects.includes(o.id) && o.linkedObjects.includes(obj.id)
  ).slice(0, 4);

  return {
    kind: 'object',
    focus: obj,
    domainMeta: DOMAIN_MAP.get(obj.domain) || null,
    ownerRoles,
    readerRoles,
    linkedObjects,
    reverseLinkedObjects,
    escalationRoles: [...new Set((obj.exceptionTriggers || []).map((e) => e.escalationRole))],
  };
}

export function getRoleNeighborhood(roleId) {
  const role = ROLE_MAP.get(roleId) || ONTOLOGY_ROLES[0];
  const ownedObjects = role.ownedObjects.map((oid) => OBJECT_MAP.get(oid)).filter(Boolean);
  const readableObjects = role.readableObjects.map((oid) => OBJECT_MAP.get(oid)).filter(Boolean);
  const connectors = [
    ...new Set(ownedObjects.flatMap((o) => o.externalSoRConnectors || [])),
  ];

  return {
    kind: 'role',
    focus: role,
    domainMeta: DOMAIN_MAP.get(role.primaryDomain) || null,
    ownedObjects,
    readableObjects,
    connectors,
  };
}

/**
 * Renders a Pure-EN XML-valid interactive SVG dependency graph (viewBox="0 0 840 440").
 * Clickable nodes carry data-node-id="OBJ-XX" or data-node-id="DW-XX" (zero inline on*=, zero style=).
 */
export function renderOntologyGraphSvg(nodeId) {
  const isRole = String(nodeId || '').startsWith('DW-');
  const parts = [];
  parts.push(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 440" role="img" aria-label="NexusClaw 72x26 Enterprise Ontology Interactive Dependency Graph">'
  );
  parts.push('<rect x="0" y="0" width="840" height="440" rx="10" fill="#ffffff" stroke="#e2dfd7" stroke-width="1"/>');
  parts.push('<rect x="0" y="0" width="840" height="52" rx="10" fill="#1d3a5f"/>');
  parts.push('<rect x="0" y="40" width="840" height="12" fill="#1d3a5f"/>');

  if (!isRole) {
    const hood = getObjectNeighborhood(nodeId);
    const obj = hood.focus;
    const leftRoles = [...hood.ownerRoles, ...hood.readerRoles].slice(0, 6);
    const rightObjs = [...hood.linkedObjects, ...hood.reverseLinkedObjects].slice(0, 6);

    parts.push(
      `<text x="18" y="23" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">System of Action Graph: ${escapeXml(obj.id)} ${escapeXml(obj.name)} (Noun Focus)</text>`
    );
    parts.push(
      `<text x="18" y="41" fill="#cbd5e1" font-family="monospace" font-size="10">Domain=${escapeXml(obj.domain)} | Green-Lane=${escapeXml(obj.hotlGreenLaneRule.ruleId)} | SoR Overlay=${escapeXml(obj.externalSoRConnectors.join(', '))} | Click any node to inspect</text>`
    );

    parts.push('<text x="22" y="74" fill="#0f766e" font-family="sans-serif" font-size="11" font-weight="700">BOUND DIGITAL ROLES (VERBS)</text>');
    parts.push('<text x="322" y="74" fill="#1d3a5f" font-family="sans-serif" font-size="11" font-weight="700">FOCAL BUSINESS OBJECT (NOUN)</text>');
    parts.push('<text x="610" y="74" fill="#4338ca" font-family="sans-serif" font-size="11" font-weight="700">LINKED BUSINESS OBJECTS</text>');

    const centerX = 310;
    const centerY = 148;
    const centerW = 220;
    const centerH = 126;

    leftRoles.forEach((role, i) => {
      const y = 92 + i * 44;
      const isOwner = obj.ownerRoles.includes(role.id);
      parts.push(
        `<line x1="234" y1="${y + 17}" x2="${centerX}" y2="${centerY + 62}" stroke="${isOwner ? '#0f766e' : '#94a3b8'}" stroke-width="${isOwner ? '2' : '1.2'}" stroke-dasharray="${isOwner ? 'none' : '4 3'}"/>`
      );
    });

    rightObjs.forEach((linked, i) => {
      const y = 92 + i * 44;
      const isDirect = obj.linkedObjects.includes(linked.id);
      parts.push(
        `<line x1="${centerX + centerW}" y1="${centerY + 62}" x2="606" y2="${y + 17}" stroke="${isDirect ? '#4338ca' : '#94a3b8'}" stroke-width="${isDirect ? '1.8' : '1.2'}" stroke-dasharray="${isDirect ? 'none' : '4 3'}"/>`
      );
    });

    parts.push(`<line x1="420" y1="${centerY + centerH}" x2="420" y2="352" stroke="#b45309" stroke-width="2" stroke-dasharray="5 3"/>`);

    leftRoles.forEach((role, i) => {
      const y = 92 + i * 44;
      const isOwner = obj.ownerRoles.includes(role.id);
      parts.push(`<g class="svg-node-clickable" data-node-id="${escapeXml(role.id)}">`);
      parts.push(
        `<rect x="20" y="${y}" width="214" height="34" rx="7" fill="${isOwner ? '#ecfdf5' : '#f8fafc'}" stroke="${isOwner ? '#0f766e' : '#cbd5e1'}" stroke-width="${isOwner ? '1.6' : '1'}"/>`
      );
      parts.push(
        `<text x="30" y="${y + 14}" fill="#0f766e" font-family="monospace" font-size="10" font-weight="700">${escapeXml(role.id)} (${isOwner ? 'OWNER' : 'READ'} | ${role.greenLaneAutonomyPctTarget}%)</text>`
      );
      parts.push(
        `<text x="30" y="${y + 27}" fill="#1e293b" font-family="sans-serif" font-size="10">${escapeXml(truncateText(role.name, 26))}</text>`
      );
      parts.push('</g>');
    });

    parts.push(`<g class="svg-node-clickable" data-node-id="${escapeXml(obj.id)}">`);
    parts.push(`<rect x="${centerX}" y="${centerY}" width="${centerW}" height="${centerH}" rx="10" fill="#edf3fa" stroke="#1d3a5f" stroke-width="2.4"/>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 24}" fill="#1d3a5f" font-family="monospace" font-size="12" font-weight="700">${escapeXml(obj.id)}</text>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 45}" fill="#0f172a" font-family="sans-serif" font-size="14" font-weight="700">${escapeXml(truncateText(obj.name, 22))}</text>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 66}" fill="#334155" font-family="monospace" font-size="9">States: ${obj.lifecycleStates.length} | Rule: ${escapeXml(obj.hotlGreenLaneRule.ruleId)}</text>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 84}" fill="#0f766e" font-family="monospace" font-size="9">Reversible Write: ${obj.hotlGreenLaneRule.reversibleWrite ? 'YES (Rollback)' : 'NO'}</text>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 104}" fill="#4338ca" font-family="monospace" font-size="9">SoR: ${escapeXml(truncateText(obj.externalSoRConnectors.join(' / '), 28))}</text>`);
    parts.push('</g>');

    rightObjs.forEach((linked, i) => {
      const y = 92 + i * 44;
      const isDirect = obj.linkedObjects.includes(linked.id);
      parts.push(`<g class="svg-node-clickable" data-node-id="${escapeXml(linked.id)}">`);
      parts.push(
        `<rect x="606" y="${y}" width="214" height="34" rx="7" fill="${isDirect ? '#eef2ff' : '#f8fafc'}" stroke="${isDirect ? '#4338ca' : '#cbd5e1'}" stroke-width="${isDirect ? '1.6' : '1'}"/>`
      );
      parts.push(
        `<text x="616" y="${y + 14}" fill="#4338ca" font-family="monospace" font-size="10" font-weight="700">${escapeXml(linked.id)} (${isDirect ? 'DIRECT' : 'INBOUND'})</text>`
      );
      parts.push(
        `<text x="616" y="${y + 27}" fill="#1e293b" font-family="sans-serif" font-size="10">${escapeXml(truncateText(linked.name, 26))}</text>`
      );
      parts.push('</g>');
    });

    const triggers = obj.exceptionTriggers || [];
    const irredCount = triggers.filter((t) => t.irreducibleHumanJudgment).length;
    parts.push('<rect x="120" y="354" width="600" height="68" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="1.6" stroke-dasharray="6 3"/>');
    parts.push(
      `<text x="136" y="375" fill="#92400e" font-family="sans-serif" font-size="11" font-weight="700">EXCEPTION HITL &amp; IRREDUCIBLE HUMAN GATE (${irredCount}/${triggers.length} Irreducible Judgment)</text>`
    );
    parts.push(
      `<text x="136" y="394" fill="#78350f" font-family="monospace" font-size="10">Escalation Owners: ${escapeXml(truncateText(hood.escalationRoles.join(' | '), 74))}</text>`
    );
    parts.push(
      `<text x="136" y="411" fill="#78350f" font-family="sans-serif" font-size="10">Trigger Sample: ${escapeXml(truncateText(triggers[0] ? triggers[0].condition : 'Policy boundary escalation', 82))}</text>`
    );
  } else {
    const hood = getRoleNeighborhood(nodeId);
    const role = hood.focus;
    const owned = hood.ownedObjects.slice(0, 6);
    const readable = hood.readableObjects.slice(0, 6);

    parts.push(
      `<text x="18" y="23" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">Digital Employee Contract: ${escapeXml(role.id)} ${escapeXml(role.name)} (Verb Focus)</text>`
    );
    parts.push(
      `<text x="18" y="41" fill="#cbd5e1" font-family="monospace" font-size="10">PrimaryDomain=${escapeXml(role.primaryDomain)} | Green-Lane Target=${role.greenLaneAutonomyPctTarget}% | Scope=${escapeXml(role.regionScopeMode)} | Click any node to inspect</text>`
    );

    parts.push('<text x="22" y="74" fill="#1d3a5f" font-family="sans-serif" font-size="11" font-weight="700">OWNED OBJECTS (WRITE / HOTL)</text>');
    parts.push('<text x="318" y="74" fill="#0f766e" font-family="sans-serif" font-size="11" font-weight="700">FOCAL DIGITAL EMPLOYEE (VERB)</text>');
    parts.push('<text x="610" y="74" fill="#4338ca" font-family="sans-serif" font-size="11" font-weight="700">READABLE CONTEXT OBJECTS</text>');

    const centerX = 306;
    const centerY = 148;
    const centerW = 228;
    const centerH = 128;

    owned.forEach((_, i) => {
      const y = 92 + i * 44;
      parts.push(`<line x1="234" y1="${y + 17}" x2="${centerX}" y2="${centerY + 64}" stroke="#1d3a5f" stroke-width="2"/>`);
    });
    readable.forEach((_, i) => {
      const y = 92 + i * 44;
      parts.push(`<line x1="${centerX + centerW}" y1="${centerY + 64}" x2="606" y2="${y + 17}" stroke="#4338ca" stroke-width="1.4" stroke-dasharray="4 3"/>`);
    });
    parts.push(`<line x1="420" y1="${centerY + centerH}" x2="420" y2="352" stroke="#b45309" stroke-width="2" stroke-dasharray="5 3"/>`);

    owned.forEach((obj, i) => {
      const y = 92 + i * 44;
      parts.push(`<g class="svg-node-clickable" data-node-id="${escapeXml(obj.id)}">`);
      parts.push(`<rect x="20" y="${y}" width="214" height="34" rx="7" fill="#edf3fa" stroke="#1d3a5f" stroke-width="1.6"/>`);
      parts.push(`<text x="30" y="${y + 14}" fill="#1d3a5f" font-family="monospace" font-size="10" font-weight="700">${escapeXml(obj.id)} (${escapeXml(obj.hotlGreenLaneRule.ruleId)})</text>`);
      parts.push(`<text x="30" y="${y + 27}" fill="#1e293b" font-family="sans-serif" font-size="10">${escapeXml(truncateText(obj.name, 26))}</text>`);
      parts.push('</g>');
    });

    parts.push(`<g class="svg-node-clickable" data-node-id="${escapeXml(role.id)}">`);
    parts.push(`<rect x="${centerX}" y="${centerY}" width="${centerW}" height="${centerH}" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.4"/>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 24}" fill="#0f766e" font-family="monospace" font-size="12" font-weight="700">${escapeXml(role.id)} | HOTL ${role.greenLaneAutonomyPctTarget}%</text>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 45}" fill="#0f172a" font-family="sans-serif" font-size="13" font-weight="700">${escapeXml(truncateText(role.name, 24))}</text>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 66}" fill="#334155" font-family="monospace" font-size="9">Code: ${escapeXml(truncateText(role.code, 28))}</text>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 84}" fill="#1d3a5f" font-family="monospace" font-size="9">Verbs: ${role.verbs.length} | Owned: ${role.ownedObjects.length} | Read: ${role.readableObjects.length}</text>`);
    parts.push(`<text x="${centerX + 14}" y="${centerY + 104}" fill="#4338ca" font-family="monospace" font-size="9">SoR: ${escapeXml(truncateText(hood.connectors.join(' / '), 28))}</text>`);
    parts.push('</g>');

    readable.forEach((obj, i) => {
      const y = 92 + i * 44;
      parts.push(`<g class="svg-node-clickable" data-node-id="${escapeXml(obj.id)}">`);
      parts.push(`<rect x="606" y="${y}" width="214" height="34" rx="7" fill="#eef2ff" stroke="#4338ca" stroke-width="1.3"/>`);
      parts.push(`<text x="616" y="${y + 14}" fill="#4338ca" font-family="monospace" font-size="10" font-weight="700">${escapeXml(obj.id)} (READ-ONLY)</text>`);
      parts.push(`<text x="616" y="${y + 27}" fill="#1e293b" font-family="sans-serif" font-size="10">${escapeXml(truncateText(obj.name, 26))}</text>`);
      parts.push('</g>');
    });

    parts.push('<rect x="120" y="354" width="600" height="68" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="1.6" stroke-dasharray="6 3"/>');
    parts.push(
      `<text x="136" y="375" fill="#92400e" font-family="sans-serif" font-size="11" font-weight="700">HUMAN ESCALATION &amp; IRREDUCIBLE BOUNDARY -&gt; ${escapeXml(role.humanEscalationRole)}</text>`
    );
    parts.push(
      `<text x="136" y="395" fill="#78350f" font-family="sans-serif" font-size="10">${escapeXml(truncateText(role.irreducibleHumanBoundary, 94))}</text>`
    );
    parts.push(
      `<text x="136" y="412" fill="#78350f" font-family="monospace" font-size="9">Region Scope: ${escapeXml(role.regionScopeMode)} | Eliminated Drag: ${escapeXml(truncateText(role.eliminatedCoordinationDrag, 64))}</text>`
    );
  }

  parts.push('</svg>');
  return parts.join('');
}

export function buildOntologyExportMarkdownEn(nodeId, filterState = {}) {
  const isRole = String(nodeId || '').startsWith('DW-');
  const filtered = filterOntology(filterState);
  const lines = [
    '# NexusClaw Accessible Enterprise Ontology Blueprint (72 Objects x 26 Digital Employees)',
    '',
    `- **Active Industry Preset**: ${filtered.preset.nameEn}`,
    `- **Filter Summary**: Domain=\`${filtered.domain}\` | Matched Objects=\`${filtered.stats.matchedObjects}/72\` | Matched Roles=\`${filtered.stats.matchedRoles}/26\` | Avg Green-Lane Target=\`${filtered.stats.avgGreenLanePct}%\``,
    '',
  ];

  if (!isRole) {
    const hood = getObjectNeighborhood(nodeId);
    const obj = hood.focus;
    lines.push(`## Inspected Business Object: ${obj.id} - ${obj.name}`, '');
    lines.push(`- **Domain**: ${obj.domain}`);
    lines.push(`- **Description**: ${obj.description}`);
    lines.push(`- **Lifecycle States**: ${obj.lifecycleStates.join(' -> ')}`);
    lines.push(`- **Owner Digital Employees**: ${obj.ownerRoles.join(', ')}`);
    lines.push(`- **Linked Objects**: ${obj.linkedObjects.join(', ')}`);
    lines.push(`- **Non-Invasive SoR Overlay Connectors**: ${obj.externalSoRConnectors.join(', ')}`);
    lines.push(`- **Eliminated Swivel-Chair Human Glue**: ${obj.eliminatedHumanGlue}`);
    lines.push(`- **HOTL Green-Lane Rule (${obj.hotlGreenLaneRule.ruleId})**: ${obj.hotlGreenLaneRule.summary} (Reversible Write: ${obj.hotlGreenLaneRule.reversibleWrite})`);
    lines.push('', '### Exception HITL Triggers');
    for (const t of obj.exceptionTriggers || []) {
      lines.push(`- \`${t.code}\` -> \`${t.escalationRole}\` (Irreducible Human Judgment: ${t.irreducibleHumanJudgment}): ${t.condition}`);
    }
  } else {
    const hood = getRoleNeighborhood(nodeId);
    const role = hood.focus;
    lines.push(`## Inspected Digital Employee: ${role.id} - ${role.name}`, '');
    lines.push(`- **Role Code**: \`${role.code}\` | **Primary Domain**: ${role.primaryDomain} | **Region Scope**: ${role.regionScopeMode}`);
    lines.push(`- **Mission**: ${role.mission}`);
    lines.push(`- **Green-Lane Autonomy Target**: ${role.greenLaneAutonomyPctTarget}%`);
    lines.push(`- **Owned Objects (Write)**: ${role.ownedObjects.join(', ')}`);
    lines.push(`- **Readable Objects**: ${role.readableObjects.join(', ')}`);
    lines.push(`- **Bound Action Verbs**: ${role.verbs.join(', ')}`);
    lines.push(`- **Human Escalation Role**: \`${role.humanEscalationRole}\``);
    lines.push(`- **Irreducible Human Boundary**: ${role.irreducibleHumanBoundary}`);
    lines.push(`- **Eliminated Coordination Drag**: ${role.eliminatedCoordinationDrag}`);
  }

  lines.push(
    '',
    '## Applicability Boundary',
    '- Teams with fewer than 25 staff or running a 1-2 week POC should start with lightweight tools (Dify / Coze / n8n) before adopting a full 72-object enterprise ontology overlay.'
  );
  return lines.join('\n');
}

export function buildOntologyExportJson(nodeId, filterState = {}) {
  const isRole = String(nodeId || '').startsWith('DW-');
  const filtered = filterOntology(filterState);
  const payload = {
    schemaVersion: 'nexusclaw.ontology-explorer.v1',
    summary: ONTOLOGY_SUMMARY,
    activeFilter: {
      presetId: filtered.preset.id,
      domain: filtered.domain,
      query: filtered.query,
      matchedObjects: filtered.stats.matchedObjects,
      matchedRoles: filtered.stats.matchedRoles,
    },
    selectedNode: isRole ? getRoleNeighborhood(nodeId) : getObjectNeighborhood(nodeId),
  };
  return JSON.stringify(payload, null, 2);
}
