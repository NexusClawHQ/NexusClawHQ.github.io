/**
 * Tool 7: 5-MCP-Server & Python SDK Interactive Configuration Builder — UI Controller
 * Strict CSP safe, zero external dependencies, pure DOM node construction.
 */

import {
  MCP_SERVERS,
  DEPLOYMENT_MODES,
  MCP_CLIENTS,
  ROLE_TIERS,
  REGION_ISOLATION_MODES,
  LOCALE_PACKS,
  STACK_PRESETS,
  buildMcpArtifacts
} from './mcp-builder-core.mjs';

function $(id) {
  return document.getElementById(id);
}

function clearNode(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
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

async function copyText(text, label) {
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
    showToast(label || '已复制配置代码');
  } catch {
    showToast('复制失败，请手动选中复制');
  }
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const state = {
  servers: MCP_SERVERS.map((s) => s.id),
  deploymentMode: 'docker',
  client: 'claude_code',
  mcpDebug: '0',
  roleTier: 'regional_sales_rep',
  regionIsolation: 'MULTI-REGION-STRICT',
  strictFailClosed: true,
  etagPinning: true,
  locales: ['zh-CN', 'en-US', 'ja-JP', 'zh-TW', 'de-DE'],
  repoRoot: '/opt/nexusclaw',
  activeTab: 'primary'
};

function renderServerCards() {
  const box = $('mcp-servers-grid');
  clearNode(box);
  const selected = new Set(state.servers);
  for (const srv of MCP_SERVERS) {
    const label = document.createElement('label');
    label.className = 'select-card';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = srv.id;
    input.checked = selected.has(srv.id);
    input.addEventListener('change', () => {
      if (input.checked) {
        if (!state.servers.includes(srv.id)) state.servers.push(srv.id);
      } else {
        state.servers = state.servers.filter((id) => id !== srv.id);
      }
      renderAll();
    });

    const content = document.createElement('div');

    const title = document.createElement('div');
    title.className = 'select-card-title';
    title.textContent = srv.title;

    const pkg = document.createElement('div');
    pkg.className = 'select-card-pkg';
    pkg.textContent = `${srv.packageName} (${srv.tools.length} tools)`;

    const desc = document.createElement('div');
    desc.className = 'select-card-desc';
    desc.textContent = srv.measuredMetric;

    content.append(title, pkg, desc);
    label.append(input, content);
    box.appendChild(label);
  }
}

function renderLocaleChips() {
  const box = $('mcp-locales-box');
  clearNode(box);
  const active = new Set(state.locales);
  for (const loc of LOCALE_PACKS) {
    const label = document.createElement('label');
    label.className = 'chip-toggle';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = loc.id;
    input.checked = active.has(loc.id);
    input.addEventListener('change', () => {
      if (input.checked) {
        if (!state.locales.includes(loc.id)) state.locales.push(loc.id);
      } else if (state.locales.length > 1) {
        state.locales = state.locales.filter((id) => id !== loc.id);
      } else {
        input.checked = true;
        showToast('至少保留 1 个语种脱敏包');
        return;
      }
      renderOutput();
    });
    const span = document.createElement('span');
    span.textContent = loc.label;
    label.append(input, span);
    box.appendChild(label);
  }
}

function populateSelect(el, items, currentVal) {
  clearNode(el);
  for (const item of items) {
    const opt = document.createElement('option');
    opt.value = item.id;
    opt.textContent = item.label;
    if (item.id === currentVal) opt.selected = true;
    el.appendChild(opt);
  }
}

function syncFormControls() {
  populateSelect($('mcp-mode-select'), DEPLOYMENT_MODES, state.deploymentMode);
  populateSelect($('mcp-client-select'), MCP_CLIENTS, state.client);
  populateSelect($('mcp-role-select'), ROLE_TIERS, state.roleTier);
  populateSelect($('mcp-region-select'), REGION_ISOLATION_MODES, state.regionIsolation);

  $('mcp-debug-toggle').checked = state.mcpDebug === '1';
  $('mcp-failclosed-toggle').checked = state.strictFailClosed;
  $('mcp-etag-toggle').checked = state.etagPinning;
  $('mcp-reporoot-input').value = state.repoRoot;
  $('mcp-reporoot-wrap').hidden = state.deploymentMode !== 'local';

  const modeObj = DEPLOYMENT_MODES.find((m) => m.id === state.deploymentMode);
  $('mcp-mode-hint').textContent = modeObj ? modeObj.summary : '';

  const roleObj = ROLE_TIERS.find((r) => r.id === state.roleTier);
  $('mcp-role-hint').textContent = roleObj ? roleObj.accessHint : '';
}

function getActiveTabContent(artifacts) {
  if (state.activeTab === 'primary') {
    return { filename: artifacts.primaryFilename, content: artifacts.primaryConfig };
  }
  if (state.activeTab === 'python') {
    return { filename: 'nexusclaw_mcp_integration.py', content: artifacts.pythonCode };
  }
  if (state.activeTab === 'smoke') {
    return { filename: 'smoke-test-nexusclaw-mcp.sh', content: artifacts.smokeScript };
  }
  return { filename: 'nexusclaw-governance-stack.yaml', content: artifacts.policyYaml };
}

function renderOutput() {
  const artifacts = buildMcpArtifacts(state);
  const { posture } = artifacts;

  // KPI metrics
  $('kpi-active-servers').textContent = `${posture.activeCount} / ${posture.totalCount}`;
  $('kpi-exposed-tools').textContent = String(posture.totalExposedTools);
  $('kpi-posture-score').textContent = `${posture.score} / 100`;
  $('kpi-target-client').textContent = artifacts.clientMeta.category;

  // Posture banner
  const banner = $('posture-banner');
  banner.className = 'posture-banner ' + (
    posture.grade === 'PRODUCTION_READY_WITH_DB_ORG'
      ? 'posture-ok'
      : posture.grade === 'SCOPED_SIDECAR'
        ? 'posture-warn'
        : 'posture-danger'
  );
  $('posture-title').textContent = posture.gradeLabel;
  $('posture-meta').textContent = `部署模式：${state.deploymentMode} · 角色：${state.roleTier} · 区域：${state.regionIsolation}`;

  // Warnings
  const warnBox = $('posture-warnings');
  clearNode(warnBox);
  if (posture.warnings.length === 0) {
    const li = document.createElement('li');
    li.textContent = '已勾选全部 5 套核心防线且开启 Fail-Closed 与 ETag 钉死。生产部署仍须联防数据库原生 RLS、KMS 密钥托管与 Saga DLQ 运维告警。';
    warnBox.appendChild(li);
  } else {
    for (const w of posture.warnings) {
      const li = document.createElement('li');
      li.textContent = w;
      warnBox.appendChild(li);
    }
  }

  // Unlocked benchmark metrics table
  const metricBody = $('posture-metrics-tbody');
  clearNode(metricBody);
  if (posture.unlockedMetrics.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 3;
    td.textContent = '尚未选择 MCP Server，请在上方勾选至少 1 套治理组件。';
    tr.appendChild(td);
    metricBody.appendChild(tr);
  } else {
    for (const row of posture.unlockedMetrics) {
      const tr = document.createElement('tr');
      const td1 = document.createElement('td');
      td1.className = 'mono';
      td1.textContent = row.server;
      const td2 = document.createElement('td');
      td2.textContent = row.metric;
      const td3 = document.createElement('td');
      td3.textContent = row.residualBoundary;
      tr.append(td1, td2, td3);
      metricBody.appendChild(tr);
    }
  }

  // Active code tab buttons
  const tabMap = [
    ['tab-primary', 'primary'],
    ['tab-python', 'python'],
    ['tab-smoke', 'smoke'],
    ['tab-yaml', 'yaml']
  ];
  for (const [elId, key] of tabMap) {
    const btn = $(elId);
    btn.className = state.activeTab === key ? 'btn btn-sm btn-active' : 'btn btn-sm';
    btn.setAttribute('aria-selected', state.activeTab === key ? 'true' : 'false');
  }

  const activeFile = getActiveTabContent(artifacts);
  $('output-filename-badge').textContent = activeFile.filename;
  $('output-code-preview').textContent = activeFile.content;
}

function renderAll() {
  renderServerCards();
  renderLocaleChips();
  syncFormControls();
  renderOutput();
}

function applyPreset(presetKey) {
  const preset = STACK_PRESETS[presetKey];
  if (!preset) return;
  state.servers = [...preset.servers];
  state.deploymentMode = preset.deploymentMode;
  state.roleTier = preset.roleTier;
  state.regionIsolation = preset.regionIsolation;
  state.locales = [...preset.locales];
  state.strictFailClosed = true;
  state.etagPinning = true;
  renderAll();
  showToast(`已切换预设：${preset.label}`);
}

function init() {
  $('preset-full-btn').addEventListener('click', () => applyPreset('full_enterprise'));
  $('preset-bi-btn').addEventListener('click', () => applyPreset('bi_warehouse_min'));
  $('preset-retail-btn').addEventListener('click', () => applyPreset('retail_handover_stack'));

  $('mcp-mode-select').addEventListener('change', (e) => {
    state.deploymentMode = e.target.value;
    syncFormControls();
    renderOutput();
  });

  $('mcp-client-select').addEventListener('change', (e) => {
    state.client = e.target.value;
    state.activeTab = 'primary';
    renderOutput();
  });

  $('mcp-role-select').addEventListener('change', (e) => {
    state.roleTier = e.target.value;
    syncFormControls();
    renderOutput();
  });

  $('mcp-region-select').addEventListener('change', (e) => {
    state.regionIsolation = e.target.value;
    renderOutput();
  });

  $('mcp-debug-toggle').addEventListener('change', (e) => {
    state.mcpDebug = e.target.checked ? '1' : '0';
    renderOutput();
  });

  $('mcp-failclosed-toggle').addEventListener('change', (e) => {
    state.strictFailClosed = e.target.checked;
    renderOutput();
  });

  $('mcp-etag-toggle').addEventListener('change', (e) => {
    state.etagPinning = e.target.checked;
    renderOutput();
  });

  $('mcp-reporoot-input').addEventListener('input', (e) => {
    state.repoRoot = e.target.value;
    renderOutput();
  });

  $('tab-primary').addEventListener('click', () => { state.activeTab = 'primary'; renderOutput(); });
  $('tab-python').addEventListener('click', () => { state.activeTab = 'python'; renderOutput(); });
  $('tab-smoke').addEventListener('click', () => { state.activeTab = 'smoke'; renderOutput(); });
  $('tab-yaml').addEventListener('click', () => { state.activeTab = 'yaml'; renderOutput(); });

  $('copy-output-btn').addEventListener('click', () => {
    const active = getActiveTabContent(buildMcpArtifacts(state));
    copyText(active.content, `已复制 ${active.filename}`);
  });

  $('download-output-btn').addEventListener('click', () => {
    const active = getActiveTabContent(buildMcpArtifacts(state));
    downloadText(active.filename, active.content);
    showToast(`已下载 ${active.filename}`);
  });

  renderAll();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
