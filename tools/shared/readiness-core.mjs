/**
 * NexusClaw Enterprise AI Agent Production Security & Governance Readiness Scoring Engine
 * 30 weighted engineering audit controls across 5 pillars.
 * Pure ES module (zero dependencies, browser & Node.js 22+ compatible).
 */

export const ANSWER_STATES = [
  { id: 'implemented', label: '已落地', factor: 1.0 },
  { id: 'partial', label: '部分实现', factor: 0.5 },
  { id: 'missing', label: '未覆盖', factor: 0.0 },
  { id: 'na', label: '不适用', factor: null }
];

export const PRIORITY_WEIGHTS = {
  P0: 5,
  P1: 3,
  P2: 2
};

export const PILLARS = [
  {
    id: 'archiving',
    name: '结构化业务归档',
    shortName: '结构化归档',
    description: '将碎片化对话转化为可校验、可追溯、可交接的结构化企业业务资产。'
  },
  {
    id: 'rbac',
    name: '多区域与五层 RBAC',
    shortName: '五层 RBAC',
    description: '基于服务端可信身份执行 组织 > 对象 > 字段 > 记录 > 动作 隔离。'
  },
  {
    id: 'pii',
    name: '门外 PII 脱敏网关',
    shortName: '门外 PII 脱敏',
    description: '请求离开企业边界前执行上下文感知脱敏，避免正则漏检与单号误杀。'
  },
  {
    id: 'hitl',
    name: 'HITL 写回审批与回滚',
    shortName: 'HITL 与回滚',
    description: '对资金、合同、批量变更执行人工差异确认、参数锁定及失败事务补偿。'
  },
  {
    id: 'audit',
    name: '沙箱回放与全链路审计',
    shortName: '沙箱与审计',
    description: '变更上线前离线回归验证，生产期全量不可篡改审计与一键熔断。'
  }
];

