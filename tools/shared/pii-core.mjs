/**
 * NexusClaw Pre-Model Contextual PII Gateway vs Naive Regex Core Engine
 * Pure ES module (zero dependencies, browser & Node.js 22+ compatible).
 */

const CN_ID_WEIGHTS = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
const CN_ID_CHECK_MAP = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];

const VALID_PROVINCE_CODES = new Set([
  '11', '12', '13', '14', '15',
  '21', '22', '23',
  '31', '32', '33', '34', '35', '36', '37',
  '41', '42', '43', '44', '45', '46',
  '50', '51', '52', '53', '54',
  '61', '62', '63', '64', '65',
  '71', '81', '82'
]);

const ENTITY_PRIORITY = {
  CN_ID_CARD: 90,
  IBAN: 85,
  BANK_CARD: 80,
  EMAIL: 75,
  US_SSN: 70,
  INTL_PHONE: 65,
  CN_MOBILE: 60,
  CN_ADDRESS: 50
};

export const ENTITY_LABELS = {
  CN_ID_CARD: '中国居民身份证',
  CN_MOBILE: '中国大陆手机号',
  INTL_PHONE: '国际电话号码',
  BANK_CARD: '银行卡号',
  IBAN: '国际银行账号 (IBAN)',
  US_SSN: '美国社会安全号 (SSN)',
  EMAIL: '电子邮箱',
  CN_ADDRESS: '详细联系地址'
};

export const ROLES = [
  {
    id: 'frontline_rep',
    label: '一线导购 / 销售',
    desc: '仅允许查看最小必要脱敏掩码（如手机号保留前3后4、证件与银行卡严格遮蔽），不接触明文 PII。'
  },
  {
    id: 'regional_manager',
    label: '区域主管',
    desc: '可还原客户联系电话与邮箱用于客诉升级处置，但身份证、银行卡、IBAN、SSN 仍保持强掩码。'
  },
  {
    id: 'compliance_auditor',
    label: '合规审计员',
    desc: '持授权工单执行全字段明文还原，同时生成不可篡改审计追踪标记。'
  }
];

const NON_PII_KEY_PATTERN = /(sku|bom|order_?no|order_?id|trace_?id|serial|asset_?code|warehouse_?code|lot|batch|invoice_?ref|ticket_?no|work_?order|device_?sn|model_?no|料号|订单号|批次号|序列号|工单号|资产码|流水号|模具码)/i;
const PII_KEY_PATTERN = /(phone|mobile|tel|id_?card|id_?no|identity|bank_?card|card_?no|iban|ssn|email|mail|address|addr|contact|recipient|手机|电话|身份证|银行卡|邮箱|地址|收货)/i;
const ADDRESS_KEY_PATTERN = /(address|addr|delivery_?address|install_?address|收货地址|安装地址|联系地址|客户地址)/i;
const NON_PII_PREFIX_PATTERN = /(?:ORD|SKU|BOM|SN|LOT|INV|WO|MO|PO|TRACE|ASSET|BATCH)[-_:：]?$/i;

/**
 * Normalize full-width digits, full-width Latin letters, full-width symbols, and ideographic spaces.
 * Also returns a character index map back to the original string.
 */
export function normalizeFullWidthWithMap(input) {
  const text = String(input ?? '');
  let normalized = '';
  const map = [];

  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    let ch = text[i];
    if (code === 0x3000) {
      ch = ' ';
    } else if (code >= 0xff01 && code <= 0xff5e) {
      ch = String.fromCharCode(code - 0xfee0);
    } else if (code === 0x2010 || code === 0x2011 || code === 0x2013 || code === 0x2014 || code === 0xff0d) {
      ch = '-';
    }
    normalized += ch;
    map.push(i);
  }
  return { normalized, map };
}

export function normalizeFullWidth(input) {
  return normalizeFullWidthWithMap(input).normalized;
}

/**
 * Compute GB 11643-1999 check digit for a 17-digit Chinese ID prefix.
 */
export function computeCnIdCheckDigit(first17) {
  if (!/^\d{17}$/.test(first17)) return null;
  let sum = 0;
  for (let i = 0; i < 17; i += 1) {
    sum += Number(first17[i]) * CN_ID_WEIGHTS[i];
  }
  return CN_ID_CHECK_MAP[sum % 11];
}

