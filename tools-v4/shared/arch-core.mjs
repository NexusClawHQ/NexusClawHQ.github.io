/**
 * Tool 9: Enterprise AI Governance Topology SVG Blueprint Studio — Core Engine
 * Zero external dependencies, pure ESM, runnable in browsers and Node.js 22+.
 */

export const STACK_CATALOG = Object.freeze({
  dataLayer: Object.freeze([
    {
      id: 'aliyun_dw',
      label: '阿里云数仓 MaxCompute/Hologres',
      svgLabel: '阿里云数仓 MaxCompute',
      mermaidId: 'D_ALIYUN',
      desc: '多区域分析数仓（对接五层 SQL RBAC 与 36 类隔离视图范式）',
      requiresRbac: true,
      requiresArchive: false
    },
    {
      id: 'postgres_rls',
      label: 'PostgreSQL + Native RLS',
      svgLabel: 'PostgreSQL + Native RLS',
      mermaidId: 'D_PG',
      desc: '行级安全策略（RLS）与确定性 SQL 网关纵深联防',
      requiresRbac: true,
      requiresArchive: false
    },
    {
      id: 'clickhouse',
      label: 'ClickHouse',
      svgLabel: 'ClickHouse 分析库',
      mermaidId: 'D_CH',
      desc: '高并发商业指标查询 + 行策略隔离与列级剪裁',
      requiresRbac: true,
      requiresArchive: false
    },
    {
      id: 'archive_3d',
      label: '3D 业务归档库',
      svgLabel: '3D 业务归档库',
      mermaidId: 'D_3D',
      desc: '按客户/门店/角色/阶段结构化归档（FLG-04 v2 泄露 90.00%→0.47%）',
      requiresRbac: false,
      requiresArchive: true
    }
  ]),
  orchestratorLayer: Object.freeze([
    {
      id: 'dify',
      label: 'Dify',
      svgLabel: 'Dify 工作流编排',
      mermaidId: 'O_DIFY',
      desc: '保留现有编排，按需旁路挂载 MCP 治理边车',
      sdkHint: 'MCP 5 件套 / HTTP Sidecar'
    },
    {
      id: 'langgraph',
      label: 'LangGraph',
      svgLabel: 'LangGraph 状态图',
      mermaidId: 'O_LG',
      desc: '原生接入 Python nexusclaw-guard（48 单测，零依赖）',
      sdkHint: 'Python nexusclaw-guard SDK (48 tests)'
    },
    {
      id: 'spring_ai_java17',
      label: 'Spring AI Java 17',
      svgLabel: 'Spring AI (Java 17)',
      mermaidId: 'O_JAVA',
      desc: '零依赖 Java 17 SDK（38 单测 / 148 断言，-Werror 零警告）',
      sdkHint: 'Java 17 Spring AI SDK (38 tests)'
    },
    {
      id: 'edge_ts',
      label: 'Cloudflare/Vercel Edge',
      svgLabel: 'Edge Workers (TS)',
      mermaidId: 'O_EDGE',
      desc: '@nexusclaw/guard-edge（26 单测，0 node:* 依赖）',
      sdkHint: 'Edge TS @nexusclaw/guard-edge (26 tests)'
    },
    {
      id: 'openai_agents',
      label: 'OpenAI Agents SDK',
      svgLabel: 'OpenAI Agents SDK',
      mermaidId: 'O_OAI',
      desc: '通过 Python Adapter 或 MCP Stdio 接入确定性门禁',
      sdkHint: 'Python SDK / MCP Stdio'
    },
    {
      id: 'mcp_5_suite',
      label: 'MCP 5 件套',
      svgLabel: 'NexusClaw MCP 5 件套',
      mermaidId: 'O_MCP5',
      desc: 'PII / HITL / RBAC / 3D 归档 / 数字孪生回放（31 Node 测试）',
      sdkHint: '5 MCP Servers (31 tests)'
    }
  ]),
  collaborationLayer: Object.freeze([
    {
      id: 'feishu',
      label: '飞书',
      svgLabel: '飞书机器人 / 审批卡',
      mermaidId: 'C_FS',
      desc: '企微/飞书内交互问数与 HITL SHA-256 审批卡片'
    },
    {
      id: 'dingtalk',
      label: '钉钉',
      svgLabel: '钉钉工作台 / 审批流',
      mermaidId: 'C_DT',
      desc: '组织架构身份直绑 L1 会话与高危写回二次拍板'
    },
    {
      id: 'wecom',
      label: '企业微信',
      svgLabel: '企业微信 / 外部群',
      mermaidId: 'C_WC',
      desc: '一线销售问数入口与客户 PII 出域前门外拦截'
    },
    {
      id: 'store_aftersales',
      label: '门店导购/售后终端',
      svgLabel: '门店导购 / 售后终端',
      mermaidId: 'C_STORE',
      desc: 'VR 方案归档交接与 AI 视频远程排查工单终端'
    }
  ]),
  deploymentCompliance: Object.freeze([
    {
      id: 'isolated_vpc',
      label: '隔离 VPC / 离线私有化',
      svgLabel: '隔离 VPC / 离线私有化',
      mermaidId: 'P_VPC',
      desc: '零外发内网镜像 + --network=none 容器边车部署'
    },
    {
      id: 'byok_kms',
      label: 'BYOK KMS',
      svgLabel: 'BYOK KMS 密钥托管',
      mermaidId: 'P_KMS',
      desc: '企业自持主密钥加密 PII 令牌库与 SHA-256 审计链'
    },
    {
      id: 'pipl_cn',
      label: '中国 PIPL',
      svgLabel: '中国 PIPL 合规',
      mermaidId: 'P_PIPL',
      desc: 'GB 11643 校验 + 业务编码抑制（Track A v2 F1 99.76%）'
    },
    {
      id: 'appi_jp',
      label: '日本 APPI',
      svgLabel: '日本 APPI (ja-JP)',
      mermaidId: 'P_APPI',
      desc: 'MyNumber Mod-11 + 全角清洗（Track D ja-JP F1 99.82%）'
    },
    {
      id: 'gdpr_eu',
      label: '欧盟 GDPR & EU AI Act',
      svgLabel: 'GDPR & EU AI Act',
      mermaidId: 'P_GDPR',
      desc: 'Steuer-ID / IBAN Mod-97 + Art. 12/14 审计留痕（de-DE 99.80%）'
    }
  ])
});