export const AUDIT_ITEMS = [
  // Pillar 1: Structured Business Archiving (6 items)
  {
    id: 'ARCH-01',
    pillarId: 'archiving',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '强制 Schema 校验的结构化字段抽取',
    description: '对话沉淀为客户/工单档案前，必须通过强类型 JSON Schema（枚举、数值区间、必填项）校验，禁止自由文本直写核心业务库。',
    remediation: '在入库网关引入 JSON Schema 校验器，校验失败自动路由至人工修正队列而非静默落库。'
  },
  {
    id: 'ARCH-02',
    pillarId: 'archiving',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '业务主标识确定性绑定',
    description: '每条归档记录强制绑定业务单据主键（如客户编号、工单号、订单号），消除无法检索的孤立对话碎片。',
    remediation: '建立实体解析服务，在归档落盘前强制关联 ERP/CRM 主键并拒绝无归属记录写入。'
  },
  {
    id: 'ARCH-03',
    pillarId: 'archiving',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '归档字段与原始对话双向溯源',
    description: '保留结构化字段对应的原始对话片段引用、抽取模型版本号及置信度评分，方便质检复核。',
    remediation: '在归档元数据表增加 source_turn_id、extractor_version 与 confidence 字段。'
  },
  {
    id: 'ARCH-04',
    pillarId: 'archiving',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '缺失字段澄清机制（防幻觉补齐）',
    description: '当关键业务字段缺失或模糊时，Agent 主动发起追问或标记待补充，禁止用模型猜测值静默填充。',
    remediation: '在抽取提示词与后置规则中显式允许 null/pending 状态，并将未确认字段高亮交由业务员补录。'
  },
  {
    id: 'ARCH-05',
    pillarId: 'archiving',
    priority: 'P2',
    weight: PRIORITY_WEIGHTS.P2,
    title: '幂等归档写入与增量冲突合并',
    description: '同一业务事件多次对话重试时具备幂等键与字段级版本合并策略，防止重复建档或覆盖旧记录。',
    remediation: '基于业务主键 + 事件类型构造幂等键，并配置乐观锁版本号冲突检测。'
  },
  {
    id: 'ARCH-06',
    pillarId: 'archiving',
    priority: 'P2',
    weight: PRIORITY_WEIGHTS.P2,
    title: '人员离职与跨门店档案一键移交',
    description: '导购、销售或售后工程师转岗/离职时，可按组织/客户实体批量移交结构化档案，避免业务资产流失。',
    remediation: '将档案所有权与个人聊天会话解耦，挂载至门店/大区组织实体并支持批量改派负责人。'
  },

  // Pillar 2: Multi-Region & 5-Layer RBAC (6 items)
  {
    id: 'RBAC-01',
    pillarId: 'rbac',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '服务端可信身份与区域上下文注入',
    description: '用户 ID、角色、所属门店及大区代码由服务端 SSO/JWT 强注入，严禁由 Prompt 文本或 LLM 工具参数自行传入。',
    remediation: '将工具执行层的所有租户/区域参数从 LLM Schema 中移除，改由网关侧透传签名上下文。'
  },
  {
    id: 'RBAC-02',
    pillarId: 'rbac',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '数仓与业务库行级区域隔离谓词',
    description: '跨区域查询（如华东/华南/华北）强制附加行级隔离 WHERE 谓词或数据库 RLS 策略，阻断跨区越权扫描。',
    remediation: '在数仓查询代理层强制绑定参数化区域视图（CREATE VIEW / RLS Policy），禁用原生自由 SQL 直连。'
  },
  {
    id: 'RBAC-03',
    pillarId: 'rbac',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '五层细粒度权限模型全覆盖',
    description: '权限评估链完整覆盖 组织(Org) > 对象(Object) > 字段(Field) > 记录(Record) > 动作(Action) 五个层级。',
    remediation: '采用声明式策略引擎统一编排五层规则，并在工具网关入口执行默认拒绝（Default-Deny）。'
  },
  {
    id: 'RBAC-04',
    pillarId: 'rbac',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '高敏业务列字段级裁剪与掩码',
    description: '毛利率、渠道返利、底价、身份证号等敏感列在数据返回模型上下文前，已按角色完成裁剪或遮蔽。',
    remediation: '在数据适配器层实施列白名单投影（Column Projection），严禁 SELECT * 返回全列给 LLM。'
  },
  {
    id: 'RBAC-05',
    pillarId: 'rbac',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '工具与 MCP 凭证最小权限隔离',
    description: '不同业务域 Agent 使用独立只读/受限服务账号，杜绝所有工具共用高权限管理员 DB 凭证。',
    remediation: '按只读分析、工单写入、审计导出拆分子账号，并配置凭证短期轮换。'
  },
  {
    id: 'RBAC-06',
    pillarId: 'rbac',
    priority: 'P2',
    weight: PRIORITY_WEIGHTS.P2,
    title: '组织架构变更分钟级权限失效',
    description: '员工转区、降权或离职后，企业通讯录同步至权限引擎并在分钟级内撤销旧会话访问资格。',
    remediation: '接入企微/钉钉/HRIS 组织变更 Webhook，并缩短权限缓存 TTL 至 5 分钟以内。'
  },

  // Pillar 3: Pre-Model PII Redaction (6 items)
  {
    id: 'PII-01',
    pillarId: 'pii',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '出域前门外网关（Pre-Model）强制脱敏',
    description: '所有发往外部或云端大模型 API 的 Prompt 与工具检索结果，必须在企业边界网关完成令牌化脱敏。',
    remediation: '部署独立出域代理网关，统一拦截模型 API 流量并禁止应用代码直连公网模型端点。'
  },
  {
    id: 'PII-02',
    pillarId: 'pii',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '核心敏感实体校验级精准识别',
    description: '覆盖手机号、居民身份证（含 GB11643 校验）、银行卡（含 Luhn）、邮箱及跨境 IBAN/SSN 等敏感实体。',
    remediation: '将纯正则脚本替换为带算法校验（Mod-11 / Luhn / Mod-97）的多级识别引擎。'
  },
  {
    id: 'PII-03',
    pillarId: 'pii',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '抗混淆与全角字符归一化能力',
    description: '能稳定捕获插入空格、短横线、全角数字及 [at] 变体等客服常见手工输入混淆格式。',
    remediation: '在脱敏前增加全角转半角、空白分隔符归一化与原始偏移映射管线。'
  },
  {
    id: 'PII-04',
    pillarId: 'pii',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '业务编码防误杀上下文抑制',
    description: '能根据 JSON 键名与编码前缀区分真实 PII 与订单号/SKU/BOM 料号/设备序列号，保障业务推理完整。',
    remediation: '引入结构化键名白名单与业务前缀规则（ORD-/SKU-/BOM-/SN-），避免误伤单号导致回答失真。'
  },
  {
    id: 'PII-05',
    pillarId: 'pii',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '按访问角色分级还原脱敏令牌',
    description: '模型响应回传前端时，按登录者角色执行分级还原（如一线仅见掩码、区域主管可看电话、审计员受控还原）。',
    remediation: '将脱敏 Vault 还原服务与 RBAC 角色绑定，按实体类型配置 masked/full 还原策略矩阵。'
  },
  {
    id: 'PII-06',
    pillarId: 'pii',
    priority: 'P2',
    weight: PRIORITY_WEIGHTS.P2,
    title: '脱敏映射字典短期 TTL 与防明文落盘',
    description: 'Vault 令牌映射表采用内存/加密存储与会话级 TTL，应用常规调试日志严禁打印脱敏前明文。',
    remediation: '为 Vault 设置 15–60 分钟自动过期并启用 KMS 加密，审计所有日志中间件防止明文泄露。'
  },

  // Pillar 4: HITL Write Approval & Rollback (6 items)
  {
    id: 'HITL-01',
    pillarId: 'hitl',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '高危业务写回强制人工审批（HITL）',
    description: '涉及资金退款、折扣审批、合同修改、客户批量更新或删除的写回动作，必须暂停执行并经授权人确认。',
    remediation: '在工具注册表中标记 write_high_risk 动作等级，未携带有效人工审批票据一律拒绝执行。'
  },
  {
    id: 'HITL-02',
    pillarId: 'hitl',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '审批界面展示结构化前后差异（Diff）',
    description: '审批卡片必须展示变更前值、变更后值、目标表/主键与预计影响行数，而非仅展示模型生成的自然语言摘要。',
    remediation: '由工具网关直接生成确定性变更 Diff 载荷渲染审批单，杜绝模型粉饰或遗漏关键参数。'
  },
  {
    id: 'HITL-03',
    pillarId: 'hitl',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '写回失败事务补偿与快照回滚',
    description: '核心写回前自动记录目标记录快照，执行部分失败或业务误批时可在受控窗口内执行回滚或冲正补偿。',
    remediation: '为所有写回工具实现前置快照抓取与配套补偿接口（Saga / 冲正单机制）。'
  },
  {
    id: 'HITL-04',
    pillarId: 'hitl',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '写操作速率限流与影响行数熔断',
    description: '限制单用户/单会话每分钟写回次数与单次最大影响记录数，防御 Prompt 注入引发批量误改。',
    remediation: '在写回网关配置单次 max_affected_rows 阈值（如 <= 10）与令牌桶限流策略。'
  },
  {
    id: 'HITL-05',
    pillarId: 'hitl',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '审批参数哈希绑定防篡改（防 TOCTOU）',
    description: '人工审批通过后签发一次性令牌并绑定执行参数 SHA-256 哈希，防止执行阶段被模型二次改参。',
    remediation: '执行端重新计算入参规范化哈希并与审批票据比对，不一致则立刻中止并触发安全告警。'
  },
  {
    id: 'HITL-06',
    pillarId: 'hitl',
    priority: 'P2',
    weight: PRIORITY_WEIGHTS.P2,
    title: '审批超时自动作废不默认放行',
    description: '待审批高危任务超过约定有效期（如 24 小时）自动置为过期取消，严禁超时自动审批通过。',
    remediation: '设置状态机 TTL 过期策略为 EXPIRED_DENY，并推送待办失效通知给发起人。'
  },

  // Pillar 5: Sandbox Replay & Auditability (6 items)
  {
    id: 'AUD-01',
    pillarId: 'audit',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '全链路不可篡改操作审计日志',
    description: '完整留存操作人、区域、脱敏后输入、工具入参/结果摘要、HITL 审批人、策略版本及精确时间戳。',
    remediation: '将审计事件写入 WORM（只写一次）或独立只追加审计库，禁止业务服务账号删除/改写日志。'
  },
  {
    id: 'AUD-02',
    pillarId: 'audit',
    priority: 'P0',
    weight: PRIORITY_WEIGHTS.P0,
    title: '发布前离线沙箱回归回放验收',
    description: '每次 Prompt 调整、模型切换或 RBAC 规则变更前，均在离线沙箱运行脱敏历史用例集验证越权与准确率。',
    remediation: '沉淀至少 50 条覆盖正常/越权/脱敏/边界场景的回归用例集，并接入 CI/CD 发布门禁。'
  },
  {
    id: 'AUD-03',
    pillarId: 'audit',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '越权尝试告警与单工具一键熔断',
    description: '连续命中越权拒绝、异常批量查询或注入特征时实时告警，并支持按租户或工具粒度秒级降级关闭。',
    remediation: '建立工具级特性开关（Kill Switch）与异常频率告警规则，定期演练降级预案。'
  },
  {
    id: 'AUD-04',
    pillarId: 'audit',
    priority: 'P1',
    weight: PRIORITY_WEIGHTS.P1,
    title: '审计证据按单号与时间窗一键导出',
    description: '支持按业务单号、操作员或区域时间窗导出结构化审计包，快速响应内审或合规抽查。',
    remediation: '提供标准化的 CSV/JSON/Markdown 审计导出接口并记录导出行为本身。'
  },
  {
    id: 'AUD-05',
    pillarId: 'audit',
    priority: 'P2',
    weight: PRIORITY_WEIGHTS.P2,
    title: '治理与稳定性核心指标可观测',
    description: '持续监控脱敏拦截率、越权拒绝数、HITL 驳回率、工具超时率及 P95 响应延迟。',
    remediation: '搭建治理观测看板，将异常指标纳入日常 SRE 巡检。'
  },
  {
    id: 'AUD-06',
    pillarId: 'audit',
    priority: 'P2',
    weight: PRIORITY_WEIGHTS.P2,
    title: '模型与策略版本快照精准复现',
    description: '保留历史请求对应的模型版本、系统指令哈希与 RBAC 策略快照，支持任意历史决策按版本快照精准复现。',
    remediation: '在审计记录中绑定 prompt_version、policy_version 与 model_snapshot_id。'
  }
];