/**
 * Validate Chinese 18-digit Resident ID Card (GB 11643-1999).
 */
export function validateCnIdCard(raw) {
  const cleaned = normalizeFullWidth(raw).replace(/[\s-]+/g, '').toUpperCase();
  if (!/^\d{17}[\dX]$/.test(cleaned)) {
    return { valid: false, reason: '格式不满足18位身份证结构' };
  }
  const province = cleaned.slice(0, 2);
  if (!VALID_PROVINCE_CODES.has(province)) {
    return { valid: false, reason: `无效行政区划前缀 (${province})` };
  }
  const year = Number(cleaned.slice(6, 10));
  const month = Number(cleaned.slice(10, 12));
  const day = Number(cleaned.slice(12, 14));
  if (year < 1900 || year > 2026 || month < 1 || month > 12 || day < 1 || day > 31) {
    return { valid: false, reason: `无效出生日期 (${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')})` };
  }
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    return { valid: false, reason: `非法日历日期 (${year}-${month}-${day})` };
  }
  const expected = computeCnIdCheckDigit(cleaned.slice(0, 17));
  if (cleaned[17] !== expected) {
    return { valid: false, reason: `GB11643 校验位不匹配 (实际 ${cleaned[17]}，期望 ${expected})` };
  }
  return { valid: true, normalized: cleaned, reason: '通过 GB11643 地区码、日期与 Mod-11 校验' };
}

/**
 * Validate bank card number using ISO/IEC 7812 Luhn algorithm.
 */
export function validateLuhn(raw) {
  const digits = normalizeFullWidth(raw).replace(/[\s-]+/g, '');
  if (!/^\d{13,19}$/.test(digits)) {
    return { valid: false, reason: '位数不在 13–19 位银行卡区间' };
  }
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  const valid = sum % 10 === 0;
  return {
    valid,
    normalized: digits,
    reason: valid ? '通过 ISO/IEC 7812 Luhn 校验' : 'Luhn 校验和未通过，判定为非银行卡编码'
  };
}

/**
 * Validate IBAN using ISO 7064 Mod-97-10.
 */
export function validateIbanMod97(raw) {
  const cleaned = normalizeFullWidth(raw).replace(/[\s-]+/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(cleaned)) {
    return { valid: false, reason: '不符合 IBAN 国家码与长度格式' };
  }
  const rearranged = cleaned.slice(4) + cleaned.slice(0, 4);
  let remainder = 0;
  for (let i = 0; i < rearranged.length; i += 1) {
    const code = rearranged.charCodeAt(i);
    const expanded = code >= 65 && code <= 90 ? String(code - 55) : rearranged[i];
    for (let j = 0; j < expanded.length; j += 1) {
      remainder = (remainder * 10 + Number(expanded[j])) % 97;
    }
  }
  const valid = remainder === 1;
  return {
    valid,
    normalized: cleaned,
    reason: valid ? '通过 ISO 7064 Mod-97 IBAN 校验' : `Mod-97 余数为 ${remainder}（应为 1）`
  };
}

/**
 * Inspect nearby JSON key or Chinese/English field label before a character offset.
 */
function inspectFieldContext(normalizedText, startOffset) {
  const windowStart = Math.max(0, startOffset - 72);
  const before = normalizedText.slice(windowStart, startOffset);

  // Check directly attached non-PII prefix such as "SKU-", "ORD-", "SN-"
  const directPrefixMatch = before.match(NON_PII_PREFIX_PATTERN);
  const hasNonPiiPrefix = Boolean(directPrefixMatch);

  // Look for the nearest JSON key ("key": "...) or inline key: / key= / 中文标签：
  let keyName = null;
  const jsonKeyMatches = [...before.matchAll(/"([A-Za-z0-9_\-\u4e00-\u9fa5]+)"\s*:\s*"?[^"\n,}]*$/g)];
  if (jsonKeyMatches.length > 0) {
    keyName = jsonKeyMatches[jsonKeyMatches.length - 1][1];
  } else {
    const kvMatch = before.match(/([A-Za-z0-9_\u4e00-\u9fa5]{2,24})\s*[:=：]\s*[^\n,;，；]*$/);
    if (kvMatch) {
      keyName = kvMatch[1];
    }
  }

  const isNonPiiKey = Boolean(keyName && NON_PII_KEY_PATTERN.test(keyName));
  const isPiiKey = Boolean(keyName && PII_KEY_PATTERN.test(keyName));
  const isAddressKey = Boolean(keyName && ADDRESS_KEY_PATTERN.test(keyName));

  return { keyName, isNonPiiKey, isPiiKey, isAddressKey, hasNonPiiPrefix };
}

