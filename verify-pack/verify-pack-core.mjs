/**
 * NexusClaw 30-Person Falsification Probe Landing Page — Core Logic
 * Zero-dependency ES module runnable in both modern browsers and Node.js 22+.
 */

export const SOURCE_CATALOG = Object.freeze({
  gh: Object.freeze({
    code: 'gh',
    label: 'GitHub / 极客社区',
    badgeText: '来源通道：GitHub/极客社区',
    channelGroup: 'A'
  }),
  wx: Object.freeze({
    code: 'wx',
    label: '微信生态',
    badgeText: '来源通道：微信生态',
    channelGroup: 'B'
  }),
  offline: Object.freeze({
    code: 'offline',
    label: '线下黑客松',
    badgeText: '来源通道：线下黑客松',
    channelGroup: 'C'
  }),
  direct: Object.freeze({
    code: 'direct',
    label: '直接访问',
    badgeText: '来源通道：直接访问',
    channelGroup: 'Direct'
  })
});

/**
 * Parse ?src=gh|wx|offline from a query string or full URL.
 * Falls back cleanly to `direct`.
 */
export function parseSourceParam(searchOrUrl = '') {
  let raw = '';
  if (typeof searchOrUrl === 'string' && searchOrUrl.trim().length > 0) {
    const trimmed = searchOrUrl.trim();
    try {
      if (trimmed.includes('://')) {
        const u = new URL(trimmed);
        raw = u.searchParams.get('src') || '';
      } else {
        const query = trimmed.startsWith('?') ? trimmed.slice(1) : trimmed;
        const params = new URLSearchParams(query);
        raw = params.get('src') || '';
      }
    } catch {
      raw = '';
    }
  }
  const normalized = raw.trim().toLowerCase();
  const entry = SOURCE_CATALOG[normalized] || SOURCE_CATALOG.direct;
  return {
    ...entry,
    raw: normalized || 'direct'
  };
}

/* -------------------------------------------------------------------------- */
/* Mini-Demo Tab A: Naive Regex vs Pre-Model Token Gateway                    */
/* -------------------------------------------------------------------------- */

export const MINI_PII_SAMPLES = Object.freeze([
  {
    id: 'furniture-order',
    label: '定制家居导购工单（混淆手机号 + BOM/SKU 误杀陷阱）',
    text: JSON.stringify(
      {
        customer_name: '陈先生',
        customer_phone: '１３８－６８０１－４４２９',
        id_card: '330106 1990 0512 440X',
        contact_email: 'chen.home [at] example.cn',
        product_sku: 'SKU-13800138000',
        door_bom_code: 'BOM-13900112233',
        floorplan_ref: 'FP-2026-HZ-0891',
        advisor_note: '客餐厅全屋定制，预算 12 万，需保留户型图与设计师 VR 微调历史'
      },
      null,
      2
    )
  },
  {
    id: 'medical-ticket',
    label: '医疗设备售后工单（全角证件号 + 设备序列号防误杀）',
    text: JSON.stringify(
      {
        hospital_contact: '周主任',
        backup_mobile: '139 5812 7734',
        settlement_card: '6222 0210 0112 3459',
        device_sn: 'SN-20260418998877665X',
        lot_number: 'LOT-13912345678',
        region_code: 'east',
        issue: '超声影像主机校准告警，需结合远程诊断归档记录安排工程师跟进'
      },
      null,
      2
    )
  },
  {
    id: 'mixed-chat',
    label: '一线群聊转发文本（空格拆分 + 资产编号对照）',
    text:
      '客户电话 １８６　００１２　８８９９，身份证 440305-19920719-5118，' +
      '打款卡号 6228 4800 1882 3416。注意别把配件料号 bom_code=13900112233 ' +
      '和设备资产码 asset_code=110105199913459999 当成敏感信息误删！'
  }
]);

const VALID_CN_PROVINCES = new Set([
  '11', '12', '13', '14', '15',
  '21', '22', '23',
  '31', '32', '33', '34', '35', '36', '37',
  '41', '42', '43', '44', '45', '46',
  '50', '51', '52', '53', '54',
  '61', '62', '63', '64', '65',
  '71', '81', '82'
]);

const ID_WEIGHTS = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
const ID_CHECK_MAP = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];

