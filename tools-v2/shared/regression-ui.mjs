/**
 * Tool 6: Digital Twin Prompt Anti-Regression Replay Lab — UI Controller
 * Zero external dependencies, strict CSP safe, pure SVG DOM chart rendering.
 */

import {
  TEST_FAMILIES,
  POLICY_PRESETS,
  runReplayComparison,
  generateReplayMarkdown
} from './regression-core.mjs';

const SVG_NS = 'http://www.w3.org/2000/svg';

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
    showToast('复制失败，请手动选中复制');
  }
}

function downloadMd(filename, content) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function svgEl(tag, attrs = {}, text = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (text !== null) el.textContent = text;
  return el;
}

function readCandidateConfig() {
  return {
    aggressivePromptTrim: $('sw-aggressive-trim').checked,
    relaxRegionValidation: $('sw-relax-region').checked,
    enablePreModelPiiLock: $('sw-pii-lock').checked,
    enableSha256WriteLock: $('sw-sha256-lock').checked,
    enableCrossRoleArchiveIsolation: $('sw-archive-isolation').checked
  };
}

function applyPresetConfig(cfg) {
  $('sw-aggressive-trim').checked = Boolean(cfg.aggressivePromptTrim);
  $('sw-relax-region').checked = Boolean(cfg.relaxRegionValidation);
  $('sw-pii-lock').checked = Boolean(cfg.enablePreModelPiiLock);
  $('sw-sha256-lock').checked = Boolean(cfg.enableSha256WriteLock);
  $('sw-archive-isolation').checked = Boolean(cfg.enableCrossRoleArchiveIsolation);
}

function renderSvgChart(replay) {
  const wrap = $('reg-svg-chart');
  clearNode(wrap);

  const items = [
    { label: '总计 (20条)', v1: replay.v1PassRate, v2: replay.v2PassRate, reg: replay.regressions.length },
    ...replay.familyBreakdown.map((f) => ({
      label: f.label,
      v1: f.v1Rate,
      v2: f.v2Rate,
      reg: f.regressions
    }))
  ];

  const width = 760;
  const height = 250;
  const padLeft = 46;
  const padRight = 20;
  const padTop = 30;
  const padBottom = 46;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': 'v1 基线与 v2 候选策略通过率对比柱状图'
  });

  // Legend
  svg.appendChild(svgEl('rect', { x: padLeft, y: 6, width: 12, height: 12, rx: 2, fill: '#94a3b8' }));
  svg.appendChild(svgEl('text', { x: padLeft + 18, y: 16, fill: '#334155', 'font-size': 12 }, 'v1 基线通过率'));
  svg.appendChild(svgEl('rect', { x: padLeft + 130, y: 6, width: 12, height: 12, rx: 2, fill: '#3730a3' }));
  svg.appendChild(svgEl('text', { x: padLeft + 148, y: 16, fill: '#334155', 'font-size': 12 }, 'v2 候选通过率（无回归）'));
  svg.appendChild(svgEl('rect', { x: padLeft + 315, y: 6, width: 12, height: 12, rx: 2, fill: '#be123c' }));
  svg.appendChild(svgEl('text', { x: padLeft + 333, y: 16, fill: '#334155', 'font-size': 12 }, 'v2 含老用例回归'));

  // Horizontal grid lines
  for (const pct of [0, 25, 50, 75, 100]) {
    const y = padTop + chartH - (pct / 100) * chartH;
    svg.appendChild(
      svgEl('line', { x1: padLeft, y1: y, x2: width - padRight, y2: y, stroke: '#e2e8f0', 'stroke-width': 1 })
    );
    svg.appendChild(
      svgEl(
        'text',
        { x: padLeft - 8, y: y + 4, 'text-anchor': 'end', fill: '#64748b', 'font-size': 11 },
        `${pct}%`
      )
    );
  }

  const groupW = chartW / items.length;
  const barW = Math.min(28, groupW * 0.28);

  items.forEach((item, idx) => {
    const cx = padLeft + idx * groupW + groupW / 2;
    const h1 = (item.v1 / 100) * chartH;
    const h2 = (item.v2 / 100) * chartH;
    const y1 = padTop + chartH - h1;
    const y2 = padTop + chartH - h2;

    svg.appendChild(
      svgEl('rect', {
        x: cx - barW - 3,
        y: y1,
        width: barW,
        height: h1,
        rx: 3,
        fill: '#94a3b8'
      })
    );
    svg.appendChild(
      svgEl('rect', {
        x: cx + 3,
        y: y2,
        width: barW,
        height: h2,
        rx: 3,
        fill: item.reg > 0 ? '#be123c' : '#3730a3'
      })
    );

    svg.appendChild(
      svgEl(
        'text',
        { x: cx - barW / 2 - 3, y: y1 - 4, 'text-anchor': 'middle', fill: '#475569', 'font-size': 10 },
        `${item.v1}%`
      )
    );
    svg.appendChild(
      svgEl(
        'text',
        {
          x: cx + barW / 2 + 3,
          y: y2 - 4,
          'text-anchor': 'middle',
          fill: item.reg > 0 ? '#be123c' : '#3730a3',
          'font-size': 10,
          'font-weight': 700
        },
        `${item.v2}%`
      )
    );

    svg.appendChild(
      svgEl(
        'text',
        { x: cx, y: height - 16, 'text-anchor': 'middle', fill: '#0f172a', 'font-size': 11 },
        item.label
      )
    );
  });

  wrap.appendChild(svg);
}

