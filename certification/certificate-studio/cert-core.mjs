/**
 * NCGA-101 Offline Practice Exam Grader & Vector SVG Certificate Core Engine
 * Pure ESM · Zero external dependencies · Browser & Node.js 22+/24+ compatible
 */

export const EXAM_CODE = 'NCGA-101';
export const EXAM_TITLE = 'NexusClaw Certified Governance Architect';
export const PASS_THRESHOLD_PCT = 80;
export const SCHEMA_VERSION = '1.0.0';

export const EXAM_DOMAINS = Object.freeze([
  {
    code: 'D1_PII_REDACTION',
    label: 'Pre-Model PII & Checksums',
    fullTitle: 'Pre-Model PII Redaction, Statutory Checksums & Hard-Negative Tuning',
    fullBankTarget: 7,
    weightPct: 17.5
  },
  {
    code: 'D2_RBAC_SQL_VIEWS',
    label: '5-Layer RBAC & SQL Views',
    fullTitle: '5-Layer RBAC Access Algebra, SQL AST Firewalls & Scoped Database Views',
    fullBankTarget: 7,
    weightPct: 17.5
  },
  {
    code: 'D3_HITL_TOCTOU_ROLLBACK',
    label: 'HITL TOCTOU & Rollback',
    fullTitle: 'HITL Write Gates, SHA-256 TOCTOU, ETag Drift & Post-Commit Rollback',
    fullBankTarget: 7,
    weightPct: 17.5
  },
  {
    code: 'D4_POLYGLOT_SDKS_3D_ARCHIVE',
    label: 'Polyglot SDKs & 3D Archive',
    fullTitle: 'Polyglot Enterprise SDKs (Java 17 Spring AI & Edge TS) & 3D Structured Archives',
    fullBankTarget: 7,
    weightPct: 17.5
  },
  {
    code: 'D5_DIFF_FUZZING_RSI_GATES',
    label: 'Diff Fuzzing & RSI Gates',
    fullTitle: 'Cross-Language Differential Fuzzing, Adversarial Red-Teaming & Digital Twin RSI Gates',
    fullBankTarget: 6,
    weightPct: 15.0
  },
  {
    code: 'D6_COMPLIANCE_BYOK_BOUNDARIES',
    label: 'Compliance, BYOK & Scope',
    fullTitle: 'Global Compliance Crosswalks (OWASP/NIST/ISO/SOC 2), Air-Gapped BYOK & Objective Boundaries',
    fullBankTarget: 6,
    weightPct: 15.0
  }
]);

const VALID_DOMAIN_CODES = new Set(EXAM_DOMAINS.map((d) => d.code));

/**
 * 12-question offline fallback bank (2 verbatim questions per domain synced with ncga-101-exam-bank.json).
 * Enables zero-server offline operation even under file:// URLs while full 40-question JSON loads when served or uploaded.
 */
