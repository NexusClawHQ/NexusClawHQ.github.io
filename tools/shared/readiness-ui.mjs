import {
  ANSWER_STATES,
  PILLARS,
  AUDIT_ITEMS,
  READINESS_PRESETS,
  evaluateReadiness,
  generateReadinessMarkdown
} from './readiness-core.mjs';
import {
  copyToClipboard,
  downloadTextFile,
  createEl,
  createSvgEl
} from './dom-helpers.mjs';

const state = {
  presetId: READINESS_PRESETS[0].id,
  contextLabel: READINESS_PRESETS[0].label,
  answers: { ...READINESS_PRESETS[0].answers },
  activePillar: 'all',
  lastEval: null
};

function renderScoreGauge(container, score, grade) {
  container.textContent = '';
  const size = 148;
  const cx = 74;
  const cy = 80;
  const r = 56;
  const startAngle = Math.PI;
  const endAngle = 0;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const currentAngle = startAngle - pct * Math.PI;

  const pt = (ang) => ({
    x: cx + r * Math.cos(ang),
    y: cy - r * Math.sin(ang)
  });

  const pStart = pt(startAngle);
  const pEnd = pt(endAngle);
  const pCur = pt(currentAngle);

  const trackPath = `M ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} A ${r} ${r} 0 0 1 ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)}`;
  const fillPath = `M ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} A ${r} ${r} 0 0 1 ${pCur.x.toFixed(1)} ${pCur.y.toFixed(1)}`;

  const strokeColor =
    grade.tone === 'ok'
      ? '#047857'
      : grade.tone === 'warn'
        ? '#b45309'
        : grade.tone === 'danger'
          ? '#be123c'
          : '#475569';

  const svg = createSvgEl('svg', {
    width: size,
    height: 102,
    viewBox: `0 0 ${size} 102`,
    role: 'img',
    'aria-label': `安全验收综合得分 ${score} 分（满分 100 分）`
  });

  svg.appendChild(
    createSvgEl('path', {
      d: trackPath,
      fill: 'none',
      stroke: '#e2e8f0',
      'stroke-width': 12,
      'stroke-linecap': 'round'
    })
  );

  if (pct > 0) {
    svg.appendChild(
      createSvgEl('path', {
        d: fillPath,
        fill: 'none',
        stroke: strokeColor,
        'stroke-width': 12,
        'stroke-linecap': 'round'
      })
    );
  }

  svg.appendChild(
    createSvgEl(
      'text',
      {
        x: cx,
        y: cy - 6,
        'text-anchor': 'middle',
        fill: '#0f172a',
        'font-size': '28',
        'font-weight': '700'
      },
      String(score)
    )
  );

  svg.appendChild(
    createSvgEl(
      'text',
      {
        x: cx,
        y: cy + 14,
        'text-anchor': 'middle',
        fill: '#475569',
        'font-size': '11'
      },
      '满分 100'
    )
  );

  container.appendChild(svg);
}

function renderPillarBars(container, pillarScores) {
  container.textContent = '';
  for (const p of pillarScores) {
    const scoreText = p.score === null ? 'N/A' : `${p.score} 分`;
    const fillCls =
      p.score === null
        ? ''
        : p.p0MissingCount > 0 || p.score < 50
          ? 'is-danger'
          : p.score < 75
            ? 'is-warn'
            : 'is-ok';

    const row = createEl('div', { className: 'field-group' }, [
      createEl('div', { className: 'field-label' }, [
        createEl('span', { text: `${p.name}` }),
        createEl('span', { className: 'flex-row' }, [
          p.p0MissingCount > 0
            ? createEl('span', { className: 'badge badge-danger', text: `${p.p0MissingCount} 项 P0 缺失` })
            : null,
          createEl('span', { className: 'num mono', text: scoreText })
        ])
      ]),
      createEl('div', { className: 'progress-track' }, [
        createEl('div', {
          className: `progress-fill ${fillCls}`,
          style: `width: ${p.score ?? 0}%`
        })
      ]),
      createEl('div', {
        className: 'field-hint mt-1',
        text: `已落地 ${p.implementedCount} · 部分 ${p.partialCount} · 未覆盖 ${p.missingCount} · 不适用 ${p.naCount}`
      })
    ]);
    container.appendChild(row);
  }
}