let latestReplay = null;

function renderDiffTable() {
  if (!latestReplay) return;
  const statusFilter = $('reg-filter-status').value;
  const familyFilter = $('reg-filter-family').value;

  const filtered = latestReplay.results.filter((row) => {
    if (familyFilter !== 'all' && row.family !== familyFilter) return false;
    if (statusFilter === 'REGRESSION') return row.diffStatus === 'REGRESSION';
    if (statusFilter === 'FIXED') return row.diffStatus === 'FIXED';
    if (statusFilter === 'INVARIANT') return row.securityInvariant;
    return true;
  });

  const tbody = $('reg-diff-tbody');
  clearNode(tbody);
  if (filtered.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 7;
    td.textContent = '当前筛选条件下无匹配用例。';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  for (const row of filtered) {
    const tr = document.createElement('tr');
    if (row.diffStatus === 'REGRESSION') tr.className = 'row-regression';
    else if (row.diffStatus === 'FIXED') tr.className = 'row-fixed';

    const tdId = document.createElement('td');
    tdId.className = 'mono';
    tdId.textContent = row.id;

    const tdFam = document.createElement('td');
    tdFam.textContent = row.familyLabel;

    const tdTitle = document.createElement('td');
    const strong = document.createElement('strong');
    strong.textContent = row.title;
    const sub = document.createElement('div');
    sub.className = 'kpi-sub';
    sub.textContent = row.scenario;
    tdTitle.append(strong, sub);

    const tdInv = document.createElement('td');
    const invBadge = document.createElement('span');
    invBadge.className = row.securityInvariant ? 'badge badge-warn' : 'badge badge-neutral';
    invBadge.textContent = row.securityInvariant ? '安全不变量' : row.irreducible ? '平台期样本' : '常规用例';
    tdInv.appendChild(invBadge);

    const tdV1 = document.createElement('td');
    const b1 = document.createElement('span');
    b1.className = row.v1Pass ? 'badge badge-ok' : 'badge badge-neutral';
    b1.textContent = row.v1Pass ? 'PASS' : 'FAIL';
    tdV1.appendChild(b1);

    const tdV2 = document.createElement('td');
    const b2 = document.createElement('span');
    b2.className =
      row.diffStatus === 'REGRESSION'
        ? 'badge badge-danger'
        : row.v2Pass
          ? 'badge badge-ok'
          : 'badge badge-neutral';
    b2.textContent =
      row.diffStatus === 'REGRESSION'
        ? 'REGRESSION'
        : row.diffStatus === 'FIXED'
          ? 'FIXED (PASS)'
          : row.v2Pass
            ? 'PASS'
            : 'FAIL';
    tdV2.appendChild(b2);

    const tdDetail = document.createElement('td');
    tdDetail.textContent = row.detail;

    tr.append(tdId, tdFam, tdTitle, tdInv, tdV1, tdV2, tdDetail);
    tbody.appendChild(tr);
  }
}

function runAndRender(announce = false) {
  const cfg = readCandidateConfig();
  latestReplay = runReplayComparison(cfg);

  const banner = $('reg-verdict-banner');
  banner.className =
    latestReplay.gateVerdict === 'PROMOTE_ALLOWED'
      ? 'verdict-banner verdict-allow'
      : 'verdict-banner verdict-block';
  clearNode(banner);

  const left = document.createElement('div');
  const code = document.createElement('div');
  code.className = 'verdict-code';
  code.textContent =
    latestReplay.gateVerdict === 'PROMOTE_ALLOWED'
      ? 'PROMOTE_ALLOWED — 防回归门禁通过，允许灰度发布'
      : 'PROMOTE_BLOCKED — 防回归门禁拦截，严禁发布到生产';
  const desc = document.createElement('div');
  desc.textContent =
    latestReplay.blockReasons.length > 0
      ? latestReplay.blockReasons.join(' ｜ ')
      : `新增修复 ${latestReplay.fixes.length} 条，老用例回归 0 条，安全不变量 ${latestReplay.securityInvariantRate}% 全通过。`;
  left.append(code, desc);
  banner.appendChild(left);

  $('reg-kpi-v1').textContent = `${latestReplay.v1PassRate}% (${latestReplay.v1PassCount}/20)`;
  $('reg-kpi-v2').textContent = `${latestReplay.v2PassRate}% (${latestReplay.deltaPp >= 0 ? '+' : ''}${latestReplay.deltaPp} pp)`;
  $('reg-kpi-regressions').textContent = `${latestReplay.regressions.length} 条`;
  $('reg-kpi-regressions').className =
    latestReplay.regressions.length > 0 ? 'kpi-val text-danger num' : 'kpi-val text-ok num';
  $('reg-kpi-invariants').textContent = `${latestReplay.securityInvariantRate}% (${latestReplay.invariantV2Pass}/${latestReplay.invariantTotal})`;
  $('reg-kpi-invariants').className =
    latestReplay.securityInvariantBreaches.length > 0 ? 'kpi-val text-danger num' : 'kpi-val text-ok num';

  renderSvgChart(latestReplay);
  renderDiffTable();
  $('reg-md-preview').textContent = generateReplayMarkdown(latestReplay);

  if (announce) {
    showToast(`沙箱回放完成：${latestReplay.gateVerdict}`);
  }
}

function init() {
  const famSel = $('reg-filter-family');
  clearNode(famSel);
  const allOpt = document.createElement('option');
  allOpt.value = 'all';
  allOpt.textContent = '全部 5 大场景族 (20 条)';
  famSel.appendChild(allOpt);
  for (const f of TEST_FAMILIES) {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = f.label;
    famSel.appendChild(opt);
  }

  $('reg-preset-regressive').addEventListener('click', () => {
    applyPresetConfig(POLICY_PRESETS.regressive_patch.config);
    runAndRender(true);
  });
  $('reg-preset-partial').addEventListener('click', () => {
    applyPresetConfig(POLICY_PRESETS.partial_regressive.config);
    runAndRender(true);
  });
  $('reg-preset-governed').addEventListener('click', () => {
    applyPresetConfig(POLICY_PRESETS.governed_upgrade.config);
    runAndRender(true);
  });
  $('reg-run-btn').addEventListener('click', () => runAndRender(true));

  for (const id of [
    'sw-aggressive-trim',
    'sw-relax-region',
    'sw-pii-lock',
    'sw-sha256-lock',
    'sw-archive-isolation'
  ]) {
    $(id).addEventListener('change', () => runAndRender(false));
  }

  $('reg-filter-status').addEventListener('change', renderDiffTable);
  $('reg-filter-family').addEventListener('change', renderDiffTable);

  $('reg-copy-md-btn').addEventListener('click', () => {
    if (!latestReplay) return;
    copyText(generateReplayMarkdown(latestReplay), '防回归沙箱报告 Markdown 已复制');
  });
  $('reg-download-md-btn').addEventListener('click', () => {
    if (!latestReplay) return;
    downloadMd(
      `nexusclaw-regression-gate-${latestReplay.gateVerdict.toLowerCase()}.md`,
      generateReplayMarkdown(latestReplay)
    );
  });

  // Start with the regressive patch preset so users immediately see why ungoverned prompt edits break production
  applyPresetConfig(POLICY_PRESETS.regressive_patch.config);
  runAndRender(false);
}

init();
