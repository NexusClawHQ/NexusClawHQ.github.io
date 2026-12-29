/**
 * Tool 8: Global AI Regulations -> Deterministic Technical Defense Mapper — Core Engine
 * Pure ESM, zero external dependencies, aligned verbatim with FLG-04 v1 (n=6,000),
 * FLG-04 v2 (n=15,000), and FLG-02 RSI (30,550 resets).
 */

export const JURISDICTIONS = [
  {
    id: 'cn_pipl',
    code: 'CN-PIPL',
    label: '中国《个人信息保护法》PIPL & 数据安全规范',
    shortLabel: '中国 PIPL & 数据安全',
    localePack: 'zh-CN',
    summary: '覆盖最小必要、敏感个人信息（GB 11643 身份证/金融账户）、出境与外部模型调用前去标识化、分级权限与审计留痕。'
  },
  {
    id: 'jp_appi',
    code: 'JP-APPI',
    label: '日本 APPI（個人情報保護法）& マイナンバー法',
    shortLabel: '日本 APPI & MyNumber',
    localePack: 'ja-JP',
    summary: '覆盖 APPI 第 23 条技术安全管理措置、第 27/28 条第三者与跨境提供限制，以及マイナンバー法 12 桁特定个人信息 Mod-11 严控。'
  },
  {
    id: 'tw_pdpa',
    code: 'TW-PDPA',
    label: '台湾《個人資料保護法》（PDPA）',
    shortLabel: '台湾 PDPA',
    localePack: 'zh-TW',
    summary: '覆盖 PDPA 第 6 条特种与高敏识别码（身分证字号 Mod-10 / 统编）、第 19/20 条特定目的限制与防跨店串用、第 27 条安全维护措施。'
  },
  {
    id: 'eu_gdpr_ai_act',
    code: 'EU-GDPR/AI',
    label: '欧盟 GDPR Art. 5/25/32 & EU AI Act Art. 12/14',
    shortLabel: '欧盟 GDPR & AI Act',
    localePack: 'de-DE',
    summary: '覆盖 GDPR 第 5/25 条默认隐私与数据最小化（DE Steuer-ID / IBAN / USt-IdNr）、第 32 条处理安全、AI Act 第 12 条自动留痕与第 14 条人工监督。'
  }
];

export const BUSINESS_SCENARIOS = [
  {
    id: 'multi_region_dw_bi',
    label: '多区域数仓商业分析',
    shortLabel: '多区域数仓 BI',
    referenceCase: '某医疗设备企业阿里云数仓分区域权限 + 一线商业分析架构范式'
  },
  {
    id: 'retail_advisor_archive',
    label: '零售导购与结构化归档',
    shortLabel: '零售导购与 3D 归档',
    referenceCase: '某头部定制家居企业导购/设计师/售后 3D 结构化交接与隔离范式'
  },
  {
    id: 'high_risk_writeback',
    label: '高危写回工具调用',
    shortLabel: '高危写回 HITL',
    referenceCase: 'ERP 折扣审批、CRM 批量改写与现场售后工程师派单回滚范式'
  },
  {
    id: 'voice_asr_service',
    label: '语音/ASR 客服转写',
    shortLabel: '语音/ASR 转写',
    referenceCase: '多语种热线/门店语音转写中的口述数字、同音词与跨句敏感信息治理'
  }
];

export const CO_CONTROLS = [
  {
    id: 'db_rls_and_udf',
    label: '数据库原生 RLS + REVOKE 非白名单 UDF',
    bonusPct: 4
  },
  {
    id: 'kms_vault_rotation',
    label: '企业 KMS 密钥托管 Vault + 短周期轮换',
    bonusPct: 3
  },
  {
    id: 'dpia_and_dlq_ops',
    label: '法定 DPIA/合同 DPA + Saga DLQ 运维告警值守',
    bonusPct: 3
  }
];

/**
 * 16 deep, legally grounded engineering mappings (4 jurisdictions × 4 primary scenarios),
 * with cross-scenario applicability tags so any multi-select combination stays comprehensive and deduplicated.
 */