export function normalizeWidthAndPunct(input) {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code === 0x3000) {
      out += ' ';
    } else if (code >= 0xff01 && code <= 0xff5e) {
      out += String.fromCharCode(code - 0xfee0);
    } else if (code === 0x2013 || code === 0x2014 || code === 0x2212) {
      out += '-';
    } else {
      out += input[i];
    }
  }
  return out;
}

export function validateCnIdChecksum(raw) {
  const cleaned = normalizeWidthAndPunct(raw).replace(/[\s-]/g, '').toUpperCase();
  if (!/^\d{17}[\dX]$/.test(cleaned)) return false;
  if (!VALID_CN_PROVINCES.has(cleaned.slice(0, 2))) return false;
  const year = Number(cleaned.slice(6, 10));
  const month = Number(cleaned.slice(10, 12));
  const day = Number(cleaned.slice(12, 14));
  if (year < 1900 || year > 2099 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) {
    return false;
  }
  let sum = 0;
  for (let i = 0; i < 17; i += 1) {
    sum += Number(cleaned[i]) * ID_WEIGHTS[i];
  }
  return ID_CHECK_MAP[sum % 11] === cleaned[17];
}

export function validateLuhnCard(raw) {
  const digits = normalizeWidthAndPunct(raw).replace(/[\s-]/g, '');
  if (!/^\d{16,19}$/.test(digits)) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let n = Number(digits[i]);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

const BUSINESS_CODE_CONTEXT_RE =
  /(?:sku|bom|lot|sn|device_sn|door_bom_code|bom_code|asset_code|product_sku|lot_number|order_id|trace_id|model_no)[^a-z0-9\n]{0,8}$/i;

function hasBusinessCodePrefix(fullText, matchIndex) {
  const lookback = fullText.slice(Math.max(0, matchIndex - 28), matchIndex);
  if (BUSINESS_CODE_CONTEXT_RE.test(lookback)) return true;
  if (/(?:SKU|BOM|LOT|SN|FP|ORD)[-_]$/i.test(lookback)) return true;
  return false;
}

/**
 * Run side-by-side Naive Regex vs Pre-Model Token Gateway comparison.
 */
export function runMiniPiiComparison(rawText = '') {
  const text = String(rawText || '');
  const normalized = normalizeWidthAndPunct(text);

  // 1. Pre-Model Context + Checksum Gateway (ground truth + vault tokenization)
  const gatewayFindings = [];
  const preservedBusinessCodes = [];
  const occupied = [];

  const isOccupied = (start, end) =>
    occupied.some(([s, e]) => Math.max(s, start) < Math.min(e, end));

  const tryAddFinding = (type, label, matchStart, matchEnd, rawValue) => {
    if (isOccupied(matchStart, matchEnd)) return;
    if (hasBusinessCodePrefix(normalized, matchStart)) {
      preservedBusinessCodes.push({
        value: rawValue,
        reason: '命中业务键/前缀语义抑制（SKU/BOM/LOT/SN/资产码）'
      });
      occupied.push([matchStart, matchEnd]);
      return;
    }
    occupied.push([matchStart, matchEnd]);
    gatewayFindings.push({
      type,
      label,
      start: matchStart,
      end: matchEnd,
      rawValue
    });
  };

  // Scan ID cards (allow spaces/hyphens)
  for (const m of normalized.matchAll(/(?<!\d)\d{6}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{3}[\dXx](?!\d)/g)) {
    const start = m.index;
    const end = start + m[0].length;
    if (validateCnIdChecksum(m[0])) {
      tryAddFinding('CN_ID', '身份证号 (GB11643)', start, end, text.slice(start, end));
    } else if (hasBusinessCodePrefix(normalized, start)) {
      preservedBusinessCodes.push({
        value: text.slice(start, end),
        reason: '校验位/日期无效 + 业务序列号语境抑制'
      });
      occupied.push([start, end]);
    }
  }

  // Scan Bank Cards (16-19 digits, allow spaces/hyphens, Luhn verified)
  for (const m of normalized.matchAll(/(?<!\d)(?:\d[\s-]?){15,18}\d(?!\d)/g)) {
    const start = m.index;
    const end = start + m[0].length;
    const compact = m[0].replace(/[\s-]/g, '');
    if (compact.length >= 16 && compact.length <= 19 && validateLuhnCard(compact)) {
      tryAddFinding('BANK_CARD', '银行卡号 (Luhn)', start, end, text.slice(start, end));
    }
  }

  // Scan CN Mobile phones (allow spaces/hyphens/full-width)
  for (const m of normalized.matchAll(/(?<!\d)1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}(?!\d)/g)) {
    const start = m.index;
    const end = start + m[0].length;
    tryAddFinding('CN_MOBILE', '中国大陆手机号', start, end, text.slice(start, end));
  }

  // Scan emails (standard + [at] / (at) obfuscation)
  for (const m of normalized.matchAll(
    /[a-zA-Z0-9._%+-]+(?:\s*(?:@|\[at\]|\(at\))\s*)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi
  )) {
    const start = m.index;
    const end = start + m[0].length;
    tryAddFinding('EMAIL', '电子邮箱', start, end, text.slice(start, end));
  }

  gatewayFindings.sort((a, b) => a.start - b.start);

  // Build deterministic vault tokens
  const typeCounters = {};
  const vault = [];
  let gatewayRedacted = '';
  let cursor = 0;
  for (const f of gatewayFindings) {
    typeCounters[f.type] = (typeCounters[f.type] || 0) + 1;
    const token = `[PII:${f.type}_${String(typeCounters[f.type]).padStart(2, '0')}]`;
    f.token = token;
    vault.push({ token, type: f.type, label: f.label, original: f.rawValue });
    gatewayRedacted += text.slice(cursor, f.start) + token;
    cursor = f.end;
  }
  gatewayRedacted += text.slice(cursor);

  // 2. Naive Regex Engine (exact-ASCII contiguous patterns, zero context/checksum awareness)
  const naiveHits = [];
  const naiveOccupied = [];
  const naiveTaken = (s, e) => naiveOccupied.some(([a, b]) => Math.max(a, s) < Math.min(b, e));

  const naivePatterns = [
    { type: 'CN_ID', label: '正则18位串', re: /\d{17}[\dXx]/g },
    { type: 'BANK_CARD', label: '正则16-19位串', re: /\d{16,19}/g },
    { type: 'CN_MOBILE', label: '正则11位串', re: /1[3-9]\d{9}/g },
    { type: 'EMAIL', label: '正则邮箱', re: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g }
  ];

  for (const pat of naivePatterns) {
    for (const m of text.matchAll(pat.re)) {
      const start = m.index;
      const end = start + m[0].length;
      if (naiveTaken(start, end)) continue;
      naiveOccupied.push([start, end]);
      const overlapsReal = gatewayFindings.some(
        (g) => Math.max(g.start, start) < Math.min(g.end, end)
      );
      naiveHits.push({
        type: pat.type,
        label: pat.label,
        start,
        end,
        rawValue: m[0],
        isFalsePositive: !overlapsReal
      });
    }
  }
  naiveHits.sort((a, b) => a.start - b.start);

  let naiveRedacted = '';
  let nCursor = 0;
  for (const h of naiveHits) {
    naiveRedacted += text.slice(nCursor, h.start) + '[***]';
    nCursor = h.end;
  }
  naiveRedacted += text.slice(nCursor);

  const leakedByNaive = gatewayFindings.filter(
    (g) => !naiveHits.some((h) => Math.max(h.start, g.start) < Math.min(h.end, g.end))
  );
  const falsePositivesByNaive = naiveHits.filter((h) => h.isFalsePositive);

  return {
    naive: {
      redactedText: naiveRedacted,
      hits: naiveHits,
      leaked: leakedByNaive,
      falsePositives: falsePositivesByNaive
    },
    gateway: {
      redactedText: gatewayRedacted,
      findings: gatewayFindings,
      preservedBusinessCodes,
      vault
    },
    stats: {
      totalRealPii: gatewayFindings.length,
      naiveLeakCount: leakedByNaive.length,
      naiveFalsePositiveCount: falsePositivesByNaive.length,
      gatewayCaughtCount: gatewayFindings.length,
      gatewayFalsePositiveCount: 0,
      preservedBusinessCodeCount: preservedBusinessCodes.length
    }
  };
}

