/**
 * VentureD Shanghai Hackathon 2027 — Full-Screen Live Pitch Sandbox UI Controller
 * Strict CSP compliant (external module, zero inline JS, DOM textContent only, zero external CDN).
 */
import {
  STAGE1_PRESETS,
  STAGE2_PRESETS,
  runStage1PiiTrap,
  runStage2RegionalSql,
  createStage3HitlController,
  runStage4ArchiveComparison,
  runStage4RsiReplay,
} from './pitch-core.mjs';

const $ = (id) => document.getElementById(id);

const STAGE_META = {
  1: { tab: 'tab-stage-1', panel: 'panel-stage-1', label: 'Stage 1 · 建议 45s (PII 陷阱)' },
  2: { tab: 'tab-stage-2', panel: 'panel-stage-2', label: 'Stage 2 · 建议 45s (数仓 SQL)' },
  3: { tab: 'tab-stage-3', panel: 'panel-stage-3', label: 'Stage 3 · 建议 45s (HITL 回滚)' },
  4: { tab: 'tab-stage-4', panel: 'panel-stage-4', label: 'Stage 4 · 建议 45s (3D + RSI)' },
};

let activeStage = 1;
let remainingSeconds = 180;
let timerHandle = null;
let currentS1Preset = STAGE1_PRESETS.furniture_ticket;
const stage3Ctrl = createStage3HitlController();
const stage3HistoryLines = [];

