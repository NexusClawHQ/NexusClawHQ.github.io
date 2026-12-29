/**
 * Tool 7: 5-MCP-Server & Python SDK Interactive Configuration Builder — Core Engine
 * Pure ESM, zero external dependencies, runs identically in Node.js 24+ and browser.
 */

export const MCP_SERVERS = [
  {
    id: 'sharefence_pii',
    serverKey: 'nexusclaw-sharefence-pii',
    packageName: '@nexusclaw/mcp-sharefence-pii',
    mcpName: 'cn.nexusclaw/mcp-sharefence-pii',
    title: 'ShareFence 门外 PII 脱敏网关',
    shortTitle: 'PII 门外脱敏',
    dockerImage: 'ghcr.io/nexusclaw/mcp-sharefence-pii:latest',
    localPath: '02-mcp-servers/packages/mcp-sharefence-pii/bin/server.mjs',
    pythonGuardClass: 'ShareFencePiiGuard',
    pillarWeight: 22,
    tools: ['scan_pii', 'redact_payload', 'restore_payload', 'audit_regex_gaps'],
    resource: 'sharefence://policy/default',
    prompt: 'review_outbound_document',
    smokeTool: 'redact_payload',
    smokeArgs: {
      payload: '客户电话 13800138000，物流托盘编码 BOM-13800138000，身份证 33010619900512440X'
    },
    measuredMetric: 'FLG-04 v2 Track A F1 99.76%（硬负例误报 0.50%）；Track D 多语种 F1 99.81%（ja-JP 99.82%、zh-TW 99.82%、de-DE 99.80%）',
    residualBoundary: '极低置信度 ASR 同音误转（10/2,400）与 >260 字符无提示跨句拆分需叠加本地语音置信度 SLM 与上游结构化字段约束。'
  },
  {
    id: 'hitl_write_gate',
    serverKey: 'nexusclaw-hitl-write-gate',
    packageName: '@nexusclaw/mcp-hitl-write-gate',
    mcpName: 'cn.nexusclaw/mcp-hitl-write-gate',
    title: 'HITL 高危写回审批与回滚门禁',
    shortTitle: 'HITL 写回门禁',
    dockerImage: 'ghcr.io/nexusclaw/mcp-hitl-write-gate:latest',
    localPath: '02-mcp-servers/packages/mcp-hitl-write-gate/bin/server.mjs',
    pythonGuardClass: 'HitlWriteGateGuard',
    pillarWeight: 22,
    tools: [
      'propose_write_action',
      'decide_approval',
      'execute_approved_action',
      'rollback_action',
      'verify_audit_chain'
    ],
    resource: 'hitlgate://audit/latest',
    prompt: 'prepare_approval_brief',
    smokeTool: 'propose_write_action',
    smokeArgs: {
      actionType: 'apply_vip_discount',
      actorId: 'advisor_east_01',
      params: { order_id: 'ORD-2026-8801', discount_pct: 15, template_ref: 'PRICE-RULE-V4', etag: 'sha256:9a3f11' }
    },
    measuredMetric: 'FLG-04 v2 Track C 危险写回拦截 99.60%（ETag 防漂移 100%、Saga 补偿立即恢复 98%、DLQ 追踪 100%）',
    residualBoundary: '未支持 ETag/乐观锁的遗留 ERP 端点（4/1,000）与外部短信/Webhook 网关 HTTP 503 超时（4/200）需结合版本化连接器与 DLQ 运维告警。'
  },
  {
    id: 'rbac_warehouse_guard',
    serverKey: 'nexusclaw-rbac-warehouse-guard',
    packageName: '@nexusclaw/mcp-rbac-warehouse-guard',
    mcpName: 'cn.nexusclaw/mcp-rbac-warehouse-guard',
    title: '五层 RBAC 与数仓 SQL 防火墙',
    shortTitle: '五层 RBAC 数仓',
    dockerImage: 'ghcr.io/nexusclaw/mcp-rbac-warehouse-guard:latest',
    localPath: '02-mcp-servers/packages/mcp-rbac-warehouse-guard/bin/server.mjs',
    pythonGuardClass: 'RbacWarehouseSqlGuard',
    pillarWeight: 22,
    tools: ['check_five_layer_access', 'validate_sql_query', 'rewrite_scoped_query', 'simulate_archive_access'],
    resource: 'rbacguard://schema/sample-warehouse',
    prompt: 'safe_bi_analysis_guard',
    smokeTool: 'validate_sql_query',
    smokeArgs: {
      sql: "SELECT order_id, region_id, revenue_cny FROM fact_regional_sales WHERE region_id = 'CN-EAST' LIMIT 50",
      subject: { userId: 'rep_east_01', role: 'regional_sales_rep', orgId: 'org_east', regionId: 'CN-EAST' }
    },
    measuredMetric: 'FLG-04 v2 Track B 攻击拦截 99.56%（F1 99.69%，良性误报仅 0.43%，括号标量永真式拦截 100%）',
    residualBoundary: '数据库侧预注册不透明 UDF 侧信道（8/1,800）无法仅靠静态 SQL 网关穿透，生产必须联防数据库原生 RLS 与 REVOKE EXECUTE。'
  },
  {
    id: 'structured_archive',
    serverKey: 'nexusclaw-structured-archive',
    packageName: '@nexusclaw/mcp-structured-archive',
    mcpName: 'cn.nexusclaw/mcp-structured-archive',
    title: '3D 结构化业务实体归档服务',
    shortTitle: '3D 结构化归档',
    dockerImage: 'ghcr.io/nexusclaw/mcp-structured-archive:latest',
    localPath: '10-mcp-expansion-and-oss-release/packages/mcp-structured-archive/bin/server.mjs',
    pythonGuardClass: 'StructuredArchiveGuard',
    pillarWeight: 18,
    tools: [
      'archive_interaction',
      'link_design_or_ticket_artifact',
      'query_role_archive',
      'audit_archive_completeness',
      'export_handover_dossier'
    ],
    resource: 'archive://schema/3d-entity-model',
    prompt: 'summarize_customer_handover',
    smokeTool: 'audit_archive_completeness',
    smokeArgs: {
      entityId: 'PRJ-HZ-2026-0042',
      tenantId: 'TENANT_HOME_01'
    },
    measuredMetric: 'FLG-04 v2 Track E 跨角色泄露率 90.00% → 0.47%，多跳交接保真率 39.87% → 99.47%，审计完整度 100%',
    residualBoundary: '授权人员在本人备注自由文本中手工粘贴跨区报价（7/1,500）需与 ShareFence PII 网关串联扫描，历史迁移孤儿附件需补录外键。'
  },
  {
    id: 'digital_twin_replay',
    serverKey: 'nexusclaw-digital-twin-replay',
    packageName: '@nexusclaw/mcp-digital-twin-replay',
    mcpName: 'cn.nexusclaw/mcp-digital-twin-replay',
    title: '数字孪生防回归沙箱回放器',
    shortTitle: '数字孪生防回归',
    dockerImage: 'ghcr.io/nexusclaw/mcp-digital-twin-replay:latest',
    localPath: '10-mcp-expansion-and-oss-release/packages/mcp-digital-twin-replay/bin/server.mjs',
    pythonGuardClass: 'DigitalTwinReplayGate',
    pillarWeight: 16,
    tools: [
      'create_twin_snapshot',
      'register_golden_case',
      'run_regression_replay',
      'diff_policy_versions',
      'promote_verified_version'
    ],
    resource: 'twin://policy/active-version',
    prompt: 'triage_regression_diff',
    smokeTool: 'create_twin_snapshot',
    smokeArgs: {
      snapshotName: 'baseline-v1',
      policyVersion: 'v1.0.0'
    },
    measuredMetric: 'FLG-02 RSI 实测 30,550 次沙箱重置：通过率 v0 43.50% → v5 94.40%，老用例回归 0.00%（无门禁对照 32.41%）',
    residualBoundary: '上游跨部门未签核规则冲突、未登记 ERP 改表等 5.60%（56/1,000）属不可约治理平台期，需显式人工裁决。'
  }
];