function isWordBoundaryAround(text, start, end) {
  const prev = start > 0 ? text[start - 1] : '';
  const next = end < text.length ? text[end] : '';
  const prevBad = /[A-Za-z0-9]/.test(prev);
  const nextBad = /[A-Za-z0-9]/.test(next);
  return !prevBad && !nextBad;
}

/**
 * Engine A: Naive Regex Redactor (representative of copy-pasted DIY regex filters).
 * Intentionally demonstrates common real-world flaws: misses obfuscated/fullwidth/spaced PII,
 * and triggers false positives on BOM/SKU/order/trace IDs.
 */
export function runNaiveRegex(text) {
  const source = String(text ?? '');
  const rules = [
    { type: 'CN_ID_CARD', regex: /[1-9]\d{16}[\dXx]/g, tag: '[REDACTED_ID]' },
    { type: 'BANK_CARD', regex: /[3-6]\d{15,18}/g, tag: '[REDACTED_CARD]' },
    { type: 'CN_MOBILE', regex: /1[3-9]\d{9}/g, tag: '[REDACTED_PHONE]' },
    { type: 'EMAIL', regex: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, tag: '[REDACTED_EMAIL]' },
    { type: 'US_SSN', regex: /\d{3}-\d{2}-\d{4}/g, tag: '[REDACTED_SSN]' }
  ];

  const rawMatches = [];
  for (const rule of rules) {
    let m;
    while ((m = rule.regex.exec(source)) !== null) {
      rawMatches.push({
        type: rule.type,
        start: m.index,
        end: m.index + m[0].length,
        value: m[0],
        replacement: rule.tag
      });
    }
  }

  // Greedy non-overlapping selection (longest match first, then earlier start)
  rawMatches.sort((a, b) => (b.end - b.start) - (a.end - a.start) || a.start - b.start);
  const findings = [];
  for (const cand of rawMatches) {
    const overlaps = findings.some((f) => cand.start < f.end && cand.end > f.start);
    if (!overlaps) findings.push(cand);
  }
  findings.sort((a, b) => a.start - b.start);

  let redactedText = '';
  let cursor = 0;
  for (const f of findings) {
    redactedText += source.slice(cursor, f.start) + f.replacement;
    cursor = f.end;
  }
  redactedText += source.slice(cursor);

  return {
    redactedText,
    findings,
    count: findings.length
  };
}

/**
 * Engine B: Pre-Model Contextual Gateway
 * Normalizes fullwidth/obfuscated forms, validates checksums (GB11643 / Luhn / IBAN Mod-97),
 * inspects JSON keys and business code prefixes, suppresses false positives, and issues
 * deterministic reversible vault tokens.
 */
