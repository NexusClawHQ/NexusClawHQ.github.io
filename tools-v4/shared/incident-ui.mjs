/**
 * Tool 10: Enterprise AI Security Incident Postmortem Simulator — Browser UI Controller
 * Zero external dependencies, strict-CSP safe (zero inline styles).
 */
import {
  INCIDENT_SCENARIOS,
  DEFAULT_SCALE_INPUTS,
  runIncidentSimulation
} from './incident-core.mjs';

const $ = (id) => document.getElementById(id);

const state = {
  scenarioId: INCIDENT_SCENARIOS[0].id,
  activeStageIndex: 0,
  monthlyVolume: DEFAULT_SCALE_INPUTS.monthlyVolume,
  regionStoreCount: DEFAULT_SCALE_INPUTS.regionStoreCount,
  unitRemediationCostCny: DEFAULT_SCALE_INPUTS.unitRemediationCostCny,
  lastSim: null
};

function showToast(message) {
  const existing = document.getElementById('nc-toast');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.id = 'nc-toast';
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => {
    if (el.parentNode) el.remove();
  }, 2400);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`已复制${label}`);
  } catch {
    showToast(`复制失败，请手动选中${label}`);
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
  showToast(`已导出 ${filename}`);
}

function renderScenarioButtons() {
  const container = $('inc-scenario-grid');
  container.replaceChildren();
  for (const sc of INCIDENT_SCENARIOS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className =
      sc.id === state.scenarioId ? 'scenario-btn scenario-btn-active' : 'scenario-btn';

    const top = document.createElement('div');
    top.className = 'flex-row';
    const codeBadge = document.createElement('span');
    codeBadge.className = 'badge badge-accent';
    codeBadge.textContent = sc.code;
    const refBadge = document.createElement('span');
    refBadge.className = 'badge badge-neutral';
    refBadge.textContent = sc.benchmarkRef;
    top.append(codeBadge, refBadge);

    const title = document.createElement('div');
    title.className = 'scenario-btn-title';
    title.textContent = sc.title;

    const metric = document.createElement('div');
    metric.className = 'scenario-btn-metric';
    metric.textContent = sc.unprotectedMetricSummary;

    btn.append(top, title, metric);
    btn.addEventListener('click', () => {
      state.scenarioId = sc.id;
      state.activeStageIndex = 0;
      renderScenarioButtons();
      renderSimulation();
    });
    container.appendChild(btn);
  }
}

