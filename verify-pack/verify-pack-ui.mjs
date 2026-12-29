/**
 * NexusClaw Module 75: Strict-CSP UI Controller for ZH & EN Verify Packs
 * Constraints verified by automated test suite:
 * - Zero inline CSS property mutations on DOM elements
 * - Zero raw HTML string injection sinks (strictly createElement + textContent + replaceChildren)
 * - Zero CJK characters (all locale labels read from HTML data-* attributes)
 * - 100% DOM ID parity across verify-pack/index.html and verify-pack-en/index.html
 */

import { simulateOrgWorkflow } from "./verify-pack-core.mjs";

export const REQUIRED_DOM_IDS = Object.freeze([
  "vp-sim-root",
  "vp-i18n-dict",
  "vp-src-badge",
  "vp-scenario-select",
  "vp-scale-select",
  "vp-exception-toggle",
  "vp-exception-class",
  "vp-reset-btn",
  "vp-boundary-banner",
  "vp-kpi-human-hours",
  "vp-kpi-copilot-hours",
  "vp-kpi-hotl-hours",
  "vp-kpi-human-loss",
  "vp-kpi-copilot-loss",
  "vp-kpi-hotl-loss",
  "vp-kpi-human-touches",
  "vp-kpi-copilot-touches",
  "vp-kpi-hotl-touches",
  "vp-bar-human",
  "vp-bar-copilot",
  "vp-bar-hotl",
  "vp-paradox-callout",
  "vp-hotl-verdict",
  "vp-rollback-badge",
  "vp-hop-tbody"
]);

function byId(doc, id) {
  return doc.getElementById(id);
}

function setText(el, value) {
  if (el) {
    el.textContent = String(value);
  }
}

function readDict(dictEl) {
  const ds = dictEl ? dictEl.dataset : {};
  return {
    srcPrefix: ds.srcPrefix || "Source:",
    srcDirect: ds.srcDirect || "Direct",
    unitHours: ds.unitHours || "h",
    lossPrefix: ds.lossPrefix || "Handoff Context Loss:",
    touchesPrefix: ds.touchesPrefix || "Human Sign-Offs:",
    paradoxWorse: ds.paradoxWorse || "Coordination Paradox triggered: Copilot Silo is slower than Human Relay",
    paradoxFlat: ds.paradoxFlat || "Copilot Silo trims local typing but leaves human wait queues saturated",
    verdictGreen: ds.verdictGreen || "HOTL Green Lane: routine policy checks passed, pre-commit rollback snapshot armed",
    verdictEscalated: ds.verdictEscalated || "Irreducible Human Judgment: auto-closure blocked, pre-assembled dossier escalated to",
    boundaryLight: ds.boundaryLight || "Under 25 staff or 1-2 week POC: use Dify / Coze / n8n directly instead of deploying a full Org OS.",
    rollbackPrefix: ds.rollbackPrefix || "Rollback Snapshot:",
    compressionPrefix: ds.compressionPrefix || "Speedup vs Human Relay:",
    laneGreenTag: ds.laneGreenTag || "HOTL Auto + Rollback",
    laneHumanTag: ds.laneHumanTag || "Human Authority Gate"
  };
}

function sanitizeSrcParam(raw) {
  if (!raw) return "";
  return raw.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
}