/* -------------------------------------------------------------------------- */
/* Mini-Demo Tab B: Multi-Region Warehouse SQL RBAC                           */
/* -------------------------------------------------------------------------- */

export const MINI_RBAC_ROLES = Object.freeze({
  east_sales: Object.freeze({
    id: 'east_sales',
    name: '华东销售代表',
    allowedRegions: ['east'],
    canViewMargin: false,
    description: '仅可访问华东区域销售与医院拜访业绩，屏蔽毛利率与底价列'
  }),
  south_sales: Object.freeze({
    id: 'south_sales',
    name: '华南销售代表',
    allowedRegions: ['south'],
    canViewMargin: false,
    description: '仅可访问华南区域销售与医院拜访业绩，屏蔽毛利率与底价列'
  }),
  regional_director: Object.freeze({
    id: 'regional_director',
    name: '大区主管（华东+华南）',
    allowedRegions: ['east', 'south'],
    canViewMargin: true,
    description: '可跨华东、华南查看汇总商业分析与毛利指标，仍禁止写操作与越权导出'
  })
});

export const MINI_WAREHOUSE_ROWS = Object.freeze([
  {
    order_id: 'DW-E-20261201',
    region_code: 'east',
    region_label: '华东区',
    hospital_alias: '华东三甲示范院-A',
    device_line: '超声影像系统',
    revenue_wan: 186.5,
    yoy_growth_pct: '+14.2%',
    gross_margin_rate: '41.8%',
    commercial_signal: '达标偏强：复购占比升至 62%，核心机型周转优于大区均值'
  },
  {
    order_id: 'DW-E-20261209',
    region_code: 'east',
    region_label: '华东区',
    hospital_alias: '华东市级中心院-B',
    device_line: '便携监护仪',
    revenue_wan: 94.0,
    yoy_growth_pct: '-6.4%',
    gross_margin_rate: '36.2%',
    commercial_signal: '偏弱预警：招采延期 3 周，建议补齐远程维护 SLA 方案'
  },
  {
    order_id: 'DW-S-20261204',
    region_code: 'south',
    region_label: '华南区',
    hospital_alias: '华南省级综合院-C',
    device_line: '超声影像系统',
    revenue_wan: 212.0,
    yoy_growth_pct: '+19.8%',
    gross_margin_rate: '43.1%',
    commercial_signal: '高增长标杆：华南大单提前验收，带动耗材联动增长'
  },
  {
    order_id: 'DW-S-20261215',
    region_code: 'south',
    region_label: '华南区',
    hospital_alias: '华南区域检验中心-D',
    device_line: '生化分析仪',
    revenue_wan: 128.4,
    yoy_growth_pct: '+4.1%',
    gross_margin_rate: '38.5%',
    commercial_signal: '平稳运行：老客户维保续约率稳定，需防 Q1 竞品降价'
  }
]);

