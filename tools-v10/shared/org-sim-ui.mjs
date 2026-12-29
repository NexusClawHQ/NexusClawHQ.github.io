// NexusClaw Tool #22: Human-Relay vs AI-Native Autonomous Flow Simulator UI Controller
// Strict CSP safe: zero inline style mutations, zero raw HTML injection, DOMParser SVG rendering.

import {
  ORG_SIM_SCENARIOS,
  buildOrgSimJson,
  buildOrgSimMarkdown,
  formatCompactDuration,
  formatDuration,
  renderOrgSimSvg,
  simulateOrgFlow,
} from './org-sim-core.mjs';

const els = {
  scenBtnFurniture: document.getElementById('scen-btn-furniture'),
  scenBtnMedical: document.getElementById('scen-btn-medical'),
  scenBtnQuote: document.getElementById('scen-btn-quote'),
  scenBtnTurnover: document.getElementById('scen-btn-turnover'),
  scenSelect: document.getElementById('scen-select'),
  scenReferenceNote: document.getElementById('scen-reference-note'),
  btnSimStep: document.getElementById('btn-sim-step'),
  btnSimPlay: document.getElementById('btn-sim-play'),
  btnSimReset: document.getElementById('btn-sim-reset'),
  btnSimFull: document.getElementById('btn-sim-full'),
  stepIndicator: document.getElementById('step-indicator'),
  exceptionToggleLabel: document.getElementById('exception-toggle-label'),
  toggleException: document.getElementById('toggle-exception'),
  kpiWaitSaved: document.getElementById('sim-kpi-wait-saved'),
  kpiWaitPct: document.getElementById('sim-kpi-wait-pct'),
  kpiContextLift: document.getElementById('sim-kpi-context-lift'),
  kpiContextSub: document.getElementById('sim-kpi-context-sub'),
  kpiInterruptions: document.getElementById('sim-kpi-interruptions'),
  kpiInterruptionsSub: document.getElementById('sim-kpi-interruptions-sub'),
  kpiBoundary: document.getElementById('sim-kpi-boundary'),
  kpiBoundarySub: document.getElementById('sim-kpi-boundary-sub'),
  escalationBox: document.getElementById('escalation-ticket-box'),
  ticketTitle: document.getElementById('ticket-title'),
  ticketSummary: document.getElementById('ticket-summary'),
  ticketObjId: document.getElementById('ticket-obj-id'),
  ticketApprover: document.getElementById('ticket-approver'),
  ticketRollbackId: document.getElementById('ticket-rollback-id'),
  ticketEvidenceList: document.getElementById('ticket-evidence-list'),
  laneACard: document.getElementById('lane-a-card'),
  laneAStatus: document.getElementById('lane-a-status'),
  laneAActive: document.getElementById('lane-a-active'),
  laneAWait: document.getElementById('lane-a-wait'),
  laneARetention: document.getElementById('lane-a-retention'),
  laneAInterrupts: document.getElementById('lane-a-interrupts'),
  laneALog: document.getElementById('lane-a-log'),
  laneBCard: document.getElementById('lane-b-card'),
  laneBStatus: document.getElementById('lane-b-status'),
  laneBActive: document.getElementById('lane-b-active'),
  laneBWait: document.getElementById('lane-b-wait'),
  laneBRetention: document.getElementById('lane-b-retention'),
  laneBInterrupts: document.getElementById('lane-b-interrupts'),
  laneBLog: document.getElementById('lane-b-log'),
  laneCCard: document.getElementById('lane-c-card'),
  laneCStatus: document.getElementById('lane-c-status'),
  laneCActive: document.getElementById('lane-c-active'),
  laneCWait: document.getElementById('lane-c-wait'),
  laneCRetention: document.getElementById('lane-c-retention'),
  laneCInterrupts: document.getElementById('lane-c-interrupts'),
  laneCLog: document.getElementById('lane-c-log'),
  stagesTbody: document.getElementById('stages-tbody'),
  svgStage: document.getElementById('org-sim-svg-stage'),
  tabSimMd: document.getElementById('tab-sim-md'),
  tabSimJson: document.getElementById('tab-sim-json'),
  panelSimMd: document.getElementById('panel-sim-md'),
  panelSimJson: document.getElementById('panel-sim-json'),
  codeSimMd: document.getElementById('code-sim-md'),
  codeSimJson: document.getElementById('code-sim-json'),
  btnDlSvg: document.getElementById('btn-sim-dl-svg'),
  btnDlMd: document.getElementById('btn-sim-dl-md'),
  btnDlJson: document.getElementById('btn-sim-dl-json'),
  btnCopy: document.getElementById('btn-sim-copy'),
  btnPrint: document.getElementById('btn-sim-print'),
  statusLine: document.getElementById('org-sim-status'),
};

