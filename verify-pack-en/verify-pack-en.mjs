/**
 * NexusClaw Pure-English Overseas Conversion Landing Page — Browser UI Controller
 * 100% pure English, zero external dependencies, strict-CSP safe (zero inline styles).
 */
import {
  parseEnSourceParam,
  EN_PII_SAMPLES,
  runEnPiiComparison,
  EN_RBAC_ROLES,
  EN_SQL_PRESETS,
  evaluateEnRbacQuery,
  generateEnTier1Brief,
  generateEnTier2Checklist
} from './verify-pack-en-core.mjs';

const $ = (id) => document.getElementById(id);

const sourceInfo = parseEnSourceParam(typeof window !== 'undefined' ? window.location.search : '');

const state = {
  activeTab: 'pii',
  selectedRole: 'us_east_rep',
  selectedTargetRegion: 'US-EAST',
  selectedPresetId: 'scalar-tautology-attack'
};

function showToast(msg) {
  const existing = document.getElementById('nc-toast');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.id = 'nc-toast';
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => {
    if (el.parentNode) el.remove();
  }, 2400);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label}`);
  } catch {
    showToast(`Clipboard blocked; please select and copy ${label}`);
  }
}

function downloadMarkdown(content, filename) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Downloaded ${filename}`);
}

function initSourceBadge() {
  $('en-src-badge').textContent = sourceInfo.badgeText;
}

/* -------------------------------------------------------------------------- */
/* Tab Switcher                                                               */
/* -------------------------------------------------------------------------- */
function switchDemoTab(tabKey) {
  state.activeTab = tabKey;
  const piiActive = tabKey === 'pii';
  $('en-tab-btn-pii').setAttribute('aria-selected', String(piiActive));
  $('en-tab-btn-rbac').setAttribute('aria-selected', String(!piiActive));
  $('en-tab-panel-pii').hidden = !piiActive;
  $('en-tab-panel-rbac').hidden = piiActive;
}

/* -------------------------------------------------------------------------- */
/* Tab A: Live English PII Comparison                                         */
/* -------------------------------------------------------------------------- */
function renderPiiDemo() {
  const res = runEnPiiComparison($('en-pii-input').value);
  $('en-stat-naive-leak').textContent = String(res.stats.naiveLeakCount);
  $('en-stat-naive-fp').textContent = String(res.stats.naiveFalsePositiveCount);
  $('en-stat-gw-caught').textContent = String(res.stats.gatewayCaughtCount);
  $('en-stat-gw-preserved').textContent = String(res.stats.preservedBusinessCodeCount);

  $('en-pii-naive-out').textContent = res.naive.redactedText;
  $('en-pii-gw-out').textContent = res.gateway.redactedText;

  const naiveList = $('en-pii-naive-issues');
  naiveList.replaceChildren();
  for (const leak of res.naive.leaked) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.textContent = `LEAKED ${leak.label}: ${leak.rawValue}`;
    const right = document.createElement('span');
    right.className = 'badge badge-danger';
    right.textContent = 'Missed by Regex';
    li.append(left, right);
    naiveList.appendChild(li);
  }
  for (const fp of res.naive.falsePositives) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.textContent = `CORRUPTED Business Code: ${fp.rawValue}`;
    const right = document.createElement('span');
    right.className = 'badge badge-warn';
    right.textContent = 'False Positive';
    li.append(left, right);
    naiveList.appendChild(li);
  }
  if (naiveList.children.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No leaks or false positives on current snippet.';
    naiveList.appendChild(li);
  }

  const gwList = $('en-pii-gw-vault');
  gwList.replaceChildren();
  for (const item of res.gateway.vault) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.className = 'mono';
    left.textContent = `${item.token} <- ${item.original}`;
    const right = document.createElement('span');
    right.className = 'badge badge-ok';
    right.textContent = item.label;
    li.append(left, right);
    gwList.appendChild(li);
  }
  for (const kept of res.gateway.preservedBusinessCodes) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.textContent = `PRESERVED ${kept.value}`;
    const right = document.createElement('span');
    right.className = 'badge badge-teal';
    right.textContent = 'Business Code Intact';
    li.append(left, right);
    gwList.appendChild(li);
  }
}