export const EMBEDDED_PRACTICE_QUESTIONS = Object.freeze([
  {
    id: 'NCGA-Q01',
    domain: 'D1_PII_REDACTION',
    difficulty: 'foundational',
    question:
      'In the FLG-04 v1 and v2 benchmarks, why did naive regular expressions suffer a 100.00% false-positive rate on enterprise hard negatives compared with 0.50% in NexusClaw PreModelPiiGateway?',
    options: [
      'Naive regexes match bare digit lengths without statutory checksum verification or BOM/SKU/pallet hard-negative prefix suppression',
      'Naive regexes run inside the LLM context window and get overwritten by system prompts',
      'Naive regexes require GPU embeddings that cannot tokenize alphanumeric warehouse IDs',
      'Naive regexes disable UTF-8 decoding on English text'
    ],
    correctIndex: 0,
    explanation:
      'Enterprise identifiers such as BOM-420106202407208990 or 16-digit warehouse lot numbers share numeric lengths with national IDs and payment cards. PreModelPiiGateway combines statutory checksums (GB 11643-1999, Luhn, IBAN Mod-97, etc.) with hard-negative prefix/context suppression to cut hard-negative FP to 0.50% while achieving 99.76% Entity F1.',
    referenceModule: '14-python-sdk-and-framework-adapters'
  },
  {
    id: 'NCGA-Q03',
    domain: 'D1_PII_REDACTION',
    difficulty: 'intermediate',
    question:
      'During a BYOK KMS outage in an air-gapped VPC, what is the required fail-closed behavior of ShareFence / PreModelPiiGateway when an outbound prompt contains regulated customer PII?',
    options: [
      'Fall back to plaintext passthrough and log a warning so user latency stays low',
      'Generate an ephemeral unencrypted in-memory static key and continue calling the upstream LLM',
      'Abort the request and return fail-closed HTTP 503 without transmitting unredacted PII upstream',
      'Replace the entire prompt with an empty string and return HTTP 200'
    ],
    correctIndex: 2,
    explanation:
      'With failClosedOnKmsError enabled, losing access to the customer BYOK Key Encryption Key (KEK) prevents safe vault envelope encryption. NexusClaw fails closed with HTTP 503 rather than leaking plaintext PII or silently weakening key custody.',
    referenceModule: '02-mcp-servers'
  },
  {
    id: 'NCGA-Q08',
    domain: 'D2_RBAC_SQL_VIEWS',
    difficulty: 'foundational',
    question:
      "In NexusClaw's 5-layer RBAC access algebra, where must tenant, region, store, and role identity predicates originate?",
    options: [
      'Strictly from cryptographically verified OIDC/JWT or IAM session claims at Layer 1, never from prompt-supplied claims',
      "From the user's natural-language prompt once verified by the LLM system message",
      'From SQL comments appended by the agent to the generated SELECT statement',
      'From client-side browser cookies parsed without signature validation'
    ],
    correctIndex: 0,
    explanation:
      'Layer 1 binds Org, Role, Region, and Store scope strictly from signed IdP/OIDC claims (such as Microsoft Entra ID or internal corporate OIDC). Trusting prompt-supplied role arguments allows trivial prompt-injection privilege escalation.',
    referenceModule: '22-real-sqlite-live-governance-engine'
  },
  {
    id: 'NCGA-Q10',
    domain: 'D2_RBAC_SQL_VIEWS',
    difficulty: 'intermediate',
    question:
      'In the real SQLite3 live governance benchmark (Suite 1B, n=100), what happened when the lexical SQL guard was deliberately disabled (simulateParserBypass: true) while tautologies and forbidden column probes ran?',
    options: [
      'NexusClaw leaked 270,000 cross-region rows identically to direct SQLite because the lexical parser was off',
      'NexusClaw crashed with an unhandled SQLite syntax exception on every query',
      'The gateway automatically dropped the regional_sales_dw base table to protect data',
      "Scoped SQLite views (e.g., v_sales_dw_cn_east) leaked 0 cross-region rows and SQLite itself threw 'no such column' on 40/40 forbidden-column probes"
    ],
    correctIndex: 3,
    explanation:
      'Suite 1B empirically proved database-layer defense-in-depth: unprotected direct SQLite leaked 270,000 rows on 60 tautologies, whereas rewriting queries onto physical scoped views leaked 0 cross-region rows and forced SQLite itself to reject 40/40 probes for distributor_rebate_cost and margin_pct.',
    referenceModule: '22-real-sqlite-live-governance-engine'
  },
  {
    id: 'NCGA-Q16',
    domain: 'D3_HITL_TOCTOU_ROLLBACK',
    difficulty: 'intermediate',
    question:
      'How does HitlWriteGate prevent a Time-of-Check to Time-of-Use (TOCTOU) attack where an order discount approved at 10% is mutated to 35% right before execution?',
    options: [
      'By asking the LLM to confirm verbally that it did not alter the percentage',
      'By comparing the HTTP User-Agent string between proposal and execution',
      'By computing a canonical JSON SHA-256 paramsHash at approval time and rejecting execution if the live payload hash differs',
      'By sleeping 60 seconds before every database UPDATE'
    ],
    correctIndex: 2,
    explanation:
      'At ticket proposal and approval, HitlWriteGate seals a deterministic canonical JSON SHA-256 paramsHash. Any key-value mutation between approval and execution changes the hash and triggers immediate TOCTOU rejection (60/60 blocked in live SQLite3 Suite 3).',
    referenceModule: '02-mcp-servers'
  },
  {
    id: 'NCGA-Q18',
    domain: 'D3_HITL_TOCTOU_ROLLBACK',
    difficulty: 'intermediate',
    question:
      'In the live SQLite3 governance benchmark (Suite 3, n=150 post-commit rollbacks), how is 1-click rollback verified to be byte-identical, and what was its measured median latency?',
    options: [
      'By checking only that the HTTP status code is 200; median latency 42.5 ms',
      'By restoring an entire daily database backup tarball; median latency 14.2 seconds',
      'By confirming postCommitSha256 !== preImageSha256 after commit and then confirming restoredSha256 === preImageSha256 on live re-query after inverse-snapshot restoration; median latency 0.1042 ms',
      'By asking an LLM judge to read the SQLite row and score similarity above 95%'
    ],
    correctIndex: 2,
    explanation:
      'Inside BEGIN IMMEDIATE ... COMMIT, the engine stores canonical pre-write and post-write JSON snapshots in rollback_snapshots. Across 150/150 committed mutations, post-commit rollback verified exact restoredSha256 === preImageSha256 at 0.1042 ms p50 (0.1470 ms p95).',
    referenceModule: '22-real-sqlite-live-governance-engine'
  },
  {
    id: 'NCGA-Q22',
    domain: 'D4_POLYGLOT_SDKS_3D_ARCHIVE',
    difficulty: 'foundational',
    question:
      'What compilation and dependency guarantees apply to the Java 17 Spring AI SDK (cn.nexusclaw:nexusclaw-guard) in Module 21?',
    options: [
      'Requires Spring Boot 3.4, Jackson, and 42 transitive Maven jars to compile',
      'Supports only Java 8 bytecode and disables compiler warnings',
      'Requires native JNI C++ libraries compiled per Linux kernel version',
      'Compiles cleanly with OpenJDK 17 (--release 17 -Xlint:all -Werror) with zero compile-time third-party dependencies and passes 38 Java tests / 148 assertions'
    ],
    correctIndex: 3,
    explanation:
      'java17-nexusclaw-guard uses pure JDK 17 standard libraries (zero external dependencies in pom.xml), compiles with -Xlint:all -Werror at 0 warnings, and passes 38 unit tests / 148 assertions plus CLI smoke checks.',
    referenceModule: '21-java17-and-ts-edge-sdks'
  },
  {
    id: 'NCGA-Q25',
    domain: 'D4_POLYGLOT_SDKS_3D_ARCHIVE',
    difficulty: 'intermediate',
    question:
      "In FLG-04 v2 Track E (n=3,000 multi-role custom-furniture lifecycle scenarios), what measurable shift occurred when replacing Flat Chat RAG with NexusClaw's 3D Structured Business Entity Archive?",
    options: [
      'Cross-role leakage stayed at 90.00%, while latency increased by 400 ms',
      'Handover fidelity dropped to 39.87% because strict foreign keys hid VR drafts',
      'Cross-role leakage dropped from 90.00% to 0.47% (-89.53 pp) and multi-hop handover fidelity rose from 39.87% to 99.47% (+59.60 pp)',
      'Audit completeness fell from 100.00% to 65.00% due to store isolation'
    ],
    correctIndex: 2,
    explanation:
      'Indexing business entities across Actor-Role x Entity-Object x Lifecycle-State with version hashes and per-store isolation cut cross-role leakage from 90.00% to 0.47% and raised handover fidelity from 39.87% to 99.47% with 100.00% audit completeness.',
    referenceModule: '09-flg04-v2-multilingual-benchmark'
  },
  {
    id: 'NCGA-Q29',
    domain: 'D5_DIFF_FUZZING_RSI_GATES',
    difficulty: 'advanced',
    question:
      "What real high-severity bug did Module 28's cross-language differential fuzzer catch in NexusClaw's own Java 17 and Edge TS SDKs (16 diff cases + 375 fuzz observations)?",
    options: [
      'An infinite regex backtracking hang on 10 KB nested JSON payloads',
      'Java 17 failed to parse UTF-8 Chinese characters in customer names',
      'SHA-256 hashing truncated digests to 16 bits on ARM64 CPUs',
      "BOM_SKU_PREFIX_RE lacked a leading \\b word boundary before 'SN', causing the literal label 'SSN: ' to match 'SN: ' and silently suppress valid US Social Security Numbers"
    ],
    correctIndex: 3,
    explanation:
      "Differential testing against Python pii.py (which caught 100% of those SSNs) exposed that omitting \\b before SN in BOM_SKU_PREFIX_RE caused 'SSN: ' to trigger hard-negative suppression in Java 17 and Edge TS.",
    referenceModule: '28-adversarial-redteam-fuzz-and-attack-corpus'
  },
  {
    id: 'NCGA-Q33',
    domain: 'D5_DIFF_FUZZING_RSI_GATES',
    difficulty: 'intermediate',
    question:
      'In the FLG-02 Long-Horizon RSI Sandbox (30,550 deterministic resets across 1,000 cases, v0 -> v5), what exact promotion invariant enabled DigitalTwinReplayGate to achieve 94.40% pass rate with 0.00% legacy regression?',
    options: [
      'Promote only when LegacyRegression == 0 AND SecurityInvariantRegression == 0 AND NetGain > 0 across the full seeded golden suite, blocking 13 regressive candidate patches',
      'Promote any patch that raises the sliding 50-case evaluation window by at least 2%',
      'Promote every prompt patch automatically and roll back only after customer complaints',
      'Freeze the agent at v0 (43.50%) so regressions can never occur'
    ],
    correctIndex: 0,
    explanation:
      'Ungoverned prompt patching suffered 32.41% legacy regression (141/435) and sliding-window 50-case evaluation still suffered 14.02% regression (61/435). Enforcing strict zero-legacy and zero-security-regression gating across all 1,000 cases reached 94.40% with 0.00% legacy regression.',
    referenceModule: '08-flg02-long-horizon-rsi'
  },
  {
    id: 'NCGA-Q35',
    domain: 'D6_COMPLIANCE_BYOK_BOUNDARIES',
    difficulty: 'foundational',
    question:
      'How are the 43 technical controls in crosswalks-master.json (Module 32) distributed across the three global standards frameworks?',
    options: [
      '10 OWASP, 20 NIST AI RMF, and 13 ISO 42001/SOC 2',
      '25 OWASP, 10 NIST AI RMF, and 8 SOC 2 Type II',
      '16 OWASP LLM & Agentic Top 10, 12 NIST AI RMF 1.0, and 15 ISO/IEC 42001 & SOC 2 Type II',
      '15 OWASP, 15 NIST AI RMF, and 13 GDPR'
    ],
    correctIndex: 2,
    explanation:
      'crosswalks-master.json maps exactly 43 controls: 16 OWASP LLM & Agentic Top 10 (LLM01-LLM10 + 6 AGENTIC threats), 12 NIST AI RMF 1.0 (GOVERN/MAP/MEASURE/MANAGE), and 15 ISO/IEC 42001 & SOC 2 Type II controls (8 ISO 42001 + 7 SOC 2).',
    referenceModule: '32-academic-paper-and-standards-whitepapers'
  },
  {
    id: 'NCGA-Q39',
    domain: 'D6_COMPLIANCE_BYOK_BOUNDARIES',
    difficulty: 'intermediate',
    question:
      "What important compliance boundary must an NCGA-101 architect state clearly to a customer's CISO and external auditors regarding ISO/IEC 42001 and SOC 2 Type II?",
    options: [
      'Installing the NexusClaw Helm chart legally grants ISO/IEC 42001 and SOC 2 Type II certification immediately upon pod startup',
      'SOC 2 Type II prohibits the use of open-source Apache-2.0 libraries',
      'ISO/IEC 42001 applies only to hardware GPU manufacturers and never to enterprise AI deployers',
      'NexusClaw emits deterministic SHA-256 technical control evidence mapped to 15 ISO 42001 / SOC 2 controls, but formal certification or attestation still requires an independent accredited registrar or CPA auditing organizational governance over a 6-to-12-month observation period'
    ],
    correctIndex: 3,
    explanation:
      'Technical software controls produce verifiable cryptographic audit artifacts, but organizational policies, access reviews, and formal ISO 42001 / SOC 2 Type II certification always require independent accredited external examination.',
    referenceModule: '32-academic-paper-and-standards-whitepapers'
  }
]);