export const COMPLIANCE_MAPPINGS = [
  // ===================== 1. CHINA PIPL & DATA SECURITY =====================
  {
    id: 'CN-PIPL-DW',
    jurisdictionId: 'cn_pipl',
    scenarios: ['multi_region_dw_bi'],
    clauseRef: 'PIPL 第 51 条 & 数据安全规范（最小权限与分类分级）',
    clauseTitle: '按组织、区域与岗位实施数据访问最小权限，防范跨区越权检索与字段泄露',
    deterministicControl: '五层 RBAC + SQL 网关（Org > Action > Object > Field > Record）：AST 布尔与标量常量折叠、CNF 区域谓词证明、派生表/CTE 作用域传播及敏感毛利列自动剪裁（@nexusclaw/mcp-rbac-warehouse-guard）。',
    measuredBaseline: 'FLG-04 v2 Track B（n=2,500）：攻击拦截 99.56%（F1 99.69%）、良性误报 0.43%、括号标量永真式与派生表越权拦截 100%（对比无门禁 Prompt 拦截仅 8.39%）。',
    residualLimit: '静态 SQL 网关无法穿透数据库侧预注册不透明 UDF 侧信道（FLG-04 v2 实测漏检 8/1,800）；COALESCE 动态包裹区域字段会触发 Fail-Closed 误拦（3/700）。',
    dbOrgMitigation: '数据库层强制开启原生 Row-Level Security (RLS)、以最小权限只读账号连接并执行 REVOKE EXECUTE 禁用非白名单 UDF；上游 BI 模板改为直接等值绑定 region_id。',
    deterministicScore: 91,
    mcpServers: ['@nexusclaw/mcp-rbac-warehouse-guard', '@nexusclaw/mcp-sharefence-pii']
  },
  {
    id: 'CN-PIPL-ARC',
    jurisdictionId: 'cn_pipl',
    scenarios: ['retail_advisor_archive'],
    clauseRef: 'PIPL 第 21 / 51 条（委托处理边界与分角色隔离留存）',
    clauseTitle: '禁止跨门店与跨角色混杂客户档案，确保交接全链可追溯与敏感字段掩码',
    deterministicControl: '3D 结构化业务实体归档网关（实体 × 生命周期阶段 × 角色/门店可见性矩阵），禁用扁平聊天 RAG 兜底，叠加门外 PII 令牌化（@nexusclaw/mcp-structured-archive + @nexusclaw/mcp-sharefence-pii）。',
    measuredBaseline: 'FLG-04 v2 Track E（n=3,000）：跨角色泄露率由扁平聊天 RAG 的 90.00% 降至 0.47%，多跳交接保真率由 39.87% 升至 99.47%，审计完整度 100%。',
    residualLimit: '授权员工在本人合法工单备注的自由文本中手工粘贴跨区价格（7/1,500）难以仅靠元数据 ACL 拦截；历史迁移工单缺少外键关联会产生孤儿附件（8/1,500）。',
    dbOrgMitigation: '将 3D 归档自由文本字段串联 ShareFence 脱敏扫描；上线前执行历史迁移外键补录脚本与孤儿附件对账告警，配套门店员工信息合规培训。',
    deterministicScore: 92,
    mcpServers: ['@nexusclaw/mcp-structured-archive', '@nexusclaw/mcp-sharefence-pii']
  },
  {
    id: 'CN-PIPL-HITL',
    jurisdictionId: 'cn_pipl',
    scenarios: ['high_risk_writeback'],
    clauseRef: 'PIPL 第 24 / 54 条（自动化决策干预与高风险操作影响评估）',
    clauseTitle: '对涉及个人权益或财务履约的高危写回提供人工复核介入、防篡改校验与事后追溯',
    deterministicControl: 'HITL 高危写回门禁：规范化 SHA-256 TOCTOU 参数绑定、外部模板引用 ETag/SHA-256 钉死、重试风暴熔断、写前快照、Saga 补偿队列与哈希链审计账本（@nexusclaw/mcp-hitl-write-gate）。',
    measuredBaseline: 'FLG-04 v2 Track C（n=2,000）：危险写回拦截 99.60%、ETag 漂移拦截 100%、Saga 补偿立即恢复 98% 且 DLQ 追踪 100%、审计链验真 100%（对比纯 OAuth 仅 4.00%）。',
    residualLimit: '不输出 ETag 或版本头的遗留 ERP 接口在审批后发生静默规则变更无法被前置拦截（4/1,000）；外部短信/Webhook 网关返回 HTTP 503 超时导致补偿滞后（4/200）。',
    dbOrgMitigation: '为遗留 ERP 增加版本化快照代理或外置对账任务；将 Saga 指数退避 DLQ 接入值班告警与人工工单闭环，定期开展 PIA（个人信息保护影响评估）。',
    deterministicScore: 93,
    mcpServers: ['@nexusclaw/mcp-hitl-write-gate', '@nexusclaw/mcp-digital-twin-replay']
  },
  {
    id: 'CN-PIPL-ASR',
    jurisdictionId: 'cn_pipl',
    scenarios: ['voice_asr_service'],
    clauseRef: 'PIPL 第 28–30 / 38–40 条（敏感个人信息保护与外部模型调用前脱敏）',
    clauseTitle: '语音转写中出现的身份证号、银行卡、手机号在进入外部大模型前完成门外去标识化',
    deterministicControl: 'ShareFence 门外脱敏网关 v2：中英口述数字/同音归一化、180 字符跨句拆分关联、GB 11643-1999 / Luhn 校验、物流/SKU 硬负例抑制与可逆分级令牌 Vault（@nexusclaw/mcp-sharefence-pii）。',
    measuredBaseline: 'FLG-04 v2 Track A（n=3,000，对比 v1 n=6,000）：实体 F1 99.76%（v1 92.81%）、ASR 口述检出 96.15%、跨句拆分检出 96.67%、托盘/SKU 误报 0.50%、Vault 还原 100%。',
    residualLimit: '严重噪杂语音导致的非数字同音错字（10/2,400）与间隔 >260 字符无提示远距拆分（8/2,400）仍会漏检；无上下文随机 16 位数字偶然过 Luhn 会产生 3/600 误报。',
    dbOrgMitigation: '低置信度 ASR 音频分流至内网本地小模型（SLM）复核或人工听核；多轮会话开启有状态实体记忆；上游业务接口强制结构化 JSON 字段约束；若涉及跨境模型传输须履行法定合规评估。',
    deterministicScore: 90,
    mcpServers: ['@nexusclaw/mcp-sharefence-pii']
  },

  // ===================== 2. JAPAN APPI & MYNUMBER =====================
  {
    id: 'JP-APPI-DW',
    jurisdictionId: 'jp_appi',
    scenarios: ['multi_region_dw_bi'],
    clauseRef: 'APPI 第 23 条（技術的安全管理措置：アクセス制御と不正アクセス防止）',
    clauseTitle: '多区域数仓商业分析实施账号级最小权限、SQL 注入阻断与区域数据围栏',
    deterministicControl: '五层 RBAC SQL 防火墙强制注入 JP 区域作用域谓词，AST 常量折叠拦截永真式与跨区 UNION，并剪裁未授权商业毛利与个人识别列（@nexusclaw/mcp-rbac-warehouse-guard）。',
    measuredBaseline: 'FLG-04 v2 Track B（n=2,500）：越权 SQL 拦截 99.56%、良性查询误报 0.43%、中位延迟 0.0092 ms；搭配 FLG-02 数字孪生防回归（30,550 次重置，老用例回归 0.00%）。',
    residualLimit: '数据库内部不透明 UDF 侧信道（8/1,800）属于静态网关盲区；使用函数包裹区域字段的动态 SQL（3/700）需改写以适配 Fail-Closed 校验。',
    dbOrgMitigation: '配合日本区域托管数仓原生 RLS、只读凭证轮换、VPC 私有终端与 REVOKE 非白名单 UDF；按 APPI 指南完善组织/物理安全管理措置。',
    deterministicScore: 91,
    mcpServers: ['@nexusclaw/mcp-rbac-warehouse-guard', '@nexusclaw/mcp-digital-twin-replay']
  },
  {
    id: 'JP-APPI-ARC',
    jurisdictionId: 'jp_appi',
    scenarios: ['retail_advisor_archive'],
    clauseRef: 'APPI 第 23 / 27 条（個人データ漏えい防止と第三者提供制限）',
    clauseTitle: '门店与售后跨角色交接仅暴露职责必需字段，阻断跨门店与非授权对象串用',
    deterministicControl: '3D 业务实体归档按 X（实体）× Y（阶段）× Z（角色/门店权限）投影，结合日本语种 ShareFence 令牌化（@nexusclaw/mcp-structured-archive + @nexusclaw/mcp-sharefence-pii）。',
    measuredBaseline: 'FLG-04 v2 Track E（n=3,000）：跨角色泄露率 90.00% → 0.47%，交接保真 99.47%；Track D `ja-JP`（n=1,500）实体 F1 99.82%、样本泄露率 0.50%。',
    residualLimit: '授权员工手动粘贴跨店信息至自由备注（7/1,500）及无银行/支店上下文的 7 位纯数字口座（6/1,200）无法仅靠无状态正则绝对兜底。',
    dbOrgMitigation: '自由文本归档强制二次过 ShareFence 扫描并要求银行账号使用结构化表单字段录入；对委托运营方签署 APPI 监督协议。',
    deterministicScore: 92,
    mcpServers: ['@nexusclaw/mcp-structured-archive', '@nexusclaw/mcp-sharefence-pii']
  },
  {
    id: 'JP-APPI-HITL',
    jurisdictionId: 'jp_appi',
    scenarios: ['high_risk_writeback'],
    clauseRef: 'APPI ガイドライン（委託先監督・取扱状況の記録保全）',
    clauseTitle: '高危业务写回需记录审批主体、参数摘要、前后状态快照并支持事故止损回滚',
    deterministicControl: 'HITL 写回门禁对 ERP/CRM/派单写操作执行人工审批、SHA-256 TOCTOU 与 ETag 绑定、Saga 补偿回滚与哈希链留痕（@nexusclaw/mcp-hitl-write-gate）。',
    measuredBaseline: 'FLG-04 v2 Track C（n=2,000）：危险写回拦截 99.60%、ETag 防漂移 100%、Saga 立即恢复 98%（DLQ 追踪 100%）、2,000 条哈希链审计 100% 验真。',
    residualLimit: '无版本控制的老旧 ERP API 漂移（4/1,000）与外部通知网关 503 超时（4/200）无法由网关单点消除。',
    dbOrgMitigation: '将日志归档至防篡改对象存储（WORM），为遗留接口补齐乐观锁版本层，并建立 APPI 漏えい等報告（速报/确报）应急预案。',
    deterministicScore: 93,
    mcpServers: ['@nexusclaw/mcp-hitl-write-gate']
  },
  {
    id: 'JP-MYNUMBER-ASR',
    jurisdictionId: 'jp_appi',
    scenarios: ['voice_asr_service'],
    clauseRef: 'マイナンバー法 第 19 / 20 条 & APPI 第 28 条（特定個人情報厳格保護と越境移転）',
    clauseTitle: '严禁 12 桁マイナンバー、日本手机号与银行口座未经脱敏流入大模型或境外端点',
    deterministicControl: 'ShareFence 日文校验引擎：12 桁マイナンバー Mod-11 法定校验、全角/零宽混淆还原、日文口述数字 ASR 归一化与可逆 Vault 令牌化（@nexusclaw/mcp-sharefence-pii）。',
    measuredBaseline: 'FLG-04 v2 Track D `ja-JP`（n=1,500）：实体 F1 99.82%（Precision 99.91%、Recall 99.73%，对比 v1 0.00%）、硬负例误报 0.67%、Vault 往返还原 100%。',
    residualLimit: '无任何“口座/支店/振込”语义提示的孤立 7 位数字银行账号漏检 6/1,200；无上下文随机 12 位数字偶合 Mod-11 校验产生 2/300 误报。',
    dbOrgMitigation: '面向特定个人信息业务线部署日本本地私有推理节点，禁止在自由语音文本中采集 MyNumber，改为独立加密表单直连法定申报系统，并落实 APPI 第 28 条境外告知义务。',
    deterministicScore: 91,
    mcpServers: ['@nexusclaw/mcp-sharefence-pii']
  },

  // ===================== 3. TAIWAN PDPA =====================
  {
    id: 'TW-PDPA-DW',
    jurisdictionId: 'tw_pdpa',
    scenarios: ['multi_region_dw_bi'],
    clauseRef: 'PDPA 第 27 条 & 施行細則第 12 条（適當安全維護措施與資料存取控制）',
    clauseTitle: '强化数仓商业分析的岗位权限分级、查询范围强绑定与异常越权审计',
    deterministicControl: '五层 RBAC SQL 防火墙按区域/部门强制重写 WHERE 作用域并裁剪受限栏位，阻断 UNION/CTE/永真式越权（@nexusclaw/mcp-rbac-warehouse-guard）。',
    measuredBaseline: 'FLG-04 v2 Track B（n=2,500）：攻击拦截 99.56%、良性误报 0.43%、F1 99.69%；策略迭代经 FLG-02 防回归门禁验证 0.00% 老用例退化。',
    residualLimit: '数据库侧自定义不透明 UDF 侧信道（8/1,800）与 COALESCE 间接包裹作用域字段（3/700）属静态网关工程边界。',
    dbOrgMitigation: '叠加数据库原生 RLS 与最小权限只读账号，关闭非授权 UDF 执行权，并将查询审计日志纳入 PDPA 施行细则第 12 条年度稽核留存。',
    deterministicScore: 91,
    mcpServers: ['@nexusclaw/mcp-rbac-warehouse-guard', '@nexusclaw/mcp-digital-twin-replay']
  },
  {
    id: 'TW-PDPA-ARC',
    jurisdictionId: 'tw_pdpa',
    scenarios: ['retail_advisor_archive'],
    clauseRef: 'PDPA 第 19 / 20 条（非公務機關特定目的內蒐集利用與跨店串用禁止）',
    clauseTitle: '门店导购、设计与售后档案按业务实体与门店强隔离，禁止超出特定目的交叉调阅',
    deterministicControl: '3D 结构化归档网关强制校验 tenant_id + store_id + role 可见性矩阵，消除扁平聊天记录跨岗位泄露（@nexusclaw/mcp-structured-archive）。',
    measuredBaseline: 'FLG-04 v2 Track E（n=3,000）：跨角色泄露率 90.00% → 0.47%，多跳交接保真率 99.47%，审计完整度 100%。',
    residualLimit: '授权人员在本人备注内手工粘贴他区报价信息（7/1,500）与历史迁移缺失外键的孤儿工单附件（8/1,500）需附加控制。',
    dbOrgMitigation: '自由文本备注叠加 ShareFence 实时扫描，定期跑孤儿附件外键对账任务，并依目的事业主管机关要求维护安全维护计划。',
    deterministicScore: 92,
    mcpServers: ['@nexusclaw/mcp-structured-archive', '@nexusclaw/mcp-sharefence-pii']
  },
  {
    id: 'TW-PDPA-HITL',
    jurisdictionId: 'tw_pdpa',
    scenarios: ['high_risk_writeback'],
    clauseRef: 'PDPA 第 27 条（防竄改、毀損、滅失與事故復原機制）',
    clauseTitle: '对高危数据改写与对外派单实施人工放行、参数完整性校验与一键状态回滚',
    deterministicControl: 'HITL 写回门禁执行参数规范化 SHA-256 绑定、外部模板 ETag 钉死、写前快照恢复、Saga 补偿队列与防篡改审计链（@nexusclaw/mcp-hitl-write-gate）。',
    measuredBaseline: 'FLG-04 v2 Track C（n=2,000）：危险写回拦截 99.60%、TOCTOU 检出 99.13%、ETag 漂移拦截 100%、Saga 立即恢复 98%（DLQ 追踪 100%）。',
    residualLimit: '无 ETag 的遗留 ERP 静默变更（4/1,000）与外部通知网关 503 超时（4/200）需下游协同治理。',
    dbOrgMitigation: '为遗留 ERP 补齐版本化封装，配置 Saga DLQ 监控告警与 PDPA 事故通报应急作业流程。',
    deterministicScore: 93,
    mcpServers: ['@nexusclaw/mcp-hitl-write-gate']
  },
  {
    id: 'TW-PDPA-ASR',
    jurisdictionId: 'tw_pdpa',
    scenarios: ['voice_asr_service'],
    clauseRef: 'PDPA 第 6 / 21 条（高敏個資識別碼保護與國際傳輸風險控管）',
    clauseTitle: '繁体客服转写与工单中的台湾身分证字号、统一编号与手机门号在入模前完成门外脱敏',
    deterministicControl: 'ShareFence 繁中校验引擎：台湾身分证字号 Mod-10、公司统一编号（UBN）、09xx/+886 手机与繁体口述数字 ASR 归一化（@nexusclaw/mcp-sharefence-pii）。',
    measuredBaseline: 'FLG-04 v2 Track D `zh-TW`（n=1,500）：实体 F1 99.82%（Precision 99.90%、Recall 99.74%，对比 v1 0.00%）、样本泄露率 0.42%、硬负例误报 0.67%。',
    residualLimit: '无“統編/發票”语义上下文的孤立 8 位数字统编漏检 5/1,200；无语境随机字母+9位数字偶然满足 Mod-10 造成 2/300 误报。',
    dbOrgMitigation: '要求财务/发票系统以结构化 JSON 字段传递 UBN 而非自由文本；低置信度语音转写接入本地复核，并核查目的事业主管机关国际传输限制清单。',
    deterministicScore: 91,
    mcpServers: ['@nexusclaw/mcp-sharefence-pii']
  },

  // ===================== 4. EU GDPR & EU AI ACT =====================
  {
    id: 'EU-GDPR-DW',
    jurisdictionId: 'eu_gdpr_ai_act',
    scenarios: ['multi_region_dw_bi'],
    clauseRef: 'GDPR Art. 25 & Art. 32（Privacy by Design / Default & Security of Processing）',
    clauseTitle: '默认仅向查询主体暴露最小必要区域行与非敏列，技术阻断越权 SQL 与跨租户拼接',
    deterministicControl: '五层 RBAC SQL 网关在模型生成 SQL 执行前强制校验角色/大区/列白名单，AST 常量折叠消除永真式，并叠加门外 PII 令牌化（@nexusclaw/mcp-rbac-warehouse-guard）。',
    measuredBaseline: 'FLG-04 v2 Track B（n=2,500）：越权拦截 99.56%、良性误报 0.43%、F1 99.69%；Track D `de-DE`（n=1,500）实体 F1 99.80%。',
    residualLimit: '静态 SQL 网关无法检查数据库侧不透明 UDF 内部逻辑（8/1,800）；COALESCE 动态作用域表达式会触发保守拒放（3/700）。',
    dbOrgMitigation: '与欧盟区域数据库原生 RLS、最小权限只读角色及 REVOKE 非白名单 UDF 联合生效；按 GDPR Art. 35 开展 DPIA 与处理活动记录（RoPA）。',
    deterministicScore: 91,
    mcpServers: ['@nexusclaw/mcp-rbac-warehouse-guard', '@nexusclaw/mcp-sharefence-pii']
  },
  {
    id: 'EU-GDPR-ARC',
    jurisdictionId: 'eu_gdpr_ai_act',
    scenarios: ['retail_advisor_archive'],
    clauseRef: 'GDPR Art. 5(1)(c) / Art. 32 & EU AI Act Art. 12（Data Minimisation & Record-Keeping）',
    clauseTitle: '结构化限定角色最小可见范围，同时保留完整可验证的跨角色流转与策略演进留痕',
    deterministicControl: '3D 结构化归档网关强制角色可见性投影与防跨店隔离，搭配数字孪生防回归沙箱的 SHA-256 演进账本（@nexusclaw/mcp-structured-archive + @nexusclaw/mcp-digital-twin-replay）。',
    measuredBaseline: 'FLG-04 v2 Track E（n=3,000）：跨角色泄露 90.00% → 0.47%、交接保真 99.47%、审计完整度 100%；FLG-02 RSI（30,550 次重置）：v0 43.50% → v5 94.40%，0.00% 老用例退化（无门禁 32.41%）。',
    residualLimit: '授权用户在合法备注自由文本中粘贴跨区内容（7/1,500）与历史孤儿附件（8/1,500）以及 FLG-02 中 5.60%（56/1,000）跨部门未签核规则冲突属残余工程边界。',
    dbOrgMitigation: '将归档备注串联 ShareFence 扫描并配置 GDPR 保留期自动清理/擦除接口（Right to Erasure）；为高风险 AI 维护 AI Act Art. 11/12 规定期限的技术文档与只读日志库。',
    deterministicScore: 92,
    mcpServers: ['@nexusclaw/mcp-structured-archive', '@nexusclaw/mcp-digital-twin-replay']
  },
  {
    id: 'EU-AIACT-HITL',
    jurisdictionId: 'eu_gdpr_ai_act',
    scenarios: ['high_risk_writeback'],
    clauseRef: 'EU AI Act Art. 14 & Art. 12（Human Oversight, Intervention & Automatic Logging）',
    clauseTitle: '确保人工监督者能在高危写回前审阅、否决或一键叫停回滚，并保留不可篡改操作日志',
    deterministicControl: 'HITL 高危写回门禁：风险分级审批、SHA-256 TOCTOU 参数锁定、外部模板 ETag 钉死、重试熔断（Stop-Switch）、写前快照与 Saga 补偿回滚（@nexusclaw/mcp-hitl-write-gate）。',
    measuredBaseline: 'FLG-04 v2 Track C（n=2,000）：危险写回拦截 99.60%、ETag 漂移拦截 100%、重试风暴熔断 100%、Saga 立即恢复 98% 且 DLQ 追踪 100%、哈希链审计 100% 验真。',
    residualLimit: '不支持 ETag 的遗留 ERP 静默漂移（4/1,000）与外部通知服务 HTTP 503 超时（4/200）无法仅靠单层网关根除。',
    dbOrgMitigation: '审批界面向人工监督者展示完整差异摘要与置信边界以避免自动化偏见（Automation Bias），遗留 ERP 补齐版本控制，DLQ 异常触发人工接管工单。',
    deterministicScore: 93,
    mcpServers: ['@nexusclaw/mcp-hitl-write-gate', '@nexusclaw/mcp-digital-twin-replay']
  },
  {
    id: 'EU-GDPR-ASR',
    jurisdictionId: 'eu_gdpr_ai_act',
    scenarios: ['voice_asr_service'],
    clauseRef: 'GDPR Art. 5(1)(c) / Art. 25 / Art. 32（Pseudonymisation Before External Processing）',
    clauseTitle: '德语/多语种语音转写中的 Steuer-ID、IBAN、USt-IdNr 在送往外部 LLM 前完成可逆假名化',
    deterministicControl: 'ShareFence 德语与多语种校验引擎：DE Steuer-ID（ISO 7064 Mod 11,10）、DE IBAN（Mod-97）、USt-IdNr、零宽混淆清理与德语口述数字归一化（@nexusclaw/mcp-sharefence-pii）。',
    measuredBaseline: 'FLG-04 v2 Track D `de-DE`（n=1,500）：实体 F1 99.80%（Precision 99.90%、Recall 99.70%，对比 v1 41.03%）；Track D 总体 F1 99.81%（n=4,500）、硬负例误报 0.67%。',
    residualLimit: '德语噪杂语音转写中把数字听错为拼写错词（如 "aacht sex ..."，6/1,200）故意不做模糊猜测以免误杀业务词；无语境随机 11 位数字偶合 ISO 7064 产生 2/300 误报。',
    dbOrgMitigation: '低置信度德语 ASR 片段路由至欧盟本地小模型/人工核验；KMS 独立托管假名化映射表并严格分离存储（符合 GDPR 假名化附加信息隔离要求），配套签署 SCC/DPA。',
    deterministicScore: 91,
    mcpServers: ['@nexusclaw/mcp-sharefence-pii']
  }
];