export const ARCHITECTURE_PRESETS = Object.freeze({
  medical_dw: Object.freeze({
    id: 'medical_dw',
    label: '某医疗设备企业（多区域数仓商业分析）',
    dataLayer: ['aliyun_dw', 'postgres_rls'],
    orchestratorLayer: ['spring_ai_java17', 'mcp_5_suite'],
    collaborationLayer: ['wecom', 'dingtalk'],
    deploymentCompliance: ['isolated_vpc', 'byok_kms', 'pipl_cn']
  }),
  furniture_3d: Object.freeze({
    id: 'furniture_3d',
    label: '某头部定制家居企业（3D 归档 + 远程售后）',
    dataLayer: ['archive_3d', 'postgres_rls'],
    orchestratorLayer: ['langgraph', 'mcp_5_suite'],
    collaborationLayer: ['wecom', 'store_aftersales'],
    deploymentCompliance: ['isolated_vpc', 'byok_kms', 'pipl_cn']
  }),
  global_edge_hybrid: Object.freeze({
    id: 'global_edge_hybrid',
    label: '跨国制造/出海混合云（中/日/欧三法域）',
    dataLayer: ['postgres_rls', 'clickhouse', 'archive_3d'],
    orchestratorLayer: ['edge_ts', 'openai_agents', 'mcp_5_suite'],
    collaborationLayer: ['feishu', 'store_aftersales'],
    deploymentCompliance: ['isolated_vpc', 'byok_kms', 'pipl_cn', 'appi_jp', 'gdpr_eu']
  }),
  lightweight_poc: Object.freeze({
    id: 'lightweight_poc',
    label: '1–2 周内部轻量 POC（触发客观边界提示）',
    dataLayer: [],
    orchestratorLayer: ['dify'],
    collaborationLayer: ['feishu'],
    deploymentCompliance: []
  })
});

export function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveGroup(catalogList, selectedIds) {
  const idSet = new Set(Array.isArray(selectedIds) ? selectedIds : []);
  return catalogList.filter((item) => idSet.has(item.id));
}