const SCEN_BTNS = {
  custom_furniture_order_aftersales: els.scenBtnFurniture,
  medical_bi_regional_alert: els.scenBtnMedical,
  nonstandard_quote_approval: els.scenBtnQuote,
  key_staff_turnover_handover: els.scenBtnTurnover,
};

let currentScenarioId = 'custom_furniture_order_aftersales';
let currentStepIndex = 5;
let exceptionTriggered = false;
let playTimerId = null;
let activeExportTab = 'md';
let latestSim = null;
let latestSvg = '';
let latestMd = '';
let latestJson = '';

function clearNode(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function renderSvgSafely(container, svgMarkup) {
  clearNode(container);
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
  const svgEl = doc.documentElement;
  if (svgEl && svgEl.nodeName.toLowerCase() === 'svg') {
    container.appendChild(document.importNode(svgEl, true));
  }
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function copyText(text, label) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    }
    els.statusLine.textContent = `已复制${label}到剪贴板。`;
  } catch {
    els.statusLine.textContent = `离线浏览器限制剪贴板写入，请直接从下方预览区复制${label}。`;
  }
}

function stopPlayback() {
  if (playTimerId !== null) {
    window.clearInterval(playTimerId);
    playTimerId = null;
  }
  els.btnSimPlay.textContent = '自动播放 (Play)';
}

function syncScenarioButtons() {
  for (const [id, btn] of Object.entries(SCEN_BTNS)) {
    btn.classList.toggle('btn-active', id === currentScenarioId);
    btn.setAttribute('aria-pressed', id === currentScenarioId ? 'true' : 'false');
  }
  els.scenSelect.value = currentScenarioId;
}

function renderLane(modeData, refs) {
  refs.status.textContent = modeData.statusLabel;
  refs.active.textContent = formatCompactDuration(modeData.activeMin);
  refs.wait.textContent = `${formatCompactDuration(modeData.waitMin)} (${modeData.waitSharePct}%)`;
  refs.retention.textContent = `${modeData.contextRetentionPct}%`;
  refs.interrupts.textContent = `${modeData.humanInterruptions} 次`;
  refs.card.classList.toggle('mode-lane-paused', Boolean(modeData.pausedAtException));

  clearNode(refs.log);
  if (modeData.logs.length === 0) {
    const li = document.createElement('li');
    li.textContent = '已重置至起点，点击「单步推进 (Step)」或「自动播放 (Play)」逐步观察三模式差异。';
    refs.log.appendChild(li);
  } else {
    for (const line of modeData.logs) {
      const li = document.createElement('li');
      li.textContent = line;
      refs.log.appendChild(li);
    }
  }
}

function renderStagesTable(sim) {
  clearNode(els.stagesTbody);
  const stagesA = sim.modes.modeA.stageDetails;
  const stagesB = sim.modes.modeB.stageDetails;
  const stagesC = sim.modes.modeC.stageDetails;

  for (let i = 0; i < stagesA.length; i += 1) {
    const a = stagesA[i];
    const b = stagesB[i];
    const c = stagesC[i];
    const tr = document.createElement('tr');

    if (c.state === 'PAUSED_FOR_HUMAN_EXCEPTION') {
      tr.className = 'stage-row-paused';
    } else if (a.step === sim.replay.stepIndex) {
      tr.className = 'stage-row-active';
    } else if (a.state === 'PENDING') {
      tr.className = 'stage-row-future';
    }

    const tdStep = document.createElement('td');
    const stepStrong = document.createElement('strong');
    stepStrong.textContent = `阶段 ${a.step} · ${a.name}`;
    tdStep.appendChild(stepStrong);
    const ownerDiv = document.createElement('div');
    ownerDiv.className = 'field-hint';
    ownerDiv.textContent = `责任角色：${a.owner}`;
    tdStep.appendChild(ownerDiv);
    tr.appendChild(tdStep);

    const tdA = document.createElement('td');
    tdA.textContent = `干活 ${formatCompactDuration(a.activeMin)} / 等待 ${formatCompactDuration(a.waitMin)} · 留存 ${a.retentionPct}% · 打断 ${a.interruptions} 次`;
    tr.appendChild(tdA);

    const tdB = document.createElement('td');
    tdB.textContent = `干活 ${formatCompactDuration(b.activeMin)} / 等待 ${formatCompactDuration(b.waitMin)} · 留存 ${b.retentionPct}% · 打断 ${b.interruptions} 次`;
    tr.appendChild(tdB);

    const tdC = document.createElement('td');
    if (c.state === 'BLOCKED_BY_HUMAN_GATE') {
      tdC.textContent = '已由例外门禁挂起，等待人类审批人确认后方可续跑';
    } else if (c.state === 'PAUSED_FOR_HUMAN_EXCEPTION') {
      tdC.textContent = `原地暂停写回（待审 SLA ${c.waitMin}m）· 证据留存 ${c.retentionPct}% · 精准升级 1 次`;
    } else {
      tdC.textContent = `干活 ${formatCompactDuration(c.activeMin)} / 等待 ${formatCompactDuration(c.waitMin)} · 留存 ${c.retentionPct}% · 打断 ${c.interruptions} 次`;
    }
    tr.appendChild(tdC);

    els.stagesTbody.appendChild(tr);
  }
}