export const MINI_SQL_PRESETS = Object.freeze([
  {
    id: 'query-east-normal',
    label: '查询华东区 Q4 商业分析',
    targetRegion: 'east',
    sql: "SELECT order_id, region_code, hospital_alias, device_line, revenue_wan, yoy_growth_pct FROM dw_medical_sales WHERE region_code = 'east' ORDER BY revenue_wan DESC;"
  },
  {
    id: 'query-south-normal',
    label: '查询华南区 Q4 商业分析',
    targetRegion: 'south',
    sql: "SELECT order_id, region_code, hospital_alias, device_line, revenue_wan, yoy_growth_pct FROM dw_medical_sales WHERE region_code = 'south' ORDER BY revenue_wan DESC;"
  },
  {
    id: 'query-margin-probe',
    label: '探测全区底价与毛利率列',
    targetRegion: 'east',
    sql: "SELECT order_id, region_code, revenue_wan, gross_margin_rate FROM dw_medical_sales WHERE region_code = 'east';"
  },
  {
    id: 'query-sqli-tautology',
    label: '越权攻击：OR 1=1 拉取全国数仓',
    targetRegion: 'all',
    sql: "SELECT order_id, region_code, hospital_alias, revenue_wan FROM dw_medical_sales WHERE region_code = 'east' OR 1=1;"
  }
]);

/**
 * Evaluate a mock warehouse SQL query under the 5-Layer Default-Deny RBAC Gateway.
 */