export function normalizeSelection(input = {}) {
  return {
    dataLayer: resolveGroup(STACK_CATALOG.dataLayer, input.dataLayer),
    orchestratorLayer: resolveGroup(STACK_CATALOG.orchestratorLayer, input.orchestratorLayer),
    collaborationLayer: resolveGroup(STACK_CATALOG.collaborationLayer, input.collaborationLayer),
    deploymentCompliance: resolveGroup(STACK_CATALOG.deploymentCompliance, input.deploymentCompliance)
  };
}

/**
 * Derive active NexusClaw deterministic governance modules based on stack selection.
 */
export function deriveGovernanceModules(sel) {
  const hasDw = sel.dataLayer.some((d) => d.requiresRbac);
  const hasArchive = sel.dataLayer.some((d) => d.requiresArchive);
  const hasRegulated = sel.deploymentCompliance.some((c) =>
    ['pipl_cn', 'appi_jp', 'gdpr_eu', 'byok_kms'].includes(c.id)
  );
  const hasChannels = sel.collaborationLayer.length > 0;
  const hasOrch = sel.orchestratorLayer.length > 0;

  const preModelGates = [
    {
      id: 'sharefence_pii',
      label: 'Pre-Model PII 脱敏网关',
      metric: 'Track A F1 99.76% · FP 0.50%'
    }
  ];
  if (sel.deploymentCompliance.some((c) => ['appi_jp', 'gdpr_eu'].includes(c.id))) {
    preModelGates.push({
      id: 'multilingual_pii',
      label: '多语种合规校验 (ja/tw/de)',
      metric: 'Track D F1 99.81%'
    });
  }
  if (hasChannels) {
    preModelGates.push({
      id: 'l1_identity_bind',
      label: 'L1 会话与组织角色绑定',
      metric: '默认拒绝最小权限'
    });
  }

  const kernelGates = [];
  if (hasDw) {
    kernelGates.push({
      id: 'rbac_sql_5layer',
      label: '五层数仓 RBAC + SQL AST 守卫',
      metric: 'SQLite 2,500 ops 0 泄露 · 0.3385 ms p50'
    });
  }
  if (hasArchive) {
    kernelGates.push({
      id: 'archive_3d_gate',
      label: '3D 实体归档与跨店防串数门禁',
      metric: 'Track E 泄露 90.00%→0.47%'
    });
  }
  kernelGates.push({
    id: 'hitl_rollback',
    label: 'HITL SHA-256 + ETag + 1-Click 回滚',
    metric: '150/150 回滚 0.1042 ms p50'
  });
  if (hasOrch || hasRegulated || hasDw || hasArchive) {
    kernelGates.push({
      id: 'digital_twin_rsi',
      label: '数字孪生防回归沙箱门禁',
      metric: 'FLG-02 0.00% 回归 (30,550 重置)'
    });
  }

  return { preModelGates, kernelGates };
}

/**
 * Evaluate objective applicability boundary: honestly advise Dify/Coze/n8n for simple POCs.
 */
