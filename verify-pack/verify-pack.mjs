/**
 * NexusClaw Flagship 30-Person Falsification Probe Landing Page — UI Controller
 * Strict CSP compliant: zero inline scripts, zero innerHTML with untrusted data, zero external deps.
 */

import {
  parseSourceParam,
  MINI_PII_SAMPLES,
  runMiniPiiComparison,
  MINI_RBAC_ROLES,
  MINI_SQL_PRESETS,
  evaluateMiniRbacQuery,
  generateTier1AssessmentBrief,
  generateTier2SandboxChecklist,
  validateProbeEntry,
  evaluateProbeVerdict,
  exportProbeCsv,
  exportProbeMarkdown
} from './verify-pack-core.mjs';

const STORAGE_KEY = 'nexusclaw_probe_ledger_v2';

function $(id) {
  return document.getElementById(id);
}

function showToast(msg) {
  let el = document.getElementById('nc-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'nc-toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(el._timer);
  el._timer = setTimeout(() => {
    el.hidden = true;
  }, 2400);
}

async function copyText(text, successLabel) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(successLabel || '已复制到剪贴板');
  } catch {
    showToast('复制失败，请手动选中文本框复制');
  }
}

function downloadFile(filename, content, mimeType = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function clearNode(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

function createBadge(text, variant = 'neutral') {
  const span = document.createElement('span');
  span.className = `badge badge-${variant}`;
  span.textContent = text;
  return span;
}

/* -------------------------------------------------------------------------- */
/* Attribution Setup                                                          */
/* -------------------------------------------------------------------------- */

const activeSource = parseSourceParam(window.location.search);

function initAttribution() {
  const badge = $('vp-src-badge');
  badge.textContent = activeSource.badgeText;
  badge.setAttribute('data-src', activeSource.code);
}

/* -------------------------------------------------------------------------- */
/* Interactive Mini-Demo Tabs                                                 */
/* -------------------------------------------------------------------------- */

function initTabs() {
  const tabPii = $('tab-btn-pii');
  const tabRbac = $('tab-btn-rbac');
  const panelPii = $('tab-panel-pii');
  const panelRbac = $('tab-panel-rbac');

  const activate = (which) => {
    const isPii = which === 'pii';
    tabPii.setAttribute('aria-selected', String(isPii));
    tabRbac.setAttribute('aria-selected', String(!isPii));
    panelPii.hidden = !isPii;
    panelRbac.hidden = isPii;
  };

  tabPii.addEventListener('click', () => activate('pii'));
  tabRbac.addEventListener('click', () => activate('rbac'));
}

/* -------------------------------------------------------------------------- */
/* Mini-Demo Tab A: PII Redaction Comparison                                  */
/* -------------------------------------------------------------------------- */

function renderPiiComparison() {
  const inputText = $('pii-input-text').value;
  const res = runMiniPiiComparison(inputText);

  $('pii-stat-naive-leak').textContent = `${res.stats.naiveLeakCount} 项`;
  $('pii-stat-naive-fp').textContent = `${res.stats.naiveFalsePositiveCount} 项`;
  $('pii-stat-gw-caught').textContent = `${res.stats.gatewayCaughtCount} / ${res.stats.totalRealPii}`;
  $('pii-stat-gw-preserved').textContent = `${res.stats.preservedBusinessCodeCount} 项`;

  $('pii-naive-output').textContent = res.naive.redactedText;
  $('pii-gw-output').textContent = res.gateway.redactedText;

  const naiveList = $('pii-naive-issues');
  clearNode(naiveList);
  for (const leak of res.naive.leaked) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.textContent = `漏检 ${leak.label}：${leak.rawValue}`;
    li.append(left, createBadge('高危出域泄露', 'danger'));
    naiveList.appendChild(li);
  }
  for (const fp of res.naive.falsePositives) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.textContent = `误杀业务编码：${fp.rawValue}`;
    li.append(left, createBadge('业务硬负误杀', 'warn'));
    naiveList.appendChild(li);
  }
  if (naiveList.children.length === 0) {
    const li = document.createElement('li');
    li.textContent = '当前输入未触发普通正则漏检或误杀。';
    naiveList.appendChild(li);
  }

  const gwList = $('pii-gw-vault');
  clearNode(gwList);
  for (const item of res.gateway.vault) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.className = 'mono';
    left.textContent = `${item.token} ← ${item.original} (${item.label})`;
    li.append(left, createBadge('已入 Vault 令牌化', 'ok'));
    gwList.appendChild(li);
  }
  for (const kept of res.gateway.preservedBusinessCodes) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.textContent = `完整保留：${kept.value}（${kept.reason}）`;
    li.append(left, createBadge('零误杀放行', 'neutral'));
    gwList.appendChild(li);
  }
}