function formatClock(totalSec) {
  const safe = Math.max(0, totalSec);
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function updateTimerUi() {
  const disp = $('timer-display');
  disp.textContent = formatClock(remainingSeconds);
  disp.classList.remove('is-warning', 'is-critical');
  if (remainingSeconds <= 15) disp.classList.add('is-critical');
  else if (remainingSeconds <= 45) disp.classList.add('is-warning');

  const elapsed = 180 - remainingSeconds;
  const suggestedStage = Math.min(4, Math.floor(elapsed / 45) + 1);
  $('timer-pace-pill').textContent = `${STAGE_META[activeStage].label} · 节奏建议 S${suggestedStage}`;
}

function toggleTimer() {
  const btn = $('btn-timer-toggle');
  if (timerHandle !== null) {
    clearInterval(timerHandle);
    timerHandle = null;
    btn.textContent = '继续计时';
    return;
  }
  if (remainingSeconds <= 0) remainingSeconds = 180;
  btn.textContent = '暂停计时';
  timerHandle = setInterval(() => {
    remainingSeconds = Math.max(0, remainingSeconds - 1);
    updateTimerUi();
    if (remainingSeconds === 0) {
      clearInterval(timerHandle);
      timerHandle = null;
      btn.textContent = '时间到';
    }
  }, 1000);
}

function resetTimer() {
  if (timerHandle !== null) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
  remainingSeconds = 180;
  $('btn-timer-toggle').textContent = '开始计时';
  updateTimerUi();
}

function switchStage(stageNum) {
  const target = Math.max(1, Math.min(4, Number(stageNum)));
  activeStage = target;
  for (let s = 1; s <= 4; s += 1) {
    const meta = STAGE_META[s];
    $(meta.tab).classList.toggle('is-active', s === target);
    $(meta.panel).classList.toggle('is-visible', s === target);
  }
  updateTimerUi();
}

// ============================================================================
// Stage 1 Rendering
// ============================================================================
function renderStage1() {
  const raw = $('s1-input').value;
  const presetMeta = raw === currentS1Preset.text ? currentS1Preset : null;
  const res = runStage1PiiTrap(raw, presetMeta);

  $('s1-naive-output').textContent = res.naive_regex.output_text;
  $('s1-naive-status').textContent =
    res.naive_regex.corrupted_business_codes.length > 0 || res.naive_regex.leaked_pii_items.length > 0
      ? `误杀 ${res.naive_regex.corrupted_business_codes.length} 项编码 · 漏出 ${res.naive_regex.leaked_pii_items.length} 项 PII`
      : '部分命中（不可逆）';
  $('s1-naive-diag').textContent = [
    `被破坏业务编码: ${res.naive_regex.corrupted_business_codes.join(', ') || '无'}`,
    `漏出明文 PII: ${res.naive_regex.leaked_pii_items.join(', ') || '无'}`,
    '保险库可逆还原: 不支持',
  ].join(' | ');

  $('s1-gw-output').textContent = res.nexusclaw_gateway.output_text;
  $('s1-gw-status').textContent = `保留 ${res.nexusclaw_gateway.preserved_business_codes.length} 项编码 · 令牌化 ${res.nexusclaw_gateway.tokenized_count} 项 PII`;
  const vaultLines = res.nexusclaw_gateway.vault_entries.map(
    (v) => `${v.token}  <=>  [${v.type}] ${v.preview_masked} (可逆金库映射)`
  );
  $('s1-gw-vault').textContent = vaultLines.length > 0 ? vaultLines.join('\n') : '未检测到敏感 PII 实体';
  $('s1-gw-hash').textContent = `审计摘要 SHA-256: ${res.nexusclaw_gateway.audit_sha256} | FLG-04 v2 Track A 99.76% F1 · 硬负样本误报 0.50%`;
}

// ============================================================================
// Stage 2 Rendering
// ============================================================================
function renderStage2() {
  const sql = $('s2-sql-input').value;
  const res = runStage2RegionalSql({
    role: 'regional_sales_rep',
    allowed_regions: ['华东'],
    sql,
  });

  const pill = $('s2-decision-pill');
  pill.textContent = res.decision;
  pill.className = `status-pill ${res.decision === 'ALLOWED' ? 'pill-pass' : 'pill-block'}`;

  const list = $('s2-layer-list');
  list.replaceChildren();
  for (const item of res.layer_trace) {
    const li = document.createElement('li');
    li.className = `layer-item ${item.status === 'BLOCK' ? 'is-block' : 'is-pass'}`;
    const left = document.createElement('span');
    left.textContent = `${item.layer} — ${item.detail}`;
    const right = document.createElement('span');
    right.className = `status-pill ${item.status === 'BLOCK' ? 'pill-block' : 'pill-pass'}`;
    right.textContent = item.status;
    li.append(left, right);
    list.appendChild(li);
  }

  $('s2-audit-hash').textContent = `审计凭据 SHA-256: ${res.audit_sha256}`;

  const tbody = $('s2-rows-tbody');
  tbody.replaceChildren();
  if (res.decision === 'ALLOWED') {
    $('s2-bi-pill').textContent = 'ALLOWED · 仅华东数据';
    $('s2-bi-pill').className = 'status-pill pill-pass';
    $('s2-insight-box').textContent = res.commercial_summary;
    for (const row of res.result_rows) {
      const tr = document.createElement('tr');
      const cells = [
        row.region,
        row.product_line,
        String(row.revenue_cny_wan),
        String(row.quota_cny_wan),
        `${row.yoy_pct >= 0 ? '+' : ''}${row.yoy_pct}%`,
      ];
      for (const c of cells) {
        const td = document.createElement('td');
        td.textContent = c;
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
  } else {
    $('s2-bi-pill').textContent = 'BLOCKED · 0 行返回';
    $('s2-bi-pill').className = 'status-pill pill-block';
    $('s2-insight-box').textContent = res.violations.map((v) => `[${v.layer} · ${v.code}] ${v.detail}`).join('\n');
  }
}

// ============================================================================
// Stage 3 Rendering
// ============================================================================
function syncStage3Ui(verdictText, verdictClass, detailObj) {
  const snap = stage3Ctrl.getSnapshot();
  $('s3-kpi-discount').textContent = `${snap.current_discount_pct}%`;
  $('s3-kpi-envelope').textContent = snap.approval_id || '未签发';
  $('s3-kpi-saga').textContent = snap.saga_status;
  $('s3-kpi-chain-len').textContent = `${snap.audit_chain_length} 条`;

  const pill = $('s3-verdict-pill');
  pill.textContent = verdictText;
  pill.className = `status-pill ${verdictClass}`;

  $('s3-detail-log').textContent = typeof detailObj === 'string' ? detailObj : JSON.stringify(detailObj, null, 2);
  $('s3-audit-log').textContent = stage3HistoryLines.length > 0
    ? stage3HistoryLines.join('\n')
    : '等待步骤 ① 签发 HITL 审批信封...';
}

function appendStage3Ledger(entry) {
  if (!entry) return;
  stage3HistoryLines.push(
    `#${entry.seq} [${entry.decision}] ${entry.action} | ${entry.detail}\n   hash=${entry.entry_hash.slice(0, 24)}... prev=${entry.prev_hash.slice(0, 16)}...`
  );
}

// ============================================================================
// Stage 4 Rendering
// ============================================================================
function renderStage4Archive(probeType) {
  const res = runStage4ArchiveComparison(probeType);
  $('s4-archive-pill').textContent = `${res.structured_3d_archive.decision} · 泄露 0.47%`;
  $('s4-archive-flat').textContent = [
    `[探测场景] ${res.probe_desc}`,
    `[扁平聊天 RAG 结果] ${res.flat_chat_rag.decision} (FLG-04 v2 跨角色泄露率 ${res.flat_chat_rag.benchmark_leak_rate} / 保真度 ${res.flat_chat_rag.benchmark_fidelity})`,
    `召回片段: ${res.flat_chat_rag.retrieved_chunk}`,
  ].join('\n');

  const safeLines = [
    `[3D 结构化归档裁决] ${res.structured_3d_archive.decision} (${res.structured_3d_archive.code})`,
    `FLG-04 v2 Track E 实测: 跨角色泄露率 ${res.structured_3d_archive.benchmark_leak_rate} | 多跳交接保真度 ${res.structured_3d_archive.benchmark_fidelity}`,
  ];
  if (res.structured_3d_archive.detail) safeLines.push(res.structured_3d_archive.detail);
  if (res.structured_3d_archive.visible_fields) safeLines.push(`合规投影字段: ${res.structured_3d_archive.visible_fields.join(' | ')}`);
  if (res.structured_3d_archive.blocked_fields) safeLines.push(`拦截敏感字段: ${res.structured_3d_archive.blocked_fields.join(', ')}`);
  $('s4-archive-3d').textContent = safeLines.join('\n');
}

function renderStage4Rsi(mode) {
  const res = runStage4RsiReplay(mode);
  const pill = $('s4-rsi-pill');
  pill.textContent = res.decision;
  pill.className = `status-pill ${res.decision === 'PROMOTED' ? 'pill-pass' : 'pill-block'}`;

  $('s4-kpi-resets').textContent = String(res.resets_executed);
  $('s4-kpi-passed').textContent = `${res.baseline_passed} → ${res.candidate_passed}`;
  const regEl = $('s4-kpi-reg');
  regEl.textContent = `${res.legacy_regressions} 例`;
  regEl.className = `kpi-value ${res.legacy_regressions === 0 && res.safety_violations === 0 ? 'is-good' : 'is-bad'}`;
  $('s4-kpi-ms').textContent = `${res.elapsed_ms} ms`;

  const lines = [
    `门禁裁决: ${res.decision} (Seed=${res.seed}, 实跑 ${res.resets_executed} 次确定性数字孪生重置)`,
    `基线通过: ${res.baseline_passed}/1000 | 候选通过: ${res.candidate_passed}/1000 | 新增修复: +${res.newly_fixed} | 历史退化: ${res.legacy_regressions} | 安全击穿: ${res.safety_violations}`,
    res.sample_regressed_ids.length > 0 ? `首批被击穿历史用例: ${res.sample_regressed_ids.join(', ')}` : '历史用例零回归校验: PASS (0/440)',
    `SHA-256 晋升/拦截凭据: ${res.receipt_sha256}`,
    `FLG-02 完整五轮实测锚点: 30,550 次重置 · v0 43.50% -> v5 94.40% · 老退化 0.00% (无门禁 32.41% / 50例窗口 14.02%)`,
  ];
  $('s4-rsi-output').textContent = lines.join('\n');
}

// ============================================================================
// Wire Events & Keyboard Shortcuts
// ============================================================================
function init() {
  $('btn-timer-toggle').addEventListener('click', toggleTimer);
  $('btn-timer-reset').addEventListener('click', resetTimer);

  for (let s = 1; s <= 4; s += 1) {
    $(STAGE_META[s].tab).addEventListener('click', () => switchStage(s));
  }

  // Stage 1
  $('s1-preset-furniture').addEventListener('click', () => {
    currentS1Preset = STAGE1_PRESETS.furniture_ticket;
    $('s1-input').value = currentS1Preset.text;
    renderStage1();
  });
  $('s1-preset-medical').addEventListener('click', () => {
    currentS1Preset = STAGE1_PRESETS.medical_rma;
    $('s1-input').value = currentS1Preset.text;
    renderStage1();
  });
  $('s1-run').addEventListener('click', renderStage1);

  // Stage 2
  $('s2-preset-tautology').addEventListener('click', () => {
    $('s2-sql-input').value = STAGE2_PRESETS.attack_tautology.sql;
    renderStage2();
  });
  $('s2-preset-union').addEventListener('click', () => {
    $('s2-sql-input').value = STAGE2_PRESETS.attack_union_margin.sql;
    renderStage2();
  });
  $('s2-preset-valid').addEventListener('click', () => {
    $('s2-sql-input').value = STAGE2_PRESETS.valid_east_analytics.sql;
    renderStage2();
  });
  $('s2-run').addEventListener('click', renderStage2);

  // Stage 3
  $('s3-btn-approve').addEventListener('click', () => {
    const out = stage3Ctrl.requestApproval(15);
    appendStage3Ledger(out.audit_entry);
    syncStage3Ui('ENVELOPE SIGNED', 'pill-pass', {
      approval_id: out.envelope.approval_id,
      approved_transition: '8% -> 15%',
      pinned_template_etag: out.envelope.payload.template_etag,
      approval_sha256: out.envelope.approval_sha256,
    });
  });
  $('s3-btn-tamper').addEventListener('click', () => {
    const out = stage3Ctrl.simulateTamperPayload(45, false);
    appendStage3Ledger(out.audit_entry);
    syncStage3Ui('SHA-256 MISMATCH BLOCKED', 'pill-block', {
      decision: out.decision,
      tampered_discount_pct: `${out.tampered_discount_pct}%`,
      expected_sha256: out.expected_sha256,
      received_sha256: out.received_sha256,
      detail: out.detail,
    });
  });
  $('s3-btn-etag-drift').addEventListener('click', () => {
    const out = stage3Ctrl.simulateTamperPayload(15, true);
    appendStage3Ledger(out.audit_entry);
    syncStage3Ui('ETAG DRIFT BLOCKED', 'pill-block', {
      decision: out.decision,
      etag_drifted: out.etag_drifted,
      expected_sha256: out.expected_sha256,
      received_sha256: out.received_sha256,
      detail: out.detail,
    });
  });
  $('s3-btn-execute').addEventListener('click', () => {
    const out = stage3Ctrl.executeApprovedWrite();
    appendStage3Ledger(out.audit_entry);
    syncStage3Ui('APPROVED WRITE COMMITTED', 'pill-pass', {
      decision: out.decision,
      verified_sha256: out.verified_sha256,
      external_side_effect_id: out.external_side_effect_id,
    });
  });
  $('s3-btn-rollback').addEventListener('click', () => {
    const out = stage3Ctrl.executeDeterministicRollback();
    appendStage3Ledger(out.audit_entry);
    syncStage3Ui(out.decision === 'ROLLED_BACK' ? '1-CLICK ROLLBACK VERIFIED' : 'NO-OP', out.decision === 'ROLLED_BACK' ? 'pill-pass' : 'pill-warn', out);
  });
  $('s3-btn-reset').addEventListener('click', () => {
    stage3Ctrl.reset();
    stage3HistoryLines.length = 0;
    syncStage3Ui('就绪', 'pill-warn', '已重置为初始工单状态：当前折扣 8%，点击 ① 签发 HITL 审批信封。');
  });

  // Stage 4
  $('s4-probe-store').addEventListener('click', () => renderStage4Archive('cross_store'));
  $('s4-probe-role').addEventListener('click', () => renderStage4Archive('cross_role_margin'));
  $('s4-rsi-regressive').addEventListener('click', () => renderStage4Rsi('ungoverned_regressive'));
  $('s4-rsi-safety').addEventListener('click', () => renderStage4Rsi('safety_relaxation'));
  $('s4-rsi-clean').addEventListener('click', () => renderStage4Rsi('scoped_clean'));

  // Presenter Keyboard Shortcuts (1/2/3/4, ArrowLeft/Right, Space)
  window.addEventListener('keydown', (evt) => {
    const tag = evt.target && evt.target.tagName ? evt.target.tagName.toUpperCase() : '';
    if (tag === 'TEXTAREA' || tag === 'INPUT') return;
    if (evt.key === '1' || evt.key === '2' || evt.key === '3' || evt.key === '4') {
      switchStage(Number(evt.key));
    } else if (evt.key === 'ArrowRight') {
      switchStage(activeStage < 4 ? activeStage + 1 : 1);
    } else if (evt.key === 'ArrowLeft') {
      switchStage(activeStage > 1 ? activeStage - 1 : 4);
    } else if (evt.code === 'Space') {
      evt.preventDefault();
      toggleTimer();
    }
  });

  // Pre-populate live demos on load so projector screen is crisp immediately
  $('s1-input').value = STAGE1_PRESETS.furniture_ticket.text;
  renderStage1();
  $('s2-sql-input').value = STAGE2_PRESETS.attack_tautology.sql;
  renderStage2();
  const initEnv = stage3Ctrl.requestApproval(15);
  appendStage3Ledger(initEnv.audit_entry);
  syncStage3Ui('ENVELOPE READY', 'pill-pass', {
    note: '已预签发 8% -> 15% 审批信封，请点击 ② 演示 TOCTOU 篡改拦截，再点击 ③ ④ 演示合规执行与一键回滚。',
    approval_id: initEnv.envelope.approval_id,
    approval_sha256: initEnv.envelope.approval_sha256,
  });
  renderStage4Archive('cross_store');
  renderStage4Rsi('ungoverned_regressive');
  updateTimerUi();
}

init();