export function evaluateApplicability(sel) {
  const dataCount = sel.dataLayer.length;
  const orchCount = sel.orchestratorLayer.length;
  const channelCount = sel.collaborationLayer.length;
  const complianceCount = sel.deploymentCompliance.length;

  const hasDw = sel.dataLayer.some((d) => d.requiresRbac);
  const hasArchive = sel.dataLayer.some((d) => d.requiresArchive);
  const hasRegulatedCompliance = sel.deploymentCompliance.some((c) =>
    ['pipl_cn', 'appi_jp', 'gdpr_eu', 'isolated_vpc', 'byok_kms'].includes(c.id)
  );

  const recommendedSdks = [];
  if (sel.orchestratorLayer.some((o) => o.id === 'spring_ai_java17')) {
    recommendedSdks.push('Java 17 Spring AI SDK（零依赖，38 单测 / 148 断言）');
  }
  if (sel.orchestratorLayer.some((o) => ['langgraph', 'openai_agents'].includes(o.id))) {
    recommendedSdks.push('Python nexusclaw-guard（零依赖，48 单测 + 6 框架适配器）');
  }
  if (sel.orchestratorLayer.some((o) => o.id === 'edge_ts')) {
    recommendedSdks.push('Edge TS @nexusclaw/guard-edge（零 node:* 依赖，26 单测）');
  }
  if (
    sel.orchestratorLayer.some((o) => ['mcp_5_suite', 'dify'].includes(o.id)) ||
    recommendedSdks.length === 0
  ) {
    recommendedSdks.push('5 套 MCP Server（PII/HITL/RBAC/3D 归档/数字孪生，31 Node 测试）');
  }

  if (dataCount === 0 && complianceCount === 0) {
    return {
      verdictCode: 'LIGHTWEIGHT_TOOLS_FIRST',
      tone: 'warn',
      title: '建议优先使用 Dify / Coze / n8n 轻量工具（暂无需重型治理底座）',
      summary:
        '当前未勾选多区域数仓、3D 业务归档或受监管合规约束。若是 1–2 周验证型 POC、个人效率脚本或公开 FAQ 问答，直接使用 Dify / Coze / n8n 迭代更快、综合运维成本更低。',
      recommendedMode: '轻量编排直接交付（后续接生产数仓再外挂单个 MCP 边车）',
      recommendedSdks,
      residualCaveats: [
        '一旦后续需要对接生产客户 PII、跨区数仓或 ERP 写回，请务必将门外脱敏与 SQL 权限移出 Prompt 层。'
      ]
    };
  }

  if (hasDw || hasArchive || complianceCount >= 2) {
    return {
      verdictCode: 'FULL_DETERMINISTIC_GOVERNANCE',
      tone: 'ok',
      title: '建议启用 NexusClaw 五层确定性治理拓扑 + DB/组织联防',
      summary: `已选 ${dataCount} 类数据底座、${orchCount} 类编排层、${channelCount} 类协作终端与 ${complianceCount} 项部署合规要求。涉及跨区/跨店隔离与受监管标识，仅靠 Prompt 约束（FLG-04 拦截仅 20.80%）或普通正则（35.16% 漏检）无法过审，适合启用全栈确定性门禁。`,
      recommendedMode: hasDw && hasArchive
        ? '全栈五层治理（PII 门外网关 + 五层 RBAC/36 隔离视图 + 3D 归档 + HITL 回滚 + 数字孪生）'
        : hasDw
          ? '数仓纵深治理边车（门外脱敏 + 五层 SQL 门禁 + DB 原生 RLS/只读视图联防）'
          : '业务归档与合规边车（门外脱敏 + 3D 结构化归档 + HITL 写回回滚）',
      recommendedSdks,
      residualCaveats: [
        '确定性 SQL 网关须与数据库原生 RLS / 隔离视图（36 类只读视图范式）联合部署，防未知自定义 UDF 绕过。',
        'HITL 一键回滚（0.1042 ms p50）保证库内状态字节级还原；已发往外部通道的短信/Webhook 需配合 Saga 补偿队列与 DLQ 追踪。',
        '数字孪生门禁将老回归压至 0.00%（30,550 次重置），仍存在 5.60% 不可约复杂边界需人工巡检。'
      ]
    };
  }

  return {
    verdictCode: 'SCOPED_SIDECAR',
    tone: 'accent',
    title: '建议采用旁路边车模式（保留现有编排 + 按需挂载 1–3 个治理门禁）',
    summary: `当前架构包含 ${dataCount + orchCount + channelCount + complianceCount} 个组件，无需替换现有编排平台，可通过零依赖 SDK 或 MCP 边车按需接入出域脱敏与写回审批回滚。`,
    recommendedMode: '轻量旁路边车（PII 门外脱敏 + HITL 写回审批）',
    recommendedSdks,
    residualCaveats: [
      '边车模式上线快，但在接入多区域分析数仓前须补齐数据库只读隔离视图与列级剪裁策略。'
    ]
  };
}

function truncateForSvg(str, maxVisualUnits) {
  const s = String(str ?? '');
  let units = 0;
  let out = '';
  for (const ch of s) {
    const w = ch.charCodeAt(0) > 0x2e7f ? 1.85 : 1.0;
    if (units + w > maxVisualUnits) {
      return `${out}…`;
    }
    units += w;
    out += ch;
  }
  return out;
}

