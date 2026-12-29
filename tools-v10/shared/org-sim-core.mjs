// NexusClaw Tool #22: Human-Relay Organization vs AI-Native Autonomous Flow Simulator Core
// Pure zero-dependency ESM. Strict-CSP safe SVG & executive briefing exporters.

export const ORG_MODES = {
  human_oa_chat: {
    id: 'human_oa_chat',
    code: 'Mode A',
    label: '传统人盯人 OA + 微信群聊',
    shortLabel: 'Mode A · 传统 OA + 微信群聊',
    laneClass: 'mode-lane-a',
  },
  copilot_silo: {
    id: 'copilot_silo',
    code: 'Mode B',
    label: '个人 Copilot / Dify 孤岛工具',
    shortLabel: 'Mode B · 个人 Copilot / Dify 孤岛',
    laneClass: 'mode-lane-b',
  },
  nexusclaw_org_os: {
    id: 'nexusclaw_org_os',
    code: 'Mode C',
    label: 'NexusClaw 业务对象底座 + 数字员工自主流转（人只做例外决策）',
    shortLabel: 'Mode C · NexusClaw 自主流转（例外交人）',
    laneClass: 'mode-lane-c',
  },
};

export const ORG_SIM_SCENARIOS = {
  custom_furniture_order_aftersales: {
    id: 'custom_furniture_order_aftersales',
    name: '定制家居全链：进店沟通 → 户型初推 → 设计师 VR 精修 → 业务对象归档 → AI 视频远程售后',
    shortName: '定制家居全链协同',
    referencePrototype: '基于某头部定制家居企业脱敏业务原型',
    businessObjectId: 'OBJ-ORDER-2026-88412',
    exceptionStageIndex: 3,
    exceptionSpec: {
      title: '交付前非标工艺临时变更 + 超门店 8% 折扣权限',
      triggerSummary: '客户在 VR 精修阶段要求更换非标异形护墙板工艺并申请 14% 组合让利（超出门店自动规则上限 8%）',
      approverRole: '区域运营总监 + 工厂工艺核价主管',
      rollbackTicketId: 'RBK-CF-88412-V3',
      evidenceChecklist: [
        '3D 户型与 VR 变更前后 Diff 快照（含 37 项 BOM 关联部件）',
        '门店原报价与 14% 让利后毛利红线对比明细',
        '预留回滚锚点 RBK-CF-88412-V3（若驳回，一键恢复 V2 排产基线）',
      ],
      modeAImpact: {
        extraWaitMin: 420,
        extraActiveMin: 45,
        extraInterruptions: 4,
        contextDropPct: 14,
        log: '导购、设计师、工厂核价在 3 个微信群反复拉扯 7 小时，口头承诺未入台账，返工风险陡增。',
      },
      modeBImpact: {
        extraWaitMin: 165,
        extraActiveMin: 35,
        extraInterruptions: 2,
        contextDropPct: 11,
        log: '个人 Copilot 自动生成了新版报价话术但未校验 BOM 约束与折扣权限，被工厂退回重算。',
      },
      modeCImpact: {
        reviewSlaMin: 14,
        extraActiveMin: 4,
        log: '规则引擎自动拦截超限让利与非标 BOM 变更，原地暂停写回并打包完整证据链与回滚票据推送至区域运营总监。',
      },
    },
    stages: [
      {
        step: 1,
        name: '门店进店沟通与需求采集',
        owner: '门店导购',
        modeA: { activeMin: 35, waitMin: 45, retentionPct: 90, interruptions: 1, note: '纸质笔记 + 微信语音零散记录户型与风格偏好。' },
        modeB: { activeMin: 20, waitMin: 30, retentionPct: 93, interruptions: 1, note: '导购用个人 AI 总结纪要，但停留在个人聊天窗口。' },
        modeC: { activeMin: 12, waitMin: 0, retentionPct: 99, interruptions: 0, note: '实时结构化写入客户业务对象 OBJ-ORDER-2026-88412，自动补全风格与预算标签。' },
      },
      {
        step: 2,
        name: '户型初推与初步方案报价',
        owner: '方案顾问 / 数字助理',
        modeA: { activeMin: 50, waitMin: 190, retentionPct: 76, interruptions: 2, note: '排队等门店助理转交设计部，反复电话追问层高与梁柱尺寸。' },
        modeB: { activeMin: 28, waitMin: 110, retentionPct: 81, interruptions: 2, note: '本地脚本生成初稿更快，但仍需人工复制粘贴传给设计师复核。' },
        modeC: { activeMin: 8, waitMin: 2, retentionPct: 99, interruptions: 0, note: '数字员工直接读取结构化业务对象，秒级匹配标准户型库与初版区间报价。' },
      },
      {
        step: 3,
        name: '设计师 VR 精修与 BOM 核对',
        owner: '定制设计师',
        modeA: { activeMin: 95, waitMin: 360, retentionPct: 63, interruptions: 3, note: '跨门店派单排队 6 小时，设计师重新核对导购遗漏的柜体尺寸与五金清单。' },
        modeB: { activeMin: 60, waitMin: 210, retentionPct: 71, interruptions: 2, note: '个人 AI 协助出文案，但设计稿版本与价格表分散在多处网盘。' },
        modeC: { activeMin: 42, waitMin: 3, retentionPct: 98, interruptions: 0, note: 'VR 精修直接绑定业务对象 BOM 版本树，常规参数自动校验通过无需人工复抄。' },
      },
      {
        step: 4,
        name: '业务对象归档与工厂排产下发',
        owner: '交付计划员 / ERP 底座',
        modeA: { activeMin: 40, waitMin: 280, retentionPct: 54, interruptions: 3, note: 'OA 多级签字 + 人工录入工厂 ERP，错单率随单量上升。' },
        modeB: { activeMin: 25, waitMin: 145, retentionPct: 64, interruptions: 2, note: '轻量 RPA/脚本推送工单，但缺少三维对象归档与版本回滚锚点。' },
        modeC: { activeMin: 5, waitMin: 0, retentionPct: 99, interruptions: 0, note: '三维业务对象全链归档，自动触发合规排产指令与可追溯快照。' },
      },
      {
        step: 5,
        name: '交付后 AI 视频远程诊断与售后闭环',
        owner: '售后工程师 / AI 诊断助理',
        modeA: { activeMin: 45, waitMin: 340, retentionPct: 46, interruptions: 3, note: '客户报修重述订单信息，售后在群里翻找半年前的图纸与安装记录。' },
        modeB: { activeMin: 30, waitMin: 160, retentionPct: 58, interruptions: 2, note: '客服借助通用大模型回复，但查不到该户精准五金型号与隐蔽工程档案。' },
        modeC: { activeMin: 10, waitMin: 2, retentionPct: 98, interruptions: 0, note: 'AI 视频助理秒级调出该户业务对象图纸与五金 BOM，远程定位并自动派发配件。' },
      },
    ],
  },

  medical_bi_regional_alert: {
    id: 'medical_bi_regional_alert',
    name: '医疗设备区域业绩异动：阿里云数仓异动 → 分区域权限诊断 → 一线销售可执行商业建议',
    shortName: '医疗设备区域数仓协同',
    referencePrototype: '基于某医疗设备企业脱敏多区域协同原型',
    businessObjectId: 'OBJ-BI-REG-2026-W52',
    exceptionStageIndex: 3,
    exceptionSpec: {
      title: '异动明细命中跨大区返利口径冲突与敏感医院合同条款',
      triggerSummary: '华东与华南交叉经销商返利归属存在 11.6% 口径差异，且涉及受控医院明细，触发行级隔离与财务合规门禁',
      approverRole: '大区销售总监 + 财务合规经理',
      rollbackTicketId: 'RBK-MD-5209-ACL',
      evidenceChecklist: [
        '阿里云数仓物理视图（仅脱敏本大区聚合指标，0 跨区泄露）',
        '涉事经销商季度返利协议条款比对摘要',
        '预留策略回滚锚点 RBK-MD-5209-ACL（审批前冻结一线建议下发）',
      ],
      modeAImpact: {
        extraWaitMin: 360,
        extraActiveMin: 55,
        extraInterruptions: 4,
        contextDropPct: 13,
        log: '总部 BI、财务与两大区在邮件和群里反复对账 6 小时，一线错过本周经销商拜访窗口。',
      },
      modeBImpact: {
        extraWaitMin: 140,
        extraActiveMin: 30,
        extraInterruptions: 2,
        contextDropPct: 12,
        log: '个人 Copilot 直接拼接导出的宽表 CSV，存在将其他大区底价泄露给本区销售的严重合规风险。',
      },
      modeCImpact: {
        reviewSlaMin: 12,
        extraActiveMin: 3,
        log: '物理视图 ACL 自动阻断跨区明细外溢，暂停自动推送并生成脱敏证据包交由财务合规与大区总监拍板。',
      },
    },
    stages: [
      {
        step: 1,
        name: '阿里云数仓周度区域业绩异常捕捉',
        owner: '数据中台 / 监测数字员工',
        modeA: { activeMin: 30, waitMin: 180, retentionPct: 92, interruptions: 1, note: '周一上午人工跑 SQL 拉数做透视表，发现华东某品类下滑已滞后 3 天。' },
        modeB: { activeMin: 15, waitMin: 95, retentionPct: 94, interruptions: 1, note: '定时脚本发告警邮件，但无结构化口径说明。' },
        modeC: { activeMin: 3, waitMin: 0, retentionPct: 99, interruptions: 0, note: '数仓指标异动实时写入业务对象 OBJ-BI-REG-2026-W52，自动标记波动幅度与产品线。' },
      },
      {
        step: 2,
        name: '多大区行级权限隔离与口径对齐',
        owner: '数据治理 / 物理视图门禁',
        modeA: { activeMin: 45, waitMin: 240, retentionPct: 78, interruptions: 2, note: '手工拆分 6 个大区 Excel 表格防止串看，核对口径耗时 4 小时。' },
        modeB: { activeMin: 25, waitMin: 115, retentionPct: 80, interruptions: 2, note: '各自把脱敏不完整的 Excel 丢进个人对话框分析，权限边界模糊。' },
        modeC: { activeMin: 4, waitMin: 0, retentionPct: 99, interruptions: 0, note: '按大区与角色自动绑定物理隔离视图，确定性保证 0 跨区数据串看。' },
      },
      {
        step: 3,
        name: '渠道与医院维度根因钻取与返利核查',
        owner: '商业分析 / 数字分析员工',
        modeA: { activeMin: 75, waitMin: 300, retentionPct: 65, interruptions: 3, note: '跨财务、渠道运营反复拉会核对库存积压与返利结算进度。' },
        modeB: { activeMin: 35, waitMin: 150, retentionPct: 70, interruptions: 2, note: '大模型产出泛化原因猜测，缺少ERP真实库存与历史拜访证据。' },
        modeC: { activeMin: 9, waitMin: 2, retentionPct: 98, interruptions: 0, note: '联合数仓、库存与渠道政策对象完成根因归因，输出带数据血缘的诊断卡。' },
      },
      {
        step: 4,
        name: '总部运营与大区总监行动策略复核',
        owner: '大区总监',
        modeA: { activeMin: 40, waitMin: 220, retentionPct: 58, interruptions: 2, note: '等待周三经营例会口头汇报拍板，错过一线最佳沟通时机。' },
        modeB: { activeMin: 25, waitMin: 120, retentionPct: 66, interruptions: 2, note: '总监收到多份格式不一的 AI PPT 摘要，仍需逐页核对数字真伪。' },
        modeC: { activeMin: 6, waitMin: 4, retentionPct: 99, interruptions: 0, note: '常规阈值内策略按大区授权规则自动放行，总监仅接收摘要知会与异常提醒。' },
      },
      {
        step: 5,
        name: '一线销售可执行商业建议推送与跟进回写',
        owner: '一线医疗设备销售',
        modeA: { activeMin: 35, waitMin: 160, retentionPct: 50, interruptions: 2, note: '层层口头传达变成「本周抓紧催单」，缺少具体话术与客户优先级。' },
        modeB: { activeMin: 20, waitMin: 80, retentionPct: 61, interruptions: 1, note: '销售自己再问一遍大模型写拜访邮件，跟进结果未回写数仓。' },
        modeC: { activeMin: 8, waitMin: 0, retentionPct: 98, interruptions: 0, note: '按人推送 Top 3 目标医院可执行建议卡，拜访反馈自动回写业务对象闭环。' },
      },
    ],
  },

  nonstandard_quote_approval: {
    id: 'nonstandard_quote_approval',
    name: '非标报价与阶梯折扣审批：常规单自动规则放行 vs 超限单完整证据链例外冒泡',
    shortName: '非标报价与折扣审批',
    referencePrototype: '离散制造与 B2B 工程销售非标报价脱敏原型',
    businessObjectId: 'OBJ-QUOTE-2026-44109',
    exceptionStageIndex: 3,
    exceptionSpec: {
      title: '客户申请 22% 超限阶梯折扣 + 120 天账期（突破 8% 自动红线）',
      triggerSummary: '报价总金额 ¥1,480,000，申请 22% 折扣将导致项目毛利率跌破财务底线 3.4 个百分点，且超出自动放行权限',
      approverRole: '销售 VP + 财务定价委员会',
      rollbackTicketId: 'RBK-QT-44109-D22',
      evidenceChecklist: [
        '完整 BOM 成本构成 + 8% 规则报价 vs 22% 申请价毛利敏感度矩阵',
        '该客户近 24 个月回款账龄与信用评级快照',
        '预留回滚票据 RBK-QT-44109-D22（若驳回，自动提供 11% 分期替代方案）',
      ],
      modeAImpact: {
        extraWaitMin: 480,
        extraActiveMin: 50,
        extraInterruptions: 5,
        contextDropPct: 15,
        log: '5 级串行 OA 审批排队整整 1 个工作日，VP 反复追问成本底账，客户差点转向竞品。',
      },
      modeBImpact: {
        extraWaitMin: 180,
        extraActiveMin: 35,
        extraInterruptions: 3,
        contextDropPct: 11,
        log: '销售用个人 AI 写出极具说服力的请示邮件，但未附实时 BOM 成本，引发财务打回重审。',
      },
      modeCImpact: {
        reviewSlaMin: 15,
        extraActiveMin: 3,
        log: '确定性折扣红线拦截 22% 越权报价，自动挂载完整毛利与账龄证据包直达销售 VP 审批，省去中间 3 层传话。',
      },
    },
    stages: [
      {
        step: 1,
        name: '客户非标规格与历史采购信用拉取',
        owner: '销售工程师',
        modeA: { activeMin: 30, waitMin: 120, retentionPct: 91, interruptions: 1, note: '分别找 CRM、财务和工程部索取历史交易与信用额度。' },
        modeB: { activeMin: 18, waitMin: 70, retentionPct: 93, interruptions: 1, note: '个人 AI 整理客户 RFP 文档，但信用与账期仍需人工查询。' },
        modeC: { activeMin: 4, waitMin: 0, retentionPct: 99, interruptions: 0, note: '自动聚合客户 RFP、历史合同与信用余额至统一报价对象 OBJ-QUOTE-2026-44109。' },
      },
      {
        step: 2,
        name: '成本 BOM 拆解与阶梯毛利测算',
        owner: '工艺核价师 / 核价引擎',
        modeA: { activeMin: 65, waitMin: 260, retentionPct: 77, interruptions: 3, note: 'Excel 核价表排队等工艺部填报，来回确认公差与交期。' },
        modeB: { activeMin: 35, waitMin: 140, retentionPct: 82, interruptions: 2, note: '轻量脚本查物料基价，但非标工时仍靠微信问老师傅。' },
        modeC: { activeMin: 10, waitMin: 2, retentionPct: 99, interruptions: 0, note: '结构化核价规则引擎自动拆解标准件与非标工时，秒出三档阶梯毛利测算。' },
      },
      {
        step: 3,
        name: '折扣红线规则校验与分级放行',
        owner: '审批流 / 规则门禁',
        modeA: { activeMin: 25, waitMin: 390, retentionPct: 64, interruptions: 4, note: '哪怕是 5% 常规合规单也要走完 4 级串行 OA 审批，层层积压。' },
        modeB: { activeMin: 20, waitMin: 260, retentionPct: 69, interruptions: 3, note: '个人 AI 写完申请后依然涌入主管 OA 队列，造成审批大堵车。' },
        modeC: { activeMin: 2, waitMin: 0, retentionPct: 99, interruptions: 0, note: '常规合规单（折扣 <= 8% 且毛利达标）规则自动放行，0 人类排队等待。' },
      },
      {
        step: 4,
        name: '商务合同条款核对与法务口径检查',
        owner: '法务 / 合规数字员工',
        modeA: { activeMin: 45, waitMin: 240, retentionPct: 56, interruptions: 2, note: 'Word 修订版邮件来回 4 轮，版本号混乱。' },
        modeB: { activeMin: 22, waitMin: 110, retentionPct: 65, interruptions: 2, note: '个人对话框审合同条文，无法校验与刚通过的报价单字段一致。' },
        modeC: { activeMin: 6, waitMin: 1, retentionPct: 98, interruptions: 0, note: '对照企业标准条款库自动比对付款、违约与质保口径，绑定同一报价对象。' },
      },
      {
        step: 5,
        name: '报价单归档、CRM/ERP 写回与客户回传',
        owner: '销售运营 / 对象底座',
        modeA: { activeMin: 25, waitMin: 110, retentionPct: 49, interruptions: 2, note: '手工把最终 PDF 价格回填 CRM，常与邮件发出版本不一致。' },
        modeB: { activeMin: 15, waitMin: 55, retentionPct: 60, interruptions: 1, note: '复制文本发给客户，但审批依据散落在聊天记录中难以审计。' },
        modeC: { activeMin: 3, waitMin: 0, retentionPct: 99, interruptions: 0, note: '带完整审计轨迹与防篡改哈希归档，自动同步 CRM/ERP 并生成客户报价包。' },
      },
    ],
  },

  key_staff_turnover_handover: {
    id: 'key_staff_turnover_handover',
    name: '关键老员工离职 / 休假接盘：群聊断档导致客户重问 vs 业务对象全链档案 5 分钟无损接管',
    shortName: '关键人员离职无损接盘',
    referencePrototype: '大客户运营与多门店团队人员异动无缝交接脱敏原型',
    businessObjectId: 'OBJ-ACCT-2026-K091',
    exceptionStageIndex: 3,
    exceptionSpec: {
      title: '在途订单存在前任口头补充的跨季度质保延期与分批验收条款',
      triggerSummary: '接盘核查发现该客户订单包含非标质保延长 12 个月条款，缺少正式书面变更单，超出接盘专员自动接管权限',
      approverRole: '客户成功 VP + 法务负责人',
      rollbackTicketId: 'RBK-HO-K091-W12',
      evidenceChecklist: [
        '业务对象全生命周期时间线（近 11 个月报价、交付与沟通摘要）',
        '识别出的未闭环口头承诺风险点与潜在履约成本测算',
        '预留交接冻结票据 RBK-HO-K091-W12（签批确认后再激活新接任人履约写回权限）',
      ],
      modeAImpact: {
        extraWaitMin: 540,
        extraActiveMin: 70,
        extraInterruptions: 5,
        contextDropPct: 18,
        log: '新接盘人完全不知道隐性承诺，客户验收时爆发纠纷，管理层紧急救火并被迫让步赔付。',
      },
      modeBImpact: {
        extraWaitMin: 195,
        extraActiveMin: 40,
        extraInterruptions: 3,
        contextDropPct: 14,
        log: '前任的个人 Copilot 聊天记录随账号注销清空，接任人无法还原当时的决策上下文。',
      },
      modeCImpact: {
        reviewSlaMin: 12,
        extraActiveMin: 3,
        log: '交接扫描器从业务对象历史日志自动标红未闭环特殊质保承诺，暂停常规自动接管并推送 VP 拍板定责。',
      },
    },
    stages: [
      {
        step: 1,
        name: '老员工离职 / 临时休假触发交接事件',
        owner: 'HR / 业务主管',
        modeA: { activeMin: 25, waitMin: 180, retentionPct: 88, interruptions: 2, note: '离职前最后两天才临时拉交接清单，大量细节留在个人微信与本地桌面。' },
        modeB: { activeMin: 20, waitMin: 120, retentionPct: 86, interruptions: 2, note: '前任导出了部分个人 AI 笔记，但与 ERP 订单编号对应不上。' },
        modeC: { activeMin: 1, waitMin: 0, retentionPct: 99, interruptions: 0, note: '组织账号状态变更即触发对象底座交接工单，自动列出名下全部活跃业务对象。' },
      },
      {
        step: 2,
        name: '历史沟通记录、报价版本与客户偏好盘点',
        owner: '接盘负责人',
        modeA: { activeMin: 110, waitMin: 320, retentionPct: 62, interruptions: 4, note: '翻找上百条群聊与 12 份带“最终版”后缀的附件，耗时大半天仍缺关键背景。' },
        modeB: { activeMin: 55, waitMin: 165, retentionPct: 68, interruptions: 3, note: '把零碎文档丢进个人大模型做总结，仍漏掉未上传的电话沟通与口头变更。' },
        modeC: { activeMin: 1, waitMin: 0, retentionPct: 99, interruptions: 0, note: '直接打开对象全链档案 OBJ-ACCT-2026-K091：需求、报价、BOM、交付与偏好一屏完整呈现。' },
      },
      {
        step: 3,
        name: '未结清订单承诺与隐性风险点排查',
        owner: '交付主管 / 风险检查器',
        modeA: { activeMin: 60, waitMin: 260, retentionPct: 50, interruptions: 3, note: '靠主管逐个客户口头询问，极易遗漏跨部门待办承诺。' },
        modeB: { activeMin: 35, waitMin: 130, retentionPct: 58, interruptions: 2, note: '单点工作流仅看得到审批状态，看不到跨岗卡点与隐藏约定。' },
        modeC: { activeMin: 1, waitMin: 0, retentionPct: 98, interruptions: 0, note: '数字员工自动比对合同里程碑与履约实况，秒级标出未闭环项与卡点责任人。' },
      },
      {
        step: 4,
        name: '新接任人首次客户触达与进度对齐',
        owner: '接盘负责人',
        modeA: { activeMin: 45, waitMin: 190, retentionPct: 42, interruptions: 3, note: '接盘人被迫重新向客户问一遍需求与报价背景，客户体验骤降。' },
        modeB: { activeMin: 25, waitMin: 95, retentionPct: 54, interruptions: 2, note: '个人 AI 写了礼貌自我介绍邮件，但答不上客户追问的上周工艺细节。' },
        modeC: { activeMin: 1, waitMin: 1, retentionPct: 99, interruptions: 0, note: '5 分钟内完成无损接管，新接任人携带完整项目脉络精准接续，客户零重复沟通。' },
      },
      {
        step: 5,
        name: '后续跟进节奏接管与旧权限安全回收',
        owner: '组织权限底座',
        modeA: { activeMin: 30, waitMin: 150, retentionPct: 38, interruptions: 2, note: '多套系统手工删账号、转客户群，遗留权限与孤儿待办频发。' },
        modeB: { activeMin: 20, waitMin: 80, retentionPct: 51, interruptions: 1, note: '个人工具账号停用后提示词与历史草稿永久丢失。' },
        modeC: { activeMin: 0, waitMin: 0, retentionPct: 99, interruptions: 0, note: '对象归属权一键转移，旧账号权限自动回收且组织知识资产完整留存于底座。' },
      },
    ],
  },
};