function initPiiDemo() {
  const select = $('en-pii-sample-select');
  select.replaceChildren();
  for (const sample of EN_PII_SAMPLES) {
    const opt = document.createElement('option');
    opt.value = sample.id;
    opt.textContent = sample.label;
    select.appendChild(opt);
  }
  $('en-pii-input').value = EN_PII_SAMPLES[0].text;
  select.addEventListener('change', () => {
    const chosen = EN_PII_SAMPLES.find((s) => s.id === select.value) || EN_PII_SAMPLES[0];
    $('en-pii-input').value = chosen.text;
    renderPiiDemo();
  });
  $('en-pii-run-btn').addEventListener('click', renderPiiDemo);
  renderPiiDemo();
}

/* -------------------------------------------------------------------------- */
/* Tab B: Live US-EAST vs EU-WEST SQL RBAC & Scalar Tautology Demo            */
/* -------------------------------------------------------------------------- */
function renderRbacDemo() {
  const result = evaluateEnRbacQuery({
    roleId: state.selectedRole,
    targetRegion: state.selectedTargetRegion,
    sqlText: $('en-rbac-sql-input').value
  });

  const banner = $('en-rbac-decision-banner');
  banner.className =
    result.decision === 'BLOCK'
      ? 'status-banner status-danger'
      : result.prunedColumns.length > 0
        ? 'status-banner status-warn'
        : 'status-banner status-ok';
  banner.textContent = `${result.decision}: ${result.reason}`;

  const traceUl = $('en-rbac-layer-trace');
  traceUl.replaceChildren();
  for (const step of result.layerTrace) {
    const li = document.createElement('li');
    li.className = 'trace-item';
    const left = document.createElement('span');
    left.textContent = `${step.layer}: ${step.detail}`;
    const badge = document.createElement('span');
    badge.className =
      step.status === 'BLOCK'
        ? 'badge badge-danger'
        : step.status === 'PRUNED'
          ? 'badge badge-warn'
          : 'badge badge-ok';
    badge.textContent = step.status;
    li.append(left, badge);
    traceUl.appendChild(li);
  }

  $('en-rbac-rewritten-sql').textContent = result.rewrittenSql;

  const tbody = $('en-rbac-rows-tbody');
  tbody.replaceChildren();
  if (result.visibleRows.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 7;
    td.textContent = `0 rows returned (${result.hiddenRowCount} rows protected by deterministic gateway & scoped views).`;
    tr.appendChild(td);
    tbody.appendChild(tr);
  } else {
    for (const row of result.visibleRows) {
      const tr = document.createElement('tr');
      const cells = [
        row.order_id,
        row.region_code,
        row.account_alias,
        row.product_line,
        `$${row.revenue_usd.toLocaleString('en-US')}`,
        row.gross_margin_pct,
        row.distributor_rebate_cost
      ];
      for (const c of cells) {
        const td = document.createElement('td');
        td.textContent = c;
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
  }
}

function initRbacDemo() {
  const roleSelect = $('en-rbac-role-select');
  roleSelect.replaceChildren();
  for (const role of Object.values(EN_RBAC_ROLES)) {
    const opt = document.createElement('option');
    opt.value = role.id;
    opt.textContent = `${role.name} - ${role.description}`;
    roleSelect.appendChild(opt);
  }
  roleSelect.value = state.selectedRole;
  roleSelect.addEventListener('change', () => {
    state.selectedRole = roleSelect.value;
    renderRbacDemo();
  });

  const presetWrap = $('en-rbac-preset-buttons');
  const renderPresetBtns = () => {
    presetWrap.replaceChildren();
    for (const preset of EN_SQL_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = preset.id === state.selectedPresetId ? 'btn btn-sm btn-active' : 'btn btn-sm';
      btn.textContent = preset.label;
      btn.addEventListener('click', () => {
        state.selectedPresetId = preset.id;
        state.selectedTargetRegion = preset.targetRegion;
        $('en-rbac-sql-input').value = preset.sql;
        renderPresetBtns();
        renderRbacDemo();
      });
      presetWrap.appendChild(btn);
    }
  };

  const initialPreset =
    EN_SQL_PRESETS.find((p) => p.id === state.selectedPresetId) || EN_SQL_PRESETS[3];
  state.selectedTargetRegion = initialPreset.targetRegion;
  $('en-rbac-sql-input').value = initialPreset.sql;
  renderPresetBtns();

  $('en-rbac-run-btn').addEventListener('click', () => {
    state.selectedTargetRegion = '';
    renderRbacDemo();
  });

  renderRbacDemo();
}

/* -------------------------------------------------------------------------- */
/* Two-Tier Low-Friction CTA Brief Generators                                 */
/* -------------------------------------------------------------------------- */
function renderTier1Brief() {
  const md = generateEnTier1Brief({
    src: sourceInfo.code,
    role: $('en-t1-role').value,
    industry: $('en-t1-industry').value,
    blocker: $('en-t1-blocker').value,
    stack: $('en-t1-stack').value,
    detail: $('en-t1-detail').value,
    contact: $('en-t1-contact').value
  });
  $('en-t1-output').textContent = md;
}

function renderTier2Checklist() {
  const targets = [];
  if ($('en-t2-sys-dw').checked) targets.push('PostgreSQL RLS / Cloud Data Warehouse');
  if ($('en-t2-sys-java').checked) targets.push('Spring AI Java 17 / JVM Backend');
  if ($('en-t2-sys-py').checked) targets.push('Python LangGraph / OpenAI Agents');
  if ($('en-t2-sys-edge').checked) targets.push('Cloudflare / Vercel Edge Workers');

  const md = generateEnTier2Checklist({
    src: sourceInfo.code,
    timeWindow: $('en-t2-window').value,
    targets,
    compliance: $('en-t2-compliance').value,
    attendees: $('en-t2-attendees').value,
    notes: $('en-t2-notes').value
  });
  $('en-t2-output').textContent = md;
}

function initCtas() {
  $('en-t1-generate-btn').addEventListener('click', () => {
    renderTier1Brief();
    showToast(`Updated brief with src=${sourceInfo.code}`);
  });
  $('en-t1-copy-btn').addEventListener('click', () => {
    copyText($('en-t1-output').textContent || '', 'Architecture Review Brief');
  });
  $('en-t1-download-btn').addEventListener('click', () => {
    downloadMarkdown(
      $('en-t1-output').textContent || '',
      `nexusclaw-architecture-brief-${sourceInfo.code}.md`
    );
  });

  $('en-t2-generate-btn').addEventListener('click', () => {
    renderTier2Checklist();
    showToast(`Updated 20-min checklist with src=${sourceInfo.code}`);
  });
  $('en-t2-copy-btn').addEventListener('click', () => {
    copyText($('en-t2-output').textContent || '', '20-Min Sandbox Checklist');
  });
  $('en-t2-download-btn').addEventListener('click', () => {
    downloadMarkdown(
      $('en-t2-output').textContent || '',
      `nexusclaw-sandbox-checklist-${sourceInfo.code}.md`
    );
  });

  renderTier1Brief();
  renderTier2Checklist();
}

function init() {
  initSourceBadge();
  $('en-tab-btn-pii').addEventListener('click', () => switchDemoTab('pii'));
  $('en-tab-btn-rbac').addEventListener('click', () => switchDemoTab('rbac'));
  initPiiDemo();
  initRbacDemo();
  initCtas();
}

init();