function renderAll() {
  const sim = simulateOrgFlow({
    scenarioId: currentScenarioId,
    stepIndex: currentStepIndex,
    exceptionTriggered,
  });
  latestSim = sim;
  latestSvg = renderOrgSimSvg(sim);
  latestMd = buildOrgSimMarkdown(sim);
  latestJson = buildOrgSimJson(sim);

  els.scenReferenceNote.textContent = `${sim.scenario.referencePrototype} · 业务对象 ${sim.scenario.businessObjectId}`;
  els.stepIndicator.textContent = `推演进度：Step ${sim.replay.stepIndex} / ${sim.replay.totalSteps}`;
  els.exceptionToggleLabel.classList.toggle('exception-toggle-active', exceptionTriggered);

  // Summary KPIs
  els.kpiWaitSaved.textContent = formatDuration(sim.comparison.waitSavedMin);
  els.kpiWaitPct.textContent = `Mode C 较 Mode A 压降等待 ${sim.comparison.waitReductionPct}%（端到端提速 ${sim.comparison.totalSpeedupRatio}x）`;

  els.kpiContextLift.textContent = `${sim.modes.modeA.contextRetentionPct}% → ${sim.modes.modeC.contextRetentionPct}%`;
  els.kpiContextSub.textContent = `跨岗业务上下文保留提升 +${sim.comparison.contextLiftPct}%`;

  els.kpiInterruptions.textContent = `${sim.modes.modeA.humanInterruptions} 次 → ${sim.modes.modeC.humanInterruptions} 次`;
  els.kpiInterruptionsSub.textContent = `消除 ${sim.comparison.interruptionsAvoided} 次无谓群聊催办与重复问答`;

  if (sim.escalationTicket.active) {
    els.kpiBoundary.textContent = '已自动熔断交人';
    els.kpiBoundarySub.textContent = `回滚票据 ${sim.escalationTicket.rollbackTicketId} · 审批 SLA ${sim.escalationTicket.deterministicReviewSlaMin}m`;
  } else if (exceptionTriggered) {
    els.kpiBoundary.textContent = '异常待命中';
    els.kpiBoundarySub.textContent = `推进至阶段 ${sim.scenario.exceptionStageIndex} 时将触发高危例外拦截`;
  } else {
    els.kpiBoundary.textContent = '规则内自主闭环';
    els.kpiBoundarySub.textContent = '可勾选上方「注入高风险业务异常」验证人工接管边界';
  }

  // Escalation ticket box
  els.escalationBox.classList.toggle('is-hidden', !sim.escalationTicket.active);
  els.ticketTitle.textContent = `高危异常已拦截（${sim.escalationTicket.status}）：${sim.escalationTicket.exceptionTitle}`;
  els.ticketSummary.textContent = sim.escalationTicket.triggerSummary;
  els.ticketObjId.textContent = sim.escalationTicket.businessObjectId;
  els.ticketApprover.textContent = `${sim.escalationTicket.approverRole}（参考 SLA ${sim.escalationTicket.deterministicReviewSlaMin} 分钟）`;
  els.ticketRollbackId.textContent = sim.escalationTicket.rollbackTicketId;

  clearNode(els.ticketEvidenceList);
  for (const item of sim.escalationTicket.evidenceChecklist) {
    const li = document.createElement('li');
    li.textContent = item;
    els.ticketEvidenceList.appendChild(li);
  }

  // 3 lanes
  renderLane(sim.modes.modeA, {
    card: els.laneACard,
    status: els.laneAStatus,
    active: els.laneAActive,
    wait: els.laneAWait,
    retention: els.laneARetention,
    interrupts: els.laneAInterrupts,
    log: els.laneALog,
  });
  renderLane(sim.modes.modeB, {
    card: els.laneBCard,
    status: els.laneBStatus,
    active: els.laneBActive,
    wait: els.laneBWait,
    retention: els.laneBRetention,
    interrupts: els.laneBInterrupts,
    log: els.laneBLog,
  });
  renderLane(sim.modes.modeC, {
    card: els.laneCCard,
    status: els.laneCStatus,
    active: els.laneCActive,
    wait: els.laneCWait,
    retention: els.laneCRetention,
    interrupts: els.laneCInterrupts,
    log: els.laneCLog,
  });

  renderStagesTable(sim);
  renderSvgSafely(els.svgStage, latestSvg);
  els.codeSimMd.textContent = latestMd;
  els.codeSimJson.textContent = latestJson;
}