export function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function formatDuration(totalMinutes) {
  const mins = Math.max(0, Math.round(Number(totalMinutes) || 0));
  if (mins < 60) {
    return `${mins} 分钟`;
  }
  const hours = mins / 60;
  if (hours < 24) {
    return `${hours.toFixed(1)} 小时 (${mins}m)`;
  }
  const days = hours / 8; // 8h workday basis
  return `${hours.toFixed(1)} 小时 (约 ${days.toFixed(1)} 工作日)`;
}

export function formatCompactDuration(totalMinutes) {
  const mins = Math.max(0, Math.round(Number(totalMinutes) || 0));
  if (mins < 60) return `${mins}m`;
  return `${(mins / 60).toFixed(1)}h`;
}

export function simulateOrgFlow({
  scenarioId = 'custom_furniture_order_aftersales',
  stepIndex,
  exceptionTriggered = false,
} = {}) {
  const scenario =
    ORG_SIM_SCENARIOS[scenarioId] || ORG_SIM_SCENARIOS.custom_furniture_order_aftersales;
  const totalSteps = scenario.stages.length;
  const normalizedStep =
    stepIndex === undefined || stepIndex === null
      ? totalSteps
      : Math.max(0, Math.min(totalSteps, Math.round(Number(stepIndex))));

  const exceptionActiveNow = Boolean(
    exceptionTriggered && normalizedStep >= scenario.exceptionStageIndex
  );

  function evaluateMode(modeKey) {
    let activeMin = 0;
    let waitMin = 0;
    let interruptions = 0;
    let retentionPct = 100;
    let pausedAtException = false;
    let statusCode = normalizedStep === 0 ? 'READY' : 'IN_PROGRESS';
    let statusLabel = normalizedStep === 0 ? '待启动推演' : `推进至第 ${normalizedStep}/${totalSteps} 阶段`;
    const logs = [];
    const stageDetails = [];

    for (let i = 0; i < scenario.stages.length; i += 1) {
      const st = scenario.stages[i];
      const m = st[modeKey];
      const isExecuted = i < normalizedStep;

      if (!isExecuted) {
        stageDetails.push({
          step: st.step,
          name: st.name,
          owner: st.owner,
          state: 'PENDING',
          activeMin: m.activeMin,
          waitMin: m.waitMin,
          retentionPct: m.retentionPct,
          interruptions: m.interruptions,
          note: m.note,
        });
        continue;
      }

      // If Mode C paused at exception stage, downstream stages wait for human approval!
      if (modeKey === 'modeC' && exceptionTriggered && st.step > scenario.exceptionStageIndex) {
        stageDetails.push({
          step: st.step,
          name: st.name,
          owner: st.owner,
          state: 'BLOCKED_BY_HUMAN_GATE',
          activeMin: 0,
          waitMin: 0,
          retentionPct: retentionPct,
          interruptions: 0,
          note: '待人类审批人签发例外授权后自动续跑，绝不越权写回。',
        });
        continue;
      }

      let stActive = m.activeMin;
      let stWait = m.waitMin;
      let stInterruptions = m.interruptions;
      let stRetention = m.retentionPct;
      let stNote = m.note;
      let stState = 'COMPLETED';

      if (exceptionTriggered && st.step === scenario.exceptionStageIndex) {
        if (modeKey === 'modeA') {
          const imp = scenario.exceptionSpec.modeAImpact;
          stActive += imp.extraActiveMin;
          stWait += imp.extraWaitMin;
          stInterruptions += imp.extraInterruptions;
          stRetention = Math.max(25, stRetention - imp.contextDropPct);
          stNote = `[高危异常] ${imp.log}`;
          stState = 'EXCEPTION_CONGESTED';
        } else if (modeKey === 'modeB') {
          const imp = scenario.exceptionSpec.modeBImpact;
          stActive += imp.extraActiveMin;
          stWait += imp.extraWaitMin;
          stInterruptions += imp.extraInterruptions;
          stRetention = Math.max(35, stRetention - imp.contextDropPct);
          stNote = `[孤岛异常风险] ${imp.log}`;
          stState = 'EXCEPTION_SILO_RISK';
        } else if (modeKey === 'modeC') {
          const imp = scenario.exceptionSpec.modeCImpact;
          stActive += imp.extraActiveMin;
          stWait += imp.reviewSlaMin;
          stInterruptions += 1;
          stNote = `[例外拦截·交人决策] ${imp.log}`;
          stState = 'PAUSED_FOR_HUMAN_EXCEPTION';
          pausedAtException = true;
        }
      }

      activeMin += stActive;
      waitMin += stWait;
      interruptions += stInterruptions;
      retentionPct = stRetention;

      logs.push(`阶段 ${st.step}（${st.name}）：${stNote}`);
      stageDetails.push({
        step: st.step,
        name: st.name,
        owner: st.owner,
        state: stState,
        activeMin: stActive,
        waitMin: stWait,
        retentionPct: stRetention,
        interruptions: stInterruptions,
        note: stNote,
      });
    }

    if (pausedAtException) {
      statusCode = 'PAUSED_FOR_HUMAN_EXCEPTION';
      statusLabel = '例外暂停·已交人类审批';
    } else if (normalizedStep === totalSteps) {
      if (modeKey === 'modeA') {
        statusCode = exceptionTriggered ? 'COMPLETED_WITH_SEVERE_DELAY' : 'COMPLETED_HIGH_WAIT';
        statusLabel = exceptionTriggered ? '群聊拉扯·严重积压' : '高等待拥堵完结';
      } else if (modeKey === 'modeB') {
        statusCode = exceptionTriggered ? 'COMPLETED_WITH_SILO_RISK' : 'COMPLETED_SILO_REWORK';
        statusLabel = exceptionTriggered ? '孤岛越权/返工风险' : '局部提速·交接仍断层';
      } else {
        statusCode = 'COMPLETED_AUTONOMOUS';
        statusLabel = '自主流转闭环完成';
      }
    }

    const totalMin = activeMin + waitMin;
    const waitSharePct = totalMin > 0 ? Number(((waitMin / totalMin) * 100).toFixed(1)) : 0;

    return {
      modeKey,
      activeMin,
      waitMin,
      totalMin,
      waitSharePct,
      contextRetentionPct: normalizedStep === 0 ? 100 : retentionPct,
      humanInterruptions: interruptions,
      pausedAtException,
      statusCode,
      statusLabel,
      logs,
      stageDetails,
    };
  }

  const modeA = evaluateMode('modeA');
  const modeB = evaluateMode('modeB');
  const modeC = evaluateMode('modeC');

  const waitSavedMin = Math.max(0, modeA.waitMin - modeC.waitMin);
  const waitReductionPct =
    modeA.waitMin > 0 ? Number(((waitSavedMin / modeA.waitMin) * 100).toFixed(1)) : 0;
  const totalSpeedupRatio =
    modeC.totalMin > 0 && modeA.totalMin > 0
      ? Number((modeA.totalMin / modeC.totalMin).toFixed(1))
      : 1.0;
  const contextLiftPct = modeC.contextRetentionPct - modeA.contextRetentionPct;

  const escalationTicket = modeC.pausedAtException
    ? {
        active: true,
        status: 'PAUSED_FOR_HUMAN_EXCEPTION',
        businessObjectId: scenario.businessObjectId,
        exceptionStage: scenario.exceptionStageIndex,
        exceptionTitle: scenario.exceptionSpec.title,
        triggerSummary: scenario.exceptionSpec.triggerSummary,
        approverRole: scenario.exceptionSpec.approverRole,
        rollbackTicketId: scenario.exceptionSpec.rollbackTicketId,
        deterministicReviewSlaMin: scenario.exceptionSpec.modeCImpact.reviewSlaMin,
        evidenceChecklist: scenario.exceptionSpec.evidenceChecklist,
      }
    : {
        active: false,
        status: 'NO_EXCEPTION_TRIGGERED',
        businessObjectId: scenario.businessObjectId,
        exceptionStage: scenario.exceptionStageIndex,
        exceptionTitle: scenario.exceptionSpec.title,
        triggerSummary: scenario.exceptionSpec.triggerSummary,
        approverRole: scenario.exceptionSpec.approverRole,
        rollbackTicketId: scenario.exceptionSpec.rollbackTicketId,
        deterministicReviewSlaMin: scenario.exceptionSpec.modeCImpact.reviewSlaMin,
        evidenceChecklist: scenario.exceptionSpec.evidenceChecklist,
      };

  return {
    schemaVersion: 'nexusclaw.org-flow-sim.v1',
    scenario: {
      id: scenario.id,
      name: scenario.name,
      shortName: scenario.shortName,
      referencePrototype: scenario.referencePrototype,
      businessObjectId: scenario.businessObjectId,
      totalSteps,
      exceptionStageIndex: scenario.exceptionStageIndex,
    },
    replay: {
      stepIndex: normalizedStep,
      totalSteps,
      exceptionTriggered: Boolean(exceptionTriggered),
      exceptionActiveNow,
    },
    modes: {
      modeA: { ...ORG_MODES.human_oa_chat, ...modeA },
      modeB: { ...ORG_MODES.copilot_silo, ...modeB },
      modeC: { ...ORG_MODES.nexusclaw_org_os, ...modeC },
    },
    comparison: {
      waitSavedMin,
      waitReductionPct,
      totalSpeedupRatio,
      contextLiftPct,
      interruptionsAvoided: Math.max(0, modeA.humanInterruptions - modeC.humanInterruptions),
    },
    escalationTicket,
  };
}