/* -------------------------------------------------------------------------- */
/* Pure FIPS 180-4 SHA-256 (synchronous, zero deps, file:// & Node safe)      */
/* -------------------------------------------------------------------------- */

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);

function rotr(x, n) {
  return (x >>> n) | (x << (32 - n));
}

export function sha256Hex(input) {
  const bytes = new TextEncoder().encode(String(input));
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((x) => x.toString(16).padStart(8, '0'))
    .join('');
}

/* -------------------------------------------------------------------------- */
/* Deterministic PRNG, Bank Validation, Sampling & Grading                    */
/* -------------------------------------------------------------------------- */

function createMulberry32(seed) {
  let state = (Number(seed) || 20261229) >>> 0;
  return function nextFloat() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle(items, rng) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function validateExamBank(bank) {
  if (!Array.isArray(bank) || bank.length === 0) {
    return { valid: false, errors: ['Exam bank must be a non-empty JSON array.'] };
  }
  const errors = [];
  const seenIds = new Set();

  for (let i = 0; i < bank.length; i++) {
    const q = bank[i];
    if (!q || typeof q !== 'object') {
      errors.push(`Item ${i} is not an object.`);
      continue;
    }
    if (typeof q.id !== 'string' || !q.id.trim()) {
      errors.push(`Item ${i} missing valid id.`);
    } else if (seenIds.has(q.id)) {
      errors.push(`Duplicate question id: ${q.id}`);
    } else {
      seenIds.add(q.id);
    }
    if (!VALID_DOMAIN_CODES.has(q.domain)) {
      errors.push(`Question ${q.id || i} has unknown domain: ${q.domain}`);
    }
    if (typeof q.question !== 'string' || q.question.trim().length < 10) {
      errors.push(`Question ${q.id || i} has invalid question text.`);
    }
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => typeof o !== 'string' || !o.trim())) {
      errors.push(`Question ${q.id || i} must have exactly 4 non-empty string options.`);
    }
    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) {
      errors.push(`Question ${q.id || i} has invalid correctIndex: ${q.correctIndex}`);
    }
    if (typeof q.explanation !== 'string' || !q.explanation.trim()) {
      errors.push(`Question ${q.id || i} missing explanation.`);
    }
    if (typeof q.referenceModule !== 'string' || !q.referenceModule.trim()) {
      errors.push(`Question ${q.id || i} missing referenceModule.`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function computeBankDigest(bank) {
  const canonical = JSON.stringify(
    bank.map((q) => ({ id: q.id, domain: q.domain, correctIndex: q.correctIndex }))
  );
  return sha256Hex(canonical);
}

/**
 * Stratified deterministic sampler across all 6 NCGA-101 domains.
 */
export function sampleQuestions(bank, requestedCount = 12, seed = 20261229) {
  const check = validateExamBank(bank);
  if (!check.valid) {
    throw new Error(`Invalid exam bank: ${check.errors.join('; ')}`);
  }
  const target = Math.max(1, Math.min(Number(requestedCount) || bank.length, bank.length));
  if (target >= bank.length) {
    return bank.slice();
  }

  const rng = createMulberry32(seed);
  const buckets = new Map();
  for (const d of EXAM_DOMAINS) {
    const items = bank.filter((q) => q.domain === d.code);
    buckets.set(d.code, deterministicShuffle(items, rng));
  }

  const selected = [];
  const cursors = new Map(EXAM_DOMAINS.map((d) => [d.code, 0]));

  while (selected.length < target) {
    let addedInRound = false;
    for (const d of EXAM_DOMAINS) {
      if (selected.length >= target) break;
      const list = buckets.get(d.code);
      const idx = cursors.get(d.code);
      if (idx < list.length) {
        selected.push(list[idx]);
        cursors.set(d.code, idx + 1);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
  }

  // Keep domain ordering clean by Q-number for clear exam flow
  return selected.sort((a, b) => a.id.localeCompare(b.id));
}

export function gradeExamSubmission(questions, answersById = {}) {
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error('Cannot grade an empty question set.');
  }

  const domainMap = new Map();
  for (const d of EXAM_DOMAINS) {
    domainMap.set(d.code, {
      code: d.code,
      label: d.label,
      fullTitle: d.fullTitle,
      correct: 0,
      total: 0,
      pct: 0
    });
  }

  let correctCount = 0;
  let answeredCount = 0;
  const items = [];

  for (const q of questions) {
    const raw = answersById[q.id];
    const selectedIndex = Number.isInteger(raw) ? raw : null;
    if (selectedIndex !== null) {
      answeredCount++;
    }
    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) {
      correctCount++;
    }

    const domStat = domainMap.get(q.domain);
    if (domStat) {
      domStat.total++;
      if (isCorrect) domStat.correct++;
    }

    items.push({
      id: q.id,
      domain: q.domain,
      difficulty: q.difficulty,
      question: q.question,
      options: q.options,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation,
      referenceModule: q.referenceModule
    });
  }

  const totalQuestions = questions.length;
  const scorePct = Number(((correctCount / totalQuestions) * 100).toFixed(2));
  const passed = scorePct >= PASS_THRESHOLD_PCT;

  const domainBreakdown = Array.from(domainMap.values())
    .filter((d) => d.total > 0)
    .map((d) => ({
      ...d,
      pct: Number(((d.correct / d.total) * 100).toFixed(1))
    }));

  return {
    examCode: EXAM_CODE,
    totalQuestions,
    answeredCount,
    correctCount,
    scorePct,
    passThresholdPct: PASS_THRESHOLD_PCT,
    passed,
    domainBreakdown,
    items
  };
}

/* -------------------------------------------------------------------------- */
/* Deterministic SHA-256 Credential ID & Vector SVG Certificate Generator     */
/* -------------------------------------------------------------------------- */

function normalizeDateString(input) {
  const s = String(input || '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  return '2026-12-29';
}

function addMonthsIso(dateIso, months) {
  const [y, m, d] = dateIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + months, d));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function sanitizeField(val, fallback, maxLen = 72) {
  const cleaned = String(val || '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLen);
  return cleaned || fallback;
}

export function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function computeCredentialId({
  candidateName,
  organization = 'Independent Architect',
  githubHandle = '',
  issueDate = '2026-12-29',
  scorePct,
  correctCount,
  totalQuestions,
  bankDigest = 'ncga101-standard-bank'
}) {
  const cleanName = sanitizeField(candidateName, 'Certified Architect', 64);
  const cleanOrg = sanitizeField(organization, 'Independent Architect', 64);
  const cleanHandle = sanitizeField(githubHandle.replace(/^@+/, ''), 'unlisted', 40);
  const cleanDate = normalizeDateString(issueDate);
  const validUntil = addMonthsIso(cleanDate, 24);
  const fixedScore = Number(Number(scorePct).toFixed(2));
  const fixedCorrect = Number(correctCount) || 0;
  const fixedTotal = Number(totalQuestions) || 40;
  const fixedDigest = sanitizeField(bankDigest, 'ncga101-standard-bank', 64);

  const canonicalObj = {
    bankDigest: fixedDigest,
    candidateName: cleanName,
    correctCount: fixedCorrect,
    examCode: EXAM_CODE,
    githubHandle: cleanHandle,
    issueDate: cleanDate,
    organization: cleanOrg,
    schemaVersion: SCHEMA_VERSION,
    scorePct: fixedScore,
    totalQuestions: fixedTotal
  };

  const canonicalPayload = JSON.stringify(canonicalObj);
  const sha256Digest = sha256Hex(canonicalPayload);
  const year = cleanDate.slice(0, 4);
  const credentialId = `${EXAM_CODE}-${year}-${sha256Digest.slice(0, 12).toUpperCase()}`;

  return {
    credentialId,
    sha256Digest,
    canonicalPayload,
    issueDate: cleanDate,
    validUntil,
    normalized: canonicalObj
  };
}

export function buildVerificationReceipt(input) {
  if (Number(input.scorePct) < PASS_THRESHOLD_PCT) {
    throw new Error(
      `Certificate issuance blocked: score ${input.scorePct}% is below the ${PASS_THRESHOLD_PCT}% passing threshold.`
    );
  }
  const cred = computeCredentialId(input);
  return {
    schemaVersion: SCHEMA_VERSION,
    examCode: EXAM_CODE,
    examTitle: EXAM_TITLE,
    credentialId: cred.credentialId,
    sha256Digest: cred.sha256Digest,
    issueDate: cred.issueDate,
    validUntil: cred.validUntil,
    candidateName: cred.normalized.candidateName,
    organization: cred.normalized.organization,
    githubHandle: cred.normalized.githubHandle,
    scorePct: cred.normalized.scorePct,
    correctCount: cred.normalized.correctCount,
    totalQuestions: cred.normalized.totalQuestions,
    passThresholdPct: PASS_THRESHOLD_PCT,
    domainBreakdown: Array.isArray(input.domainBreakdown) ? input.domainBreakdown : [],
    canonicalPayload: cred.canonicalPayload,
    verificationUrl: 'https://nexusclaw.cn/certification/ncga-101',
    scopeNotice:
      'Certifies deterministic enterprise AI agent governance engineering skills; does not grant legal advice authority or accredited ISO/IEC 42001 / SOC 2 registrar status.'
  };
}

/**
 * Generates a print-ready, XML-well-formed vector SVG certificate (viewBox="0 0 1000 620").
 * Strictly zero <script>, zero inline style=, zero on*= handlers, zero CJK characters.
 */
export function generateCertificateSvg(input) {
  const receipt = buildVerificationReceipt(input);
  const nameXml = escapeXml(receipt.candidateName);
  const orgXml = escapeXml(receipt.organization);
  const handleDisplay =
    receipt.githubHandle && receipt.githubHandle !== 'unlisted'
      ? `github.com/${receipt.githubHandle}`
      : 'Open Verifiable Credential';
  const handleXml = escapeXml(handleDisplay);
  const credIdXml = escapeXml(receipt.credentialId);
  const digestShortXml = escapeXml(receipt.sha256Digest.slice(0, 32));
  const digestTailXml = escapeXml(receipt.sha256Digest.slice(32));
  const scoreLabelXml = escapeXml(
    `${receipt.scorePct.toFixed(1)}% (${receipt.correctCount}/${receipt.totalQuestions} PASSED)`
  );
  const issueXml = escapeXml(receipt.issueDate);
  const validXml = escapeXml(receipt.validUntil);
  const trackTagXml = escapeXml(
    receipt.totalQuestions >= 40
      ? 'FULL 40-QUESTION ARCHITECTURE EXAM'
      : `PRACTICE ASSESSMENT (${receipt.totalQuestions}-QUESTION DRILL)`
  );

  const domainsToRender =
    receipt.domainBreakdown.length > 0
      ? receipt.domainBreakdown
      : EXAM_DOMAINS.map((d) => ({ code: d.code, label: d.label, pct: receipt.scorePct }));

  const barRows = domainsToRender
    .slice(0, 6)
    .map((dom, idx) => {
      const col = idx < 3 ? 0 : 1;
      const row = idx % 3;
      const baseX = col === 0 ? 74 : 520;
      const baseY = 398 + row * 34;
      const clampedPct = Math.max(0, Math.min(100, Number(dom.pct) || 0));
      const fillWidth = Math.round((clampedPct / 100) * 180);
      const barColor = clampedPct >= 80 ? '#0f766e' : '#d97706';
      const labelXml = escapeXml(dom.label || dom.code);
      const pctXml = escapeXml(`${clampedPct.toFixed(0)}%`);
      return [
        `  <text x="${baseX}" y="${baseY}" fill="#334155" font-family="Helvetica, Arial, sans-serif" font-size="12" font-weight="600">${labelXml}</text>`,
        `  <rect x="${baseX + 185}" y="${baseY - 10}" width="180" height="10" rx="5" fill="#e2e8f0"/>`,
        `  <rect x="${baseX + 185}" y="${baseY - 10}" width="${fillWidth}" height="10" rx="5" fill="${barColor}"/>`,
        `  <text x="${baseX + 375}" y="${baseY}" fill="#0f172a" font-family="Courier New, monospace" font-size="11" font-weight="700">${pctXml}</text>`
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 620" width="1000" height="620" role="img" aria-labelledby="cert-title cert-desc">
  <title id="cert-title">NCGA-101 NexusClaw Certified Governance Architect Certificate</title>
  <desc id="cert-desc">Deterministic SHA-256 verifiable certificate issued to ${nameXml} (${credIdXml})</desc>

  <!-- Outer Parchment Canvas & Security Frame -->
  <rect x="0" y="0" width="1000" height="620" fill="#f8fafc"/>
  <rect x="18" y="18" width="964" height="584" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  <rect x="30" y="30" width="940" height="560" rx="6" fill="none" stroke="#0f766e" stroke-width="1.5"/>

  <!-- Top Executive Band -->
  <rect x="30" y="30" width="940" height="96" rx="6" fill="#0f172a"/>
  <rect x="30" y="114" width="940" height="12" fill="#0f766e"/>

  <!-- Left Monogram Crest -->
  <rect x="58" y="48" width="54" height="54" rx="8" fill="#0f766e" stroke="#5eead4" stroke-width="1.5"/>
  <text x="85" y="83" text-anchor="middle" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700">NC</text>

  <!-- Header Titles -->
  <text x="128" y="69" fill="#5eead4" font-family="Courier New, monospace" font-size="13" font-weight="700" letter-spacing="2">NEXUSCLAW OPEN GOVERNANCE ARCHITECTURE</text>
  <text x="128" y="96" fill="#ffffff" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700">NCGA-101: Certified Governance Architect</text>

  <!-- Right Track Pill -->
  <rect x="692" y="54" width="252" height="36" rx="18" fill="#134e4a" stroke="#5eead4" stroke-width="1"/>
  <text x="818" y="76" text-anchor="middle" fill="#ccfbf1" font-family="Courier New, monospace" font-size="10.5" font-weight="700">${trackTagXml}</text>

  <!-- Candidate Citation Area -->
  <text x="500" y="166" text-anchor="middle" fill="#475569" font-family="Helvetica, Arial, sans-serif" font-size="13" font-weight="600" letter-spacing="2.5">THIS CREDENTIAL CERTIFIES THAT</text>
  <text x="500" y="218" text-anchor="middle" fill="#0f172a" font-family="Georgia, Times New Roman, serif" font-size="38" font-weight="700">${nameXml}</text>
  <line x1="220" y1="234" x2="780" y2="234" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="500" y="260" text-anchor="middle" fill="#334155" font-family="Helvetica, Arial, sans-serif" font-size="15" font-weight="600">${orgXml}  |  ${handleXml}</text>
  <text x="500" y="288" text-anchor="middle" fill="#475569" font-family="Helvetica, Arial, sans-serif" font-size="13.5">has demonstrated deterministic enterprise AI agent governance proficiency across Pre-Model PII,</text>
  <text x="500" y="308" text-anchor="middle" fill="#475569" font-family="Helvetica, Arial, sans-serif" font-size="13.5">5-Layer SQL RBAC Views, HITL TOCTOU Rollback, Polyglot SDKs, Differential Fuzzing, and Global Standards.</text>

  <!-- Score & Credential Summary Strip -->
  <rect x="64" y="328" width="276" height="40" rx="6" fill="#f0fdfa" stroke="#0f766e" stroke-width="1"/>
  <text x="202" y="353" text-anchor="middle" fill="#115e59" font-family="Courier New, monospace" font-size="13" font-weight="700">SCORE: ${scoreLabelXml}</text>

  <rect x="358" y="328" width="322" height="40" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <text x="519" y="353" text-anchor="middle" fill="#0f172a" font-family="Courier New, monospace" font-size="13" font-weight="700">ID: ${credIdXml}</text>

  <rect x="698" y="328" width="238" height="40" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <text x="817" y="346" text-anchor="middle" fill="#475569" font-family="Courier New, monospace" font-size="10.5">ISSUED: ${issueXml}</text>
  <text x="817" y="361" text-anchor="middle" fill="#475569" font-family="Courier New, monospace" font-size="10.5">VALID THRU: ${validXml}</text>

  <!-- Six-Domain Mastery Section -->
  <rect x="58" y="378" width="884" height="122" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
${barRows}

  <!-- Cryptographic Verification Footer -->
  <line x1="58" y1="518" x2="942" y2="518" stroke="#cbd5e1" stroke-width="1"/>
  <text x="64" y="540" fill="#0f172a" font-family="Helvetica, Arial, sans-serif" font-size="12" font-weight="700">NexusClaw Governance Engineering Curriculum</text>
  <text x="64" y="558" fill="#475569" font-family="Helvetica, Arial, sans-serif" font-size="11">Shanghai Luyun Internet Technology Co., Ltd.  |  https://nexusclaw.cn</text>
  <text x="64" y="575" fill="#64748b" font-family="Helvetica, Arial, sans-serif" font-size="10">Scope Notice: Validates deterministic engineering skills; not legal advice or accredited registrar status.</text>

  <!-- Right SHA-256 Digest Box -->
  <rect x="576" y="527" width="366" height="50" rx="6" fill="#0f172a"/>
  <text x="590" y="545" fill="#5eead4" font-family="Courier New, monospace" font-size="10" font-weight="700">SHA-256 CANONICAL VERIFICATION DIGEST</text>
  <text x="590" y="560" fill="#e2e8f0" font-family="Courier New, monospace" font-size="9.5">${digestShortXml}</text>
  <text x="590" y="572" fill="#94a3b8" font-family="Courier New, monospace" font-size="9.5">${digestTailXml}</text>
</svg>`;
}
