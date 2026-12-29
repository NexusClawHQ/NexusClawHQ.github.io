/* NexusClaw 五幕董事会实景演练 - 简体中文语言包（纯组织操作系统 / HOTL / 行动系统口径） */

export const LOCALE_ZH = Object.freeze({
  lang: 'zh-CN',
  counterSep: ' / 5',
  acts: {
    1: {
      badge: '第 1 幕 · 人肉队列与 Copilot 悖论',
      tabNum: 'ACT 01',
      tabTitle: '人肉接力与 Copilot 悖论',
      title: '第 1 幕：人肉接力队列与个人 Copilot 协同悖论实景推演',
      subtitle: '现场切换对比：传统 OA + 聊天群（142.20h 中位，95.25% 空等）vs 扩招 +30% 人手 vs 全员发个人 Copilot（O4 反慢 +22.5%）vs NexusClaw HOTL 组织操作系统（1.46h 中位）。',
      framing: '数据源自 FLG-21 合成离散事件队列基准（5,000 流程 × 3 模式 = 15,000 次仿真）：有效作业时间不足 5%，单靠个人写字更快，无法撬动 95% 跨部门排队冰山。',
      kpis: [
        { val: '142.20h → 1.46h', lbl: '全局端到端中位周期（97.41x 压缩）', tone: 'ok' },
        { val: '+22.5% 变慢', lbl: 'O4 个人 Copilot 悖论（95.07h → 116.47h）', tone: 'danger' },
        { val: '134.11h → 3.65h', lbl: '均值人工等待压缩 -97.28%', tone: 'ok' },
        { val: '1.00x → 4.00x', lbl: '管理者有效幅宽（Copilot 反跌 0.92x）', tone: 'amber' }
      ]
    },
    2: {
      badge: '第 2 幕 · 业务对象本体主干',
      tabNum: 'ACT 02',
      tabTitle: '业务对象主干（定制家居）',
      title: '第 2 幕：轻量化业务对象主干实景走查（某头部定制家居企业脱敏蓝本）',
      subtitle: '交互体验「门店导购大脑 → 户型初配 → 设计师 VR 深化 → 统一对象归档 → AI 视频远程售后」，一键对比传统聊天群断层与老设计师离职冲击。',
      framing: '生产链路源自某头部定制家居企业脱敏原型；FLG-21 O1 建模显示内部聊天框上下文丢失降至 0.00%，AI 视频远程售后避免上门率达 72.40%（27.60% 真实物理维修诚实保留派工）。',
      kpis: [
        { val: '0.00% 内部丢失', lbl: '跨角色对象归档（传统群聊丢失 65.40%）', tone: 'ok' },
        { val: '72.40% 远程', lbl: 'O1 建模售后避免上门率（传统仅 9.56%）', tone: 'ok' },
        { val: '190.25h → 2.61h', lbl: 'O1 端到端信息协同中位周期', tone: 'ok' },
        { val: '73.0% → 0.2%', lbl: 'O5 资深员工离职交接丢失率', tone: 'amber' }
      ]
    },
    3: {
      badge: '第 3 幕 · 既有数仓之上的行动系统',
      tabNum: 'ACT 03',
      tabTitle: '数仓行动系统（医疗器械）',
      title: '第 3 幕：不推倒阿里云数仓，把冷数字变成一线自主商业行动（某医疗设备企业蓝本）',
      subtitle: '实时切换「华东区域销售代表」与「大区副总裁」视角，直接基于既有阿里云数仓输出角色化商业诊断与行动建议，并在底层静默锁死跨区窥探边界。',
      framing: '生产拓扑源自某医疗设备企业脱敏蓝本：不改数仓一张表，FLG-21 O2 建模将 BI 商业洞察从 144.70h 压缩至 0.62h，并在底层静默拦截 175 次跨区探查（0 泄露）。',
      kpis: [
        { val: '144.70h → 0.62h', lbl: 'FLG-21 O2 中位商业洞察获取耗时', tone: 'ok' },
        { val: '166.52h → 0.73h', lbl: 'O2 发现到行动中位周期（227.5x）', tone: 'ok' },
        { val: '175 拦截 / 0 泄露', lbl: '底层战区范围边界静默守护', tone: 'ok' },
        { val: '-81.20% 审批', lbl: 'O2 管理层干预从 665 降至 125', tone: 'amber' }
      ]
    },
    4: {
      badge: '第 4 幕 · HOTL 自主流转与例外拍板',
      tabNum: 'ACT 04',
      tabTitle: 'HOTL 与例外拍板',
      title: '第 4 幕：HOTL 自主执行 vs 例外人工拍板（Klarna / Ramp 全球运营范式）',
      subtitle: '投入政策内常规报价与常规补货单，观察 0 次打扰经理的机器级自主跑通；再一键注入「25% 破价战略折扣」或「新型法务免责条款」，见证自动暂停、决策证据包与一键回滚。',
      framing: 'FLG-21 审计全部 649 例（12.98%）不可替代人类判断边界 + 47 例双人复核规则（合计 13.92%）：100.00% 升级人类拍板，0 次越权自动关闭。',
      kpis: [
        { val: '86.08% 常规单', lbl: 'HOTL 自主绿色通道（1.32h 中位）', tone: 'ok' },
        { val: '12.98% (649例)', lbl: '不可替代人类判断 100% 升级拍板', tone: 'amber' },
        { val: '-88.09% 审批量', lbl: '每千单管理者触碰（1,372 → 163）', tone: 'ok' },
        { val: '一键回滚', lbl: '每次自动动作预置版本快照凭证', tone: 'ok' }
      ]
    },
    5: {
      badge: '第 5 幕 · 90 天落地与边界自检',
      tabNum: 'ACT 05',
      tabTitle: '90 天落地与适配自检',
      title: '第 5 幕：90 天零推倒落地蓝图与客观适用边界自检',
      subtitle: '勾选贵司人数规模、交付周期、协同痛点与既有 IT 栈：若属 <25 人或 1–2 周 POC，系统诚实推荐优先用 Dify/Coze/n8n；符合规模条件则实时生成 90 天落地纪要并支持一键导出 Markdown。',
      framing: '零推倒重来：完整保留既有飞书/钉钉/企微、泛微/致远 OA、金蝶/用友/SAP ERP 与阿里云数仓，按 30/60/90 天节奏渐进见效。',
      kpis: [
        { val: '0 推倒重来', lbl: '完整保留既有 IM / OA / ERP / 数仓', tone: 'ok' },
        { val: '<25人 / 2周POC', lbl: '诚实推荐 Dify / Coze / n8n 边界', tone: 'amber' },
        { val: '第 1–30 天', lbl: '影子对象主干与只读诊断验收门', tone: 'ok' },
        { val: 'Markdown 导出', lbl: '离线一键下载定制化董事会纪要', tone: 'ok' }
      ]
    }
  },
  verdicts: {
    MODEST_QUEUE_RELIEF: '只扩招人手：空等占比仍高于 86%',
    LOCAL_SPEED_GLOBAL_STALL: '个人写字变快 · 全局空等仍达 95.80%',
    COPILOT_PARADOX_SLOWDOWN: '触发 Copilot 悖论：O4 反慢 +22.5%！',
    ORG_VELOCITY_BREAKTHROUGH: 'HOTL 组织 OS：中位周期压缩 97.41x',
    OBJECT_SPINE_CONTINUOUS: '业务对象主干连续：内部上下文丢失 0.00%',
    TURNOVER_ZERO_AMNESIA: '离职零失忆：对象接管丢失仅 0.20% (O5)',
    CHAT_SILO_FRAGMENTED: '聊天群接力断层：上下文丢失 65.40%',
    TURNOVER_CONTEXT_COLLAPSE: '离职记忆崩塌：客户与方案丢失 73.00%',
    TERRITORY_ACTION_GENERATED: '已生成华东战区商业行动（0.62h 中位）',
    TERRITORY_BOUNDARY_ISOLATED: '跨战区探查已静默拦截（0 行越界暴露）',
    VP_AUTHORIZED_MULTI_REGION: '大区副总裁多战区汇总视角已合法放行',
    VP_EXCEPTION_DIGEST_READY: '副总裁例外经营摘要就绪（减少 81.2% 噪音）',
    AUTO_EXECUTED_HOTL: 'HOTL 自主跑通 · 0 次打扰管理者',
    PAUSED_FOR_HUMAN_EXCEPTION: '已自动暂停 · 等待人类高管例外拍板',
    APPROVED_WITH_AUDIT_SEAL: '高管已批准例外并归档决策留痕',
    ROLLED_BACK_BYTE_IDENTICAL: '一键回滚完成 · 业务对象已恢复至变更前状态',
    NO_OP: '就绪',
    RECOMMEND_LIGHTWEIGHT_TOOLS: '诚实边界提示：建议优先使用 Dify / Coze / n8n',
    READY_FOR_90D_ORG_OS: '具备条件：建议启动 90 天零推倒组织 OS 落地'
  },
  act1: {
    strategies: {
      human_relay: '传统 OA + 聊天群人肉接力（基线）',
      hire_more_staff: '扩招 +30% 人手（不改人肉路由）',
      personal_copilot: '全员采购个人 Copilot 孤岛',
      nexusclaw_hotl: 'NexusClaw HOTL 组织操作系统'
    },
    tracks: {
      OVERALL: '全企业 5,000 条流程汇总',
      O4: 'Track O4 多角色标书协同（Copilot 悖论）'
    },
    labels: {
      baselineCard: '基线：传统 OA + 微信/企微人肉接力',
      selectedCard: '当前模拟的组织策略',
      medianCycle: '端到端中位周期',
      waitShare: '人工等待时间占比',
      contextLoss: '跨角色交接上下文丢失',
      approvals: '每千单管理者审批数',
      span: '管理者有效管理幅宽',
      chartTitle: 'FLG-21 端到端中位耗时对比（小时，越短越快 · 合成队列基准）'
    },
    narratives: {
      hire_more_staff: '仅扩招 +30% 员工虽略微缓解局部排队，但无法消除下班跨夜等待（88.46h）、周报批处理延迟与高达 58.1% 的聊天群上下文丢失，反而增加了跨人沟通边。',
      personal_copilot_overall: '个人 Copilot 让员工局部起草从 5.81h 降到 4.23h，但全公司中位周期仅从 142.20h 微动到 134.78h（1.06x），95.80% 的时间仍卡在跨部门审批与交接等待队列中。',
      personal_copilot_o4: '个人 Copilot 协同悖论（FLG-21 Track O4）：个人写标书更快了（8.44h → 5.74h），但未归档的冗长草稿涌入下游商务与法务审核池，队列争抢从 12.41h 恶化至 17.54h、返工近翻倍（1.20h → 2.22h），端到端中位周期反慢 +22.5%（95.07h → 116.47h）！',
      nexusclaw_hotl: '通过共享业务对象底座与 24×7 HOTL 数字员工移除常规人肉接力跳数：全局中位耗时由 142.20h 压缩至 1.46h（97.41x），O4 由 116.47h 压缩至 1.72h，管理者审批触碰直降 88.09%。'
    }
  },
  act2: {
    modes: {
      legacy_chat_relay: '传统微信/企微群人肉接力',
      nexusclaw_object_spine: 'NexusClaw 业务对象主干'
    },
    stages: {
      guide_brain: {
        name: '1. 门店导购大脑',
        spineNote: '进店偏好与异议应对自动沉淀至 Customer__c',
        legacyNote: '手写备忘录或散落在导购私人聊天记录中'
      },
      floorplan_match: {
        name: '2. 户型案例初配',
        spineNote: '按户型自动初配历史实景案例写入 FloorplanVR__c',
        legacyNote: '导购在网盘和旧群里手工翻找相似案例截图'
      },
      designer_vr: {
        name: '3. 设计师 AI 深化与 VR',
        spineNote: '自动继承门店上下文，VR 改版差异版本化锁定',
        legacyNote: '设计师反复追问客户偏好，尺寸与花色开始漂移'
      },
      unified_archive: {
        name: '4. 统一跨角色对象归档',
        spineNote: '客户/导购/设计/AI 资产锁定在同一条对象主干',
        legacyNote: '审单与工厂排产员被迫翻查上百条群聊确认口径'
      },
      ai_video_service: {
        name: '5. AI 视频远程售后',
        spineNote: '自动调取原单 VR 与五金配置，72.40% 远程排障闭环',
        legacyNote: '不知原单配置只能盲派师傅上门（避免率仅 9.56%）'
      }
    },
    dossierTitleSpine: '连续沉淀的业务对象血缘主干（内部丢失 0.00%）',
    dossierTitleLegacy: '支离破碎的群聊与截图记录（高返工与丢单风险）',
    metricsLabels: {
      loss: '跨角色交接上下文丢失率',
      avoid: '建模售后避免上门派工率',
      physical: '诚实保留的真实硬件维修比例',
      cycle: 'FLG-21 建模中位信息协同周期'
    }
  },
  act3: {
    roles: {
      regional_rep_east: '华东区域销售代表',
      regional_vp_national: '大区副总裁（多战区汇总）'
    },
    queries: {
      territory_health: '诊断本战区动销健康度与下一步经销商动作',
      cross_region_probe: '试探查询华北战区经销商返利档位与底价'
    },
    diagnoses: {
      rep_east_health: {
        heading: '华东战区实时商业诊断（建模 0.62h 闭环 vs 传统 144.70h 周报等待）',
        body: '华东区本旬耗材动销完成率 91.4%，整体健康。系统定位出 3 家核心经销商补货周期拉长至 18 天，同时 2 家三甲医院耗材消耗环比增长 +14%——无需苦等周五运营周报，今日即可行动。'
      },
      rep_cross_region_blocked: {
        heading: '跨战区越界查询已在数仓视图层静默隔离（0 行华北数据暴露）',
        body: '当前角色授权范围仅限华东战区。华北战区的经销商返利与渠道底价由阿里云数仓受限范围视图静默守护——正是这层幕后隔离，让总部敢向 300+ 名一线销售开放实时数仓诊断。'
      },
      vp_national_health: {
        heading: '多战区高管例外经营摘要（已过滤 81.2% 例行巡检噪音）',
        body: '直接挂载既有阿里云数仓合成东/北/南三大战区经营视图（零数仓重构）。87.5% 常规经销商状态由数字员工自主跟进，今日仅 3 项关键偏差需要大区副总裁拍板。'
      },
      vp_cross_region_compare: {
        heading: '已授权的多战区横向偏差对比（华东 vs 华北 vs 华南）',
        body: '大区副总裁跨战区权限核验通过（覆盖 3 大区 94 家经销商）。华北区四季度返利使用率较华东高出 4.2 个百分点，主因两家核心医院年度集采续签临近——调配建议包已就绪。'
      }
    },
    actions: {
      east_dealer_restock: '动作 1 → 向华东 D14、D19、D22 三家经销商发起补货拜访提醒（已写入 DealerAction__c）。',
      east_consumable_followup: '动作 2 → 为 2 家动销增速超 14% 的医院提前安排临床跟进与备货确认。',
      east_ar_reminder: '动作 3 → 对信用额内常规账单触发标准对账提醒（HOTL 自动归档，0 次打扰大区总）。',
      rep_redirect_east_focus: '引导建议 → 继续实时诊断本人负责的 28 家华东授权经销商表现。',
      rep_request_vp_escalation: '正规升级 → 如涉及全国连锁集团跨省归属冲突，可一键提请大区副总裁协同。',
      vp_rebalance_north_quota: '副总裁决策 → 审阅华北集采续签返利偏差，决定是否微调季度配额。',
      vp_review_rebate_exception: '副总裁决策 → 打开 1 份超政策经销商特批返利证据包，支持一键批准或回滚。',
      vp_focus_3_exceptions: '高管聚焦 → 仅处置 3 项跨区例外异常，91 家常规达标经销商免于人工逐一翻阅。',
      vp_skip_routine_checks: '释放管理精力 → 81.2% 例行巡检与跟进由数字员工 24×7 自主闭环。'
    },
    scopePrefix: '直连数据底座：',
    boundaryPrefix: '底层静默范围：'
  },
  act4: {
    counters: {
      routineAuto: '常规单 HOTL 自主跑通（0 次经理打扰）',
      exceptions: '高风险例外已拦截升级',
      rollbacks: '一键回滚已演练次数',
      benchmarkFloor: 'FLG-21 不可替代人类判断（100% 升级）'
    },
    summaries: {
      routine_quote: '政策内常规报价：6% 标准折扣、工艺 BOM 与毛利红线达标 → 自主放行归档',
      routine_order: '信用额度内常规补货订单 → HOTL 自主排入生产/出库队列',
      pricing_exception: '25% 非标战略破价折扣（突破 12% 政策红线）→ 已暂停并推送商业副总裁',
      legal_exception: '经销合同新增无上限违约赔偿条款 → 已暂停并推送法务顾问审定'
    },
    noExceptionText: '当前没有等待拍板的暂停例外。点击上方「注入 25% 破价折扣例外」或「注入新型法务条款例外」，现场检验自动暂停、预装决策证据包与一键回滚能力。',
    dossierLabels: {
      heading: '预装完毕的高管例外决策包',
      txId: '流转单号',
      judgmentClass: 'FLG-21 不可替代人类判断类别',
      owner: '法定人类决策权归属',
      rollback: '预置一键回滚快照凭证',
      status: '当前网关状态'
    }
  },
  act5: {
    verdictLightweightTitle: '诚实适用边界提示：建议优先选用 Dify、Coze 或 n8n',
    verdictLightweightBody: '您当前勾选的组织画像属于 25 人以下团队、1–2 周快速 POC 验证或跨部门协同摩擦较低的场景。此时直接上马企业级业务对象底座会带来不必要的架构负担——请优先使用 Dify、Coze 或 n8n 快速跑通业务验证，待跨部门接力队列或区域数仓边界凸显后再评估 NexusClaw。',
    verdictOrgOsTitle: '高度匹配：建议启动 90 天零推倒 AI 原生组织操作系统落地',
    verdictOrgOsBody: '贵司已出现明显的跨角色人肉接力拥堵，且具备既有企业系统底座。建议以非侵入式行动层挂载在保留的现有系统之上，先用 30 天影子对象主干/只读诊断建立信任，再分步开启 HOTL 自主流转与一键回滚。',
    stackLabels: {
      IM_COLLAB: '既有协同 IM（飞书 / 钉钉 / 企业微信 / Teams）',
      LEGACY_OA: '既有传统 OA（泛微 / 致远 / ServiceNow）',
      CORE_ERP: '既有核心 ERP（金蝶 / 用友 / SAP / Oracle）',
      CLOUD_DW: '既有云端数仓（阿里云数仓 / Snowflake）'
    },
    phaseTitles: {
      lightweight_proto: '第 1–7 天：轻量工具快速搭原型',
      lightweight_validate: '第 8–14 天：单团队业务可用性验证',
      lightweight_graduate: '未来升级触发点：跨部门队列显现再演进',
      orgos_shadow_spine: '第 1–30 天：影子对象主干与单大区只读诊断试点',
      orgos_hotl_lanes: '第 31–60 天：开启政策内 HOTL 绿道与高管例外台',
      orgos_scale_handover: '第 61–90 天：全域复制、远程售后与离职零失忆交接'
    },
    phaseDescs: {
      lightweight_proto: '直接使用 Dify、Coze 或 n8n 编排提示词与简单 Webhook，零企业对象建模负担。',
      lightweight_validate: '在单一小组内验证大模型对业务文本的理解效果，控制前期试错投入。',
      lightweight_graduate: '当团队突破 25–50 人、出现跨角色聊天群断层或跨战区数仓边界需求时，再平滑演进至 NexusClaw。',
      orgos_shadow_spine: '选 1 条核心跨部门链路或 1 个试点大区数仓，以只读/影子归档模式运行，对现有 ERP 零打扰。',
      orgos_hotl_lanes: '对合标常规报价与诊断启用 HOTL 自主跑通与一键回滚；将 12.98% 不可替代例外精准呈交负责人。',
      orgos_scale_handover: '复制至更多门店与战区，接入 AI 视频远程售后排障与关键员工离职一键对象交接。'
    },
    copied: '董事会纪要 Markdown 已复制到剪贴板。',
    copyFallback: '离线文件模式下剪贴板受限，请直接点击「下载 Markdown 纪要」或从下方预览框复制。'
  },
  summary: {
    title: 'NexusClaw AI 原生企业组织操作系统 — 董事会实景演练纪要',
    evidenceNote: '口径声明：业务拓扑源自某头部定制家居企业与某医疗设备企业脱敏生产原型；量化周期与审批压降数据源自公开可复现的 FLG-21 合成队列基准（seed=2026122911），绝非虚构客户保密 ROI。',
    sec1Title: '第 1 幕 — 人肉接力队列与个人 Copilot 悖论',
    selectedStrategy: '当前推演策略',
    medianComparison: 'FLG-21 中位周期对比',
    copilotParadoxLine: 'FLG-21 Track O4 实证：个人 Copilot 孤岛使多角色协同反慢 +22.5%（95.07h → 116.47h），NexusClaw 组织 OS 将 O4 压至 1.72h、全局压至 1.46h。',
    sec2Title: '第 2 幕 — 轻量化业务对象主干（某头部定制家居企业蓝本）',
    modeLabel: '运行模式',
    turnoverLabel: '是否模拟资深员工离职',
    yes: '是',
    no: '否',
    contextLossLabel: '建模交接上下文丢失率',
    dispatchAvoidLabel: '建模 AI 视频售后避免上门率',
    physicalRetained: '诚实保留物理硬件维修比例',
    sec3Title: '第 3 幕 — 既有阿里云数仓之上的商业行动系统（某医疗设备企业蓝本）',
    roleLabel: '当前角色视角',
    queryLabel: '演练业务场景',
    dwLatencyLabel: '建模 BI 商业洞察获取耗时',
    verdictLabel: '实景判定结论',
    sec4Title: '第 4 幕 — HOTL 自主执行 vs 例外人工拍板',
    routineAutoLabel: '常规单自主跑通笔数',
    zeroManagerTouches: '0 次打扰管理者',
    exceptionsLabel: '高风险例外拦截升级笔数',
    rollbacksLabel: '一键回滚已验证次数',
    irreducibleLine: 'FLG-21 人类边界审计：649 例（12.98%）不可替代人类判断 + 47 例双人复核（合计 13.92%）100% 由人类高管掌握。',
    sec5Title: '第 5 幕 — 90 天零推倒落地与客观适用边界结论',
    recommendedStack: '客观推荐路径',
    preservedSystemsLabel: '零推倒保留的既有系统',
    none: '未勾选',
    phasesHeading: '分阶段落地路线',
    boundaryFooter: '客观适用边界：25 人以下团队或 1–2 周单点验证（POC）请优先选用 Dify、Coze 或 n8n。'
  }
});