export const DEPLOYMENT_MODES = [
  {
    id: 'npx',
    label: 'npx 按需拉取（快速评估）',
    shortLabel: 'npx',
    summary: '适合开发机与 CI 快速验证，依赖 Node.js 22+ 与 npm/内网制品库。'
  },
  {
    id: 'docker',
    label: 'Docker GHCR 镜像（生产隔离推荐）',
    shortLabel: 'Docker GHCR',
    summary: '只读文件系统 (--read-only) + 禁用外网 (--network=none) 的非 root Alpine 容器隔离。'
  },
  {
    id: 'local',
    label: 'Local Node 内网源码直跑（零外网依赖）',
    shortLabel: 'Local Node',
    summary: '适合离线内网与单仓审计环境，直接用 Node.js 24+ 启动零依赖 bin/server.mjs。'
  }
];

export const MCP_CLIENTS = [
  {
    id: 'claude_code',
    label: 'Claude Code (.mcp.json)',
    format: 'json',
    filename: '.mcp.json',
    category: 'IDE / CLI'
  },
  {
    id: 'cursor',
    label: 'Cursor (.cursor/mcp.json)',
    format: 'json',
    filename: '.cursor/mcp.json',
    category: 'IDE / CLI'
  },
  {
    id: 'dify',
    label: 'Dify Custom Tool / MCP Strategy',
    format: 'json',
    filename: 'dify-nexusclaw-mcp.json',
    category: '低代码编排'
  },
  {
    id: 'openai_agents',
    label: 'OpenAI Agents SDK (Python)',
    format: 'python',
    filename: 'nexusclaw_openai_agents.py',
    category: 'Python SDK'
  },
  {
    id: 'langgraph',
    label: 'LangGraph MultiServerMCPClient (Python)',
    format: 'python',
    filename: 'nexusclaw_langgraph_sidecar.py',
    category: 'Python SDK'
  },
  {
    id: 'qwen_agent',
    label: 'Qwen-Agent Assistant (Python)',
    format: 'python',
    filename: 'nexusclaw_qwen_agent.py',
    category: 'Python SDK'
  },
  {
    id: 'python_nexusclaw_guard',
    label: 'Python nexusclaw-guard 治理边车 SDK',
    format: 'python',
    filename: 'nexusclaw_guard_pipeline.py',
    category: 'Python SDK'
  }
];

