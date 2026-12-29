/* NexusClaw 5-Act AI-Native Organizational OS Boardroom Demo - Safe DOM Renderer
 * Pure English (0 CJK), zero external dependencies, safe DOM node builders only (no raw HTML injection, no inline style mutations).
 */

import {
  ACT_IDS,
  FLG21_BASELINES,
  applyAct4Event,
  buildBoardroomSummaryMarkdown,
  createInitialState,
  evaluateAct1,
  evaluateAct2,
  evaluateAct3,
  evaluateAct5
} from './org-boardroom-core.mjs';
import { LOCALE_EN } from './org-boardroom-locale-en.mjs';
import { LOCALE_ZH } from './org-boardroom-locale-zh.mjs';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function svgEl(tag, attrs, text) {
  const node = document.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
  }
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function byId(id) {
  return document.getElementById(id);
}

function setBadge(node, text, tone) {
  if (!node) return;
  node.textContent = text;
  node.className = `badge badge-${tone}`;
}

function makeMetricRow(label, value, valueClass = 'mono-val') {
  const row = el('div', 'metric-row');
  row.append(el('span', '', label), el('span', valueClass, value));
  return row;
}

export function initBoardroomDemo() {
  if (typeof document === 'undefined') return null;

  const localeKey = document.body?.dataset?.locale === 'zh' ? 'zh' : 'en';
  const locale = localeKey === 'zh' ? LOCALE_ZH : LOCALE_EN;
  let state = createInitialState();
  let lastAct4Verdict = 'AUTO_EXECUTED_HOTL';

  const dom = {
    progress: byId('demo-progress'),
    actCounter: byId('act-counter'),
    actStepper: byId('act-stepper'),
    btnPrev: byId('btn-prev-act'),
    btnNext: byId('btn-next-act'),
    btnReset: byId('btn-reset-demo'),
    btnPrint: byId('btn-print-summary'),
    actBadge: byId('act-badge'),
    actTitle: byId('act-title'),
    actSubtitle: byId('act-subtitle'),
    actFraming: byId('act-framing-note'),
    actKpiGrid: byId('act-kpi-grid'),
    panel1: byId('panel-act-1'),
    panel2: byId('panel-act-2'),
    panel3: byId('panel-act-3'),
    panel4: byId('panel-act-4'),
    panel5: byId('panel-act-5'),
    act1BtnHire: byId('act1-btn-hire'),
    act1BtnCopilot: byId('act1-btn-copilot'),
    act1BtnOrgOs: byId('act1-btn-orgos'),
    act1TrackOverall: byId('act1-track-overall'),
    act1TrackO4: byId('act1-track-o4'),
    act1Verdict: byId('act1-verdict-badge'),
    act1ComparisonGrid: byId('act1-comparison-grid'),
    act1ChartHost: byId('act1-chart-host'),
    act1NarrativeBox: byId('act1-narrative-box'),
    act2ModeLegacy: byId('act2-mode-legacy'),
    act2ModeSpine: byId('act2-mode-spine'),
    act2BtnAdvance: byId('act2-btn-advance'),
    act2BtnTurnover: byId('act2-btn-turnover'),
    act2Verdict: byId('act2-verdict-badge'),
    act2Pipeline: byId('act2-stage-pipeline'),
    act2Dossier: byId('act2-object-dossier'),
    act2MetricsBar: byId('act2-metrics-bar'),
    act3RoleRep: byId('act3-role-rep'),
    act3RoleVp: byId('act3-role-vp'),
    act3QueryHealth: byId('act3-query-health'),
    act3QueryCross: byId('act3-query-cross-region'),
    act3Verdict: byId('act3-verdict-badge'),
    act3DiagnosisCard: byId('act3-diagnosis-card'),
    act3ActionList: byId('act3-action-list'),
    act3ScopeFooter: byId('act3-scope-footer'),
    act4BtnQuote: byId('act4-btn-routine-quote'),
    act4BtnOrder: byId('act4-btn-routine-order'),
    act4BtnExcDiscount: byId('act4-btn-exc-discount'),
    act4BtnExcLegal: byId('act4-btn-exc-legal'),
    act4BtnApprove: byId('act4-btn-approve-exc'),
    act4BtnRollback: byId('act4-btn-rollback-exc'),
    act4Verdict: byId('act4-verdict-badge'),
    act4Counters: byId('act4-counters-grid'),
    act4Dossier: byId('act4-exception-dossier'),
    act4FeedTbody: byId('act4-feed-tbody'),
    act5Headcount: byId('act5-headcount'),
    act5Horizon: byId('act5-horizon'),
    act5Pain: byId('act5-pain'),
    act5StackIm: byId('act5-stack-im'),
    act5StackOa: byId('act5-stack-oa'),
    act5StackErp: byId('act5-stack-erp'),
    act5StackDw: byId('act5-stack-dw'),
    act5VerdictBanner: byId('act5-verdict-banner'),
    act5RoadmapGrid: byId('act5-roadmap-grid'),
    act5BtnCopy: byId('act5-btn-copy-md'),
    act5BtnDownload: byId('act5-btn-download-md'),
    act5CopyStatus: byId('act5-copy-status'),
    act5SummaryPreview: byId('act5-summary-preview')
  };

  function renderStepper() {
    const tabs = ACT_IDS.map((id) => {
      const meta = locale.acts[id];
      const btn = el('button', 'act-tab');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', state.activeAct === id ? 'true' : 'false');
      if (state.activeAct === id) btn.classList.add('is-active');
      btn.append(
        el('span', 'act-tab-num', meta.tabNum),
        el('span', 'act-tab-title', meta.tabTitle)
      );
      btn.addEventListener('click', () => {
        state.activeAct = id;
        renderAll();
      });
      return btn;
    });
    dom.actStepper.replaceChildren(...tabs);
  }

  function renderHeader() {
    const meta = locale.acts[state.activeAct];
    dom.progress.value = state.activeAct;
    dom.actCounter.textContent = `${state.activeAct}${locale.counterSep}`;
    dom.actBadge.textContent = meta.badge;
    dom.actTitle.textContent = meta.title;
    dom.actSubtitle.textContent = meta.subtitle;
    dom.actFraming.textContent = meta.framing;
    dom.btnPrev.disabled = state.activeAct <= 1;
    dom.btnNext.disabled = state.activeAct >= 5;

    const kpiNodes = meta.kpis.map((item) => {
      const card = el('div', `kpi-card kpi-card-${item.tone}`);
      card.append(el('span', 'kpi-val', item.val), el('span', 'kpi-lbl', item.lbl));
      return card;
    });
    dom.actKpiGrid.replaceChildren(...kpiNodes);

    const panels = [dom.panel1, dom.panel2, dom.panel3, dom.panel4, dom.panel5];
    panels.forEach((panel, idx) => {
      panel.classList.toggle('is-hidden', idx + 1 !== state.activeAct);
    });
  }

  function renderAct1() {
    const res = evaluateAct1(state.act1.strategy, state.act1.track);
    dom.act1BtnHire.classList.toggle('is-active', res.strategy === 'hire_more_staff');
    dom.act1BtnCopilot.classList.toggle('is-active', res.strategy === 'personal_copilot');
    dom.act1BtnOrgOs.classList.toggle('is-active', res.strategy === 'nexusclaw_hotl');
    dom.act1TrackOverall.classList.toggle('is-active', res.track === 'OVERALL');
    dom.act1TrackO4.classList.toggle('is-active', res.track === 'O4');

    const badgeTone =
      res.verdictCode === 'ORG_VELOCITY_BREAKTHROUGH'
        ? 'ok'
        : res.verdictCode === 'COPILOT_PARADOX_SLOWDOWN'
          ? 'danger'
          : 'amber';
    setBadge(dom.act1Verdict, locale.verdicts[res.verdictCode], badgeTone);

    const l = locale.act1.labels;
    const baseCard = el('div', 'panel-card');
    baseCard.append(
      el('h3', '', `${l.baselineCard} (${locale.act1.tracks[res.track]})`),
      makeMetricRow(l.medianCycle, `${res.baseline.medianHours.toFixed(2)} h`, 'mono-bad'),
      makeMetricRow(l.waitShare, `${res.baseline.waitSharePct.toFixed(2)}%`, 'mono-bad'),
      makeMetricRow(l.contextLoss, `${res.baseline.contextLossPct.toFixed(2)}%`, 'mono-bad'),
      makeMetricRow(l.approvals, `${res.baseline.approvalsPer1000}`, 'mono-val'),
      makeMetricRow(l.span, `${res.baseline.effectiveSpanX.toFixed(2)}x`, 'mono-val')
    );

    const curToneClass =
      res.strategy === 'nexusclaw_hotl'
        ? 'panel-card panel-card-ok'
        : res.verdictCode === 'COPILOT_PARADOX_SLOWDOWN'
          ? 'panel-card panel-card-danger'
          : 'panel-card panel-card-amber';
    const curValClass = res.strategy === 'nexusclaw_hotl' ? 'mono-ok' : 'mono-bad';

    const curCard = el('div', curToneClass);
    curCard.append(
      el('h3', '', `${l.selectedCard}: ${locale.act1.strategies[res.strategy]}`),
      makeMetricRow(
        l.medianCycle,
        `${res.current.medianHours.toFixed(2)} h (${res.deltaPct >= 0 ? '+' : ''}${res.deltaPct}%)`,
        curValClass
      ),
      makeMetricRow(l.waitShare, `${res.current.waitSharePct.toFixed(2)}%`, curValClass),
      makeMetricRow(l.contextLoss, `${res.current.contextLossPct.toFixed(2)}%`, curValClass),
      makeMetricRow(l.approvals, `${res.current.approvalsPer1000}`, curValClass),
      makeMetricRow(l.span, `${res.current.effectiveSpanX.toFixed(2)}x`, curValClass)
    );
    dom.act1ComparisonGrid.replaceChildren(baseCard, curCard);

    // Build pure declarative SVG bar chart via createElementNS (safe attributes and CSS classes only)
    const maxHours = Math.max(150, ...res.bars.map((b) => b.medianHours));
    const svg = svgEl('svg', {
      xmlns: SVG_NS,
      viewBox: '0 0 860 154',
      role: 'img',
      'aria-label': l.chartTitle
    });
    svg.append(svgEl('rect', { x: 0, y: 0, width: 860, height: 154, class: 'svg-bg' }));
    svg.append(svgEl('text', { x: 10, y: 22, class: 'svg-title' }, l.chartTitle));

    res.bars.forEach((bar, idx) => {
      const y = 42 + idx * 36;
      const barWidth = Math.max(6, Math.round((bar.medianHours / maxHours) * 440));
      const barClass =
        bar.key === 'nexusclaw_hotl'
          ? 'svg-bar-ok'
          : bar.key === 'human_relay'
            ? 'svg-bar-base'
            : 'svg-bar-bad';
      const txtClass =
        bar.key === 'nexusclaw_hotl'
          ? 'svg-mono-ok'
          : bar.key === 'human_relay'
            ? 'svg-mono'
            : 'svg-mono-bad';

      svg.append(svgEl('text', { x: 10, y: y + 14, class: 'svg-label' }, locale.act1.strategies[bar.key]));
      svg.append(svgEl('rect', { x: 268, y, width: barWidth, height: 20, rx: 4, class: barClass }));
      svg.append(
        svgEl(
          'text',
          { x: 278 + barWidth, y: y + 14, class: txtClass },
          `${bar.medianHours.toFixed(2)} h (${bar.waitSharePct.toFixed(1)}% wait)`
        )
      );
    });
    dom.act1ChartHost.replaceChildren(svg);

    const narrativeKey =
      res.strategy === 'personal_copilot'
        ? res.track === 'O4'
          ? 'personal_copilot_o4'
          : 'personal_copilot_overall'
        : res.strategy;
    dom.act1NarrativeBox.className =
      res.strategy === 'nexusclaw_hotl'
        ? 'panel-card panel-card-ok'
        : res.verdictCode === 'COPILOT_PARADOX_SLOWDOWN'
          ? 'panel-card panel-card-danger'
          : 'panel-card panel-card-amber';
    dom.act1NarrativeBox.textContent = locale.act1.narratives[narrativeKey];
  }

  function renderAct2() {
    const res = evaluateAct2(state.act2.mode, state.act2.stageIndex, state.act2.turnoverSimulated);
    const isSpine = res.mode === 'nexusclaw_object_spine';
    dom.act2ModeLegacy.classList.toggle('is-active', !isSpine);
    dom.act2ModeSpine.classList.toggle('is-active', isSpine);
    dom.act2BtnTurnover.classList.toggle('is-active', res.turnoverSimulated);

    setBadge(dom.act2Verdict, locale.verdicts[res.verdictCode], isSpine ? 'ok' : 'danger');

    const pipeNodes = res.stages.map((st) => {
      const copy = locale.act2.stages[st.key];
      const cls = ['pipe-node'];
      if (st.current) cls.push('is-current');
      else if (st.contextBroken) cls.push('is-lost');
      else if (st.reached) cls.push('is-done');

      const node = el('div', cls.join(' '));
      node.append(
        el('span', 'pipe-step-tag', `STEP 0${st.index + 1}`),
        el('span', 'pipe-step-name', copy.name),
        el('span', 'pipe-step-obj', `${st.objectType} (${st.objectId})`),
        el('span', 'pipe-step-note', isSpine ? copy.spineNote : copy.legacyNote)
      );
      return node;
    });
    dom.act2Pipeline.replaceChildren(...pipeNodes);

    const dossierCard = el('div', isSpine ? 'panel-card panel-card-ok' : 'panel-card panel-card-danger');
    dossierCard.append(el('h3', '', isSpine ? locale.act2.dossierTitleSpine : locale.act2.dossierTitleLegacy));
    const list = el('ul', 'clean-list');
    res.accumulatedObjects.forEach((obj) => {
      const stageName = locale.act2.stages[obj.stageKey].name;
      list.append(
        el('li', '', `${stageName} -> [${obj.objectType} / ${obj.objectId}] (${obj.status}): ${obj.fields.join(' | ')}`)
      );
    });
    dossierCard.append(list);
    dom.act2Dossier.replaceChildren(dossierCard);

    const ml = locale.act2.metricsLabels;
    const metricItems = [
      { lbl: ml.loss, val: `${res.metrics.contextLossPct.toFixed(2)}%`, tone: isSpine ? 'ok' : 'danger' },
      { lbl: ml.avoid, val: `${res.metrics.dispatchAvoidancePct.toFixed(2)}%`, tone: isSpine ? 'ok' : 'danger' },
      { lbl: ml.physical, val: `${res.metrics.physicalRepairRetainedPct.toFixed(2)}%`, tone: 'amber' },
      { lbl: ml.cycle, val: `${res.metrics.medianCycleHours.toFixed(2)} h`, tone: isSpine ? 'ok' : 'danger' }
    ];
    dom.act2MetricsBar.replaceChildren(
      ...metricItems.map((m) => {
        const card = el('div', `kpi-card kpi-card-${m.tone}`);
        card.append(el('span', 'kpi-val', m.val), el('span', 'kpi-lbl', m.lbl));
        return card;
      })
    );
  }

  function renderAct3() {
    const res = evaluateAct3(state.act3.role, state.act3.queryType);
    dom.act3RoleRep.classList.toggle('is-active', res.role === 'regional_rep_east');
    dom.act3RoleVp.classList.toggle('is-active', res.role === 'regional_vp_national');
    dom.act3QueryHealth.classList.toggle('is-active', res.queryType === 'territory_health');
    dom.act3QueryCross.classList.toggle('is-active', res.queryType === 'cross_region_probe');

    const tone = res.allowed ? 'ok' : 'amber';
    setBadge(dom.act3Verdict, locale.verdicts[res.verdictCode], tone);

    const diag = locale.act3.diagnoses[res.diagnosisKey];
    const diagCard = el('div', res.allowed ? 'panel-card panel-card-ok' : 'panel-card panel-card-amber');
    diagCard.append(el('h3', '', diag.heading), el('p', '', diag.body));
    dom.act3DiagnosisCard.replaceChildren(diagCard);

    const actionCard = el('div', 'panel-card panel-card-indigo');
    const ul = el('ul', 'clean-list');
    res.recommendedActions.forEach((key) => {
      ul.append(el('li', '', locale.act3.actions[key]));
    });
    actionCard.append(ul);
    dom.act3ActionList.replaceChildren(actionCard);

    dom.act3ScopeFooter.textContent = `${locale.act3.scopePrefix}${res.warehouseSource} | ${locale.act3.boundaryPrefix}${res.scopeApplied}`;
  }

  function renderAct4() {
    const a4 = state.act4;
    const tone =
      lastAct4Verdict === 'PAUSED_FOR_HUMAN_EXCEPTION'
        ? 'amber'
        : lastAct4Verdict === 'ROLLED_BACK_BYTE_IDENTICAL'
          ? 'accent'
          : 'ok';
    setBadge(dom.act4Verdict, locale.verdicts[lastAct4Verdict] || lastAct4Verdict, tone);

    const hasPending = Boolean(a4.activeException && !a4.activeException.resolved);
    dom.act4BtnApprove.disabled = !hasPending;
    dom.act4BtnRollback.disabled = !hasPending;

    const c = locale.act4.counters;
    const cards = [
      { val: String(a4.routineAutoCount), lbl: c.routineAuto, tone: 'ok' },
      { val: String(a4.exceptionCount), lbl: c.exceptions, tone: 'amber' },
      { val: String(a4.rollbackCount), lbl: c.rollbacks, tone: 'ok' },
      {
        val: `${FLG21_BASELINES.irreducibleHumanCount} (${FLG21_BASELINES.irreducibleHumanPct}%)`,
        lbl: c.benchmarkFloor,
        tone: 'amber'
      }
    ];
    dom.act4Counters.replaceChildren(
      ...cards.map((item) => {
        const box = el('div', `kpi-card kpi-card-${item.tone}`);
        box.append(el('span', 'kpi-val', item.val), el('span', 'kpi-lbl', item.lbl));
        return box;
      })
    );

    if (!a4.activeException) {
      const idle = el('div', 'panel-card');
      idle.textContent = locale.act4.noExceptionText;
      dom.act4Dossier.replaceChildren(idle);
    } else {
      const exc = a4.activeException;
      const dl = locale.act4.dossierLabels;
      const box = el('div', exc.resolved ? 'panel-card panel-card-ok' : 'panel-card panel-card-amber');
      box.append(
        el('h3', '', dl.heading),
        makeMetricRow(dl.txId, exc.txId),
        makeMetricRow(dl.judgmentClass, exc.judgmentClass, 'mono-amber'),
        makeMetricRow(dl.owner, exc.ownerRole, 'mono-val'),
        makeMetricRow(dl.rollback, exc.rollbackToken, 'mono-ok'),
        makeMetricRow(dl.status, locale.verdicts[exc.status] || exc.status, exc.resolved ? 'mono-ok' : 'mono-amber')
      );
      dom.act4Dossier.replaceChildren(box);
    }

    const rows = a4.feed.map((item) => {
      const tr = el('tr');
      tr.append(
        el('td', 'mono-val', item.txId),
        el('td', '', item.policyLane),
        el('td', '', locale.act4.summaries[item.summaryKey]),
        el('td', 'mono-val', String(item.managerTouches)),
        el('td', 'mono-val', item.rollbackToken),
        el('td', '', locale.verdicts[item.status] || item.status)
      );
      return tr;
    });
    dom.act4FeedTbody.replaceChildren(...rows);
  }

  function renderAct5() {
    const res = evaluateAct5(state.act5);
    const isLight = res.recommendLightweight;

    const banner = el('div', isLight ? 'panel-card panel-card-amber' : 'panel-card panel-card-ok');
    banner.append(
      el('h3', '', isLight ? locale.act5.verdictLightweightTitle : locale.act5.verdictOrgOsTitle),
      el('p', '', isLight ? locale.act5.verdictLightweightBody : locale.act5.verdictOrgOsBody)
    );
    dom.act5VerdictBanner.replaceChildren(banner);

    const phaseCards = res.phases.map((p) => {
      const card = el('div', isLight ? 'panel-card' : 'panel-card panel-card-indigo');
      card.append(
        el('h3', '', locale.act5.phaseTitles[p.key]),
        el('p', '', locale.act5.phaseDescs[p.key])
      );
      return card;
    });
    dom.act5RoadmapGrid.replaceChildren(...phaseCards);

    dom.act5SummaryPreview.textContent = buildBoardroomSummaryMarkdown(state, locale);
  }

  function renderAll() {
    renderStepper();
    renderHeader();
    renderAct1();
    renderAct2();
    renderAct3();
    renderAct4();
    renderAct5();
  }

  // Bind navigation & global controls
  dom.btnPrev.addEventListener('click', () => {
    if (state.activeAct > 1) {
      state.activeAct -= 1;
      renderAll();
    }
  });

  dom.btnNext.addEventListener('click', () => {
    if (state.activeAct < 5) {
      state.activeAct += 1;
      renderAll();
    }
  });

  dom.btnReset.addEventListener('click', () => {
    state = createInitialState();
    lastAct4Verdict = 'AUTO_EXECUTED_HOTL';
    syncAct5InputsFromState();
    dom.act5CopyStatus.textContent = '';
    renderAll();
  });

  dom.btnPrint.addEventListener('click', () => {
    window.print();
  });

  // Act 1 listeners
  dom.act1BtnHire.addEventListener('click', () => {
    state.act1.strategy = 'hire_more_staff';
    renderAct1();
    renderAct5();
  });
  dom.act1BtnCopilot.addEventListener('click', () => {
    state.act1.strategy = 'personal_copilot';
    renderAct1();
    renderAct5();
  });
  dom.act1BtnOrgOs.addEventListener('click', () => {
    state.act1.strategy = 'nexusclaw_hotl';
    renderAct1();
    renderAct5();
  });
  dom.act1TrackOverall.addEventListener('click', () => {
    state.act1.track = 'OVERALL';
    renderAct1();
    renderAct5();
  });
  dom.act1TrackO4.addEventListener('click', () => {
    state.act1.track = 'O4';
    renderAct1();
    renderAct5();
  });

  // Act 2 listeners
  dom.act2ModeLegacy.addEventListener('click', () => {
    state.act2.mode = 'legacy_chat_relay';
    renderAct2();
    renderAct5();
  });
  dom.act2ModeSpine.addEventListener('click', () => {
    state.act2.mode = 'nexusclaw_object_spine';
    renderAct2();
    renderAct5();
  });
  dom.act2BtnAdvance.addEventListener('click', () => {
    state.act2.stageIndex = (state.act2.stageIndex + 1) % 5;
    renderAct2();
    renderAct5();
  });
  dom.act2BtnTurnover.addEventListener('click', () => {
    state.act2.turnoverSimulated = !state.act2.turnoverSimulated;
    renderAct2();
    renderAct5();
  });

  // Act 3 listeners
  dom.act3RoleRep.addEventListener('click', () => {
    state.act3.role = 'regional_rep_east';
    renderAct3();
    renderAct5();
  });
  dom.act3RoleVp.addEventListener('click', () => {
    state.act3.role = 'regional_vp_national';
    renderAct3();
    renderAct5();
  });
  dom.act3QueryHealth.addEventListener('click', () => {
    state.act3.queryType = 'territory_health';
    renderAct3();
    renderAct5();
  });
  dom.act3QueryCross.addEventListener('click', () => {
    state.act3.queryType = 'cross_region_probe';
    renderAct3();
    renderAct5();
  });

  // Act 4 listeners
  function dispatchAct4(evt) {
    const out = applyAct4Event(state.act4, evt);
    state.act4 = out.state;
    lastAct4Verdict = out.verdictCode;
    renderAct4();
    renderAct5();
  }
  dom.act4BtnQuote.addEventListener('click', () => dispatchAct4('feed_routine_quote'));
  dom.act4BtnOrder.addEventListener('click', () => dispatchAct4('feed_routine_order'));
  dom.act4BtnExcDiscount.addEventListener('click', () => dispatchAct4('inject_pricing_exception'));
  dom.act4BtnExcLegal.addEventListener('click', () => dispatchAct4('inject_legal_exception'));
  dom.act4BtnApprove.addEventListener('click', () => dispatchAct4('approve_exception'));
  dom.act4BtnRollback.addEventListener('click', () => dispatchAct4('rollback_exception'));

  // Act 5 listeners
  function syncAct5InputsFromState() {
    dom.act5Headcount.value = state.act5.headcount;
    dom.act5Horizon.value = state.act5.horizon;
    dom.act5Pain.value = state.act5.handoffPain;
    dom.act5StackIm.checked = state.act5.stacks.im;
    dom.act5StackOa.checked = state.act5.stacks.oa;
    dom.act5StackErp.checked = state.act5.stacks.erp;
    dom.act5StackDw.checked = state.act5.stacks.dw;
  }

  function readAct5Inputs() {
    state.act5 = {
      headcount: dom.act5Headcount.value,
      horizon: dom.act5Horizon.value,
      handoffPain: dom.act5Pain.value,
      stacks: {
        im: dom.act5StackIm.checked,
        oa: dom.act5StackOa.checked,
        erp: dom.act5StackErp.checked,
        dw: dom.act5StackDw.checked
      }
    };
    renderAct5();
  }

  [
    dom.act5Headcount,
    dom.act5Horizon,
    dom.act5Pain,
    dom.act5StackIm,
    dom.act5StackOa,
    dom.act5StackErp,
    dom.act5StackDw
  ].forEach((input) => input.addEventListener('change', readAct5Inputs));

  dom.act5BtnCopy.addEventListener('click', async () => {
    const md = buildBoardroomSummaryMarkdown(state, locale);
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(md);
        dom.act5CopyStatus.textContent = locale.act5.copied;
      } else {
        dom.act5CopyStatus.textContent = locale.act5.copyFallback;
      }
    } catch {
      dom.act5CopyStatus.textContent = locale.act5.copyFallback;
    }
  });

  dom.act5BtnDownload.addEventListener('click', () => {
    const md = buildBoardroomSummaryMarkdown(state, locale);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = localeKey === 'zh'
      ? 'nexusclaw-org-os-boardroom-summary-zh.md'
      : 'nexusclaw-org-os-boardroom-summary-en.md';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (event) => {
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (event.key >= '1' && event.key <= '5') {
      state.activeAct = Number(event.key);
      renderAll();
    } else if (event.key === 'ArrowRight' && state.activeAct < 5) {
      state.activeAct += 1;
      renderAll();
    } else if (event.key === 'ArrowLeft' && state.activeAct > 1) {
      state.activeAct -= 1;
      renderAll();
    } else if (event.key === 'r' || event.key === 'R') {
      state = createInitialState();
      lastAct4Verdict = 'AUTO_EXECUTED_HOTL';
      syncAct5InputsFromState();
      renderAll();
    } else if (event.key === 'p' || event.key === 'P') {
      event.preventDefault();
      window.print();
    }
  });

  syncAct5InputsFromState();
  renderAll();
  return { getState: () => state };
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBoardroomDemo);
  } else {
    initBoardroomDemo();
  }
}