function buildAnswerMap(overrides = {}, defaultState = 'missing') {
  const map = {};
  for (const item of AUDIT_ITEMS) {
    map[item.id] = overrides[item.id] ?? defaultState;
  }
  return map;
}

export const READINESS_PRESETS = [
  {
    id: 'custom-furniture-retail',
    label: '某头部定制家居企业（门店导购与售后归档）',
    badge: '典型初期痛点：缺门外脱敏与回滚',
    description: '已完成基础结构化建档与门店账号区分，但仍存在简单正则脱敏、写回缺少快照回滚与沙箱回归不足等红线缺口。',
    answers: buildAnswerMap({
      'ARCH-01': 'implemented', 'ARCH-02': 'implemented', 'ARCH-03': 'partial', 'ARCH-04': 'partial', 'ARCH-05': 'missing', 'ARCH-06': 'implemented',
      'RBAC-01': 'implemented', 'RBAC-02': 'partial', 'RBAC-03': 'partial', 'RBAC-04': 'missing', 'RBAC-05': 'implemented', 'RBAC-06': 'partial',
      'PII-01': 'missing', 'PII-02': 'partial', 'PII-03': 'missing', 'PII-04': 'missing', 'PII-05': 'missing', 'PII-06': 'partial',
      'HITL-01': 'implemented', 'HITL-02': 'partial', 'HITL-03': 'missing', 'HITL-04': 'partial', 'HITL-05': 'missing', 'HITL-06': 'implemented',
      'AUD-01': 'implemented', 'AUD-02': 'missing', 'AUD-03': 'partial', 'AUD-04': 'implemented', 'AUD-05': 'partial', 'AUD-06': 'missing'
    })
  },
  {
    id: 'medical-device-dw-bi',
    label: '某医疗设备企业（阿里云数仓分区域 BI）',
    badge: '数仓隔离扎实，归档与回放待补齐',
    description: '重点保障华东/华南/华北数仓行级隔离与审计留痕，写回场景标记不适用，但在离线沙箱回归与对话归档存在短板。',
    answers: buildAnswerMap({
      'ARCH-01': 'partial', 'ARCH-02': 'implemented', 'ARCH-03': 'missing', 'ARCH-04': 'partial', 'ARCH-05': 'na', 'ARCH-06': 'partial',
      'RBAC-01': 'implemented', 'RBAC-02': 'implemented', 'RBAC-03': 'implemented', 'RBAC-04': 'implemented', 'RBAC-05': 'implemented', 'RBAC-06': 'partial',
      'PII-01': 'implemented', 'PII-02': 'implemented', 'PII-03': 'partial', 'PII-04': 'implemented', 'PII-05': 'partial', 'PII-06': 'implemented',
      'HITL-01': 'na', 'HITL-02': 'na', 'HITL-03': 'na', 'HITL-04': 'na', 'HITL-05': 'na', 'HITL-06': 'na',
      'AUD-01': 'implemented', 'AUD-02': 'partial', 'AUD-03': 'implemented', 'AUD-04': 'implemented', 'AUD-05': 'partial', 'AUD-06': 'partial'
    })
  },
  {
    id: 'manufacturing-aftersales',
    label: '先进制造售后工单（备件写回与派单）',
    badge: '审批较成熟，缺跨区隔离与抗混淆脱敏',
    description: '售后派单与退款已具备较完善的 HITL 审批流与回滚，但在多区域隔离、BOM 料号防误杀与全链路回放仍需加强。',
    answers: buildAnswerMap({
      'ARCH-01': 'implemented', 'ARCH-02': 'implemented', 'ARCH-03': 'implemented', 'ARCH-04': 'partial', 'ARCH-05': 'implemented', 'ARCH-06': 'partial',
      'RBAC-01': 'implemented', 'RBAC-02': 'missing', 'RBAC-03': 'partial', 'RBAC-04': 'partial', 'RBAC-05': 'implemented', 'RBAC-06': 'partial',
      'PII-01': 'partial', 'PII-02': 'partial', 'PII-03': 'missing', 'PII-04': 'missing', 'PII-05': 'partial', 'PII-06': 'partial',
      'HITL-01': 'implemented', 'HITL-02': 'implemented', 'HITL-03': 'implemented', 'HITL-04': 'implemented', 'HITL-05': 'partial', 'HITL-06': 'implemented',
      'AUD-01': 'implemented', 'AUD-02': 'partial', 'AUD-03': 'partial', 'AUD-04': 'implemented', 'AUD-05': 'implemented', 'AUD-06': 'partial'
    })
  },
  {
    id: 'baseline-pass',
    label: '生产准入达标参考基线',
    badge: '全部 P0 已落地',
    description: '全部 P0 阻断红线已落地、P1/P2 大部分覆盖的参考状态，可用于对照目标水位。',
    answers: buildAnswerMap({
      'ARCH-05': 'partial',
      'RBAC-06': 'partial',
      'PII-06': 'partial',
      'HITL-06': 'partial',
      'AUD-05': 'partial',
      'AUD-06': 'partial'
    }, 'implemented')
  },
  {
    id: 'reset-blank',
    label: '重置为全部未评估（未覆盖）',
    badge: '从零开始自检',
    description: '将全部 30 项重置为未覆盖，便于团队逐项打分。',
    answers: buildAnswerMap({}, 'missing')
  }
];