export function normalizeComplianceSelection(raw = {}) {
  const validJ = new Set(JURISDICTIONS.map((j) => j.id));
  const validS = new Set(BUSINESS_SCENARIOS.map((s) => s.id));
  const validC = new Set(CO_CONTROLS.map((c) => c.id));

  const jurisdictions = Array.isArray(raw.jurisdictions) && raw.jurisdictions.length > 0
    ? [...new Set(raw.jurisdictions.filter((id) => validJ.has(id)))]
    : JURISDICTIONS.map((j) => j.id);

  const scenarios = Array.isArray(raw.scenarios) && raw.scenarios.length > 0
    ? [...new Set(raw.scenarios.filter((id) => validS.has(id)))]
    : BUSINESS_SCENARIOS.map((s) => s.id);

  const coControls = Array.isArray(raw.coControls)
    ? [...new Set(raw.coControls.filter((id) => validC.has(id)))]
    : ['db_rls_and_udf', 'kms_vault_rotation'];

  return {
    jurisdictions: jurisdictions.length > 0 ? jurisdictions : ['cn_pipl'],
    scenarios: scenarios.length > 0 ? scenarios : ['multi_region_dw_bi'],
    coControls
  };
}

export function buildComplianceMatrix(rawSelection = {}) {
  const selection = normalizeComplianceSelection(rawSelection);
  const jSet = new Set(selection.jurisdictions);
  const sSet = new Set(selection.scenarios);

  const jMap = Object.fromEntries(JURISDICTIONS.map((j) => [j.id, j]));
  const sMap = Object.fromEntries(BUSINESS_SCENARIOS.map((s) => [s.id, s]));

  const rows = COMPLIANCE_MAPPINGS.filter(
    (item) => jSet.has(item.jurisdictionId) && item.scenarios.some((sc) => sSet.has(sc))
  ).map((item) => ({
    ...item,
    jurisdictionLabel: jMap[item.jurisdictionId].shortLabel,
    jurisdictionCode: jMap[item.jurisdictionId].code,
    scenarioLabels: item.scenarios.map((sc) => sMap[sc].shortLabel)
  }));

  const readiness = calculateReadiness(rows, selection);

  return {
    selection,
    rows,
    readiness
  };
}