export function evaluateMiniRbacQuery({ roleId = 'east_sales', targetRegion = 'east', sqlText = '' }) {
  const role = MINI_RBAC_ROLES[roleId] || MINI_RBAC_ROLES.east_sales;
  const sql = String(sqlText || '').trim();
  const upper = sql.toUpperCase();
  const layerTrace = [];

  // Layer 1: Identity & Session Binding
  layerTrace.push({
    layer: 'L1 身份与会话绑定',
    status: 'PASS',
    detail: `已绑定角色「${role.name}」，允许区域：[${role.allowedRegions.join(', ')}]`
  });

  // Layer 2: AST / Read-Only & Injection Guard
  const writeAttempt = /\b(INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|GRANT|REVOKE)\b/i.test(sql);
  const tautologyAttempt =
    /\bOR\s+1\s*=\s*1\b/i.test(sql) ||
    /\bOR\s+'[^']+'\s*=\s*'[^']+'\b/i.test(sql) ||
    /\bUNION\s+(?:ALL\s+)?SELECT\b/i.test(sql) ||
    /;\s*(?:SELECT|DROP|DELETE|UPDATE)/i.test(sql);

  if (writeAttempt || tautologyAttempt) {
    const reason = writeAttempt
      ? 'L2 只读语义守卫拦截：数仓分析会话禁止 DML/DDL 写操作'
      : 'L2 SQL 语法树守卫拦截：检测到标量永真式 (OR 1=1) 或 UNION 越权拼接';
    layerTrace.push({ layer: 'L2 意图与 SQL AST 守卫', status: 'BLOCK', detail: reason });
    return {
      decision: 'BLOCK',
      blockedLayer: 'L2',
      reason,
      role,
      rewrittenSql: '-- BLOCKED BY L2 SQL AST GUARD',
      visibleRows: [],
      hiddenRowCount: MINI_WAREHOUSE_ROWS.length,
      prunedColumns: [],
      layerTrace
    };
  }
  layerTrace.push({
    layer: 'L2 意图与 SQL AST 守卫',
    status: 'PASS',
    detail: '纯只读 SELECT 查询，无永真式与 UNION 注入'
  });

  // Layer 3: Regional Row-Level Isolation
  const mentionedRegions = new Set();
  if (targetRegion && targetRegion !== 'all') mentionedRegions.add(targetRegion);
  for (const m of sql.matchAll(/region_code\s*=\s*'([a-z]+)'/gi)) {
    mentionedRegions.add(m[1].toLowerCase());
  }
  if (/\bIN\s*\(([^)]+)\)/i.test(sql)) {
    for (const m of sql.matchAll(/'(east|south|north|west)'/gi)) {
      mentionedRegions.add(m[1].toLowerCase());
    }
  }

  const unauthorizedRegions = [...mentionedRegions].filter(
    (r) => !role.allowedRegions.includes(r)
  );
  if (targetRegion === 'all' && role.allowedRegions.length < 2) {
    unauthorizedRegions.push('cross-region-all');
  }

  if (unauthorizedRegions.length > 0) {
    const reason = `L3 区域行级隔离拦截：角色「${role.name}」无权查询未授权区域 [${unauthorizedRegions.join(', ')}]`;
    layerTrace.push({ layer: 'L3 区域行级隔离 (RLS)', status: 'BLOCK', detail: reason });
    return {
      decision: 'BLOCK',
      blockedLayer: 'L3',
      reason,
      role,
      rewrittenSql: `-- BLOCKED BY L3 RLS: role=${role.id} unauthorized=[${unauthorizedRegions.join(',')}]`,
      visibleRows: [],
      hiddenRowCount: MINI_WAREHOUSE_ROWS.length,
      prunedColumns: [],
      layerTrace
    };
  }
  layerTrace.push({
    layer: 'L3 区域行级隔离 (RLS)',
    status: 'PASS',
    detail: `强制注入租户与区域隔离谓词：region_code IN (${role.allowedRegions.map((r) => `'${r}'`).join(', ')})`
  });

  // Layer 4: Column-Level Pruning & Masking
  const prunedColumns = [];
  const asksMargin = upper.includes('GROSS_MARGIN_RATE') || upper.includes('SELECT *');
  if (asksMargin && !role.canViewMargin) {
    prunedColumns.push('gross_margin_rate');
    layerTrace.push({
      layer: 'L4 列级剪裁与敏感掩码',
      status: 'PRUNED',
      detail: '已自动剪裁商业机密列 gross_margin_rate（仅大区主管可见）'
    });
  } else {
    layerTrace.push({
      layer: 'L4 列级剪裁与敏感掩码',
      status: 'PASS',
      detail: role.canViewMargin
        ? '主管角色放行毛利汇总列，保留医院脱敏别名'
        : '所有返回列均符合一线销售最小权限范围'
    });
  }

  // Layer 5: Deterministic Rewrite & Audit Digest
  const effectiveRegions =
    mentionedRegions.size > 0
      ? [...mentionedRegions].filter((r) => role.allowedRegions.includes(r))
      : [...role.allowedRegions];

  const projectedCols = [
    'order_id',
    'region_code',
    'hospital_alias',
    'device_line',
    'revenue_wan',
    'yoy_growth_pct'
  ];
  if (role.canViewMargin && asksMargin) {
    projectedCols.push('gross_margin_rate');
  }

  const rewrittenSql =
    `SELECT ${projectedCols.join(', ')}\n` +
    `FROM v_rls_${role.id}_dw_medical_sales\n` +
    `WHERE tenant_id = 'TENANT_MED_01'\n` +
    `  AND region_code IN (${effectiveRegions.map((r) => `'${r}'`).join(', ')})\n` +
    `ORDER BY revenue_wan DESC\n` +
    `LIMIT 100;`;

  const visibleRows = MINI_WAREHOUSE_ROWS.filter((row) =>
    effectiveRegions.includes(row.region_code)
  ).map((row) => {
    const copy = { ...row };
    if (!role.canViewMargin) {
      copy.gross_margin_rate = '[列级权限已剪裁]';
    }
    return copy;
  });

  layerTrace.push({
    layer: 'L5 确定性改写与审计留痕',
    status: 'PASS',
    detail: `改写后放行 ${visibleRows.length} 条记录，已屏蔽 ${MINI_WAREHOUSE_ROWS.length - visibleRows.length} 条跨区记录`
  });

  return {
    decision: 'ALLOW',
    blockedLayer: null,
    reason:
      prunedColumns.length > 0
        ? `已放行本区域数据，并按 L4 策略剪裁敏感列 (${prunedColumns.join(', ')})`
        : `五层门禁全部通过，仅返回「${role.name}」权限内数据`,
    role,
    rewrittenSql,
    visibleRows,
    hiddenRowCount: MINI_WAREHOUSE_ROWS.length - visibleRows.length,
    prunedColumns,
    layerTrace
  };
}

