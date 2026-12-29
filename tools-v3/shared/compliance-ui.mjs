/**
 * Tool 8: Global AI Regulations -> Technical Defense Mapper — UI Controller
 * Strict CSP safe, zero external dependencies, pure DOM rendering + Markdown export + A4 Print.
 */

import {
  JURISDICTIONS,
  BUSINESS_SCENARIOS,
  CO_CONTROLS,
  buildComplianceMatrix,
  exportComplianceMarkdown
} from './compliance-core.mjs';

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
    showToast(label || '已复制 Markdown 报告');
  } catch {
    showToast('复制失败，请使用下载按钮');
  }
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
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
  jurisdictions: JURISDICTIONS.map((j) => j.id),
  scenarios: BUSINESS_SCENARIOS.map((s) => s.id),
  coControls: ['db_rls_and_udf', 'kms_vault_rotation']
};

function renderJurisdictions() {
  const box = $('comp-jurisdictions-grid');
  clearNode(box);
  const active = new Set(state.jurisdictions);
  for (const j of JURISDICTIONS) {
    const label = document.createElement('label');
    label.className = 'select-card';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = j.id;
    input.checked = active.has(j.id);
    input.addEventListener('change', () => {
      if (input.checked) {
        if (!state.jurisdictions.includes(j.id)) state.jurisdictions.push(j.id);
      } else if (state.jurisdictions.length > 1) {
        state.jurisdictions = state.jurisdictions.filter((id) => id !== j.id);
      } else {
        input.checked = true;
        showToast('至少保留 1 个法域');
        return;
      }
      renderMatrix();
    });

    const wrap = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'select-card-title';
    title.textContent = j.label;
    const code = document.createElement('div');
    code.className = 'select-card-pkg';
    code.textContent = `${j.code} · Locale Pack: ${j.localePack}`;
    const desc = document.createElement('div');
    desc.className = 'select-card-desc';
    desc.textContent = j.summary;
    wrap.append(title, code, desc);

    label.append(input, wrap);
    box.appendChild(label);
  }
}

function renderScenarios() {
  const box = $('comp-scenarios-grid');
  clearNode(box);
  const active = new Set(state.scenarios);
  for (const sc of BUSINESS_SCENARIOS) {
    const label = document.createElement('label');
    label.className = 'select-card';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = sc.id;
    input.checked = active.has(sc.id);
    input.addEventListener('change', () => {
      if (input.checked) {
        if (!state.scenarios.includes(sc.id)) state.scenarios.push(sc.id);
      } else if (state.scenarios.length > 1) {
        state.scenarios = state.scenarios.filter((id) => id !== sc.id);
      } else {
        input.checked = true;
        showToast('至少保留 1 个业务场景');
        return;
      }
      renderMatrix();
    });

    const wrap = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'select-card-title';
    title.textContent = sc.label;
    const desc = document.createElement('div');
    desc.className = 'select-card-desc';
    desc.textContent = sc.referenceCase;
    wrap.append(title, desc);

    label.append(input, wrap);
    box.appendChild(label);
  }
}

function renderCoControls() {
  const box = $('comp-cocontrols-box');
  clearNode(box);
  const active = new Set(state.coControls);
  for (const c of CO_CONTROLS) {
    const label = document.createElement('label');
    label.className = 'chip-toggle';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = c.id;
    input.checked = active.has(c.id);
    input.addEventListener('change', () => {
      if (input.checked) {
        if (!state.coControls.includes(c.id)) state.coControls.push(c.id);
      } else {
        state.coControls = state.coControls.filter((id) => id !== c.id);
      }
      renderMatrix();
    });
    const span = document.createElement('span');
    span.textContent = c.label;
    label.append(input, span);
    box.appendChild(label);
  }
}