export function mountVerifyPack(doc = document, loc = window.location) {
  const root = byId(doc, "vp-sim-root");
  if (!root) return null;

  const dict = readDict(byId(doc, "vp-i18n-dict"));
  const srcBadge = byId(doc, "vp-src-badge");
  const scenarioEl = byId(doc, "vp-scenario-select");
  const scaleEl = byId(doc, "vp-scale-select");
  const excToggleEl = byId(doc, "vp-exception-toggle");
  const excClassEl = byId(doc, "vp-exception-class");
  const resetBtn = byId(doc, "vp-reset-btn");
  const boundaryBanner = byId(doc, "vp-boundary-banner");
  const paradoxCallout = byId(doc, "vp-paradox-callout");
  const hotlVerdict = byId(doc, "vp-hotl-verdict");
  const rollbackBadge = byId(doc, "vp-rollback-badge");
  const tbody = byId(doc, "vp-hop-tbody");

  const params = new URLSearchParams(loc ? loc.search : "");
  const cleanSrc = sanitizeSrcParam(params.get("src"));
  setText(srcBadge, `${dict.srcPrefix} ${cleanSrc || dict.srcDirect}`);

  function render() {
    const excActive = Boolean(excToggleEl && excToggleEl.checked);
    if (excClassEl) {
      excClassEl.disabled = !excActive;
    }

    const res = simulateOrgWorkflow({
      scenarioId: scenarioEl ? scenarioEl.value : "multi_role_rfp",
      teamScale: scaleEl ? scaleEl.value : "mid_200",
      exceptionTriggered: excActive,
      exceptionClass: excClassEl ? excClassEl.value : "strategic_pricing_exception"
    });

    setText(byId(doc, "vp-kpi-human-hours"), `${res.humanRelay.medianHours.toFixed(2)} ${dict.unitHours}`);
    setText(byId(doc, "vp-kpi-copilot-hours"), `${res.copilotSilo.medianHours.toFixed(2)} ${dict.unitHours}`);
    setText(byId(doc, "vp-kpi-hotl-hours"), `${res.hotlOrgOs.medianHours.toFixed(2)} ${dict.unitHours}`);

    setText(byId(doc, "vp-kpi-human-loss"), `${dict.lossPrefix} ${res.humanRelay.contextLossPct.toFixed(1)}%`);
    setText(byId(doc, "vp-kpi-copilot-loss"), `${dict.lossPrefix} ${res.copilotSilo.contextLossPct.toFixed(1)}%`);
    setText(byId(doc, "vp-kpi-hotl-loss"), `${dict.lossPrefix} ${res.hotlOrgOs.contextLossPct.toFixed(1)}%`);

    setText(byId(doc, "vp-kpi-human-touches"), `${dict.touchesPrefix} ${res.humanRelay.approvalTouches}`);
    setText(byId(doc, "vp-kpi-copilot-touches"), `${dict.touchesPrefix} ${res.copilotSilo.approvalTouches}`);
    setText(byId(doc, "vp-kpi-hotl-touches"), `${dict.touchesPrefix} ${res.hotlOrgOs.approvalTouches}`);

    const barHuman = byId(doc, "vp-bar-human");
    const barCopilot = byId(doc, "vp-bar-copilot");
    const barHotl = byId(doc, "vp-bar-hotl");
    if (barHuman) barHuman.value = res.humanRelay.barPct;
    if (barCopilot) barCopilot.value = res.copilotSilo.barPct;
    if (barHotl) barHotl.value = res.hotlOrgOs.barPct;

    if (boundaryBanner) {
      boundaryBanner.classList.toggle("is-hidden", !res.boundaryAdvice.useLighterTools);
      setText(boundaryBanner, dict.boundaryLight);
    }

    if (paradoxCallout) {
      const sign = res.copilotSilo.coordinationParadoxDeltaPct >= 0 ? "+" : "";
      const summaryLine = res.copilotSilo.isSlowerThanHumanRelay
        ? `${dict.paradoxWorse} (${sign}${res.copilotSilo.coordinationParadoxDeltaPct.toFixed(1)}%)`
        : `${dict.paradoxFlat} (${sign}${res.copilotSilo.coordinationParadoxDeltaPct.toFixed(1)}%)`;
      setText(paradoxCallout, summaryLine);
      paradoxCallout.classList.toggle("callout-rose", res.copilotSilo.isSlowerThanHumanRelay);
      paradoxCallout.classList.toggle("callout-warn", !res.copilotSilo.isSlowerThanHumanRelay);
    }

    if (hotlVerdict) {
      const verdictText = res.exceptionTriggered
        ? `${dict.verdictEscalated} ${res.hotlOrgOs.escalatedAuthority} | ${dict.compressionPrefix} ${res.hotlOrgOs.compressionVsHumanX.toFixed(2)}x`
        : `${dict.verdictGreen} | ${dict.compressionPrefix} ${res.hotlOrgOs.compressionVsHumanX.toFixed(2)}x`;
      setText(hotlVerdict, verdictText);
      hotlVerdict.classList.toggle("callout-warn", res.exceptionTriggered);
      hotlVerdict.classList.toggle("callout-ok", !res.exceptionTriggered);
    }

    setText(rollbackBadge, `${dict.rollbackPrefix} ${res.hotlOrgOs.rollbackHandle}`);

    if (tbody) {
      const frag = doc.createDocumentFragment();
      for (const hop of res.hopTimeline) {
        const tr = doc.createElement("tr");
        const cells = [
          { text: hop.stageCode, cls: "" },
          { text: `${hop.humanHours.toFixed(2)} ${dict.unitHours}`, cls: "num" },
          { text: `${hop.copilotHours.toFixed(2)} ${dict.unitHours}`, cls: "num" },
          { text: `${hop.hotlHours.toFixed(2)} ${dict.unitHours}`, cls: "num" },
          { text: `${hop.hotlActor} (${hop.rollbackReady ? dict.laneGreenTag : dict.laneHumanTag})`, cls: "" }
        ];
        for (const c of cells) {
          const td = doc.createElement("td");
          if (c.cls) td.className = c.cls;
          td.textContent = c.text;
          tr.appendChild(td);
        }
        frag.appendChild(tr);
      }
      tbody.replaceChildren(frag);
    }

    return res;
  }

  if (scenarioEl) scenarioEl.addEventListener("change", render);
  if (scaleEl) scaleEl.addEventListener("change", render);
  if (excToggleEl) excToggleEl.addEventListener("change", render);
  if (excClassEl) excClassEl.addEventListener("change", render);
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (scenarioEl) scenarioEl.value = "multi_role_rfp";
      if (scaleEl) scaleEl.value = "mid_200";
      if (excToggleEl) excToggleEl.checked = false;
      if (excClassEl) excClassEl.value = "strategic_pricing_exception";
      render();
    });
  }

  return render();
}

if (typeof document !== "undefined" && typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => mountVerifyPack(document, window.location));
  } else {
    mountVerifyPack(document, window.location);
  }
}