function initPiiDemo() {
  const select = $('pii-sample-select');
  clearNode(select);
  for (const sample of MINI_PII_SAMPLES) {
    const opt = document.createElement('option');
    opt.value = sample.id;
    opt.textContent = sample.label;
    select.appendChild(opt);
  }
  $('pii-input-text').value = MINI_PII_SAMPLES[0].text;

  select.addEventListener('change', () => {
    const found = MINI_PII_SAMPLES.find((s) => s.id === select.value);
    if (found) {
      $('pii-input-text').value = found.text;
      renderPiiComparison();
    }
  });
  $('pii-run-btn').addEventListener('click', renderPiiComparison);
  $('pii-input-text').addEventListener('input', renderPiiComparison);
  renderPiiComparison();
}

/* -------------------------------------------------------------------------- */
/* Mini-Demo Tab B: Multi-Region Warehouse SQL RBAC                           */
/* -------------------------------------------------------------------------- */

let activeTargetRegion = MINI_SQL_PRESETS[0].targetRegion;

function renderRbacDemo() {
  const roleId = $('rbac-role-select').value;
  const sqlText = $('rbac-sql-input').value;
  const result = evaluateMiniRbacQuery({
    roleId,
    targetRegion: activeTargetRegion,
    sqlText
  });

  const banner = $('rbac-decision-banner');
  banner.className =
    result.decision === 'BLOCK'
      ? 'status-banner status-danger'
      : result.prunedColumns.length > 0
        ? 'status-banner status-warn'
        : 'status-banner status-ok';
  banner.textContent = `${result.decision === 'BLOCK' ? '已拦截 [BLOCK]' : '受控放行 [ALLOW]'} · ${result.reason}`;

  const traceEl = $('rbac-layer-trace');
  clearNode(traceEl);
  for (const step of result.layerTrace) {
    const li = document.createElement('li');
    li.className = 'trace-item';
    const left = document.createElement('span');
    left.textContent = `${step.layer}：${step.detail}`;
    const variant =
      step.status === 'BLOCK' ? 'danger' : step.status === 'PRUNED' ? 'warn' : 'ok';
    li.append(left, createBadge(step.status, variant));
    traceEl.appendChild(li);
  }

  $('rbac-rewritten-sql').textContent = result.rewrittenSql;

  const tbody = $('rbac-rows-tbody');
  clearNode(tbody);
  if (result.visibleRows.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 8;
    td.textContent = `返回 0 行（全部 ${result.hiddenRowCount} 条数仓记录已被门禁拦截隔离）。`;
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  for (const row of result.visibleRows) {
    const tr = document.createElement('tr');
    const cells = [
      row.order_id,
      row.region_label,
      row.hospital_alias,
      row.device_line,
      String(row.revenue_wan),
      row.yoy_growth_pct,
      row.gross_margin_rate,
      row.commercial_signal
    ];
    cells.forEach((val, idx) => {
      const td = document.createElement('td');
      if (idx === 0 || idx === 4 || idx === 5) td.className = 'mono num';
      td.textContent = val;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  }
}

function initRbacDemo() {
  const roleSelect = $('rbac-role-select');
  clearNode(roleSelect);
  for (const role of Object.values(MINI_RBAC_ROLES)) {
    const opt = document.createElement('option');
    opt.value = role.id;
    opt.textContent = `${role.name} — ${role.description}`;
    roleSelect.appendChild(opt);
  }

  const presetWrap = $('rbac-preset-buttons');
  clearNode(presetWrap);
  MINI_SQL_PRESETS.forEach((preset, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = idx === 0 ? 'btn btn-sm btn-active' : 'btn btn-sm';
    btn.textContent = preset.label;
    btn.addEventListener('click', () => {
      for (const sibling of presetWrap.querySelectorAll('button')) {
        sibling.classList.remove('btn-active');
      }
      btn.classList.add('btn-active');
      activeTargetRegion = preset.targetRegion;
      $('rbac-sql-input').value = preset.sql;
      renderRbacDemo();
    });
    presetWrap.appendChild(btn);
  });

  $('rbac-sql-input').value = MINI_SQL_PRESETS[0].sql;
  roleSelect.addEventListener('change', renderRbacDemo);
  $('rbac-run-btn').addEventListener('click', renderRbacDemo);
  renderRbacDemo();
}

/* -------------------------------------------------------------------------- */
/* Two-Tier CTA Generators                                                    */
/* -------------------------------------------------------------------------- */

function initCtaGenerators() {
  const buildTier1 = () => {
    const md = generateTier1AssessmentBrief({
      src: activeSource.code,
      role: $('t1-role').value,
      industry: $('t1-industry').value,
      blockerCategory: $('t1-blocker').value,
      currentStack: $('t1-stack').value,
      painDetail: $('t1-pain').value,
      contact: $('t1-contact').value
    });
    $('t1-output-pre').textContent = md;
    return md;
  };

  $('t1-generate-btn').addEventListener('click', () => {
    buildTier1();
    showToast('已更新脱敏评估工单');
  });
  $('t1-copy-btn').addEventListener('click', () =>
    copyText(buildTier1(), '脱敏评估工单 Markdown 已复制')
  );
  $('t1-download-btn').addEventListener('click', () =>
    downloadFile(`nexusclaw-assessment-${activeSource.code}.md`, buildTier1())
  );
  buildTier1();

  const buildTier2 = () => {
    const targets = [];
    if ($('t2-sys-dw').checked) targets.push('阿里云数仓 / BI');
    if ($('t2-sys-im').checked) targets.push('企业微信 / 钉钉 / 飞书');
    if ($('t2-sys-crm').checked) targets.push('CRM / 导购系统');
    if ($('t2-sys-erp').checked) targets.push('ERP / 售后工单');

    const md = generateTier2SandboxChecklist({
      src: activeSource.code,
      preferredSlot: $('t2-slot').value,
      systemTargets: targets,
      dataSensitivity: $('t2-sensitivity').value,
      participantRoles: $('t2-participants').value,
      notes: $('t2-notes').value
    });
    $('t2-output-pre').textContent = md;
    return md;
  };

  $('t2-generate-btn').addEventListener('click', () => {
    buildTier2();
    showToast('已更新 20 分钟实测清单');
  });
  $('t2-copy-btn').addEventListener('click', () =>
    copyText(buildTier2(), '20 分钟实测清单 Markdown 已复制')
  );
  $('t2-download-btn').addEventListener('click', () =>
    downloadFile(`nexusclaw-sandbox-20m-${activeSource.code}.md`, buildTier2())
  );
  buildTier2();
}

/* -------------------------------------------------------------------------- */
/* Founder Mode: 30-Person Falsification Probe Ledger                         */
/* -------------------------------------------------------------------------- */

function loadLedger() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLedger(entries) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota / private-mode errors gracefully
  }
}

let ledgerEntries = loadLedger();

function renderProbeLedger() {
  const verdict = evaluateProbeVerdict(ledgerEntries);
  $('probe-kpi-total').textContent = `${verdict.total} / 30`;
  $('probe-kpi-qualified').textContent = `${verdict.qualifiedCount} / 30`;
  $('probe-kpi-dm').textContent = `${verdict.decisionMakerQualifiedCount} / 2`;

  const banner = $('probe-verdict-banner');
  banner.className = `status-banner status-${verdict.verdictTone}`;
  const progressTag = verdict.sampleComplete
    ? '样本已满 30 人 · 正式裁决'
    : `进行中 (${verdict.total}/30，尚差 ${verdict.remaining} 人)`;
  banner.textContent = `[${progressTag}] ${verdict.verdictTitle} — ${verdict.verdictAction}`;

  const tbody = $('probe-ledger-tbody');
  clearNode(tbody);
  if (ledgerEntries.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 9;
    td.textContent = '暂无登记记录。可在上方添加真实触达反馈，或点击「填入 6 条演示记录」预览裁决效果。';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  ledgerEntries.forEach((entry, idx) => {
    const tr = document.createElement('tr');
    const cols = [
      String(idx + 1).padStart(2, '0'),
      entry.date,
      entry.srcChannel,
      entry.srcTag || 'direct',
      entry.roleLabel,
      entry.isDecisionMaker ? '是' : '否',
      String(entry.reactionLevel),
      entry.verbatimBlocker || '—'
    ];
    cols.forEach((val, cIdx) => {
      const td = document.createElement('td');
      if (cIdx === 0 || cIdx === 1 || cIdx === 3 || cIdx === 6) td.className = 'mono num';
      td.textContent = val;
      tr.appendChild(td);
    });

    const actionTd = document.createElement('td');
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-sm';
    delBtn.textContent = '删除';
    delBtn.addEventListener('click', () => {
      ledgerEntries = ledgerEntries.filter((_, i) => i !== idx);
      saveLedger(ledgerEntries);
      renderProbeLedger();
    });
    actionTd.appendChild(delBtn);
    tr.appendChild(actionTd);
    tbody.appendChild(tr);
  });
}

function initFounderLedger() {
  $('probe-add-btn').addEventListener('click', () => {
    const entry = validateProbeEntry({
      date: $('probe-date').value,
      srcChannel: $('probe-channel').value,
      roleLabel: $('probe-role').value || '技术负责人',
      isDecisionMaker: $('probe-decision-maker').checked,
      reactionLevel: Number($('probe-level').value),
      verbatimBlocker: $('probe-blocker').value
    });
    ledgerEntries.push(entry);
    saveLedger(ledgerEntries);
    $('probe-blocker').value = '';
    renderProbeLedger();
    showToast(`已记入第 ${ledgerEntries.length} 条探针反馈`);
  });

  $('probe-seed-btn').addEventListener('click', () => {
    const demoSeed = [
      { date: '2026-12-29', srcChannel: 'A', roleLabel: '制造企业数仓架构师', isDecisionMaker: true, reactionLevel: 3, verbatimBlocker: '华东和华南销售共用阿里云数仓，想约 20 分钟测跨区 SQL 拦截' },
      { date: '2026-12-29', srcChannel: 'A', roleLabel: '后端研发工程师', isDecisionMaker: false, reactionLevel: 2, verbatimBlocker: '用正则脱敏老把 BOM 料号干掉，想拿 PII 工具回去跑样本' },
      { date: '2026-12-29', srcChannel: 'B', roleLabel: '连锁家居 IT 总监', isDecisionMaker: true, reactionLevel: 3, verbatimBlocker: '导购聊完不归档、换设计师就断档，问私有部署和沙箱排期' },
      { date: '2026-12-29', srcChannel: 'B', roleLabel: '个人开发者', isDecisionMaker: false, reactionLevel: 1, verbatimBlocker: '只做内部 FAQ，用 Dify 就够了，赞赏把适用边界写清楚' },
      { date: '2026-12-29', srcChannel: 'C', roleLabel: '医疗器械商业分析经理', isDecisionMaker: false, reactionLevel: 2, verbatimBlocker: '一线销售看不懂 BI 报表，甩了一个脱敏指标表求验证' },
      { date: '2026-12-29', srcChannel: 'C', roleLabel: '通用 SaaS 产品经理', isDecisionMaker: false, reactionLevel: 0, verbatimBlocker: '目前暂无 Agent 写回和数仓隔离需求' }
    ].map(validateProbeEntry);
    ledgerEntries = demoSeed;
    saveLedger(ledgerEntries);
    renderProbeLedger();
    showToast('已填入 6 条演示记录');
  });

  $('probe-clear-btn').addEventListener('click', () => {
    ledgerEntries = [];
    saveLedger(ledgerEntries);
    renderProbeLedger();
    showToast('已清空本地台账');
  });

  $('probe-export-csv-btn').addEventListener('click', () => {
    const csv = exportProbeCsv(ledgerEntries);
    downloadFile(`nexusclaw-30-probe-ledger-${activeSource.code}.csv`, csv, 'text/csv;charset=utf-8');
    showToast('已导出探针 CSV');
  });

  $('probe-export-md-btn').addEventListener('click', () => {
    const md = exportProbeMarkdown(ledgerEntries);
    downloadFile(`nexusclaw-30-probe-ledger-${activeSource.code}.md`, md);
    showToast('已导出探针 Markdown');
  });

  renderProbeLedger();
}

/* -------------------------------------------------------------------------- */
/* Bootstrap                                                                  */
/* -------------------------------------------------------------------------- */

initAttribution();
initTabs();
initPiiDemo();
initRbacDemo();
initCtaGenerators();
initFounderLedger();