export function runGatewayEngine(text) {
  const source = String(text ?? '');
  const { normalized, map } = normalizeFullWidthWithMap(source);

  const candidates = [];
  const suppressedFalsePositives = [];

  const toOriginalSpan = (normStart, normEnd) => {
    const origStart = map[normStart] ?? 0;
    const origEnd = normEnd > 0 ? (map[normEnd - 1] ?? source.length - 1) + 1 : origStart;
    return { start: origStart, end: origEnd, raw: source.slice(origStart, origEnd) };
  };

  // 1. Chinese 18-digit ID (allows horizontal spaces/hyphens inside groups; validateCnIdCard filters non-IDs & logs suppressions)
  const cnIdRe = /(?<![A-Za-z0-9])([1-9]\d{5}[ \t-]?\d{4}[ \t-]?\d{2}[ \t-]?\d{2}[ \t-]?\d{3}[\dXx])(?![A-Za-z0-9])/g;
  let m;
  while ((m = cnIdRe.exec(normalized)) !== null) {
    const normStart = m.index;
    const normEnd = m.index + m[1].length;
    const span = toOriginalSpan(normStart, normEnd);
    const ctx = inspectFieldContext(normalized, normStart);
    const check = validateCnIdCard(m[1]);
    if (check.valid && (!ctx.isNonPiiKey || ctx.isPiiKey)) {
      candidates.push({
        type: 'CN_ID_CARD',
        ...span,
        normalized: check.normalized,
        keyName: ctx.keyName,
        reason: check.reason + (span.raw !== check.normalized ? '（含全角或分隔符归一化）' : '')
      });
    } else {
      suppressedFalsePositives.push({
        attemptedType: 'CN_ID_CARD',
        ...span,
        keyName: ctx.keyName,
        reason: !check.valid ? check.reason : `字段语义 "${ctx.keyName}" 属于业务编码`
      });
    }
  }

  // 2. IBAN (e.g., DE89 3704 0044 0532 0130 00)
  const ibanRe = /(?<![A-Za-z0-9])([A-Z]{2}\d{2}(?:[ \t-]?[A-Z0-9]{4}){2,7}(?:[ \t-]?[A-Z0-9]{1,4})?)(?![A-Za-z0-9])/g;
  while ((m = ibanRe.exec(normalized)) !== null) {
    const cleaned = m[1].replace(/[\s-]+/g, '');
    if (cleaned.length < 15 || cleaned.length > 34) continue;
    const normStart = m.index;
    const normEnd = m.index + m[1].length;
    const span = toOriginalSpan(normStart, normEnd);
    const ctx = inspectFieldContext(normalized, normStart);
    const check = validateIbanMod97(m[1]);
    if (check.valid) {
      candidates.push({
        type: 'IBAN',
        ...span,
        normalized: check.normalized,
        keyName: ctx.keyName,
        reason: check.reason
      });
    }
  }

  // 3. Bank Card (16-19 digits, allowing horizontal space/hyphen grouping, verified via Luhn)
  const bankRe = /(?<![A-Za-z0-9])([3-6](?:[ \t-]?\d){15,18})(?![A-Za-z0-9])/g;
  while ((m = bankRe.exec(normalized)) !== null) {
    const normStart = m.index;
    const normEnd = m.index + m[1].length;
    const span = toOriginalSpan(normStart, normEnd);
    const ctx = inspectFieldContext(normalized, normStart);
    const digitsOnly = m[1].replace(/[\s-]+/g, '');
    // Skip if already a valid 18-digit CN ID
    if (digitsOnly.length === 18 && validateCnIdCard(digitsOnly).valid) continue;

    const luhn = validateLuhn(m[1]);
    if (ctx.hasNonPiiPrefix || (ctx.isNonPiiKey && !ctx.isPiiKey)) {
      suppressedFalsePositives.push({
        attemptedType: 'BANK_CARD',
        ...span,
        keyName: ctx.keyName,
        reason: ctx.hasNonPiiPrefix
          ? '命中业务单号前缀（ORD/BOM/SKU/SN 等），判定为业务编码'
          : `字段 "${ctx.keyName}" 属于非 PII 业务编码`
      });
      continue;
    }
    if (luhn.valid) {
      candidates.push({
        type: 'BANK_CARD',
        ...span,
        normalized: luhn.normalized,
        keyName: ctx.keyName,
        reason: luhn.reason
      });
    } else {
      suppressedFalsePositives.push({
        attemptedType: 'BANK_CARD',
        ...span,
        keyName: ctx.keyName,
        reason: luhn.reason
      });
    }
  }

  // 4. Email (standard & obfuscated "[at]" / "(at)")
  const emailRe = /([A-Za-z0-9._%+-]+(?:[ \t]*(?:@|\[at\]|\(at\))[ \t]*)[A-Za-z0-9.-]+\.[A-Za-z]{2,})/gi;
  while ((m = emailRe.exec(normalized)) !== null) {
    const normStart = m.index;
    const normEnd = m.index + m[1].length;
    const span = toOriginalSpan(normStart, normEnd);
    const ctx = inspectFieldContext(normalized, normStart);
    const normEmail = m[1].replace(/\s*(?:\[at\]|\(at\))\s*/i, '@').replace(/\s+/g, '');
    candidates.push({
      type: 'EMAIL',
      ...span,
      normalized: normEmail,
      keyName: ctx.keyName,
      reason: /\[at\]|\(at\)/i.test(m[1]) ? '识别到 [at]/(at) 混淆邮箱变体' : '标准电子邮箱格式校验通过'
    });
  }

  // 5. US SSN (with SSA rules + non-PII prefix suppression)
  const ssnRe = /(?<![A-Za-z0-9])(\d{3}[ \t-]\d{2}[ \t-]\d{4})(?![A-Za-z0-9])/g;
  while ((m = ssnRe.exec(normalized)) !== null) {
    const normStart = m.index;
    const normEnd = m.index + m[1].length;
    const span = toOriginalSpan(normStart, normEnd);
    const ctx = inspectFieldContext(normalized, normStart);
    const parts = m[1].split(/[-\s]/);
    const area = Number(parts[0]);
    const group = Number(parts[1]);
    const serial = Number(parts[2]);
    const validSsa = area !== 0 && area !== 666 && area < 900 && group !== 0 && serial !== 0;

    if (ctx.hasNonPiiPrefix || (ctx.isNonPiiKey && !ctx.isPiiKey)) {
      suppressedFalsePositives.push({
        attemptedType: 'US_SSN',
        ...span,
        keyName: ctx.keyName,
        reason: ctx.hasNonPiiPrefix ? '命中业务单据前缀（如 INV-/ORD-），排除 SSN 误判' : `字段 "${ctx.keyName}" 为非敏感单据引用`
      });
    } else if (validSsa) {
      candidates.push({
        type: 'US_SSN',
        ...span,
        normalized: parts.join('-'),
        keyName: ctx.keyName,
        reason: '符合 SSA 社会安全号区间规则且无业务单号前缀'
      });
    }
  }

  // 6. International E.164 phone (e.g., +49 30 12345678, +86 138 0013 8000)
  const intlPhoneRe = /(\+[1-9]\d{0,2}[ \t-]?\d{2,4}(?:[ \t-]?\d{3,4}){1,3})(?![A-Za-z0-9])/g;
  while ((m = intlPhoneRe.exec(normalized)) !== null) {
    const digits = m[1].replace(/[^\d]/g, '');
    if (digits.length < 8 || digits.length > 15) continue;
    const normStart = m.index;
    const normEnd = m.index + m[1].length;
    const span = toOriginalSpan(normStart, normEnd);
    const ctx = inspectFieldContext(normalized, normStart);
    candidates.push({
      type: 'INTL_PHONE',
      ...span,
      normalized: '+' + digits,
      keyName: ctx.keyName,
      reason: 'E.164 国际电话号码识别通过'
    });
  }

  // 7. Chinese mobile phone (1[3-9]xxxxxxxxx with optional horizontal spaces/hyphens & fullwidth normalization)
  const cnMobileRe = /(?<!\d)(1[3-9]\d[ \t-]?\d{4}[ \t-]?\d{4})(?!\d)/g;
  while ((m = cnMobileRe.exec(normalized)) !== null) {
    const normStart = m.index;
    const normEnd = m.index + m[1].length;
    const span = toOriginalSpan(normStart, normEnd);
    const ctx = inspectFieldContext(normalized, normStart);
    const digits = m[1].replace(/[\s-]+/g, '');
    const cleanBoundary = isWordBoundaryAround(normalized, normStart, normEnd);

    if (ctx.hasNonPiiPrefix || (ctx.isNonPiiKey && !ctx.isPiiKey) || !cleanBoundary) {
      suppressedFalsePositives.push({
        attemptedType: 'CN_MOBILE',
        ...span,
        keyName: ctx.keyName,
        reason: ctx.hasNonPiiPrefix
          ? '紧邻业务前缀（SKU-/LOT-/ORD-），抑制手机号误杀'
          : ctx.isNonPiiKey
            ? `字段 "${ctx.keyName}" 属于料号/仓库/批次编码，抑制误杀`
            : '嵌入更长字母数字编码内部，非独立手机号'
      });
      continue;
    }

    candidates.push({
      type: 'CN_MOBILE',
      ...span,
      normalized: digits,
      keyName: ctx.keyName,
      reason: span.raw !== digits ? '归一化全角/分隔符后命中中国大陆号段' : '中国大陆 11 位手机号校验通过'
    });
  }

  // 8. Detailed Chinese Street Address (under address keys or explicit street/unit pattern)
  const addrRe = /([\u4e00-\u9fa5]{2,8}(?:省|市|自治区)[\u4e00-\u9fa5]{1,8}(?:市|区|县)[\u4e00-\u9fa50-9A-Za-z\-]{2,26}(?:路|街|道|大道|巷|弄|园|小区|花园)[\u4e00-\u9fa50-9A-Za-z\-]{1,18}(?:号|栋|幢|单元|室|层))/g;
  while ((m = addrRe.exec(normalized)) !== null) {
    const normStart = m.index;
    const normEnd = m.index + m[1].length;
    const span = toOriginalSpan(normStart, normEnd);
    const ctx = inspectFieldContext(normalized, normStart);
    candidates.push({
      type: 'CN_ADDRESS',
      ...span,
      normalized: span.raw,
      keyName: ctx.keyName,
      reason: ctx.isAddressKey ? `命中地址字段 "${ctx.keyName}" 与门牌级明细结构` : '命中省市区+街道门牌精细地址模式'
    });
  }

  // Resolve overlaps by priority, then length, then earliest start
  candidates.sort((a, b) => {
    const pDiff = (ENTITY_PRIORITY[b.type] ?? 0) - (ENTITY_PRIORITY[a.type] ?? 0);
    if (pDiff !== 0) return pDiff;
    const lenDiff = (b.end - b.start) - (a.end - a.start);
    if (lenDiff !== 0) return lenDiff;
    return a.start - b.start;
  });

  const resolved = [];
  for (const c of candidates) {
    const overlaps = resolved.some((r) => c.start < r.end && c.end > r.start);
    if (!overlaps) resolved.push(c);
  }
  resolved.sort((a, b) => a.start - b.start);

  // Deduplicate suppressed false positives that overlap accepted PII or each other
  const cleanSuppressed = [];
  for (const fp of suppressedFalsePositives) {
    const hitsAccepted = resolved.some((r) => fp.start < r.end && fp.end > r.start);
    const dup = cleanSuppressed.some((s) => fp.start === s.start && fp.end === s.end);
    if (!hitsAccepted && !dup) cleanSuppressed.push(fp);
  }
  cleanSuppressed.sort((a, b) => a.start - b.start);

  // Build deterministic reversible vault tokens
  const counters = {};
  const valueToToken = new Map();
  const vault = [];

  const tokenPrefix = {
    CN_ID_CARD: 'CN_ID',
    CN_MOBILE: 'MOBILE',
    INTL_PHONE: 'PHONE',
    BANK_CARD: 'BANK',
    IBAN: 'IBAN',
    US_SSN: 'SSN',
    EMAIL: 'EMAIL',
    CN_ADDRESS: 'ADDR'
  };

  const findings = resolved.map((item) => {
    const key = `${item.type}::${item.normalized}`;
    let token = valueToToken.get(key);
    if (!token) {
      counters[item.type] = (counters[item.type] ?? 0) + 1;
      const seq = String(counters[item.type]).padStart(2, '0');
      token = `[PII:${tokenPrefix[item.type] ?? item.type}:${seq}]`;
      valueToToken.set(key, token);
      vault.push({
        token,
        type: item.type,
        label: ENTITY_LABELS[item.type] ?? item.type,
        original: item.raw,
        normalized: item.normalized,
        keyName: item.keyName,
        reason: item.reason
      });
    }
    return {
      ...item,
      token,
      label: ENTITY_LABELS[item.type] ?? item.type
    };
  });

  let redactedText = '';
  let cursor = 0;
  for (const f of findings) {
    redactedText += source.slice(cursor, f.start) + f.token;
    cursor = f.end;
  }
  redactedText += source.slice(cursor);

  return {
    redactedText,
    findings,
    vault,
    suppressedFalsePositives: cleanSuppressed,
    count: findings.length
  };
}