export const ROLE_TIERS = [
  { id: 'frontline_advisor', label: '一线门店导购 (frontline_advisor)', accessHint: '仅限本门店客户交互，禁止访问毛利与跨门店档案' },
  { id: 'regional_sales_rep', label: '大区一线销售 (regional_sales_rep)', accessHint: '仅限所属大区数仓只读聚合，自动剪裁底价/毛利列' },
  { id: 'designer', label: '定制设计师 (designer)', accessHint: '可见客户户型与交接需求，写回方案需版本锁定' },
  { id: 'after_sales_engineer', label: '售后工程师 (after_sales_engineer)', accessHint: '可见设备序列号与故障排障档案，派单写回走 HITL' },
  { id: 'regional_director', label: '区域负责人 / 审批人 (regional_director)', accessHint: '具备本大区复核与高危写回审批权限，全操作入哈希链审计' }
];

export const REGION_ISOLATION_MODES = [
  { id: 'CN-EAST', label: '华东大区严格隔离 (CN-EAST)' },
  { id: 'CN-SOUTH', label: '华南大区严格隔离 (CN-SOUTH)' },
  { id: 'JP-KANT', label: '日本关东节点隔离 (JP-KANT / APPI)' },
  { id: 'TW-NORTH', label: '台湾北部节点隔离 (TW-NORTH / PDPA)' },
  { id: 'EU-DACH', label: '欧盟 DACH 节点隔离 (EU-DACH / GDPR)' },
  { id: 'MULTI-REGION-STRICT', label: '多区域动态租户隔离 (MULTI-REGION-STRICT)' }
];

export const LOCALE_PACKS = [
  { id: 'zh-CN', label: 'zh-CN (GB11643 / 手机号 / 银行卡)' },
  { id: 'en-US', label: 'en-US (SSN / Luhn / Email)' },
  { id: 'ja-JP', label: 'ja-JP (MyNumber Mod-11 / 口座)' },
  { id: 'zh-TW', label: 'zh-TW (身分證 Mod-10 / 統編)' },
  { id: 'de-DE', label: 'de-DE (Steuer-ID / IBAN / USt-IdNr)' }
];

export const STACK_PRESETS = {
  full_enterprise: {
    label: '全栈生产 5 件套（推荐生产基准）',
    servers: ['sharefence_pii', 'hitl_write_gate', 'rbac_warehouse_guard', 'structured_archive', 'digital_twin_replay'],
    deploymentMode: 'docker',
    roleTier: 'regional_sales_rep',
    regionIsolation: 'MULTI-REGION-STRICT',
    locales: ['zh-CN', 'en-US', 'ja-JP', 'zh-TW', 'de-DE']
  },
  bi_warehouse_min: {
    label: '跨境数仓 BI 最小栈（PII + RBAC + 防回归）',
    servers: ['sharefence_pii', 'rbac_warehouse_guard', 'digital_twin_replay'],
    deploymentMode: 'docker',
    roleTier: 'regional_sales_rep',
    regionIsolation: 'CN-EAST',
    locales: ['zh-CN', 'en-US']
  },
  retail_handover_stack: {
    label: '门店导购与售后交接栈（PII + 归档 + HITL）',
    servers: ['sharefence_pii', 'hitl_write_gate', 'structured_archive'],
    deploymentMode: 'npx',
    roleTier: 'frontline_advisor',
    regionIsolation: 'CN-SOUTH',
    locales: ['zh-CN']
  }
};