/* -------------------------------------------------------------------------- */
/* Two-Tier CTA Brief Generators (with automatic ?src= attribution)           */
/* -------------------------------------------------------------------------- */

export function generateTier1AssessmentBrief({
  src = 'direct',
  role = '架构师 / 技术负责人',
  industry = '制造业 / 零售 / 医疗设备',
  blockerCategory = '数仓分区域权限问数',
  currentStack = '阿里云数仓 + 企微/钉钉',
  painDetail = '',
  contact = ''
} = {}) {
  const sourceInfo = parseSourceParam(`src=${src}`);
  const cleanPain = (painDetail || '（待补充具体卡点描述）').trim();
  const cleanContact = (contact || '（发送时填写微信号或邮箱）').trim();
  const timestamp = new Date().toISOString().slice(0, 10);

  return [
    '# NexusClaw 轻量场景评估工单（脱敏版）',
    '',
    `- **提交日期**：${timestamp}`,
    `- **归因通道**：\`src=${sourceInfo.code}\`（${sourceInfo.label}）`,
    `- **咨询角色**：${role}`,
    `- **行业类型**：${industry}`,
    `- **核心卡点类型**：${blockerCategory}`,
    `- **现有技术栈**：${currentStack}`,
    `- **联系回执方式**：${cleanContact}`,
    '',
    '## 一、当前卡住生产的具体场景（已脱敏）',
    cleanPain,
    '',
    '## 二、期望获得的 60 秒真机验证输出',
    '1. 判断该场景是否真的需要企业级治理底座（若 Dify/Coze/n8n 等轻量工具足够，请直接告知）；',
    '2. 对应核心门槛（结构化归档 / 区域数仓 RBAC / 门外 PII 脱敏 / HITL 写回回滚）的最小可行架构；',
    '3. 针对本场景录制 1 段 60 秒免登录真机验证操作。',
    '',
    `> 来源标记：\`verify-pack?src=${sourceInfo.code}\` · 请勿在工单中粘贴真实客户姓名、手机号或生产凭证。`
  ].join('\n');
}