function maskEntityValue(entry, level) {
  const { type, original, normalized } = entry;
  if (level === 'full') return original;

  if (type === 'CN_MOBILE') {
    const d = normalized;
    return `${d.slice(0, 3)}****${d.slice(-4)}`;
  }
  if (type === 'INTL_PHONE') {
    const d = normalized;
    return `${d.slice(0, 4)}****${d.slice(-3)}`;
  }
  if (type === 'CN_ID_CARD') {
    const d = normalized;
    return `${d.slice(0, 6)}********${d.slice(-4)}`;
  }
  if (type === 'BANK_CARD') {
    const d = normalized;
    return `${d.slice(0, 4)} **** **** ${d.slice(-4)}`;
  }
  if (type === 'IBAN') {
    const d = normalized;
    return `${d.slice(0, 4)} **** **** **** **${d.slice(-4)}`;
  }
  if (type === 'US_SSN') {
    return `***-**-${normalized.slice(-4)}`;
  }
  if (type === 'EMAIL') {
    const [user, domain] = normalized.split('@');
    return `${(user || 'u')[0]}***@${domain || '***'}`;
  }
  if (type === 'CN_ADDRESS') {
    const prefix = original.match(/^[\u4e00-\u9fa5]{2,8}(?:省|市|自治区)[\u4e00-\u9fa5]{1,8}(?:市|区|县)/);
    return prefix ? `${prefix[0]}******` : '******';
  }
  return '[MASKED]';
}