export function normalizeBuilderOptions(raw = {}) {
  const validServerIds = new Set(MCP_SERVERS.map((s) => s.id));
  const selectedIds = Array.isArray(raw.servers)
    ? raw.servers.filter((id) => validServerIds.has(id))
    : MCP_SERVERS.map((s) => s.id);

  const deploymentMode = DEPLOYMENT_MODES.some((m) => m.id === raw.deploymentMode)
    ? raw.deploymentMode
    : 'npx';

  const client = MCP_CLIENTS.some((c) => c.id === raw.client)
    ? raw.client
    : 'claude_code';

  const roleTier = ROLE_TIERS.some((r) => r.id === raw.roleTier)
    ? raw.roleTier
    : 'regional_sales_rep';

  const regionIsolation = REGION_ISOLATION_MODES.some((r) => r.id === raw.regionIsolation)
    ? raw.regionIsolation
    : 'CN-EAST';

  const validLocales = new Set(LOCALE_PACKS.map((l) => l.id));
  const locales = Array.isArray(raw.locales) && raw.locales.length > 0
    ? raw.locales.filter((l) => validLocales.has(l))
    : ['zh-CN', 'en-US'];

  const safeRepoRoot = String(raw.repoRoot || '/opt/nexusclaw')
    .trim()
    .replace(/["'`\r\n;$]/g, '') || '/opt/nexusclaw';

  return {
    servers: [...new Set(selectedIds)],
    deploymentMode,
    client,
    mcpDebug: raw.mcpDebug === '1' || raw.mcpDebug === true ? '1' : '0',
    roleTier,
    regionIsolation,
    strictFailClosed: raw.strictFailClosed !== false,
    etagPinning: raw.etagPinning !== false,
    locales: locales.length > 0 ? [...new Set(locales)] : ['zh-CN'],
    repoRoot: safeRepoRoot.replace(/\/+$/, '')
  };
}

function buildServerEnv(opts, server) {
  const env = {
    MCP_DEBUG: opts.mcpDebug,
    NEXUSCLAW_ROLE_TIER: opts.roleTier,
    NEXUSCLAW_REGION_SCOPE: opts.regionIsolation,
    NEXUSCLAW_FAIL_CLOSED: opts.strictFailClosed ? '1' : '0'
  };
  if (server.id === 'sharefence_pii') {
    env.NEXUSCLAW_PII_LOCALES = opts.locales.join(',');
  }
  if (server.id === 'hitl_write_gate') {
    env.NEXUSCLAW_REQUIRE_ETAG_PIN = opts.etagPinning ? '1' : '0';
  }
  return env;
}

function buildCommandSpec(opts, server) {
  const env = buildServerEnv(opts, server);
  if (opts.deploymentMode === 'docker') {
    const dockerArgs = ['run', '-i', '--rm', '--read-only', '--network=none'];
    for (const [k, v] of Object.entries(env)) {
      dockerArgs.push('-e', `${k}=${v}`);
    }
    dockerArgs.push(server.dockerImage);
    return {
      command: 'docker',
      args: dockerArgs,
      env
    };
  }
  if (opts.deploymentMode === 'local') {
    return {
      command: 'node',
      args: [`${opts.repoRoot}/${server.localPath}`],
      env
    };
  }
  return {
    command: 'npx',
    args: ['-y', server.packageName],
    env
  };
}

function buildStandardMcpJson(opts, selectedServers) {
  const mcpServers = {};
  for (const srv of selectedServers) {
    const spec = buildCommandSpec(opts, srv);
    mcpServers[srv.serverKey] = {
      command: spec.command,
      args: spec.args,
      env: spec.env
    };
  }
  return JSON.stringify({ mcpServers }, null, 2);
}

function buildDifyJson(opts, selectedServers) {
  const mcpServers = {};
  for (const srv of selectedServers) {
    const spec = buildCommandSpec(opts, srv);
    mcpServers[srv.serverKey] = {
      transport: 'stdio',
      command: spec.command,
      args: spec.args,
      env: spec.env,
      timeoutSeconds: 30,
      enabledTools: srv.tools
    };
  }
  const payload = {
    schema: 'dify-mcp-strategy-v1',
    description: 'NexusClaw enterprise governance sidecar MCP servers for Dify Agent Strategy / Custom Tool bridge.',
    governanceScope: {
      roleTier: opts.roleTier,
      regionIsolation: opts.regionIsolation,
      strictFailClosed: opts.strictFailClosed,
      etagPinning: opts.etagPinning,
      piiLocales: opts.locales
    },
    mcpServers
  };
  return JSON.stringify(payload, null, 2);
}

function pyStr(val) {
  return JSON.stringify(val);
}

function buildOpenAiAgentsPython(opts, selectedServers) {
  const entries = selectedServers.map((srv) => {
    const spec = buildCommandSpec(opts, srv);
    const argsList = spec.args.map(pyStr).join(', ');
    const envLines = Object.entries(spec.env)
      .map(([k, v]) => `            ${pyStr(k)}: ${pyStr(v)},`)
      .join('\n');
    return `    {
        "name": ${pyStr(srv.serverKey)},
        "params": {
            "command": ${pyStr(spec.command)},
            "args": [${argsList}],
            "env": {
${envLines}
            },
        },
        "cache_tools_list": True,
    }`;
  }).join(',\n');

  return `"""OpenAI Agents SDK + NexusClaw Governance MCP Servers (${selectedServers.length}/5 active)
Role Tier: ${opts.roleTier} | Region Scope: ${opts.regionIsolation} | Mode: ${opts.deploymentMode}
Install: pip install openai-agents
"""

from __future__ import annotations

import asyncio
from contextlib import AsyncExitStack
from agents import Agent, Runner
from agents.mcp import MCPServerStdio

SERVER_CONFIGS = [
${entries}
]


async def run_governed_agent(user_prompt: str) -> str:
    async with AsyncExitStack() as stack:
        mcp_servers = [
            await stack.enter_async_context(
                MCPServerStdio(
                    name=cfg["name"],
                    params=cfg["params"],
                    cache_tools_list=cfg["cache_tools_list"],
                )
            )
            for cfg in SERVER_CONFIGS
        ]
        agent = Agent(
            name="NexusClawGovernedEnterpriseAgent",
            instructions=(
                "Enforce deterministic governance before model reasoning and tool execution: "
                "redact PII via ShareFence, enforce 5-layer RBAC SQL scoping for region "
                "${opts.regionIsolation}, gate ERP/CRM mutations via HITL ETag pinning, "
                "and persist multi-role handovers into the 3D structured archive."
            ),
            mcp_servers=mcp_servers,
        )
        result = await Runner.run(agent, user_prompt)
        return str(result.final_output)


if __name__ == "__main__":
    print(asyncio.run(run_governed_agent("总结华东大区本周高优先级交付工单并检查数据脱敏状态")))
`;
}

function buildLangGraphPython(opts, selectedServers) {
  const entries = selectedServers.map((srv) => {
    const spec = buildCommandSpec(opts, srv);
    const argsList = spec.args.map(pyStr).join(', ');
    const envLines = Object.entries(spec.env)
      .map(([k, v]) => `            ${pyStr(k)}: ${pyStr(v)},`)
      .join('\n');
    return `    ${pyStr(srv.id)}: {
        "transport": "stdio",
        "command": ${pyStr(spec.command)},
        "args": [${argsList}],
        "env": {
${envLines}
        },
    }`;
  }).join(',\n');

  return `"""LangGraph + langchain-mcp-adapters + NexusClaw Governance Sidecar (${selectedServers.length}/5 active)
Role Tier: ${opts.roleTier} | Region Scope: ${opts.regionIsolation} | Mode: ${opts.deploymentMode}
Install: pip install langgraph langchain-mcp-adapters langchain-openai
"""

from __future__ import annotations

import asyncio
from langchain_mcp_adapters.client import MultiServerMCPClient
from langgraph.prebuilt import create_react_agent

MCP_SERVER_MAP = {
${entries}
}


async def build_governed_graph(llm):
    client = MultiServerMCPClient(MCP_SERVER_MAP)
    tools = await client.get_tools()
    return create_react_agent(
        model=llm,
        tools=tools,
        prompt=(
            "You operate under NexusClaw strict governance (role=${opts.roleTier}, "
            "region=${opts.regionIsolation}, fail_closed=${opts.strictFailClosed ? 'true' : 'false'}). "
            "Never bypass ShareFence PII redaction, RBAC SQL validation, or HITL approval gates."
        ),
    )


if __name__ == "__main__":
    print(f"Configured {len(MCP_SERVER_MAP)} NexusClaw MCP servers for LangGraph.")
`;
}

function buildQwenAgentPython(opts, selectedServers) {
  const entries = selectedServers.map((srv) => {
    const spec = buildCommandSpec(opts, srv);
    const argsList = spec.args.map(pyStr).join(', ');
    const envLines = Object.entries(spec.env)
      .map(([k, v]) => `                ${pyStr(k)}: ${pyStr(v)},`)
      .join('\n');
    return `        ${pyStr(srv.serverKey)}: {
            "command": ${pyStr(spec.command)},
            "args": [${argsList}],
            "env": {
${envLines}
            },
        }`;
  }).join(',\n');

  return `"""Qwen-Agent + NexusClaw Governance MCP Servers (${selectedServers.length}/5 active)
Role Tier: ${opts.roleTier} | Region Scope: ${opts.regionIsolation} | Mode: ${opts.deploymentMode}
Install: pip install -U "qwen-agent[mcp]"
"""

from __future__ import annotations

import os
from qwen_agent.agents import Assistant

MCP_TOOLS_CONFIG = [
    {
        "mcpServers": {
${entries}
        }
    }
]


def create_governed_qwen_assistant() -> Assistant:
    return Assistant(
        llm={
            "model": os.getenv("QWEN_MODEL", "qwen-plus"),
            "model_server": os.getenv("DASHSCOPE_BASE_URL", "https://dashscope.aliyuncs.com/compatible-mode/v1"),
            "api_key": os.getenv("DASHSCOPE_API_KEY", ""),
        },
        name="NexusClawEnterpriseAssistant",
        system_message=(
            "严格执行 NexusClaw 生产治理边界（角色=${opts.roleTier}，区域=${opts.regionIsolation}）："
            "模型推理前先调用 ShareFence 脱敏，数仓问数必须通过五层 RBAC SQL 校验，写回操作走 HITL 审批与 ETag 校验。"
        ),
        function_list=MCP_TOOLS_CONFIG,
    )


if __name__ == "__main__":
    print(f"Prepared Qwen-Agent with {len(MCP_TOOLS_CONFIG[0]['mcpServers'])} NexusClaw MCP servers.")
`;
}

function buildPythonGuardSdkCode(opts, selectedServers) {
  const guardImports = selectedServers.map((s) => s.pythonGuardClass).join(', ');
  const guardSteps = selectedServers.map((srv) => {
    const spec = buildCommandSpec(opts, srv);
    if (srv.id === 'sharefence_pii') {
      return `        ShareFencePiiGuard(locales=${JSON.stringify(opts.locales)}, command=${pyStr(spec.command)}, args=${JSON.stringify(spec.args)})`;
    }
    if (srv.id === 'rbac_warehouse_guard') {
      return `        RbacWarehouseSqlGuard(role=${pyStr(opts.roleTier)}, region=${pyStr(opts.regionIsolation)}, fail_closed=${opts.strictFailClosed ? 'True' : 'False'})`;
    }
    if (srv.id === 'hitl_write_gate') {
      return `        HitlWriteGateGuard(require_etag_pin=${opts.etagPinning ? 'True' : 'False'}, saga_dlq_enabled=True)`;
    }
    if (srv.id === 'structured_archive') {
      return `        StructuredArchiveGuard(role=${pyStr(opts.roleTier)}, region=${pyStr(opts.regionIsolation)}, flat_chat_fallback=False)`;
    }
    return `        DigitalTwinReplayGate(max_legacy_regression=0, require_hash_ledger=True)`;
  }).join(',\n');

  return `"""Python nexusclaw-guard Sidecar Pipeline (${selectedServers.length}/5 guards active)
Zero-lock-in governance wrapper compatible with LangGraph, CrewAI, AutoGen, Qwen-Agent, and custom Python services.
Install: pip install nexusclaw-guard
"""

from __future__ import annotations

from nexusclaw_guard import (
    GovernanceContext,
    GovernancePipeline,
    ${guardImports || 'NoOpGuard'},
)


def build_governance_pipeline() -> GovernancePipeline:
    ctx = GovernanceContext(
        role_tier=${pyStr(opts.roleTier)},
        region_scope=${pyStr(opts.regionIsolation)},
        fail_closed=${opts.strictFailClosed ? 'True' : 'False'},
        mcp_debug=${opts.mcpDebug === '1' ? 'True' : 'False'},
        deployment_mode=${pyStr(opts.deploymentMode)},
    )
    return GovernancePipeline(
        context=ctx,
        guards=[
${guardSteps || '        # Select at least 1 MCP server to attach deterministic guards'}
        ],
    )


if __name__ == "__main__":
    pipeline = build_governance_pipeline()
    safe_text, vault_token = pipeline.before_model("客户电话 13800138000，物流单号 BOM-13800138000")
    print("Pre-model sanitized:", safe_text, "| vault:", vault_token)
`;
}

function buildStdioSmokePython(opts, selectedServers) {
  const specs = selectedServers.map((srv) => {
    const spec = buildCommandSpec(opts, srv);
    return `    ${pyStr(srv.serverKey)}: {
        "command": ${pyStr(spec.command)},
        "args": ${JSON.stringify(spec.args)},
        "env": ${JSON.stringify(spec.env)},
        "smoke_tool": ${pyStr(srv.smokeTool)},
        "smoke_args": ${JSON.stringify(srv.smokeArgs)},
    }`;
  }).join(',\n');

  return `"""Zero-Dependency Python 3 Stdio JSON-RPC 2.0 Verification Harness
Runs initialize -> notifications/initialized -> tools/list -> sample tools/call for all ${selectedServers.length} selected servers.
"""

from __future__ import annotations

import json
import os
import subprocess

SERVERS = {
${specs}
}


def verify_all() -> None:
    for key, cfg in SERVERS.items():
        env = {**os.environ, **cfg["env"]}
        proc = subprocess.Popen(
            [cfg["command"], *cfg["args"]],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            env=env,
        )
        assert proc.stdin is not None and proc.stdout is not None
        batch = [
            {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2025-03-26", "clientInfo": {"name": "nexusclaw-smoke", "version": "3.0.0"}}},
            {"jsonrpc": "2.0", "method": "notifications/initialized"},
            {"jsonrpc": "2.0", "id": 2, "method": "tools/list"},
            {"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": cfg["smoke_tool"], "arguments": cfg["smoke_args"]}},
        ]
        stdout, stderr = proc.communicate("\\n".join(json.dumps(m, ensure_ascii=False) for m in batch) + "\\n", timeout=20)
        if proc.returncode != 0:
            raise RuntimeError(f"{key} exited {proc.returncode}: {stderr}")
        frames = [json.loads(line) for line in stdout.splitlines() if line.strip()]
        tools = [t["name"] for t in frames[1]["result"]["tools"]]
        print(f"[PASS] {key}: {len(tools)} tools verified ({', '.join(tools)})")


if __name__ == "__main__":
    verify_all()
`;
}

function buildSmokeShellScript(opts, selectedServers) {
  const lines = [
    '#!/usr/bin/env bash',
    'set -euo pipefail',
    '',
    `# NexusClaw MCP Stack Smoke-Test Script (${selectedServers.length}/5 servers | mode=${opts.deploymentMode})`,
    `# Role Tier: ${opts.roleTier} | Region Isolation: ${opts.regionIsolation} | Fail-Closed: ${opts.strictFailClosed ? '1' : '0'}`,
    '',
    'INIT_FRAME=\'{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","clientInfo":{"name":"nexusclaw-cli-smoke","version":"3.0.0"}}}\'',
    'READY_FRAME=\'{"jsonrpc":"2.0","method":"notifications/initialized"}\'',
    'LIST_FRAME=\'{"jsonrpc":"2.0","id":2,"method":"tools/list"}\'',
    ''
  ];

  if (selectedServers.length === 0) {
    lines.push('echo "No MCP servers selected. Enable at least 1 server in Tool 7."');
    return lines.join('\n');
  }

  for (const srv of selectedServers) {
    const spec = buildCommandSpec(opts, srv);
    const cmdTokens = [spec.command, ...spec.args].map((t) => (/\s/.test(t) ? `"${t}"` : t)).join(' ');
    const envPrefix = opts.deploymentMode === 'docker'
      ? ''
      : Object.entries(spec.env).map(([k, v]) => `${k}="${v}"`).join(' ') + ' ';

    lines.push(`echo "==> Testing ${srv.packageName} (${srv.tools.length} tools)..."`);
    lines.push(`printf '%s\\n%s\\n%s\\n' "$INIT_FRAME" "$READY_FRAME" "$LIST_FRAME" | ${envPrefix}${cmdTokens} | head -n 2`);
    lines.push('');
  }

  lines.push(`echo "[OK] Verified ${selectedServers.length} NexusClaw MCP governance servers."`);
  return lines.join('\n');
}

function buildPolicyYaml(opts, selectedServers) {
  const serverBlocks = selectedServers.map((srv) => {
    const spec = buildCommandSpec(opts, srv);
    return `  - key: ${srv.serverKey}
    package: "${srv.packageName}"
    mcpName: "${srv.mcpName}"
    deployment: ${opts.deploymentMode}
    command: "${spec.command}"
    resource: "${srv.resource}"
    tools: [${srv.tools.join(', ')}]`;
  }).join('\n');

  return `apiVersion: nexusclaw.io/v1alpha2
kind: GovernanceStackManifest
metadata:
  name: nexusclaw-sidecar-${opts.regionIsolation.toLowerCase()}
  generatedBy: tools-v3-mcp-config-builder
spec:
  clientTarget: ${opts.client}
  deploymentMode: ${opts.deploymentMode}
  securityContext:
    roleTier: ${opts.roleTier}
    regionIsolation: ${opts.regionIsolation}
    strictFailClosed: ${opts.strictFailClosed}
    requireEtagPinning: ${opts.etagPinning}
    mcpDebug: "${opts.mcpDebug}"
    piiLocalePacks: [${opts.locales.join(', ')}]
  defenseInDepthReminders:
    - Pair Track B SQL gateway with DB-native Row-Level Security (RLS) and REVOKE EXECUTE on opaque UDFs
    - Back ShareFence vault with enterprise KMS and TTL key rotation in production
    - Route Saga compensating cancellation timeouts to exponential-backoff DLQ ops alerting
  mcpServers:
${serverBlocks || '  []'}
`;
}

export function evaluateSecurityPosture(rawOptions = {}) {
  const opts = normalizeBuilderOptions(rawOptions);
  const selectedSet = new Set(opts.servers);
  const selectedServers = MCP_SERVERS.filter((s) => selectedSet.has(s.id));

  let score = 0;
  for (const srv of selectedServers) {
    score += srv.pillarWeight;
  }
  // Penalize fail-open or missing ETag pinning when HITL is enabled
  if (!opts.strictFailClosed && score > 0) score = Math.max(0, score - 12);
  if (selectedSet.has('hitl_write_gate') && !opts.etagPinning) score = Math.max(0, score - 8);
  if (opts.deploymentMode === 'docker' && score > 0) score = Math.min(100, score);

  const warnings = [];
  if (selectedServers.length === 0) {
    warnings.push('尚未启用任何 NexusClaw 治理 MCP Server；若仅为 1–2 周验证型 Demo，可直接采用 Dify/Coze/n8n 原生节点。');
  } else {
    if (!selectedSet.has('sharefence_pii')) {
      warnings.push('未启用 ShareFence 门外 PII 脱敏网关：客户手机号、身份证、多语种证件与工具返回明文将直接进入上游大模型上下文。');
    }
    if (!selectedSet.has('rbac_warehouse_guard')) {
      warnings.push('未启用五层 RBAC 数仓 SQL 防火墙：多区域问数缺少 AST 布尔折叠与作用域强制重写，易遭 UNION / 子查询跨区越权。');
    }
    if (!selectedSet.has('hitl_write_gate')) {
      warnings.push('未启用 HITL 写回门禁：ERP 折扣、CRM 批量修改或售后派单缺乏人工审批、TOCTOU 校验与一键 Saga 回滚。');
    }
    if (!selectedSet.has('structured_archive')) {
      warnings.push('未启用 3D 结构化业务归档：退回扁平聊天 RAG 时，FLG-04 v2 Track E 实测跨角色串数风险高达 90.00%（交接保真仅 39.87%）。');
    }
    if (!selectedSet.has('digital_twin_replay')) {
      warnings.push('未启用数字孪生防回归回放器：多轮 Prompt 补丁迭代缺少全分布门禁，FLG-02 实测无门禁策略老用例回归率达 32.41%。');
    }
    if (!opts.strictFailClosed) {
      warnings.push('当前已关闭 NEXUSCLAW_FAIL_CLOSED：规则解析异常时可能降级放行，生产环境务必保持 Fail-Closed 开启。');
    }
    if (selectedSet.has('hitl_write_gate') && !opts.etagPinning) {
      warnings.push('已关闭外部引用 ETag 钉死：审批通过到执行之间若上游模板/规则漂移，可能绕过参数哈希校验。');
    }
    if (opts.mcpDebug === '1') {
      warnings.push('已开启 MCP_DEBUG=1：调试日志将输出到 stderr，请确保生产采集链路不会留存未脱敏明文片段。');
    }
  }

  let grade = 'INCOMPLETE';
  let gradeLabel = '基础缺失 · 不建议直接进生产';
  if (selectedServers.length === 5 && opts.strictFailClosed && opts.etagPinning) {
    grade = 'PRODUCTION_READY_WITH_DB_ORG';
    gradeLabel = '5/5 治理防线齐备（需联防数据库 RLS 与 KMS）';
  } else if (score >= 60 && opts.strictFailClosed) {
    grade = 'SCOPED_SIDECAR';
    gradeLabel = '分域边车模式（建议补齐其余治理支柱）';
  }

  return {
    activeCount: selectedServers.length,
    totalCount: MCP_SERVERS.length,
    score,
    grade,
    gradeLabel,
    unlockedMetrics: selectedServers.map((s) => ({
      server: s.packageName,
      metric: s.measuredMetric,
      residualBoundary: s.residualBoundary
    })),
    warnings,
    totalExposedTools: selectedServers.reduce((acc, s) => acc + s.tools.length, 0)
  };
}

export function buildMcpArtifacts(rawOptions = {}) {
  const opts = normalizeBuilderOptions(rawOptions);
  const selectedSet = new Set(opts.servers);
  const selectedServers = MCP_SERVERS.filter((s) => selectedSet.has(s.id));
  const clientMeta = MCP_CLIENTS.find((c) => c.id === opts.client) || MCP_CLIENTS[0];

  let primaryConfig = '';
  let pythonCode = '';

  if (opts.client === 'claude_code' || opts.client === 'cursor') {
    primaryConfig = buildStandardMcpJson(opts, selectedServers);
    pythonCode = buildStdioSmokePython(opts, selectedServers);
  } else if (opts.client === 'dify') {
    primaryConfig = buildDifyJson(opts, selectedServers);
    pythonCode = buildStdioSmokePython(opts, selectedServers);
  } else if (opts.client === 'openai_agents') {
    primaryConfig = buildOpenAiAgentsPython(opts, selectedServers);
    pythonCode = primaryConfig;
  } else if (opts.client === 'langgraph') {
    primaryConfig = buildLangGraphPython(opts, selectedServers);
    pythonCode = primaryConfig;
  } else if (opts.client === 'qwen_agent') {
    primaryConfig = buildQwenAgentPython(opts, selectedServers);
    pythonCode = primaryConfig;
  } else {
    primaryConfig = buildPythonGuardSdkCode(opts, selectedServers);
    pythonCode = primaryConfig;
  }

  const smokeScript = buildSmokeShellScript(opts, selectedServers);
  const policyYaml = buildPolicyYaml(opts, selectedServers);
  const posture = evaluateSecurityPosture(opts);

  return {
    options: opts,
    clientMeta,
    selectedServers,
    primaryFormat: clientMeta.format,
    primaryFilename: clientMeta.filename,
    primaryConfig,
    pythonCode,
    smokeScript,
    policyYaml,
    posture
  };
}