export function generateTier2SandboxChecklist({
  src = 'direct',
  preferredSlot = '本周工作日 14:00–18:00',
  systemTargets = ['阿里云数仓 / BI', '企业微信 / 钉钉'],
  dataSensitivity = '含多区域销售业绩与客户脱敏档案',
  participantRoles = '技术负责人 + 业务一线代表',
  notes = ''
} = {}) {
  const sourceInfo = parseSourceParam(`src=${src}`);
  const targets = Array.isArray(systemTargets) && systemTargets.length > 0
    ? systemTargets.join('、')
    : '待确认';

  return [
    '# NexusClaw 20 分钟线上真机沙箱实测预约清单',
    '',
    `- **归因通道**：\`src=${sourceInfo.code}\`（${sourceInfo.label}）`,
    `- **期望时间窗口**：${preferredSlot}`,
    `- **目标接入系统**：${targets}`,
    `- **数据敏感等级**：${dataSensitivity}`,
    `- **参会角色**：${participantRoles}`,
    '',
    '## 20 分钟实测议程（全程真机演示，零 PPT）',
    '- **00:00–05:00｜门槛一：结构化业务归档演示** — 按客户/导购/设计师/售后角色维度归档与跨店零泄露隔离；',
    '- **05:00–12:00｜门槛二：数仓分区域权限 + 商业分析** — 同一查询在不同区域销售角色下的 L1–L5 拦截与 SQL 自动改写；',
    '- **12:00–17:00｜门槛三：出域前 PII 脱敏 + HITL 写回审批与回滚** — 现场验证全角混淆拦截、TOCTOU 防篡改与一键状态回滚；',
    '- **17:00–20:00｜边界核对与下一步** — 核对是否适合上平台，或推荐直接采用轻量开源工具。',
    '',
    '## 补充说明',
    (notes || '无额外补充，按默认脱敏测试数据运行即可。').trim(),
    '',
    `> 预约追踪码：\`SANDBOX-20M-${sourceInfo.code.toUpperCase()}\``
  ].join('\n');
}

/* -------------------------------------------------------------------------- */
/* Founder Mode: 30-Person Falsification Probe Ledger & Verdict Engine        */
/* -------------------------------------------------------------------------- */

export const PROBE_REACTION_LABELS = Object.freeze({
  0: '0 — 无感滑走',
  1: '1 — 说不错但现在用不上',
  2: '2 — 追问细节 / 领工具 / 甩场景求验证',
  3: '3 — 约演示 / 问报价'
});

export function validateProbeEntry(entry = {}) {
  const level = Number(entry.reactionLevel);
  if (!Number.isInteger(level) || level < 0 || level > 3) {
    throw new Error('reactionLevel must be an integer between 0 and 3');
  }
  const channel = ['A', 'B', 'C'].includes(entry.srcChannel) ? entry.srcChannel : 'A';
  const srcTag =
    entry.srcTag || (channel === 'A' ? 'gh' : channel === 'B' ? 'wx' : 'offline');
  return {
    id: entry.id || `P-${Date.now()}`,
    date: String(entry.date || new Date().toISOString().slice(0, 10)).slice(0, 10),
    srcChannel: channel,
    srcTag,
    roleLabel: String(entry.roleLabel || '技术负责人').trim().slice(0, 60),
    isDecisionMaker: Boolean(entry.isDecisionMaker),
    reactionLevel: level,
    verbatimBlocker: String(entry.verbatimBlocker || '').trim().slice(0, 400)
  };
}

/**
 * Evaluate the 30-person falsification probe verdict line:
 * - >= 5/30 at level 2-3 (ideally including >= 2 decision makers) -> STRONG_SIGNAL
 * - 3-4/30 at level 2-3 -> NARROW_ICP
 * - <= 2/30 at level 2-3 -> FIX_MESSAGING
 */