/**
 * Restore vaulted tokens according to caller role scope.
 */
export function restoreByRole(redactedText, vault, roleId = 'frontline_rep') {
  const safeText = String(redactedText ?? '');
  const entries = Array.isArray(vault) ? vault : [];
  let output = safeText;
  const restoredDetails = [];

  for (const entry of entries) {
    let mode = 'masked';
    let restoredValue = maskEntityValue(entry, 'masked');
    let policyNote = '一线角色：强制部分遮蔽，不返回原始明文';

    if (roleId === 'regional_manager') {
      if (entry.type === 'CN_MOBILE' || entry.type === 'INTL_PHONE' || entry.type === 'EMAIL') {
        mode = 'full';
        restoredValue = entry.normalized;
        policyNote = '区域主管：允许还原客诉联络方式（电话/邮箱）';
      } else {
        mode = 'masked';
        restoredValue = maskEntityValue(entry, 'masked');
        policyNote = '区域主管：证件、资金账号与精确门牌保持强掩码';
      }
    } else if (roleId === 'compliance_auditor') {
      mode = 'full_audited';
      restoredValue = entry.original;
      policyNote = '合规审计员：持审计工单授权全量还原并写入访问日志';
    }

    output = output.split(entry.token).join(restoredValue);
    restoredDetails.push({
      token: entry.token,
      type: entry.type,
      label: entry.label,
      mode,
      restoredValue,
      policyNote
    });
  }

  return {
    roleId,
    restoredText: output,
    restoredDetails
  };
}

