/**
 * Tool 9: Enterprise AI Governance Topology SVG Blueprint Studio — Browser UI Controller
 * Zero external dependencies, strict-CSP safe (zero inline styles, safe DOMParser SVG mounting).
 */
import {
  STACK_CATALOG,
  ARCHITECTURE_PRESETS,
  buildArchitectureBlueprint
} from './arch-core.mjs';

const $ = (id) => document.getElementById(id);

const state = {
  dataLayer: [...ARCHITECTURE_PRESETS.medical_dw.dataLayer],
  orchestratorLayer: [...ARCHITECTURE_PRESETS.medical_dw.orchestratorLayer],
  collaborationLayer: [...ARCHITECTURE_PRESETS.medical_dw.collaborationLayer],
  deploymentCompliance: [...ARCHITECTURE_PRESETS.medical_dw.deploymentCompliance],
  activeCodeTab: 'mermaid',
  lastResult: null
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

function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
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

function renderCheckboxGroup(containerEl, groupKey, items) {
  containerEl.replaceChildren();
  const selectedSet = new Set(state[groupKey]);

  for (const item of items) {
    const label = document.createElement('label');
    label.className = 'select-card';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = item.id;
    cb.checked = selectedSet.has(item.id);
    cb.addEventListener('change', () => {
      if (cb.checked) {
        if (!state[groupKey].includes(item.id)) state[groupKey].push(item.id);
      } else {
        state[groupKey] = state[groupKey].filter((x) => x !== item.id);
      }
      renderOutput();
    });

    const body = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'select-card-title';
    title.textContent = item.label;

    const sub = document.createElement('div');
    sub.className = 'select-card-sub';
    sub.textContent = item.desc;

    body.append(title, sub);
    label.append(cb, body);
    containerEl.appendChild(label);
  }
}

function renderAllSelectors() {
  renderCheckboxGroup($('arch-group-data'), 'dataLayer', STACK_CATALOG.dataLayer);
  renderCheckboxGroup($('arch-group-orch'), 'orchestratorLayer', STACK_CATALOG.orchestratorLayer);
  renderCheckboxGroup($('arch-group-collab'), 'collaborationLayer', STACK_CATALOG.collaborationLayer);
  renderCheckboxGroup($('arch-group-deploy'), 'deploymentCompliance', STACK_CATALOG.deploymentCompliance);
}

function renderPresets() {
  const bar = $('arch-preset-bar');
  bar.replaceChildren();
  for (const preset of Object.values(ARCHITECTURE_PRESETS)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm';
    btn.textContent = preset.label;
    btn.addEventListener('click', () => {
      state.dataLayer = [...preset.dataLayer];
      state.orchestratorLayer = [...preset.orchestratorLayer];
      state.collaborationLayer = [...preset.collaborationLayer];
      state.deploymentCompliance = [...preset.deploymentCompliance];
      renderAllSelectors();
      renderOutput();
      showToast(`已切换预设：${preset.label}`);
    });
    bar.appendChild(btn);
  }
}

function mountSvgSafely(containerEl, svgString) {
  containerEl.replaceChildren();
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');
  const root = doc.documentElement;
  if (root && root.tagName.toLowerCase() === 'svg') {
    containerEl.appendChild(document.importNode(root, true));
  }
}

function renderCodeView() {
  if (!state.lastResult) return;
  const tabMermaid = $('arch-tab-mermaid');
  const tabMd = $('arch-tab-markdown');
  const tabSvg = $('arch-tab-svg-src');
  const codePre = $('arch-code-output');

  tabMermaid.classList.toggle('btn-active', state.activeCodeTab === 'mermaid');
  tabMd.classList.toggle('btn-active', state.activeCodeTab === 'markdown');
  tabSvg.classList.toggle('btn-active', state.activeCodeTab === 'svg');

  if (state.activeCodeTab === 'mermaid') {
    codePre.textContent = state.lastResult.mermaid;
  } else if (state.activeCodeTab === 'markdown') {
    codePre.textContent = state.lastResult.markdown;
  } else {
    codePre.textContent = state.lastResult.svg;
  }
}

function renderOutput() {
  const result = buildArchitectureBlueprint({
    dataLayer: state.dataLayer,
    orchestratorLayer: state.orchestratorLayer,
    collaborationLayer: state.collaborationLayer,
    deploymentCompliance: state.deploymentCompliance
  });
  state.lastResult = result;

  // KPI summary
  $('arch-kpi-nodes').textContent = String(result.stats.selectedNodeCount);
  $('arch-kpi-gates').textContent = String(result.stats.activeGateCount);
  $('arch-kpi-sdks').textContent = String(result.applicability.recommendedSdks.length);
  $('arch-kpi-mode').textContent =
    result.applicability.verdictCode === 'LIGHTWEIGHT_TOOLS_FIRST'
      ? '轻量工具优先'
      : result.applicability.verdictCode === 'FULL_DETERMINISTIC_GOVERNANCE'
        ? '五层全栈治理'
        : '旁路边车模式';

  // Applicability Banner
  const banner = $('arch-applicability-banner');
  const toneClass =
    result.applicability.tone === 'ok'
      ? 'posture-ok'
      : result.applicability.tone === 'warn'
        ? 'posture-warn'
        : 'posture-ok';
  banner.className = `posture-banner ${toneClass}`;
  $('arch-applicability-title').textContent = result.applicability.title;
  $('arch-applicability-summary').textContent = result.applicability.summary;
  $('arch-applicability-mode').textContent = result.applicability.recommendedMode;

  const sdkList = $('arch-sdk-list');
  sdkList.replaceChildren();
  for (const sdk of result.applicability.recommendedSdks) {
    const li = document.createElement('li');
    li.textContent = sdk;
    sdkList.appendChild(li);
  }

  const caveatList = $('arch-caveat-list');
  caveatList.replaceChildren();
  for (const cav of result.applicability.residualCaveats) {
    const li = document.createElement('li');
    li.textContent = cav;
    caveatList.appendChild(li);
  }

  // Mount vector SVG diagram
  mountSvgSafely($('arch-svg-stage'), result.svg);

  // Code preview
  renderCodeView();
}

function bindEvents() {
  $('arch-tab-mermaid').addEventListener('click', () => {
    state.activeCodeTab = 'mermaid';
    renderCodeView();
  });
  $('arch-tab-markdown').addEventListener('click', () => {
    state.activeCodeTab = 'markdown';
    renderCodeView();
  });
  $('arch-tab-svg-src').addEventListener('click', () => {
    state.activeCodeTab = 'svg';
    renderCodeView();
  });

  $('arch-download-svg-btn').addEventListener('click', () => {
    if (!state.lastResult) return;
    downloadBlob(state.lastResult.svg, 'nexusclaw-governance-topology.svg', 'image/svg+xml;charset=utf-8');
  });

  $('arch-copy-mermaid-btn').addEventListener('click', () => {
    if (!state.lastResult) return;
    copyText(state.lastResult.mermaid, ' Mermaid 拓扑代码');
  });

  $('arch-download-md-btn').addEventListener('click', () => {
    if (!state.lastResult) return;
    downloadBlob(state.lastResult.markdown, 'nexusclaw-architecture-spec.md', 'text/markdown;charset=utf-8');
  });

  $('arch-copy-active-btn').addEventListener('click', () => {
    copyText($('arch-code-output').textContent || '', '当前代码视图');
  });

  $('arch-print-btn').addEventListener('click', () => {
    window.print();
  });
}

function init() {
  renderPresets();
  renderAllSelectors();
  bindEvents();
  renderOutput();
}

init();