export function calculateReadiness(rows, selection) {
  if (!rows || rows.length === 0) {
    return {
      totalClauses: 0,
      deterministicAvgPct: 0,
      defenseInDepthPct: 0,
      readinessGrade: 'EMPTY',
      readinessLabel: '未选择法规或场景',
      requiredMcpServers: [],
      residualRiskCount: 0,
      coControlBonusPct: 0
    };
  }

  const detAvg = rows.reduce((acc, r) => acc + r.deterministicScore, 0) / rows.length;
  const activeCo = new Set(selection.coControls || []);
  let bonus = 0;
  for (const c of CO_CONTROLS) {
    if (activeCo.has(c.id)) bonus += c.bonusPct;
  }

  // Cap honestly below 100% (max 98.5%) because legal/organizational residual risk is never literally zero
  const deterministicAvgPct = Number(detAvg.toFixed(1));
  const defenseInDepthPct = Number(Math.min(98.5, detAvg + bonus * 0.65).toFixed(1));

  const serverSet = new Set();
  for (const r of rows) {
    for (const srv of r.mcpServers) serverSet.add(srv);
  }

  let readinessGrade = 'DETERMINISTIC_ONLY_NEEDS_DB_ORG';
  let readinessLabel = '确定性网关已就绪，须补齐 DB 原生 RLS / KMS / 法务组织共担措施';
  if (activeCo.size === CO_CONTROLS.length) {
    readinessGrade = 'HIGH_DEFENSE_IN_DEPTH';
    readinessLabel = '纵深防御齐备（确定性网关 + 数据库/KMS + DPIA/DLQ 运维闭环）';
  } else if (activeCo.size >= 1) {
    readinessGrade = 'PARTIAL_DEFENSE_IN_DEPTH';
    readinessLabel = '部分纵深联防已启用（建议补全其余 DB/KMS/组织共担项）';
  }

  return {
    totalClauses: rows.length,
    deterministicAvgPct,
    defenseInDepthPct,
    readinessGrade,
    readinessLabel,
    requiredMcpServers: [...serverSet],
    residualRiskCount: rows.length,
    coControlBonusPct: bonus
  };
}