export function renderOrgSimSvg(sim) {
  const { scenario, replay, modes, comparison, escalationTicket } = sim;
  const laneList = [
    { data: modes.modeA, activeColor: '#475569', waitColor: '#be123c' },
    { data: modes.modeB, activeColor: '#1e3a5f', waitColor: '#d97706' },
    { data: modes.modeC, activeColor: '#0f766e', waitColor: '#f59e0b' },
  ];

  const maxTotalMin = Math.max(modes.modeA.totalMin, modes.modeB.totalMin, modes.modeC.totalMin, 60);
  const barTrackWidth = 370;

  const lanesSvg = laneList
    .map((lane, idx) => {
      const y = 84 + idx * 66;
      const d = lane.data;
      const totalBarW = Math.max(
        d.totalMin > 0 ? 18 : 0,
        Math.round((d.totalMin / maxTotalMin) * barTrackWidth)
      );
      const activeW =
        d.totalMin > 0 ? Math.max(6, Math.round((d.activeMin / d.totalMin) * totalBarW)) : 0;
      const waitW = Math.max(0, totalBarW - activeW);
      const summaryText = `总计 ${formatCompactDuration(d.totalMin)} (干活 ${formatCompactDuration(d.activeMin)} / 等待 ${formatCompactDuration(d.waitMin)})`;
      const metaText = `上下文保留 ${d.contextRetentionPct}% | 人类打断 ${d.humanInterruptions} 次 | ${d.statusLabel}`;

      return [
        `  <rect x="20" y="${y}" width="720" height="56" rx="7" fill="${d.pausedAtException ? '#fffbeb' : '#f8fafc'}" stroke="${d.pausedAtException ? '#b45309' : '#e2e8f0'}" stroke-width="1" />`,
        `  <text x="32" y="${y + 20}" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0f172a">${escapeXml(d.shortLabel)}</text>`,
        `  <text x="32" y="${y + 42}" font-family="ui-monospace, Menlo, monospace" font-size="10" fill="#475569">${escapeXml(metaText)}</text>`,
        `  <rect x="352" y="${y + 11}" width="${barTrackWidth}" height="18" rx="4" fill="#e2e8f0" />`,
        activeW > 0
          ? `  <rect x="352" y="${y + 11}" width="${activeW}" height="18" rx="4" fill="${lane.activeColor}" />`
          : '',
        waitW > 0
          ? `  <rect x="${352 + activeW}" y="${y + 11}" width="${waitW}" height="18" rx="4" fill="${lane.waitColor}" />`
          : '',
        `  <text x="352" y="${y + 44}" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700" fill="#1e293b">${escapeXml(summaryText)}</text>`,
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const bottomBg = escalationTicket.active ? '#fffbeb' : '#ecfdf5';
  const bottomStroke = escalationTicket.active ? '#b45309' : '#0f766e';
  const bottomTitle = escalationTicket.active
    ? `高危例外自动熔断接管 · ${escalationTicket.status} · 回滚票据 ${escalationTicket.rollbackTicketId}`
    : `对比结论（第 ${replay.stepIndex}/${replay.totalSteps} 阶段）：等待时长压降 ${comparison.waitReductionPct}% · 端到端提速 ${comparison.totalSpeedupRatio}x`;
  const bottomLine1 = escalationTicket.active
    ? `触发原因：${escalationTicket.exceptionTitle} | 推送审批人：${escalationTicket.approverRole}`
    : `跨岗上下文保留提升 +${comparison.contextLiftPct}% (${modes.modeA.contextRetentionPct}% -> ${modes.modeC.contextRetentionPct}%) | 减少人类无谓打断 ${comparison.interruptionsAvoided} 次`;
  const bottomLine2 = escalationTicket.active
    ? `Mode C 在第 ${escalationTicket.exceptionStage} 阶段原地暂停写回，附带完整业务对象证据链（预期人工复核 SLA ${escalationTicket.deterministicReviewSlaMin} 分钟），证明可控人机边界。`
    : `对象编号 ${scenario.businessObjectId} · ${scenario.referencePrototype} · 轻量试点建议优先 Dify/Coze/n8n`;

  const badgeText = replay.exceptionTriggered ? '异常演练模式 ON' : '标准流转模式';
  const badgeFill = replay.exceptionTriggered ? '#be123c' : '#0f766e';

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 360" role="img" aria-label="人类串联组织 vs AI原生自主流转时间轴对比图">',
    '  <rect x="0" y="0" width="760" height="360" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />',
    '  <rect x="0" y="0" width="760" height="62" rx="10" fill="#1e3a5f" />',
    '  <rect x="0" y="52" width="760" height="10" fill="#1e3a5f" />',
    `  <text x="20" y="26" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="14" font-weight="700" fill="#ffffff">NexusClaw 组织流转沙盘对比 · ${escapeXml(scenario.shortName)}</text>`,
    `  <text x="20" y="47" font-family="ui-monospace, Menlo, monospace" font-size="11" fill="#cbd5e1">推演进度 Step ${replay.stepIndex}/${replay.totalSteps} | 业务对象 ${escapeXml(scenario.businessObjectId)} | 深色=有效干活 · 红/橙=人类排队等待</text>`,
    `  <rect x="614" y="14" width="126" height="32" rx="6" fill="${badgeFill}" />`,
    `  <text x="677" y="34" text-anchor="middle" font-family="PingFang SC, sans-serif" font-size="11" font-weight="700" fill="#ffffff">${escapeXml(badgeText)}</text>`,
    lanesSvg,
    `  <rect x="20" y="284" width="720" height="62" rx="8" fill="${bottomBg}" stroke="${bottomStroke}" stroke-width="1.5" />`,
    `  <text x="34" y="304" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="${bottomStroke}">${escapeXml(bottomTitle)}</text>`,
    `  <text x="34" y="322" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="10" fill="#1e293b">${escapeXml(bottomLine1)}</text>`,
    `  <text x="34" y="338" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="10" fill="#475569">${escapeXml(bottomLine2)}</text>`,
    '</svg>',
  ].join('\n');
}

export function buildOrgSimMarkdown(sim) {
  const { scenario, replay, modes, comparison, escalationTicket } = sim;
  const mA = modes.modeA;
  const mB = modes.modeB;
  const mC = modes.modeC;

  const lines = [
    '# 人类串联组织 vs AI 原生自主流转高管沙盘简报（NexusClaw Tool #22）',
    '',
    '> **客观适用边界**：若团队规模在 25 人以下或仅处于 1–2 周局部 POC 验证阶段，直接采用 **Dify / Coze / n8n** 等轻量工作流编排工具更快、更省；本沙盘展示的是跨部门、多级审批与人员异动高频场景下，统一业务对象底座与例外接管机制的结构性差异。',
    '',
    '## 一、推演场景与边界设定',
    `- **推演场景**：${scenario.name}`,
    `- **脱敏行业原型**：${scenario.referencePrototype}`,
    `- **业务对象主编号**：\`${scenario.businessObjectId}\``,
    `- **当前推演进度**：第 ${replay.stepIndex} / ${replay.totalSteps} 阶段`,
    `- **高危业务异常注入**：${replay.exceptionTriggered ? '已开启（检验人类例外接管与可回滚边界）' : '未开启（标准常规流转路径）'}`,
    '',
    '## 二、三种组织运作模式实测对比',
    '| 模式 | 有效作业时间 | 人类等待/排队时间 | 总周期耗时 | 等待占比 | 上下文保留率 | 人类打断次数 | 当前状态 |',
    '| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |',
    `| ${mA.shortLabel} | ${formatDuration(mA.activeMin)} | ${formatDuration(mA.waitMin)} | ${formatDuration(mA.totalMin)} | ${mA.waitSharePct}% | ${mA.contextRetentionPct}% | ${mA.humanInterruptions} 次 | ${mA.statusLabel} |`,
    `| ${mB.shortLabel} | ${formatDuration(mB.activeMin)} | ${formatDuration(mB.waitMin)} | ${formatDuration(mB.totalMin)} | ${mB.waitSharePct}% | ${mB.contextRetentionPct}% | ${mB.humanInterruptions} 次 | ${mB.statusLabel} |`,
    `| ${mC.shortLabel} | ${formatDuration(mC.activeMin)} | ${formatDuration(mC.waitMin)} | ${formatDuration(mC.totalMin)} | ${mC.waitSharePct}% | ${mC.contextRetentionPct}% | ${mC.humanInterruptions} 次 | ${mC.statusLabel} |`,
    '',
    '## 三、关键人效与可控性结论',
    `- **等待时长消除**：Mode C 相对 Mode A 减少等待 **${formatDuration(comparison.waitSavedMin)}**（压降 **${comparison.waitReductionPct}%**，端到端耗时比为 **${comparison.totalSpeedupRatio}x**）。`,
    `- **跨岗上下文留存**：从 Mode A 的 **${mA.contextRetentionPct}%** 提升至 Mode C 的 **${mC.contextRetentionPct}%**（提升 **+${comparison.contextLiftPct}%**）。`,
    `- **人类打断次数**：减少 **${comparison.interruptionsAvoided} 次** 反复催办与群聊追问。`,
    '',
  ];

  if (escalationTicket.active) {
    lines.push(
      '## 四、高危异常自动拦截与人类接管凭据（Human-in-the-Loop 边界实证）',
      `- **熔断状态**：\`${escalationTicket.status}\`（第 ${escalationTicket.exceptionStage} 阶段原地暂停下游写回）`,
      `- **异常事件**：${escalationTicket.exceptionTitle}`,
      `- **触发详情**：${escalationTicket.triggerSummary}`,
      `- **指定审批角色**：${escalationTicket.approverRole}（携带证据链复核参考 SLA：${escalationTicket.deterministicReviewSlaMin} 分钟）`,
      `- **一键回滚票据**：\`${escalationTicket.rollbackTicketId}\``,
      '- **自动打包证据清单**：',
      ...escalationTicket.evidenceChecklist.map((item) => `  - ${item}`),
      ''
    );
  }

  return lines.join('\n');
}

export function buildOrgSimJson(sim) {
  return JSON.stringify(sim, null, 2);
}