function selectScenario(scenarioId) {
  stopPlayback();
  currentScenarioId = ORG_SIM_SCENARIOS[scenarioId]
    ? scenarioId
    : 'custom_furniture_order_aftersales';
  currentStepIndex = ORG_SIM_SCENARIOS[currentScenarioId].stages.length;
  syncScenarioButtons();
  renderAll();
  els.statusLine.textContent = `已切换推演场景：${ORG_SIM_SCENARIOS[currentScenarioId].shortName}`;
}

function setExportTab(tab) {
  activeExportTab = tab;
  const isMd = tab === 'md';
  els.tabSimMd.classList.toggle('tab-btn-active', isMd);
  els.tabSimJson.classList.toggle('tab-btn-active', !isMd);
  els.panelSimMd.classList.toggle('is-hidden', !isMd);
  els.panelSimJson.classList.toggle('is-hidden', isMd);
}

// Event bindings
for (const [id, btn] of Object.entries(SCEN_BTNS)) {
  btn.addEventListener('click', () => selectScenario(id));
}

els.scenSelect.addEventListener('change', () => selectScenario(els.scenSelect.value));

els.btnSimStep.addEventListener('click', () => {
  stopPlayback();
  const maxStep = ORG_SIM_SCENARIOS[currentScenarioId].stages.length;
  currentStepIndex = currentStepIndex >= maxStep ? 1 : currentStepIndex + 1;
  renderAll();
});

els.btnSimPlay.addEventListener('click', () => {
  if (playTimerId !== null) {
    stopPlayback();
    return;
  }
  const maxStep = ORG_SIM_SCENARIOS[currentScenarioId].stages.length;
  if (currentStepIndex >= maxStep) {
    currentStepIndex = 0;
    renderAll();
  }
  els.btnSimPlay.textContent = '暂停播放 (Pause)';
  playTimerId = window.setInterval(() => {
    if (currentStepIndex >= maxStep) {
      stopPlayback();
      return;
    }
    currentStepIndex += 1;
    renderAll();
    if (currentStepIndex >= maxStep) {
      stopPlayback();
    }
  }, 1050);
});

els.btnSimReset.addEventListener('click', () => {
  stopPlayback();
  currentStepIndex = 0;
  renderAll();
  els.statusLine.textContent = '已重置至第 0 阶段，点击「单步推进 (Step)」或「自动播放 (Play)」逐步对比。';
});

els.btnSimFull.addEventListener('click', () => {
  stopPlayback();
  currentStepIndex = ORG_SIM_SCENARIOS[currentScenarioId].stages.length;
  renderAll();
});

els.toggleException.addEventListener('change', () => {
  exceptionTriggered = els.toggleException.checked;
  renderAll();
  els.statusLine.textContent = exceptionTriggered
    ? '已注入高风险业务异常：观察 Mode C 如何在例外阶段原地暂停并生成回滚票据交由人类决策。'
    : '已恢复标准常规流转路径。';
});

els.tabSimMd.addEventListener('click', () => setExportTab('md'));
els.tabSimJson.addEventListener('click', () => setExportTab('json'));

els.btnCopy.addEventListener('click', () => {
  if (activeExportTab === 'md') {
    copyText(latestMd, '高管沙盘 Markdown 简报');
  } else {
    copyText(latestJson, '结构化 JSON 推演轨迹');
  }
});

els.btnDlSvg.addEventListener('click', () => {
  if (!latestSim) return;
  downloadFile(`nexusclaw-org-sim-${latestSim.scenario.id}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 760×360 三模式对比时间轴 SVG。';
});

els.btnDlMd.addEventListener('click', () => {
  if (!latestSim) return;
  downloadFile(`nexusclaw-org-sim-${latestSim.scenario.id}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已下载高管沙盘 Markdown 简报。';
});

els.btnDlJson.addEventListener('click', () => {
  if (!latestSim) return;
  downloadFile(`nexusclaw-org-sim-${latestSim.scenario.id}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已下载 JSON 推演轨迹文件。';
});

els.btnPrint.addEventListener('click', () => {
  window.print();
});

// Initialize
setExportTab('md');
syncScenarioButtons();
renderAll();