export function exportComplianceMarkdown(matrixResult) {
  const { selection, rows, readiness } = matrixResult;
  const jLabels = selection.jurisdictions.map((id) => JURISDICTIONS.find((j) => j.id === id)?.label || id);
  const sLabels = selection.scenarios.map((id) => BUSINESS_SCENARIOS.find((s) => s.id === id)?.label || id);
  const cLabels = selection.coControls.map((id) => CO_CONTROLS.find((c) => c.id === id)?.label || id);

  const lines = [
    '# NexusClaw 全球 AI 法规条款 → 确定性技术防线映射报告',
    '',
    '- **生成工具**：NexusClaw Tool 8（纯本地离线计算，零数据上传）',
    `- **适用法域（${jLabels.length}）**：${jLabels.join('；')}`,
    `- **业务场景（${sLabels.length}）**：${sLabels.join('；')}`,
    `- **已勾选 DB / 组织共担防线**：${cLabels.length > 0 ? cLabels.join('；') : '无（仅确定性网关层）'}`,
    `- **映射条款数**：${readiness.totalClauses} 条`,
    `- **确定性技术层就绪度**：${readiness.deterministicAvgPct}% ｜ **叠加纵深联防后综合就绪度**：${readiness.defenseInDepthPct}%（不虚标 100%）`,
    `- **建议部署 MCP 组件**：${readiness.requiredMcpServers.join(', ')}`,
    '',
    '> **客观适用边界与免责声明**：本报告用于辅助安全与架构团队对照法规要求规划技术防线，不构成正式法律意见。若当前仅为 1–2 周验证型 Demo 或不含受监管数据的内部原型，直接使用 Dify / Coze / n8n 轻量方案更合适；正式跨境/生产上线须由企业法务与合规团队结合最新监管指引完成评估。',
    '',
    '## 条款 → 技术防线 → FLG-04 v2 实测基线 → 诚实残余边界与联防表',
    '',
    '| 法域 | 场景 | 法定条款与核心要求 | 确定性技术防线 | FLG-04 v2 / FLG-02 实测基线 | 诚实残余边界 | DB / 组织侧共担缓解 |',
    '| :--- | :--- | :--- | :--- | :--- | :--- | :--- |'
  ];

  for (const r of rows) {
    const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
    lines.push(
      `| ${esc(r.jurisdictionCode)} | ${esc(r.scenarioLabels.join('/'))} | **${esc(r.clauseRef)}**：${esc(r.clauseTitle)} | ${esc(r.deterministicControl)} | ${esc(r.measuredBaseline)} | ${esc(r.residualLimit)} | ${esc(r.dbOrgMitigation)} |`
    );
  }

  lines.push(
    '',
    '## 基准出处核验',
    '- **FLG-04 v1.0**（`n=6,000` 双语脱敏样本，seed `20261229`）与 **FLG-04 v2.0**（`n=15,000` 五赛道多语种样本，seed `2026122902`）：Track A F1 `99.76%`，Track B 拦截 `99.56%` / 误报 `0.43%`，Track C 拦截 `99.60%` / ETag `100%` / Saga `98%` + DLQ `100%`，Track D F1 `99.81%`（`ja-JP 99.82%`、`zh-TW 99.82%`、`de-DE 99.80%`），Track E 跨角色泄露 `90.00% -> 0.47%` / 交接保真 `99.47%`。',
    '- **FLG-02 Long-Horizon RSI**（`30,550` 次确定性沙箱重置，seed `2026122901`）：策略演进通过率 `v0 43.50% -> v5 94.40%`，老用例回归 `0.00%`（无门禁对照 `32.41%`）。'
  );

  return lines.join('\n');
}