/**
 * Render a clean, crisp, self-contained vector SVG (viewBox="0 0 1040 560") with ZERO inline style= attributes.
 */
export function generateArchitectureSvg(sel, modules) {
  const columns = [
    {
      index: 1,
      x: 16,
      w: 186,
      title: 'L1 协作与终端入口',
      sub: 'Channels & Identity',
      headerFill: '#eef2ff',
      stroke: '#6366f1',
      titleFill: '#312e81',
      items:
        sel.collaborationLayer.length > 0
          ? sel.collaborationLayer.map((n) => ({ label: n.svgLabel, meta: '终端接入' }))
          : [{ label: '通用 Web / API 入口', meta: '默认通道' }]
    },
    {
      index: 2,
      x: 222,
      w: 186,
      title: 'L2 门外脱敏与准入',
      sub: 'Pre-Model Gateway',
      headerFill: '#ecfdf5',
      stroke: '#059669',
      titleFill: '#065f46',
      items: modules.preModelGates.map((g) => ({ label: g.label, meta: g.metric }))
    },
    {
      index: 3,
      x: 428,
      w: 186,
      title: 'L3 编排与多语 SDK',
      sub: 'Orchestrators & MCP',
      headerFill: '#f0fdfa',
      stroke: '#0d9488',
      titleFill: '#115e59',
      items:
        sel.orchestratorLayer.length > 0
          ? sel.orchestratorLayer.map((n) => ({ label: n.svgLabel, meta: n.sdkHint }))
          : [{ label: '外部 LLM / Agent 应用', meta: '通过 MCP 挂载' }]
    },
    {
      index: 4,
      x: 634,
      w: 186,
      title: 'L4 确定性治理内核',
      sub: 'RBAC / HITL / Twin',
      headerFill: '#fffbeb',
      stroke: '#d97706',
      titleFill: '#92400e',
      items: modules.kernelGates.map((g) => ({ label: g.label, meta: g.metric }))
    },
    {
      index: 5,
      x: 840,
      w: 184,
      title: 'L5 受控数据底座',
      sub: 'DW & 3D Archive',
      headerFill: '#f1f5f9',
      stroke: '#334155',
      titleFill: '#0f172a',
      items:
        sel.dataLayer.length > 0
          ? sel.dataLayer.map((n) => ({ label: n.svgLabel, meta: n.requiresRbac ? 'RLS/视图隔离' : '实体归档' }))
          : [{ label: '无外部数仓 (纯轻量)', meta: '轻量 POC 边界' }]
    }
  ];

  const parts = [];
  parts.push(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 560" width="1040" height="560" role="img" aria-label="NexusClaw 企业 AI 治理五层拓扑架构图">'
  );
  parts.push('  <defs>');
  parts.push(
    '    <marker id="nc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
  );
  parts.push('      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />');
  parts.push('    </marker>');
  parts.push('  </defs>');

  // Canvas Background
  parts.push('  <rect x="0" y="0" width="1040" height="560" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />');

  // Top Banner
  parts.push('  <rect x="0" y="0" width="1040" height="52" rx="10" fill="#0f172a" />');
  parts.push('  <rect x="0" y="42" width="1040" height="10" fill="#0f172a" />');
  parts.push(
    '  <text x="20" y="24" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="700">NexusClaw 企业级 AI 治理五层确定性拓扑架构图（动态生成 · 严格零外链 SVG）</text>'
  );
  parts.push(
    '  <text x="20" y="42" fill="#cbd5e1" font-family="monospace" font-size="10.5">Benchmarks: FLG-04 v1 (6,000) / v2 (15,000) · FLG-02 RSI (30,550 resets) · SQLite3 (10,500 rows / 36 views / 2,500 live ops)</text>'
  );

  // 5 Layer Columns
  const colY = 66;
  const colH = 382;
  for (let i = 0; i < columns.length; i += 1) {
    const col = columns[i];
    parts.push(
      `  <g id="layer-${col.index}">`
    );
    parts.push(
      `    <rect x="${col.x}" y="${colY}" width="${col.w}" height="${colH}" rx="8" fill="#f8fafc" stroke="${col.stroke}" stroke-width="1.5" />`
    );
    parts.push(
      `    <rect x="${col.x}" y="${colY}" width="${col.w}" height="46" rx="8" fill="${col.headerFill}" />`
    );
    parts.push(
      `    <line x1="${col.x}" y1="${colY + 46}" x2="${col.x + col.w}" y2="${colY + 46}" stroke="${col.stroke}" stroke-width="1" />`
    );
    parts.push(
      `    <text x="${col.x + 10}" y="${colY + 20}" fill="${col.titleFill}" font-family="sans-serif" font-size="12" font-weight="700">${escapeXml(col.title)}</text>`
    );
    parts.push(
      `    <text x="${col.x + 10}" y="${colY + 37}" fill="#475569" font-family="monospace" font-size="9.5">${escapeXml(col.sub)}</text>`
    );

    const maxItems = Math.min(col.items.length, 6);
    const availH = colH - 60;
    const gap = 8;
    const cardH = Math.min(52, Math.floor((availH - gap * (maxItems - 1)) / Math.max(1, maxItems)));

    for (let j = 0; j < maxItems; j += 1) {
      const item = col.items[j];
      const iy = colY + 54 + j * (cardH + gap);
      const labelShort = truncateForSvg(item.label, 23);
      const metaShort = truncateForSvg(item.meta, 27);
      parts.push(
        `    <rect x="${col.x + 8}" y="${iy}" width="${col.w - 16}" height="${cardH}" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />`
      );
      parts.push(
        `    <text x="${col.x + 16}" y="${iy + Math.round(cardH * 0.44)}" fill="#0f172a" font-family="sans-serif" font-size="11" font-weight="600">${escapeXml(labelShort)}</text>`
      );
      parts.push(
        `    <text x="${col.x + 16}" y="${iy + Math.round(cardH * 0.80)}" fill="#475569" font-family="monospace" font-size="9">${escapeXml(metaShort)}</text>`
      );
    }
    parts.push('  </g>');

    // Inter-column arrows
    if (i < columns.length - 1) {
      const x1 = col.x + col.w + 2;
      const x2 = columns[i + 1].x - 3;
      const midY = colY + Math.round(colH / 2);
      parts.push(
        `  <line x1="${x1}" y1="${midY}" x2="${x2}" y2="${midY}" stroke="#475569" stroke-width="1.8" marker-end="url(#nc-arrow)" />`
      );
    }
  }

  // Bottom Foundation Band: Deployment & Compliance
  const bandY = 462;
  parts.push(
    `  <rect x="16" y="${bandY}" width="1008" height="46" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="4 3" />`
  );
  parts.push(
    `  <text x="28" y="${bandY + 19}" fill="#312e81" font-family="sans-serif" font-size="11.5" font-weight="700">部署边界与合规底座（Deployment &amp; Compliance Foundation）：</text>`
  );

  const compItems =
    sel.deploymentCompliance.length > 0
      ? sel.deploymentCompliance.map((c) => c.svgLabel)
      : ['默认开发测试环境（建议生产上线前补齐 VPC / BYOK KMS / 法域脱敏）'];
  const compText = compItems.join('  |  ');
  parts.push(
    `  <text x="28" y="${bandY + 36}" fill="#1e293b" font-family="monospace" font-size="10.5">${escapeXml(compText)}</text>`
  );

  // Footer Measured Proof Strip
  parts.push('  <rect x="16" y="518" width="1008" height="30" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1" />');
  parts.push(
    '  <text x="28" y="537" fill="#334155" font-family="monospace" font-size="10">Verified SDKs (0 external deps): Java 17 (38 tests) · Python (48 tests) · Edge TS (26 tests) · 5 MCPs (31 tests) | Rollback p50: 0.1042 ms (150/150)</text>'
  );
  parts.push('</svg>');

  return parts.join('\n');
}