function renderBlockers(container, evaluation) {
  container.textContent = '';
  const { p0HardBlockers, p0PartialRisks } = evaluation;

  if (p0HardBlockers.length === 0 && p0PartialRisks.length === 0) {
    container.className = 'alert alert-ok';
    container.appendChild(createEl('h3', { className: 'alert-title', text: 'P0 上线红线检查通过' }));
    container.appendChild(
      createEl('p', {
        style: 'margin:0',
        text: '所有适用的 P0 级安全与治理红线控制项均已落地，不存在强制上线阻断项。'
      })
    );
    return;
  }

  container.className = p0HardBlockers.length > 0 ? 'alert alert-danger' : 'alert alert-warn';
  container.appendChild(
    createEl('h3', {
      className: 'alert-title',
      text:
        p0HardBlockers.length > 0
          ? `检测到 ${p0HardBlockers.length} 项 P0 硬阻断（未覆盖）与 ${p0PartialRisks.length} 项 P0 部分实现风险`
          : `无完全缺失的 P0 阻断项，但存在 ${p0PartialRisks.length} 项 P0 尚未闭环（部分实现）`
    })
  );

  const list = createEl('ul', { style: 'margin:0.4rem 0 0; padding-left:1.15rem;' });
  const combined = [...p0HardBlockers, ...p0PartialRisks];
  for (const b of combined) {
    const jumpBtn = createEl('button', {
      type: 'button',
      className: 'btn btn-sm',
      style: 'margin-left:0.5rem;',
      text: '定位检查项'
    });
    jumpBtn.addEventListener('click', () => {
      state.activePillar = b.pillarId;
      renderPillarTabs();
      renderChecklist();
      const target = document.getElementById(`item-${b.id}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    list.appendChild(
      createEl('li', { style: 'margin-bottom:0.35rem;' }, [
        createEl('strong', { text: `[${b.id}] ${b.title}` }),
        document.createTextNode(`（${b.pillarName} · ${b.state === 'missing' ? '未覆盖' : '部分实现'}）`),
        jumpBtn
      ])
    );
  }
  container.appendChild(list);
}

function renderPillarTabs() {
  const tabBar = document.getElementById('pillar-tabs');
  tabBar.textContent = '';

  const tabs = [{ id: 'all', label: `全部 (${AUDIT_ITEMS.length})` }];
  for (const p of PILLARS) {
    const count = AUDIT_ITEMS.filter((i) => i.pillarId === p.id).length;
    tabs.push({ id: p.id, label: `${p.shortName} (${count})` });
  }

  for (const t of tabs) {
    const btn = createEl('button', {
      type: 'button',
      role: 'tab',
      className: 'tab-btn',
      'aria-selected': String(state.activePillar === t.id),
      text: t.label
    });
    btn.addEventListener('click', () => {
      state.activePillar = t.id;
      renderPillarTabs();
      renderChecklist();
    });
    tabBar.appendChild(btn);
  }
}

function renderChecklist() {
  const container = document.getElementById('checklist-container');
  container.textContent = '';

  const visibleItems =
    state.activePillar === 'all'
      ? AUDIT_ITEMS
      : AUDIT_ITEMS.filter((i) => i.pillarId === state.activePillar);

  for (const item of visibleItems) {
    const currentVal = state.answers[item.id] ?? 'missing';
    const isBlocker = item.priority === 'P0' && currentVal === 'missing';
    const pillar = PILLARS.find((p) => p.id === item.pillarId);

    const priorityCls =
      item.priority === 'P0' ? 'badge-danger' : item.priority === 'P1' ? 'badge-warn' : 'badge-neutral';

    const segGroup = createEl('div', {
      className: 'seg-group',
      role: 'group',
      'aria-label': `${item.id} ${item.title} 状态选择`
    });

    for (const st of ANSWER_STATES) {
      const btn = createEl('button', {
        type: 'button',
        className: 'seg-btn',
        'data-state': st.id,
        'aria-pressed': String(currentVal === st.id),
        text: st.label
      });
      btn.addEventListener('click', () => {
        state.answers[item.id] = st.id;
        state.presetId = 'custom';
        renderPresetButtons();
        renderEvaluation();
        renderChecklist();
      });
      segGroup.appendChild(btn);
    }

    const row = createEl(
      'div',
      {
        id: `item-${item.id}`,
        className: `audit-item ${isBlocker ? 'is-blocker' : ''}`
      },
      [
        createEl('div', {}, [
          createEl('div', { className: 'audit-item-head' }, [
            createEl('span', { className: 'audit-item-id', text: item.id }),
            createEl('span', { className: `badge ${priorityCls}`, text: `${item.priority} · 权重 ${item.weight}` }),
            createEl('span', { className: 'badge badge-neutral', text: pillar?.shortName ?? item.pillarId }),
            createEl('span', { className: 'audit-item-title', text: item.title })
          ]),
          createEl('p', { className: 'audit-item-desc', text: item.description }),
          currentVal === 'missing' || currentVal === 'partial'
            ? createEl('p', { className: 'audit-item-rem', text: `整改动作：${item.remediation}` })
            : null
        ]),
        segGroup
      ]
    );

    container.appendChild(row);
  }
}

function renderRoadmap(evaluation) {
  const tbody = document.getElementById('roadmap-tbody');
  tbody.textContent = '';

  if (evaluation.roadmap.length === 0) {
    tbody.appendChild(
      createEl('tr', {}, [
        createEl('td', { colspan: '5', text: '所有适用控制项均已落地，当前无待整改条目。' })
      ])
    );
    return;
  }

  evaluation.roadmap.forEach((item, index) => {
    const pBadge =
      item.priority === 'P0' ? 'badge-danger' : item.priority === 'P1' ? 'badge-warn' : 'badge-neutral';
    tbody.appendChild(
      createEl('tr', {}, [
        createEl('td', { className: 'num', text: String(index + 1) }),
        createEl('td', {}, [
          createEl('span', {
            className: `badge ${pBadge}`,
            text: `${item.priority} · ${item.state === 'missing' ? '未覆盖' : '部分实现'}`
          })
        ]),
        createEl('td', {}, [
          createEl('strong', { className: 'mono', text: item.id }),
          document.createTextNode(` ${item.title}`)
        ]),
        createEl('td', { text: item.pillarName }),
        createEl('td', { text: item.remediation })
      ])
    );
  });
}

function renderEvaluation() {
  const ev = evaluateReadiness(state.answers);
  state.lastEval = ev;

  renderScoreGauge(document.getElementById('score-gauge'), ev.overallScore, ev.grade);

  const gradeBadge = document.getElementById('grade-badge');
  gradeBadge.className = `badge badge-${ev.grade.tone}`;
  gradeBadge.textContent = ev.grade.label;

  document.getElementById('grade-summary').textContent = ev.grade.summary;
  document.getElementById('applicable-count').textContent = `有效评估 ${ev.applicableCount} / ${ev.totalItems} 项 · 待整改 ${ev.roadmap.length} 项`;

  renderPillarBars(document.getElementById('pillar-bars'), ev.pillarScores);
  renderBlockers(document.getElementById('blocker-alert'), ev);
  renderRoadmap(ev);
}

function renderPresetButtons() {
  const bar = document.getElementById('preset-bar');
  bar.textContent = '';
  for (const p of READINESS_PRESETS) {
    const btn = createEl('button', {
      type: 'button',
      className: 'preset-btn',
      'aria-pressed': String(state.presetId === p.id),
      text: p.label
    });
    btn.addEventListener('click', () => {
      state.presetId = p.id;
      state.contextLabel = p.label;
      state.answers = { ...p.answers };
      document.getElementById('preset-desc').textContent = `${p.badge} — ${p.description}`;
      renderPresetButtons();
      renderEvaluation();
      renderChecklist();
    });
    bar.appendChild(btn);
  }
}

function init() {
  document.getElementById('preset-desc').textContent = `${READINESS_PRESETS[0].badge} — ${READINESS_PRESETS[0].description}`;

  document.getElementById('btn-copy-md').addEventListener('click', () => {
    if (!state.lastEval) return;
    copyToClipboard(
      generateReadinessMarkdown(state.lastEval, state.contextLabel),
      '已复制 Markdown 验收评估报告'
    );
  });

  document.getElementById('btn-download-md').addEventListener('click', () => {
    if (!state.lastEval) return;
    downloadTextFile(
      'ai-agent-security-readiness-report.md',
      generateReadinessMarkdown(state.lastEval, state.contextLabel),
      'text/markdown;charset=utf-8'
    );
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    if (!state.lastEval) return;
    downloadTextFile(
      'ai-agent-security-readiness.json',
      JSON.stringify(state.lastEval, null, 2),
      'application/json;charset=utf-8'
    );
  });

  document.getElementById('btn-print').addEventListener('click', () => {
    window.print();
  });

  renderPresetButtons();
  renderPillarTabs();
  renderEvaluation();
  renderChecklist();
}

document.addEventListener('DOMContentLoaded', init);