const STATE_FACTOR = {
  implemented: 1.0,
  partial: 0.5,
  missing: 0.0,
  na: null
};

const PRIORITY_RANK = { P0: 0, P1: 1, P2: 2 };
const STATE_URGENCY = { missing: 0, partial: 1 };

/**
 * Evaluate 30-item readiness assessment.
 */
export function evaluateReadiness(rawAnswers = {}) {
  const answers = {};
  for (const item of AUDIT_ITEMS) {
    const val = rawAnswers[item.id];
    answers[item.id] = Object.prototype.hasOwnProperty.call(STATE_FACTOR, val) ? val : 'missing';
  }

  let totalWeight = 0;
  let earnedWeight = 0;
  let applicableCount = 0;

  const p0HardBlockers = [];
  const p0PartialRisks = [];
  const remediationItems = [];

  const pillarScores = PILLARS.map((pillar) => {
    const items = AUDIT_ITEMS.filter((i) => i.pillarId === pillar.id);
    let pTotal = 0;
    let pEarned = 0;
    let implementedCount = 0;
    let partialCount = 0;
    let missingCount = 0;
    let naCount = 0;
    let p0MissingCount = 0;
    let p0PartialCount = 0;

    for (const item of items) {
      const state = answers[item.id];
      const factor = STATE_FACTOR[state];
      if (state === 'implemented') implementedCount += 1;
      else if (state === 'partial') partialCount += 1;
      else if (state === 'missing') missingCount += 1;
      else naCount += 1;

      if (factor !== null) {
        pTotal += item.weight;
        pEarned += item.weight * factor;
        totalWeight += item.weight;
        earnedWeight += item.weight * factor;
        applicableCount += 1;

        if (state === 'missing' || state === 'partial') {
          if (item.priority === 'P0') {
            if (state === 'missing') {
              p0MissingCount += 1;
              p0HardBlockers.push({ ...item, state, pillarName: pillar.name });
            } else {
              p0PartialCount += 1;
              p0PartialRisks.push({ ...item, state, pillarName: pillar.name });
            }
          }
          remediationItems.push({
            ...item,
            state,
            pillarName: pillar.name,
            gapWeight: item.weight * (1 - factor)
          });
        }
      }
    }

    const score = pTotal > 0 ? Math.round((pEarned / pTotal) * 100) : null;
    return {
      ...pillar,
      score,
      totalCount: items.length,
      applicableCount: items.length - naCount,
      implementedCount,
      partialCount,
      missingCount,
      naCount,
      p0MissingCount,
      p0PartialCount
    };
  });

  const overallScore = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;

  // Sort roadmap: P0 missing -> P0 partial -> P1 missing -> P1 partial -> P2 missing -> P2 partial
  remediationItems.sort((a, b) => {
    const prDiff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    if (prDiff !== 0) return prDiff;
    const stDiff = STATE_URGENCY[a.state] - STATE_URGENCY[b.state];
    if (stDiff !== 0) return stDiff;
    return a.id.localeCompare(b.id);
  });

  let grade;
  if (applicableCount === 0) {
    grade = {
      code: 'UNASSESSED',
      label: '未纳入有效评估项',
      tone: 'neutral',
      summary: '所有检查项均标记为“不适用”，请至少保留适用的业务安全控制项以生成验收结论。'
    };
  } else if (p0HardBlockers.length > 0 || overallScore < 50) {
    grade = {
      code: 'BLOCKED',
      label: '禁止直接生产上线（存在 P0 红线阻断项）',
      tone: 'danger',
      summary: `当前加权得分 ${overallScore}/100，仍有 ${p0HardBlockers.length} 项 P0 红线控制项完全未覆盖。建议暂停全量放量，仅在隔离测试环境整改 P0 项后再复检。`
    };
  } else if (p0PartialRisks.length > 0 || overallScore < 75) {
    grade = {
      code: 'CONDITIONAL',
      label: '仅限小范围灰度（需补齐未闭环风险项）',
      tone: 'warn',
      summary: `当前加权得分 ${overallScore}/100，无完全缺失的 P0 项，但仍有 ${p0PartialRisks.length} 项 P0 处于部分实现状态。建议先限制在内部低风险灰度白名单运行，并按整改路线图收敛。`
    };
  } else {
    grade = {
      code: 'PRODUCTION_READY',
      label: overallScore >= 90 ? '满足生产准入基线（高成熟度治理）' : '满足生产准入基线',
      tone: 'ok',
      summary: `当前加权得分 ${overallScore}/100，全部适用 P0 红线项已落地闭环。可按常规变更流程上线，并持续执行离线沙箱回归与周期审计抽检。`
    };
  }

  return {
    answers,
    overallScore,
    applicableCount,
    totalItems: AUDIT_ITEMS.length,
    grade,
    pillarScores,
    p0HardBlockers,
    p0PartialRisks,
    p0Blockers: [...p0HardBlockers, ...p0PartialRisks],
    roadmap: remediationItems
  };
}