/**
 * Side-by-side comparison of Naive Regex vs Pre-Model Contextual Gateway.
 */
export function compareEngines(text) {
  const naive = runNaiveRegex(text);
  const gateway = runGatewayEngine(text);

  const overlaps = (a, b) => a.start < b.end && a.end > b.start;

  // Entities caught by Gateway that Naive Regex completely missed (LEAKED PII!)
  const leakedByNaive = gateway.findings.filter(
    (g) => !naive.findings.some((n) => overlaps(g, n))
  );

  // Matches redacted by Naive Regex that do NOT correspond to any verified Gateway PII (FALSE POSITIVES!)
  const falsePositivesByNaive = naive.findings
    .filter((n) => !gateway.findings.some((g) => overlaps(n, g)))
    .map((n) => {
      const matchedSuppressed = gateway.suppressedFalsePositives.find((s) => overlaps(n, s));
      return {
        ...n,
        reason: matchedSuppressed
          ? matchedSuppressed.reason
          : '未通过结构/校验位验证，疑似业务编号或非敏感数字串被正则误杀'
      };
    });

  const truePositivesByNaive = naive.findings.length - falsePositivesByNaive.length;
  const naivePrecision =
    naive.findings.length === 0 ? 100 : Math.round((truePositivesByNaive / naive.findings.length) * 100);
  const naiveRecall =
    gateway.findings.length === 0
      ? 100
      : Math.round(((gateway.findings.length - leakedByNaive.length) / gateway.findings.length) * 100);

  return {
    source: String(text ?? ''),
    naive,
    gateway,
    leakedByNaive,
    falsePositivesByNaive,
    summary: {
      gatewayTotal: gateway.findings.length,
      naiveTotal: naive.findings.length,
      leakedCount: leakedByNaive.length,
      falsePositiveCount: falsePositivesByNaive.length,
      suppressedCount: gateway.suppressedFalsePositives.length,
      naivePrecision,
      naiveRecall
    }
  };
}

