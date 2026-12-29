import {
  COMPLEXITY_PROFILES,
  TCO_PRESETS,
  calculateTco,
  generateTcoMarkdown
} from './tco-core.mjs';
import {
  copyToClipboard,
  downloadTextFile,
  createEl,
  createSvgEl
} from './dom-helpers.mjs';

const state = {
  presetId: TCO_PRESETS[2].id,
  input: { ...TCO_PRESETS[2].input },
  lastResult: null
};

function renderBarChart(container, result) {
  container.textContent = '';
  const { horizon6m, horizon12m } = result;
  const maxVal = Math.max(
    horizon6m.diyTotal,
    horizon6m.governedTotal,
    horizon6m.lightweightTotal,
    horizon12m.diyTotal,
    horizon12m.governedTotal,
    horizon12m.lightweightTotal,
    10
  );
  const ceilMax = Math.ceil(maxVal / 10) * 10;

  const W = 560;
  const H = 250;
  const pad = { top: 28, right: 20, bottom: 48, left: 52 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const svg = createSvgEl('svg', {
    class: 'chart-svg',
    viewBox: `0 0 ${W} ${H}`,
    role: 'img',
    'aria-label': '6 个月与 12 个月三方案 TCO 对比柱状图（单位：万元）'
  });

  // Grid lines & Y-axis labels
  const ticks = 4;
  for (let i = 0; i <= ticks; i += 1) {
    const val = (ceilMax / ticks) * i;
    const y = pad.top + plotH - (val / ceilMax) * plotH;
    svg.appendChild(
      createSvgEl('line', {
        x1: pad.left,
        y1: y,
        x2: W - pad.right,
        y2: y,
        stroke: i === 0 ? '#94a3b8' : '#e2e8f0',
        'stroke-width': 1
      })
    );
    svg.appendChild(
      createSvgEl(
        'text',
        {
          x: pad.left - 8,
          y: y + 4,
          'text-anchor': 'end',
          fill: '#475569',
          'font-size': '11'
        },
        `${Math.round(val)}万`
      )
    );
  }

  const groups = [
    {
      label: '6 个月 TCO',
      bars: [
        { name: '自建 DIY', val: horizon6m.diyTotal, color: '#be123c' },
        { name: '受控平台', val: horizon6m.governedTotal, color: '#3730a3' },
        { name: '轻量工具', val: horizon6m.lightweightTotal, color: '#047857' }
      ]
    },
    {
      label: '12 个月 TCO',
      bars: [
        { name: '自建 DIY', val: horizon12m.diyTotal, color: '#be123c' },
        { name: '受控平台', val: horizon12m.governedTotal, color: '#3730a3' },
        { name: '轻量工具', val: horizon12m.lightweightTotal, color: '#047857' }
      ]
    }
  ];

  const groupW = plotW / groups.length;
  const barW = 46;
  const barGap = 14;

  groups.forEach((g, gi) => {
    const groupCenter = pad.left + gi * groupW + groupW / 2;
    const totalBarsW = g.bars.length * barW + (g.bars.length - 1) * barGap;
    const startX = groupCenter - totalBarsW / 2;

    g.bars.forEach((b, bi) => {
      const h = Math.max(2, (b.val / ceilMax) * plotH);
      const x = startX + bi * (barW + barGap);
      const y = pad.top + plotH - h;

      svg.appendChild(
        createSvgEl('rect', {
          x,
          y,
          width: barW,
          height: h,
          rx: 3,
          fill: b.color
        })
      );

      svg.appendChild(
        createSvgEl(
          'text',
          {
            x: x + barW / 2,
            y: y - 6,
            'text-anchor': 'middle',
            fill: '#0f172a',
            'font-size': '11',
            'font-weight': '600'
          },
          b.val.toFixed(1)
        )
      );
    });

    svg.appendChild(
      createSvgEl(
        'text',
        {
          x: groupCenter,
          y: pad.top + plotH + 22,
          'text-anchor': 'middle',
          fill: '#0f172a',
          'font-size': '12',
          'font-weight': '600'
        },
        g.label
      )
    );
  });

  // Legend
  const legendItems = [
    { label: '自建 Multi-Agent (DIY)', color: '#be123c', x: pad.left },
    { label: '受控数字员工平台', color: '#3730a3', x: pad.left + 165 },
    { label: '轻量工具参考 (Dify/Coze/n8n)', color: '#047857', x: pad.left + 305 }
  ];
  for (const item of legendItems) {
    svg.appendChild(createSvgEl('rect', { x: item.x, y: H - 15, width: 10, height: 10, rx: 2, fill: item.color }));
    svg.appendChild(
      createSvgEl('text', { x: item.x + 15, y: H - 6, fill: '#334155', 'font-size': '11' }, item.label)
    );
  }

  container.appendChild(svg);
}

function renderBreakEvenChart(container, result) {
  container.textContent = '';
  const { monthlySeries, breakEvenMonth } = result;
  const maxVal = Math.max(
    ...monthlySeries.flatMap((p) => [p.diyCumulative, p.governedCumulative, p.lightweightCumulative]),
    10
  );
  const ceilMax = Math.ceil(maxVal / 10) * 10;

  const W = 560;
  const H = 250;
  const pad = { top: 28, right: 24, bottom: 44, left: 52 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const xOf = (m) => pad.left + ((m - 1) / 11) * plotW;
  const yOf = (v) => pad.top + plotH - (v / ceilMax) * plotH;

  const svg = createSvgEl('svg', {
    class: 'chart-svg',
    viewBox: `0 0 ${W} ${H}`,
    role: 'img',
    'aria-label': '1 至 12 个月累计成本与回本平衡点曲线图'
  });

  // Y grid
  const ticks = 4;
  for (let i = 0; i <= ticks; i += 1) {
    const val = (ceilMax / ticks) * i;
    const y = yOf(val);
    svg.appendChild(
      createSvgEl('line', {
        x1: pad.left,
        y1: y,
        x2: W - pad.right,
        y2: y,
        stroke: i === 0 ? '#94a3b8' : '#e2e8f0',
        'stroke-width': 1
      })
    );
    svg.appendChild(
      createSvgEl(
        'text',
        { x: pad.left - 8, y: y + 4, 'text-anchor': 'end', fill: '#475569', 'font-size': '11' },
        `${Math.round(val)}万`
      )
    );
  }

  // X ticks (months 1..12)
  for (let m = 1; m <= 12; m += 1) {
    const x = xOf(m);
    svg.appendChild(
      createSvgEl(
        'text',
        { x, y: pad.top + plotH + 18, 'text-anchor': 'middle', fill: '#475569', 'font-size': '11' },
        `${m}月`
      )
    );
  }

  const polylinePts = (key) =>
    monthlySeries.map((p) => `${xOf(p.month).toFixed(1)},${yOf(p[key]).toFixed(1)}`).join(' ');

  // Lightweight dashed line
  svg.appendChild(
    createSvgEl('polyline', {
      fill: 'none',
      stroke: '#047857',
      'stroke-width': 2,
      'stroke-dasharray': '5 4',
      points: polylinePts('lightweightCumulative')
    })
  );

  // DIY line
  svg.appendChild(
    createSvgEl('polyline', {
      fill: 'none',
      stroke: '#be123c',
      'stroke-width': 2.5,
      points: polylinePts('diyCumulative')
    })
  );

  // Governed line
  svg.appendChild(
    createSvgEl('polyline', {
      fill: 'none',
      stroke: '#3730a3',
      'stroke-width': 2.5,
      points: polylinePts('governedCumulative')
    })
  );

  // Break-even marker
  if (breakEvenMonth !== null) {
    const pt = monthlySeries[breakEvenMonth - 1];
    const bx = xOf(pt.month);
    const by = yOf(pt.governedCumulative);
    svg.appendChild(
      createSvgEl('line', {
        x1: bx,
        y1: pad.top,
        x2: bx,
        y2: pad.top + plotH,
        stroke: '#3730a3',
        'stroke-width': 1,
        'stroke-dasharray': '3 3'
      })
    );
    svg.appendChild(createSvgEl('circle', { cx: bx, cy: by, r: 5, fill: '#3730a3', stroke: '#ffffff', 'stroke-width': 2 }));
    const labelAnchor = breakEvenMonth >= 9 ? 'end' : 'start';
    const labelOffset = breakEvenMonth >= 9 ? -8 : 8;
    svg.appendChild(
      createSvgEl(
        'text',
        {
          x: bx + labelOffset,
          y: Math.max(pad.top + 12, by - 10),
          'text-anchor': labelAnchor,
          fill: '#312e81',
          'font-size': '11',
          'font-weight': '700'
        },
        `回本节点：第 ${breakEvenMonth} 个月 (${pt.governedCumulative.toFixed(1)}万)`
      )
    );
  } else {
    svg.appendChild(
      createSvgEl(
        'text',
        {
          x: pad.left + 8,
          y: pad.top + 16,
          fill: '#047857',
          'font-size': '11',
          'font-weight': '600'
        },
        '12 个月窗口内未交叉：轻量工具 / 精简自建总成本更低'
      )
    );
  }

  // Legend
  const legendItems = [
    { label: '自建 DIY 累计', color: '#be123c', dash: false, x: pad.left },
    { label: '受控平台累计', color: '#3730a3', dash: false, x: pad.left + 135 },
    { label: '轻量工具参考 (虚线)', color: '#047857', dash: true, x: pad.left + 265 }
  ];
  for (const item of legendItems) {
    svg.appendChild(
      createSvgEl('line', {
        x1: item.x,
        y1: H - 10,
        x2: item.x + 18,
        y2: H - 10,
        stroke: item.color,
        'stroke-width': 2.5,
        'stroke-dasharray': item.dash ? '4 3' : null
      })
    );
    svg.appendChild(
      createSvgEl('text', { x: item.x + 24, y: H - 6, fill: '#334155', 'font-size': '11' }, item.label)
    );
  }

  container.appendChild(svg);
}

function syncControlsFromState() {
  document.getElementById('inp-complexity').value = state.input.scenarioComplexity;
  document.getElementById('chk-rbac').checked = state.input.requiresMultiRegionRbac;
  document.getElementById('chk-archive').checked = state.input.requiresStructuredArchiving;
  document.getElementById('chk-hitl').checked = state.input.requiresHitlWriteback;
  document.getElementById('chk-pii').checked = state.input.requiresPreModelPii;

  document.getElementById('inp-team-size').value = String(state.input.teamSize);
  document.getElementById('val-team-size').textContent = `${state.input.teamSize} 人`;

  document.getElementById('inp-eng-cost').value = String(state.input.engineerMonthlyCost);
  document.getElementById('val-eng-cost').textContent = `${Number(state.input.engineerMonthlyCost).toFixed(1)} 万元/人月`;

  document.getElementById('inp-regressions').value = String(state.input.monthlyRegressions);
  document.getElementById('val-regressions').textContent = `${state.input.monthlyRegressions} 次/月`;

  document.getElementById('inp-workflows').value = String(state.input.agentWorkflowCount);
  document.getElementById('val-workflows').textContent = `${state.input.agentWorkflowCount} 个`;

  document.getElementById('btn-horizon-6').setAttribute('aria-pressed', String(state.input.selectedHorizon === 6));
  document.getElementById('btn-horizon-12').setAttribute('aria-pressed', String(state.input.selectedHorizon === 12));
}

function renderAll() {
  const result = calculateTco(state.input);
  state.lastResult = result;
  const { activeHorizon, breakEvenMonth, verdict } = result;

  // Verdict Banner
  const verdictBox = document.getElementById('verdict-box');
  verdictBox.className = `alert alert-${verdict.tone}`;
  document.getElementById('verdict-headline').textContent = verdict.headline;
  document.getElementById('verdict-summary').textContent = verdict.summary;
  const reasonsList = document.getElementById('verdict-reasons');
  reasonsList.textContent = '';
  for (const r of verdict.reasons) {
    reasonsList.appendChild(createEl('li', { text: r }));
  }

  // KPI Readouts
  document.getElementById('kpi-horizon-label').textContent = `${activeHorizon.months} 个月`;
  document.getElementById('kpi-diy-total').textContent = `${activeHorizon.diyTotal.toFixed(1)} 万`;
  document.getElementById('kpi-diy-mm').textContent = `约 ${activeHorizon.diyManMonths} 研发/安全人月`;

  document.getElementById('kpi-gov-total').textContent = `${activeHorizon.governedTotal.toFixed(1)} 万`;
  document.getElementById('kpi-gov-mm').textContent = `含授权 + ${activeHorizon.governedManMonths} 实施运维人月`;

  document.getElementById('kpi-lw-total').textContent = `${activeHorizon.lightweightTotal.toFixed(1)} 万`;
  document.getElementById('kpi-breakeven').textContent = breakEvenMonth ? `第 ${breakEvenMonth} 个月` : '12 月内不交叉';
  document.getElementById('kpi-breakeven-note').textContent = breakEvenMonth
    ? `受控平台在第 ${breakEvenMonth} 个月累计成本低于自建`
    : '当前场景轻量工具或精简自建更经济';

  // Charts
  renderBarChart(document.getElementById('chart-bars'), result);
  renderBreakEvenChart(document.getElementById('chart-curve'), result);

  // Itemized Table
  document.getElementById('table-horizon-title').textContent = `${activeHorizon.months} 个月分项成本与隐性投入拆解（万元）`;
  const tbody = document.getElementById('tco-tbody');
  tbody.textContent = '';
  for (const item of activeHorizon.lineItems) {
    const diff = item.diy - item.governed;
    const diffStr = diff >= 0 ? `-${diff.toFixed(2)}` : `+${Math.abs(diff).toFixed(2)}`;
    const diffCls = diff > 0.01 ? 'num is-ok' : diff < -0.01 ? 'num is-warn' : 'num';
    tbody.appendChild(
      createEl('tr', {}, [
        createEl('td', { text: item.label }),
        createEl('td', { className: 'num', text: item.diy.toFixed(2) }),
        createEl('td', { className: 'num', text: item.governed.toFixed(2) }),
        createEl('td', { className: diffCls, text: diffStr }),
        createEl('td', { text: item.note })
      ])
    );
  }
  document.getElementById('tfoot-diy').textContent = activeHorizon.diyTotal.toFixed(2);
  document.getElementById('tfoot-gov').textContent = activeHorizon.governedTotal.toFixed(2);
  const netDelta = activeHorizon.diyTotal - activeHorizon.governedTotal;
  document.getElementById('tfoot-diff').textContent =
    netDelta >= 0 ? `节省 ${netDelta.toFixed(2)}` : `多投入 ${Math.abs(netDelta).toFixed(2)}`;
}

function init() {
  const presetBar = document.getElementById('preset-bar');
  const presetDesc = document.getElementById('preset-desc');
  const complexitySelect = document.getElementById('inp-complexity');

  // Populate complexity options
  complexitySelect.textContent = '';
  for (const profile of Object.values(COMPLEXITY_PROFILES)) {
    complexitySelect.appendChild(createEl('option', { value: profile.id, text: profile.label }));
  }

  const renderPresetButtons = () => {
    presetBar.textContent = '';
    for (const p of TCO_PRESETS) {
      const btn = createEl('button', {
        type: 'button',
        className: 'preset-btn',
        'aria-pressed': String(state.presetId === p.id),
        text: p.label
      });
      btn.addEventListener('click', () => {
        state.presetId = p.id;
        state.input = { ...p.input };
        presetDesc.textContent = `${p.badge} — ${p.description}`;
        syncControlsFromState();
        renderPresetButtons();
        renderAll();
      });
      presetBar.appendChild(btn);
    }
  };

  const onUserChange = () => {
    state.presetId = 'custom';
    state.input = {
      scenarioComplexity: complexitySelect.value,
      requiresMultiRegionRbac: document.getElementById('chk-rbac').checked,
      requiresStructuredArchiving: document.getElementById('chk-archive').checked,
      requiresHitlWriteback: document.getElementById('chk-hitl').checked,
      requiresPreModelPii: document.getElementById('chk-pii').checked,
      teamSize: Number(document.getElementById('inp-team-size').value),
      engineerMonthlyCost: Number(document.getElementById('inp-eng-cost').value),
      monthlyRegressions: Number(document.getElementById('inp-regressions').value),
      agentWorkflowCount: Number(document.getElementById('inp-workflows').value),
      selectedHorizon: state.input.selectedHorizon
    };
    presetDesc.textContent = '自定义参数测算模式 — 修改任意条件后实时重算 6/12 个月总持有成本与客观建议。';
    syncControlsFromState();
    renderPresetButtons();
    renderAll();
  };

  for (const id of [
    'inp-complexity',
    'chk-rbac',
    'chk-archive',
    'chk-hitl',
    'chk-pii',
    'inp-team-size',
    'inp-eng-cost',
    'inp-regressions',
    'inp-workflows'
  ]) {
    const el = document.getElementById(id);
    el.addEventListener('input', onUserChange);
    el.addEventListener('change', onUserChange);
  }

  document.getElementById('btn-horizon-6').addEventListener('click', () => {
    state.input.selectedHorizon = 6;
    syncControlsFromState();
    renderAll();
  });
  document.getElementById('btn-horizon-12').addEventListener('click', () => {
    state.input.selectedHorizon = 12;
    syncControlsFromState();
    renderAll();
  });

  document.getElementById('btn-copy-md').addEventListener('click', () => {
    if (!state.lastResult) return;
    copyToClipboard(generateTcoMarkdown(state.lastResult), '已复制 Markdown TCO 测算报告');
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    if (!state.lastResult) return;
    downloadTextFile(
      'agent-tco-estimate.json',
      JSON.stringify(state.lastResult, null, 2),
      'application/json;charset=utf-8'
    );
  });

  document.getElementById('btn-print').addEventListener('click', () => {
    window.print();
  });

  presetDesc.textContent = `${TCO_PRESETS[2].badge} — ${TCO_PRESETS[2].description}`;
  syncControlsFromState();
  renderPresetButtons();
  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