export function generateReadinessMarkdown(evaluation, contextLabel = '企业 AI Agent 生产准入自检') {
  const { overallScore, applicableCount, totalItems, grade, pillarScores, p0HardBlockers, p0PartialRisks, roadmap } = evaluation;
  const dateStr = new Date().toISOString().slice(0, 10);

  const pillarRows = pillarScores
    .map((p) => `| ${p.name} | ${p.score === null ? 'N/A' : `${p.score}/100`} | ${p.implementedCount} | ${p.partialCount} | ${p.missingCount} | ${p.naCount} | ${p.p0MissingCount} |`)
    .join('\n');

  const blockerSection =
    p0HardBlockers.length === 0 && p0PartialRisks.length === 0
      ? '- 当前无未闭环 P0 阻断项。'
      : [
          ...p0HardBlockers.map((b) => `- **[P0 阻断 · 未覆盖] ${b.id} ${b.title}**（${b.pillarName}）：${b.remediation}`),
          ...p0PartialRisks.map((b) => `- **[P0 风险 · 部分实现] ${b.id} ${b.title}**（${b.pillarName}）：${b.remediation}`)
        ].join('\n');

  const roadmapRows =
    roadmap.length === 0
      ? '| — | — | 无待整改项 | — | — |'
      : roadmap
          .map(
            (r, idx) =>
              `| ${idx + 1} | ${r.priority} (${r.state === 'missing' ? '未覆盖' : '部分实现'}) | ${r.id} ${r.title} | ${r.pillarName} | ${r.remediation} |`
          )
          .join('\n');

  return `# 企业 AI Agent 上线前安全验收评估报告

- **评估场景**：${contextLabel}
- **评估日期**：${dateStr}
- **综合得分**：**${overallScore} / 100**（有效评估 ${applicableCount} / ${totalItems} 项）
- **验收结论**：**${grade.label}**
- **结论说明**：${grade.summary}

## 1. 五大治理支柱得分明细
| 治理支柱 | 得分 | 已落地 | 部分实现 | 未覆盖 | 不适用 | P0 阻断数 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
${pillarRows}

## 2. P0 上线红线阻断与风险清单
${blockerSection}

## 3. 优先级整改路线图（共 ${roadmap.length} 项）
| 排序 | 级别与现状 | 控制项 | 所属支柱 | 推荐工程整改动作 |
| ---: | :--- | :--- | :--- | :--- |
${roadmapRows}

> 适用边界说明：本清单面向接入企业生产数据、多区域权限或业务写回的 AI Agent 生产准入验收。若当前项目仅用于 1–2 周内部知识库验证 POC 或个人效率任务，建议直接使用 Dify / Coze / n8n 等轻量工具，无需套用全量 30 项生产治理控制。
`;
}