function renderMatrix() {
  const result = buildComplianceMatrix(state);
  const { rows, readiness } = result;

  $('kpi-clause-count').textContent = String(readiness.totalClauses);
  $('kpi-det-coverage').textContent = `${readiness.deterministicAvgPct}%`;
  $('kpi-did-coverage').textContent = `${readiness.defenseInDepthPct}%`;
  $('kpi-mcp-count').textContent = `${readiness.requiredMcpServers.length} 套`;

  $('meter-det-fill').style.width = `${Math.min(100, readiness.deterministicAvgPct)}%`;
  $('meter-did-fill').style.width = `${Math.min(100, readiness.defenseInDepthPct)}%`;

  const banner = $('readiness-banner');
  banner.className = 'posture-banner ' + (
    readiness.readinessGrade === 'HIGH_DEFENSE_IN_DEPTH'
      ? 'posture-ok'
      : 'posture-warn'
  );
  $('readiness-title').textContent = readiness.readinessLabel;
  $('readiness-servers').textContent = `建议组合 MCP Server：${readiness.requiredMcpServers.join(' · ')}`;

  // Print metadata block
  $('print-meta-summary').textContent = `法域：${state.jurisdictions.join(', ')} ｜ 场景：${state.scenarios.join(', ')} ｜ 条款数：${readiness.totalClauses} ｜ 确定性覆盖：${readiness.deterministicAvgPct}% ｜ 纵深联防：${readiness.defenseInDepthPct}%`;

  const tbody = $('compliance-matrix-tbody');
  clearNode(tbody);
  for (const row of rows) {
    const tr = document.createElement('tr');

    const tdJuris = document.createElement('td');
    const jBadge = document.createElement('span');
    jBadge.className = 'badge badge-accent';
    jBadge.textContent = row.jurisdictionCode;
    const sSub = document.createElement('div');
    sSub.className = 'cell-sub';
    sSub.textContent = row.scenarioLabels.join(' / ');
    tdJuris.append(jBadge, sSub);

    const tdClause = document.createElement('td');
    const cRef = document.createElement('div');
    cRef.className = 'cell-clause';
    cRef.textContent = row.clauseRef;
    const cTitle = document.createElement('div');
    cTitle.className = 'cell-sub';
    cTitle.textContent = row.clauseTitle;
    tdClause.append(cRef, cTitle);

    const tdCtrl = document.createElement('td');
    tdCtrl.textContent = row.deterministicControl;

    const tdBase = document.createElement('td');
    tdBase.textContent = row.measuredBaseline;

    const tdLimit = document.createElement('td');
    const limText = document.createElement('div');
    limText.textContent = row.residualLimit;
    const mitText = document.createElement('div');
    mitText.className = 'cell-sub';
    mitText.textContent = `联防缓解：${row.dbOrgMitigation}`;
    tdLimit.append(limText, mitText);

    tr.append(tdJuris, tdClause, tdCtrl, tdBase, tdLimit);
    tbody.appendChild(tr);
  }

  $('md-preview-code').textContent = exportComplianceMarkdown(result);
}

function init() {
  $('comp-select-all-btn').addEventListener('click', () => {
    state.jurisdictions = JURISDICTIONS.map((j) => j.id);
    state.scenarios = BUSINESS_SCENARIOS.map((s) => s.id);
    renderJurisdictions();
    renderScenarios();
    renderMatrix();
    showToast('已全选 4 法域 × 4 场景（16 条完整映射）');
  });

  $('comp-preset-cn-btn').addEventListener('click', () => {
    state.jurisdictions = ['cn_pipl'];
    state.scenarios = ['multi_region_dw_bi', 'retail_advisor_archive', 'high_risk_writeback'];
    renderJurisdictions();
    renderScenarios();
    renderMatrix();
    showToast('已切换：中国国内多门店与数仓预设');
  });

  $('comp-preset-crossborder-btn').addEventListener('click', () => {
    state.jurisdictions = ['jp_appi', 'tw_pdpa', 'eu_gdpr_ai_act'];
    state.scenarios = ['multi_region_dw_bi', 'high_risk_writeback', 'voice_asr_service'];
    renderJurisdictions();
    renderScenarios();
    renderMatrix();
    showToast('已切换：日/台/欧跨境出海预设');
  });

  $('comp-copy-md-btn').addEventListener('click', () => {
    const md = exportComplianceMarkdown(buildComplianceMatrix(state));
    copyText(md, '已复制合规映射 Markdown 报告');
  });

  $('comp-download-md-btn').addEventListener('click', () => {
    const md = exportComplianceMarkdown(buildComplianceMatrix(state));
    downloadText('nexusclaw-global-ai-compliance-map.md', md);
    showToast('已下载 nexusclaw-global-ai-compliance-map.md');
  });

  $('comp-print-btn').addEventListener('click', () => {
    window.print();
  });

  renderJurisdictions();
  renderScenarios();
  renderCoControls();
  renderMatrix();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