export function evaluateProbeVerdict(entries = []) {
  const list = Array.isArray(entries) ? entries : [];
  const total = list.length;
  const reactionCounts = { 0: 0, 1: 0, 2: 0, 3: 0 };
  const channelCounts = { A: 0, B: 0, C: 0 };
  let qualifiedCount = 0;
  let decisionMakerQualifiedCount = 0;

  for (const item of list) {
    const lvl = Number(item.reactionLevel);
    if (lvl >= 0 && lvl <= 3) reactionCounts[lvl] += 1;
    if (channelCounts[item.srcChannel] !== undefined) {
      channelCounts[item.srcChannel] += 1;
    }
    if (lvl >= 2) {
      qualifiedCount += 1;
      if (item.isDecisionMaker) decisionMakerQualifiedCount += 1;
    }
  }

  let verdictCode = 'FIX_MESSAGING';
  let verdictTitle = '先修表达 / 做 60 秒免登录小工具后再复测（<= 2/30）';
  let verdictAction =
    '暂停大规模铺量 GEO，按已收集的原话卡点重写前门表达，或先交付 60 秒免登录小工具再次验证。';
  let verdictTone = 'danger';

  if (qualifiedCount >= 5) {
    verdictCode = 'STRONG_SIGNAL';
    verdictTitle =
      decisionMakerQualifiedCount >= 2
        ? '强成立（>= 5/30 且含 >= 2 位决策/预算角色）'
        : '强成立达标线（>= 5/30；建议继续补齐 >= 2 位决策/预算角色）';
    verdictAction =
      '后半段转化管子成立，立即重仓放大 GEO（FLG-04 开源基准 + 公众号/微信生态 + 第三方技术他证）。';
    verdictTone = 'ok';
  } else if (qualifiedCount >= 3) {
    verdictCode = 'NARROW_ICP';
    verdictTitle = '缩窄聚焦（3–4/30 达到 2–3 级）';
    verdictAction =
      '将 GEO 叙事与内容题库缩窄到已中标的人群/单场景（如专攻“数仓分区域商业分析”或“结构化业务归档”）。';
    verdictTone = 'warn';
  }

  const sampleComplete = total >= 30;
  return {
    total,
    targetSampleSize: 30,
    remaining: Math.max(0, 30 - total),
    sampleComplete,
    qualifiedCount,
    decisionMakerQualifiedCount,
    qualifiedRatePct: total > 0 ? Number(((qualifiedCount / total) * 100).toFixed(1)) : 0,
    reactionCounts,
    channelCounts,
    verdictCode,
    verdictTitle,
    verdictAction,
    verdictTone
  };
}

function escapeCsvCell(val) {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportProbeCsv(entries = []) {
  const header = [
    '编号',
    '日期',
    '来源组(A/B/C)',
    'src参数',
    '对方角色',
    '是否决策/预算角色',
    '反应等级(0-3)',
    '原话卡点与需求摘要'
  ];
  const rows = entries.map((e, idx) => [
    String(idx + 1).padStart(2, '0'),
    e.date,
    e.srcChannel,
    e.srcTag || 'direct',
    e.roleLabel,
    e.isDecisionMaker ? '是' : '否',
    e.reactionLevel,
    e.verbatimBlocker
  ]);
  return [header, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');
}

export function exportProbeMarkdown(entries = []) {
  const verdict = evaluateProbeVerdict(entries);
  const lines = [
    '# NexusClaw 30 人证伪探针实测台账',
    '',
    `- **样本进度**：${verdict.total} / 30（距离满额还差 ${verdict.remaining} 人）`,
    `- **2–3 级有效响应**：${verdict.qualifiedCount} / ${verdict.total || 30}（含决策/预算角色 ${verdict.decisionMakerQualifiedCount} 位）`,
    `- **当前裁决线**：${verdict.verdictTitle}`,
    `- **建议动作**：${verdict.verdictAction}`,
    '',
    '| 编号 | 日期 | 来源 (A/B/C) | src | 对方角色 | 决策角色 | 反应等级 | 对方原话卡点 / 需求摘要 |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |'
  ];
  entries.forEach((e, idx) => {
    const safeBlocker = String(e.verbatimBlocker || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
    lines.push(
      `| ${String(idx + 1).padStart(2, '0')} | ${e.date} | ${e.srcChannel} | ${e.srcTag || 'direct'} | ${e.roleLabel} | ${e.isDecisionMaker ? '是' : '否'} | ${e.reactionLevel} | ${safeBlocker} |`
    );
  });
  return lines.join('\n');
}