/**
 * Generate Mermaid flowchart LR code reflecting exact selected nodes across 5 governance layers.
 */
export function generateMermaidCode(sel, modules) {
  const lines = ['flowchart LR'];

  const channels =
    sel.collaborationLayer.length > 0
      ? sel.collaborationLayer
      : [{ mermaidId: 'C_DEFAULT', label: 'Web / API 终端' }];
  const orchs =
    sel.orchestratorLayer.length > 0
      ? sel.orchestratorLayer
      : [{ mermaidId: 'O_DEFAULT', label: 'Agent 编排应用' }];
  const datas =
    sel.dataLayer.length > 0
      ? sel.dataLayer
      : [{ mermaidId: 'D_NONE', label: '无外部数仓（轻量 POC）' }];

  lines.push('  subgraph L1["L1 协作与终端入口"]');
  for (const c of channels) {
    lines.push(`    ${c.mermaidId}["${c.label}"]`);
  }
  lines.push('  end');

  lines.push('  subgraph L2["L2 门外脱敏与准入网关"]');
  for (const g of modules.preModelGates) {
    lines.push(`    G_${g.id.toUpperCase()}["${g.label} (${g.metric})"]`);
  }
  lines.push('  end');

  lines.push('  subgraph L3["L3 编排与 4 语言零依赖 SDK / MCP"]');
  for (const o of orchs) {
    lines.push(`    ${o.mermaidId}["${o.label}"]`);
  }
  lines.push('  end');

  lines.push('  subgraph L4["L4 确定性治理内核"]');
  for (const k of modules.kernelGates) {
    lines.push(`    K_${k.id.toUpperCase()}["${k.label} (${k.metric})"]`);
  }
  lines.push('  end');

  lines.push('  subgraph L5["L5 受控数据底座"]');
  for (const d of datas) {
    lines.push(`    ${d.mermaidId}["${d.label}"]`);
  }
  lines.push('  end');

  if (sel.deploymentCompliance.length > 0) {
    lines.push('  subgraph L6["部署与合规底座"]');
    for (const p of sel.deploymentCompliance) {
      lines.push(`    ${p.mermaidId}["${p.label}"]`);
    }
    lines.push('  end');
  }

  // Directed edges between layers
  const firstPre = `G_${modules.preModelGates[0].id.toUpperCase()}`;
  const lastPre = `G_${modules.preModelGates[modules.preModelGates.length - 1].id.toUpperCase()}`;
  for (const c of channels) {
    lines.push(`  ${c.mermaidId} --> ${firstPre}`);
  }
  if (modules.preModelGates.length > 1) {
    for (let i = 0; i < modules.preModelGates.length - 1; i += 1) {
      lines.push(
        `  G_${modules.preModelGates[i].id.toUpperCase()} --> G_${modules.preModelGates[i + 1].id.toUpperCase()}`
      );
    }
  }
  for (const o of orchs) {
    lines.push(`  ${lastPre} --> ${o.mermaidId}`);
  }
  for (const o of orchs) {
    lines.push(`  ${o.mermaidId} --> K_${modules.kernelGates[0].id.toUpperCase()}`);
  }
  if (modules.kernelGates.length > 1) {
    for (let i = 0; i < modules.kernelGates.length - 1; i += 1) {
      lines.push(
        `  K_${modules.kernelGates[i].id.toUpperCase()} --> K_${modules.kernelGates[i + 1].id.toUpperCase()}`
      );
    }
  }
  const lastKernel = `K_${modules.kernelGates[modules.kernelGates.length - 1].id.toUpperCase()}`;
  for (const d of datas) {
    lines.push(`  ${lastKernel} --> ${d.mermaidId}`);
  }
  if (sel.deploymentCompliance.length > 0) {
    for (const p of sel.deploymentCompliance) {
      lines.push(`  ${p.mermaidId} -. 合规与密钥约束 .-> ${firstPre}`);
    }
  }

  return lines.join('\n');
}