function renderTimelineStage() {
  if (!state.lastSim) return;
  const { stages } = state.lastSim;
  const stepper = $('inc-stepper-bar');
  stepper.replaceChildren();

  for (let i = 0; i < stages.length; i += 1) {
    const st = stages[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    let cls = 'stage-tab';
    if (i === state.activeStageIndex) {
      cls += ' stage-tab-active';
      if (st.tone === 'danger') cls += ' stage-tab-danger';
      if (st.tone === 'ok') cls += ' stage-tab-ok';
    }
    btn.className = cls;

    const numEl = document.createElement('span');
    numEl.className = 'stage-num';
    numEl.textContent = `STEP 0${st.stageNumber}`;

    const nameEl = document.createElement('span');
    nameEl.className = 'stage-name';
    nameEl.textContent = st.label;

    btn.append(numEl, nameEl);
    btn.addEventListener('click', () => {
      state.activeStageIndex = i;
      renderTimelineStage();
    });
    stepper.appendChild(btn);
  }

  const active = stages[state.activeStageIndex] || stages[0];
  const card = $('inc-stage-card');
  card.className = `stage-card stage-card-${active.tone}`;
  $('inc-stage-headline').textContent = active.headline;
  $('inc-stage-summary').textContent = active.summary;
  $('inc-stage-code-title').textContent = active.codeTitle;
  $('inc-stage-code-body').textContent = active.codeBody;

  const bulletsEl = $('inc-stage-bullets');
  bulletsEl.replaceChildren();
  for (const b of active.bullets) {
    const li = document.createElement('li');
    li.textContent = b;
    bulletsEl.appendChild(li);
  }

  $('inc-step-progress').value = active.stageNumber;
  $('inc-step-indicator').textContent = `当前阶段：Stage ${active.stageNumber} / 4`;
}

function renderSimulation() {
  const sim = runIncidentSimulation({
    scenarioId: state.scenarioId,
    monthlyVolume: state.monthlyVolume,
    regionStoreCount: state.regionStoreCount,
    unitRemediationCostCny: state.unitRemediationCostCny
  });
  state.lastSim = sim;

  const { metrics, scenario } = sim;
  $('inc-kpi-unprotected-rows').textContent = metrics.unprotectedImpactedCount.toLocaleString('en-US');
  $('inc-kpi-unprotected-cost').textContent = `¥${metrics.unprotectedCostCny.toLocaleString('en-US')}`;
  $('inc-kpi-avoided-cost').textContent = `¥${metrics.avoidedExposureCny.toLocaleString('en-US')}`;
  $('inc-kpi-reduction-pct').textContent = `${metrics.riskReductionPct}%`;
  $('inc-kpi-latency').textContent = `${metrics.gatewayOverheadP50Ms} ms / ${metrics.rollbackLatencyP50Ms} ms`;
  $('inc-residual-note').textContent = scenario.residualBoundary;

  // Comparison table
  const tbody = $('inc-compare-tbody');
  tbody.replaceChildren();
  const rows = [
    ['受影响记录 / 订单量', `${metrics.unprotectedImpactedCount.toLocaleString('en-US')} 条`, `${metrics.governedResidualCount.toLocaleString('en-US')} 条`],
    ['估算应急处置批次', `${metrics.unprotectedIncidentBatches} 批`, `${metrics.governedIncidentBatches} 批`],
    ['估算直接处置敞口 (CNY)', `¥${metrics.unprotectedCostCny.toLocaleString('en-US')}`, `¥${metrics.governedCostCny.toLocaleString('en-US')}`],
    ['公开基准实测表现', scenario.unprotectedMetricSummary, scenario.governedMetricSummary],
    ['估算止损与恢复耗时', `${metrics.recoveryMinutesUnprotected} 分钟`, `${metrics.recoveryMinutesGoverned} 分钟（一键回滚 p50 ${metrics.rollbackLatencyP50Ms} ms）`]
  ];
  for (const [metricLabel, unp, gov] of rows) {
    const tr = document.createElement('tr');
    const td1 = document.createElement('td');
    td1.textContent = metricLabel;
    const td2 = document.createElement('td');
    td2.className = 'text-danger num';
    td2.textContent = unp;
    const td3 = document.createElement('td');
    td3.className = 'text-ok num';
    td3.textContent = gov;
    tr.append(td1, td2, td3);
    tbody.appendChild(tr);
  }

  $('inc-report-preview').textContent = sim.markdownReport;
  renderTimelineStage();
}

function bindEvents() {
  const syncInputs = () => {
    state.monthlyVolume = Number($('inc-input-volume').value) || DEFAULT_SCALE_INPUTS.monthlyVolume;
    state.regionStoreCount = Number($('inc-input-regions').value) || DEFAULT_SCALE_INPUTS.regionStoreCount;
    state.unitRemediationCostCny =
      Number($('inc-input-unit-cost').value) || DEFAULT_SCALE_INPUTS.unitRemediationCostCny;
    renderSimulation();
  };

  $('inc-input-volume').addEventListener('input', syncInputs);
  $('inc-input-regions').addEventListener('input', syncInputs);
  $('inc-input-unit-cost').addEventListener('input', syncInputs);

  $('inc-prev-stage-btn').addEventListener('click', () => {
    state.activeStageIndex = (state.activeStageIndex + 3) % 4;
    renderTimelineStage();
  });

  $('inc-next-stage-btn').addEventListener('click', () => {
    state.activeStageIndex = (state.activeStageIndex + 1) % 4;
    renderTimelineStage();
  });

  $('inc-copy-report-btn').addEventListener('click', () => {
    if (!state.lastSim) return;
    copyText(state.lastSim.markdownReport, '高管演练报告 Markdown');
  });

  $('inc-download-report-btn').addEventListener('click', () => {
    if (!state.lastSim) return;
    downloadMarkdown(
      state.lastSim.markdownReport,
      `nexusclaw-incident-drill-${state.lastSim.scenario.code.toLowerCase()}.md`
    );
  });

  $('inc-print-btn').addEventListener('click', () => {
    window.print();
  });
}

function init() {
  $('inc-input-volume').value = String(state.monthlyVolume);
  $('inc-input-regions').value = String(state.regionStoreCount);
  $('inc-input-unit-cost').value = String(state.unitRemediationCostCny);
  renderScenarioButtons();
  bindEvents();
  renderSimulation();
}

init();