/**
 * 5 Desensitized Enterprise Test Presets (Zero real customer names).
 */
export const PRESETS = [
  {
    id: 'custom-furniture-archive',
    label: '定制家居门店归档 JSON',
    badge: 'JSON 语境 + BOM 误杀对照',
    description: '某头部定制家居企业门店量尺与售后归档报文，混合真实 PII 与订单号/SKU/BOM 料号。',
    sample: `{
  "enterprise_scene": "某头部定制家居企业门店售后归档",
  "region_code": "EAST",
  "order_no": "ORD-2026122900184729",
  "product_sku": "SKU-13800138000",
  "door_bom_id": "6222021001123456789",
  "customer_name": "陈明远",
  "customer_phone": "138-6801-4429",
  "id_card": "33010619900512440X",
  "refund_bank_card": "6222021001123459",
  "contact_email": "chen.my@home-example.cn",
  "delivery_address": "浙江省杭州市西湖区文三路478号3栋1204室"
}`
  },
  {
    id: 'medical-device-ticket',
    label: '医疗设备区域售后工单',
    badge: '序列号抗误杀 + 分隔符手机',
    description: '某医疗设备企业阿里云数仓分区域分析关联工单，包含设备 18 位序列号与批次号干扰项。',
    sample: `{
  "scene": "某医疗设备企业华东区售后巡检工单",
  "ticket_no": "WO-20261229-0881",
  "device_sn": "SN-20260418998877665X",
  "lot_number": "LOT-13912345678",
  "hospital_contact_phone": "139 5812 7703",
  "engineer_mobile": "186-0192-3345",
  "invoice_bank_card": "6228 4800 1882 3416",
  "contact_email": "biomed.ops@med-example.org",
  "install_address": "上海市浦东新区张江高科技园区科苑路88号2栋501室"
}`
  },
  {
    id: 'obfuscated-fullwidth-text',
    label: '全角与空格混淆客服文本',
    badge: '高危漏检演示',
    description: '一线客服复制的客户口述消息，包含全角数字手机号、空格分隔身份证号、空格银行卡及 [at] 混淆邮箱。',
    sample: `【先进制造售后工单摘要】2026-12-29 14:30:00
客户反馈设备校准异常，请区域工程师回访：
1. 客户备用手机：１３８　８８００　６６５５（全角数字与空格）
2. 实名核验身份证：330106 1990 0512 440X（空格分组）
3. 退款银行卡：6228 4800 1882 3416
4. 电子回执邮箱：service.lin [at] mfg-example.cn
5. 现场地址：江苏省苏州市工业园区星湖街328号7栋202室`
  },
  {
    id: 'bom-sku-false-positive',
    label: 'BOM / 订单号误杀对照',
    badge: '正则误杀率对照',
    description: 'ERP 物料清单与制造售后工单报文：含 11 位料号、非法日期 18 位资产码、未通过 Luhn 的流水号，以及 2 条真实 PII。',
    sample: `{
  "scene": "先进制造 ERP 备件与售后联查",
  "bom_code": "13900112233",
  "warehouse_code": "18600009999",
  "asset_code": "110105199913459999",
  "trace_id": "6222000011112222",
  "engineer_mobile": "137 2201 9981",
  "customer_id_no": "440305199207195118"
}`
  },
  {
    id: 'multilingual-gdpr-payload',
    label: '跨境 GDPR / SSN / IBAN',
    badge: '多语种跨境报文',
    description: '跨境设备售后与结算报文，混合德国 IBAN (Mod-97)、US SSN、国际电话及 INV- 单据前缀防误杀样本。',
    sample: `{
  "scene": "Cross-border Medical & Furniture After-Sales Sync",
  "invoice_ref": "INV-123-45-6789",
  "eu_customer_email": "h.mueller@eu-partner-example.de",
  "eu_iban": "DE89 3704 0044 0532 0130 00",
  "us_tax_ssn": "452-88-1934",
  "de_contact_phone": "+49 30 12345678",
  "cn_coordinator_mobile": "135-0102-8899"
}`
  }
];