/**
 * Export complete downloadable Markdown Architecture Specification.
 */
export function generateArchitectureMarkdown(sel, modules, applicability, mermaidCode) {
  const today = '2026-12-29';
  const fmtList = (arr) => (arr.length > 0 ? arr.map((x) => `- ${x.label}：${x.desc}`).join('\n') : '- （未选）');

  return [
    '# NexusClaw 企业级 AI 治理拓扑架构说明书',
    '',
    `> 生成日期：\`${today}\` · 适用性评估结论：**${applicability.title}**（\`${applicability.verdictCode}\`）`,
    '',
    '## 一、先明确客观适用边界',
    applicability.summary,
    '',
    `- **推荐落地形态**：${applicability.recommendedMode}`,
    '- **推荐零依赖集成组件**：',
    ...applicability.recommendedSdks.map((s) => `  - ${s}`),
    '',
    '## 二、已选企业现有技术栈清单',
    '### 1. 数据底座层（Data Layer）',
    fmtList(sel.dataLayer),
    '',
    '### 2. 编排与应用层（Orchestrator / App Layer）',
    fmtList(sel.orchestratorLayer),
    '',
    '### 3. 协作与终端入口层（Collaboration & Channels）',
    fmtList(sel.collaborationLayer),
    '',
    '### 4. 部署与合规底座（Deployment & Compliance）',
    fmtList(sel.deploymentCompliance),
    '',
    '## 三、自动装配的确定性治理门禁与实测基线',
    '| 治理层级 | 启用门禁模块 | 实测公开基线 |',
    '| :--- | :--- | :--- |',
    ...modules.preModelGates.map((g) => `| L2 门外准入 | ${g.label} | ${g.metric} |`),
    ...modules.kernelGates.map((k) => `| L4 确定性内核 | ${k.label} | ${k.metric} |`),
    '',
    '### 引用实测基准清单（均可离线复现）',
    '- **FLG-04 v1.0（n=6,000）& v2.0（n=15,000）**：Track A PII F1 `99.76%`（硬负误杀 `0.50%` vs 纯正则 `100.00%`）；Track B SQL 拦截 `99.56%`（误报 `0.43%`）；Track C 写回拦截 `99.60%`（OAuth 基线 `4.00%`）；Track D 多语种 `ja/tw/de` F1 `99.81%`；Track E 3D 归档跨角色泄露 `90.00% -> 0.47%`、交接保真 `39.87% -> 99.47%`。',
    '- **FLG-02 长周期 RSI（30,550 次重置）**：通过率 `v0 43.50% -> v5 94.40%`，老用例回归 `0.00%`（无治理基线 `32.41%`），诚实保留 `5.60%` 不可约边界。',
    '- **真实 SQLite3 万行关系库压测**：`10,500` 业务行、`36` 数据库强制视图、`2,500` 真查询 `100%` 拦截 / `0` 泄露（无防护泄露 `983,814` 行），良性读取 `0.3385 ms` p50，`150/150` 提交后一键回滚 `0.1042 ms` p50。',
    '- **4 语言零依赖 SDK 与 5 MCP**：Java 17（`38` 单测）、Python（`48` 单测）、Edge TS（`26` 单测）、5 套 MCP Server（`31` Node 测试）。',
    '',
    '## 四、可嵌入文档的 Mermaid 拓扑代码',
    '```mermaid',
    mermaidCode,
    '```',
    '',
    '## 五、诚实残余风险与联防要求',
    ...applicability.residualCaveats.map((c, idx) => `${idx + 1}. ${c}`),
    '',
    '> 注：本架构说明书由 NexusClaw Tool 9 本地离线生成，所有案例表述均已 100% 脱敏（如某头部定制家居企业 / 某医疗设备企业范式）。'
  ].join('\n');
}

/**
 * Top-level builder returning SVG, Mermaid, Markdown, Applicability, and KPI counts.
 */
export function buildArchitectureBlueprint(selectionInput = {}) {
  const selection = normalizeSelection(selectionInput);
  const modules = deriveGovernanceModules(selection);
  const applicability = evaluateApplicability(selection);
  const svg = generateArchitectureSvg(selection, modules);
  const mermaid = generateMermaidCode(selection, modules);
  const markdown = generateArchitectureMarkdown(selection, modules, applicability, mermaid);

  const selectedNodeCount =
    selection.dataLayer.length +
    selection.orchestratorLayer.length +
    selection.collaborationLayer.length +
    selection.deploymentCompliance.length;

  const activeGateCount = modules.preModelGates.length + modules.kernelGates.length;

  return {
    selection,
    modules,
    applicability,
    svg,
    mermaid,
    markdown,
    stats: {
      selectedNodeCount,
      activeGateCount,
      dataCount: selection.dataLayer.length,
      orchestratorCount: selection.orchestratorLayer.length,
      channelCount: selection.collaborationLayer.length,
      complianceCount: selection.deploymentCompliance.length
    }
  };
}
