/**
 * NexusClaw Branded Social Cover Studio — Interactive Controller
 * Zero external dependencies, strict CSP safe (no innerHTML, no inline styles/handlers).
 */

import { COVER_PRESETS_30 } from './cover-presets-data.mjs';
import { validateCoverFields } from './cover-validator.mjs';

const RATIO_META = Object.freeze({
  '3:4': {
    className: 'ratio-3x4',
    width: '1080',
    height: '1440',
    label: '3:4 · 1080×1440 px · 抖音竖封面 & 视频号主页卡片',
  },
  '4:3': {
    className: 'ratio-4x3',
    width: '1440',
    height: '1080',
    label: '4:3 · 1440×1080 px · 抖音横封面 & 视频号分享卡片',
  },
});

const ZOOM_CLASSES = ['zoom-40', 'zoom-50', 'zoom-65', 'zoom-100'];

function byId(id) {
  return document.getElementById(id);
}

function initCoverStudio() {
  const els = {
    btnRatio3x4: byId('btn-ratio-3x4'),
    btnRatio4x3: byId('btn-ratio-4x3'),
    btnToggleGuides: byId('btn-toggle-guides'),
    btnExportMode: byId('btn-export-mode'),
    btnExitExport: byId('btn-exit-export'),
    exportExitBar: byId('export-exit-bar'),
    filterLocale: byId('filter-locale'),
    presetSelect: byId('preset-select'),
    presetCounter: byId('preset-counter'),
    btnResetPreset: byId('btn-reset-preset'),
    btnCopyJson: byId('btn-copy-json'),
    copyFeedback: byId('copy-feedback'),
    complianceBadge: byId('compliance-badge'),
    widthMeter3x4: byId('width-meter-3x4'),
    widthMeter4x3: byId('width-meter-4x3'),
    complianceIssues: byId('compliance-issues'),
    activeLocaleTag: byId('active-locale-tag'),
    inputLocale: byId('input-locale'),
    inputEpisodeTag: byId('input-episode-tag'),
    inputTitle: byId('input-title'),
    inputSubtitle: byId('input-subtitle'),
    inputValuePill: byId('input-value-pill'),
    inputChips: [
      byId('input-chip-0'),
      byId('input-chip-1'),
      byId('input-chip-2'),
      byId('input-chip-3'),
    ],
    inputFooter: byId('input-footer'),
    previewMeta: byId('preview-meta'),
    btnZoom40: byId('btn-zoom-40'),
    btnZoom50: byId('btn-zoom-50'),
    btnZoom65: byId('btn-zoom-65'),
    btnZoom100: byId('btn-zoom-100'),
    stageFrame: byId('stage-frame'),
    exportStage: byId('cover-export-stage'),
    safeWidthGuides: byId('safe-width-guides'),
    renderEpisodeTag: byId('render-episode-tag'),
    renderTitle: byId('render-title'),
    renderSubtitle: byId('render-subtitle'),
    renderValuePill: byId('render-value-pill'),
    renderChips: [
      byId('render-chip-0'),
      byId('render-chip-1'),
      byId('render-chip-2'),
      byId('render-chip-3'),
    ],
    renderFooter: byId('render-footer'),
  };

  const state = {
    ratio: '3:4',
    zoom: 'zoom-50',
    showGuides: false,
    exportMode: false,
    activePresetId: COVER_PRESETS_30[0].id,
    fields: clonePreset(COVER_PRESETS_30[0]),
  };

  function clonePreset(preset) {
    return {
      id: preset.id,
      locale: preset.locale,
      episodeTag: preset.episodeTag,
      title: preset.title,
      subtitle: preset.subtitle,
      valuePill: preset.valuePill,
      chips: [...preset.chips],
      footer: preset.footer,
    };
  }

  function populatePresetSelect(localeFilter) {
    const filtered = localeFilter === 'all'
      ? COVER_PRESETS_30
      : COVER_PRESETS_30.filter((item) => item.locale === localeFilter);

    els.presetSelect.textContent = '';
    for (const preset of filtered) {
      const opt = document.createElement('option');
      opt.value = preset.id;
      opt.textContent = `${preset.id} · ${preset.title.replace(/\n/g, ' ')}`;
      els.presetSelect.appendChild(opt);
    }

    els.presetCounter.textContent = `${filtered.length} / ${COVER_PRESETS_30.length}`;
    if (filtered.length > 0) {
      const keepCurrent = filtered.some((item) => item.id === state.activePresetId);
      const nextId = keepCurrent ? state.activePresetId : filtered[0].id;
      els.presetSelect.value = nextId;
      loadPresetById(nextId);
    }
  }

  function loadPresetById(id) {
    const found = COVER_PRESETS_30.find((item) => item.id === id) || COVER_PRESETS_30[0];
    state.activePresetId = found.id;
    state.fields = clonePreset(found);
    syncInputsFromState();
    renderAll();
  }

  function syncInputsFromState() {
    els.inputLocale.value = state.fields.locale;
    els.inputEpisodeTag.value = state.fields.episodeTag;
    els.inputTitle.value = state.fields.title;
    els.inputSubtitle.value = state.fields.subtitle;
    els.inputValuePill.value = state.fields.valuePill;
    els.inputFooter.value = state.fields.footer;
    els.inputChips.forEach((input, idx) => {
      input.value = state.fields.chips[idx] || '';
    });
  }

  function readFieldsFromInputs() {
    state.fields = {
      id: state.activePresetId,
      locale: els.inputLocale.value,
      episodeTag: els.inputEpisodeTag.value,
      title: els.inputTitle.value,
      subtitle: els.inputSubtitle.value,
      valuePill: els.inputValuePill.value,
      chips: els.inputChips.map((input) => input.value),
      footer: els.inputFooter.value,
    };
  }

  function setRatio(ratio) {
    state.ratio = ratio === '4:3' ? '4:3' : '3:4';
    const meta = RATIO_META[state.ratio];

    els.stageFrame.classList.remove('ratio-3x4', 'ratio-4x3');
    els.stageFrame.classList.add(meta.className);
    els.exportStage.classList.remove('ratio-3x4', 'ratio-4x3');
    els.exportStage.classList.add(meta.className);
    els.exportStage.setAttribute('data-ratio', state.ratio);
    els.exportStage.setAttribute('data-width', meta.width);
    els.exportStage.setAttribute('data-height', meta.height);
    els.previewMeta.textContent = meta.label;

    const is3x4 = state.ratio === '3:4';
    els.btnRatio3x4.classList.toggle('btn-active', is3x4);
    els.btnRatio3x4.setAttribute('aria-pressed', String(is3x4));
    els.btnRatio4x3.classList.toggle('btn-active', !is3x4);
    els.btnRatio4x3.setAttribute('aria-pressed', String(!is3x4));

    renderCompliance();
  }

  function setZoom(zoomClass) {
    state.zoom = ZOOM_CLASSES.includes(zoomClass) ? zoomClass : 'zoom-50';
    for (const cls of ZOOM_CLASSES) {
      els.stageFrame.classList.remove(cls);
    }
    els.stageFrame.classList.add(state.zoom);

    const zoomMap = {
      'zoom-40': els.btnZoom40,
      'zoom-50': els.btnZoom50,
      'zoom-65': els.btnZoom65,
      'zoom-100': els.btnZoom100,
    };
    for (const [cls, btn] of Object.entries(zoomMap)) {
      btn.classList.toggle('btn-active', cls === state.zoom);
    }
  }

  function setGuides(visible) {
    state.showGuides = Boolean(visible);
    els.safeWidthGuides.classList.toggle('hidden', !state.showGuides);
    els.btnToggleGuides.classList.toggle('btn-active', state.showGuides);
    els.btnToggleGuides.setAttribute('aria-pressed', String(state.showGuides));
  }

  function setExportMode(enabled) {
    if (enabled) {
      const report = validateCoverFields(state.fields, { checkBothRatios: true, activeRatio: state.ratio });
      if (!report.valid) {
        return;
      }
    }
    state.exportMode = Boolean(enabled);
    document.body.classList.toggle('export-mode', state.exportMode);
  }

  function renderPreview() {
    const isEn = state.fields.locale === 'en-US';
    els.exportStage.classList.toggle('locale-en', isEn);
    els.exportStage.classList.toggle('locale-zh', !isEn);
    els.activeLocaleTag.textContent = state.fields.locale;

    els.renderEpisodeTag.textContent = state.fields.episodeTag;
    els.renderTitle.textContent = state.fields.title;
    els.renderSubtitle.textContent = state.fields.subtitle;
    els.renderValuePill.textContent = state.fields.valuePill;
    els.renderFooter.textContent = state.fields.footer;

    els.renderChips.forEach((chipEl, idx) => {
      chipEl.textContent = state.fields.chips[idx] || '';
    });
  }

  function renderCompliance() {
    const report = validateCoverFields(state.fields, { checkBothRatios: true, activeRatio: state.ratio });
    const m3 = report.widthMetrics['3:4'];
    const m4 = report.widthMetrics['4:3'];

    els.widthMeter3x4.textContent = `${m3.widthPercent.toFixed(1)}% (${m3.estimatedPx}/${m3.canvasWidth}px)`;
    els.widthMeter3x4.className = m3.withinSafeWidth ? 'width-ok' : 'width-over';

    els.widthMeter4x3.textContent = `${m4.widthPercent.toFixed(1)}% (${m4.estimatedPx}/${m4.canvasWidth}px)`;
    els.widthMeter4x3.className = m4.withinSafeWidth ? 'width-ok' : 'width-over';

    els.complianceIssues.textContent = '';

    if (!report.valid) {
      els.complianceBadge.textContent = `BLOCKED · ${report.errors.length} 项违规`;
      els.complianceBadge.className = 'status-badge status-block';
      els.btnExportMode.disabled = true;
    } else if (report.warnings.length > 0) {
      els.complianceBadge.textContent = `WARN · ${report.warnings.length} 项宽度提醒`;
      els.complianceBadge.className = 'status-badge status-warn';
      els.btnExportMode.disabled = false;
    } else {
      els.complianceBadge.textContent = 'PASS · 双比例可导出';
      els.complianceBadge.className = 'status-badge status-pass';
      els.btnExportMode.disabled = false;
    }

    if (report.issues.length === 0) {
      const li = document.createElement('li');
      li.className = 'compliance-item compliance-item-ok';
      li.textContent = '零 URL / 零域名 / 零二维码 / 零违禁词 / 4 芯片齐全 / 3:4 与 4:3 主标题均 ≤84% 安全宽度。';
      els.complianceIssues.appendChild(li);
      return;
    }

    for (const issue of report.issues) {
      const li = document.createElement('li');
      li.className = issue.severity === 'error'
        ? 'compliance-item compliance-item-err'
        : 'compliance-item compliance-item-warn';
      li.textContent = `[${issue.code}] (${issue.field}) ${issue.message}`;
      els.complianceIssues.appendChild(li);
    }
  }

  function renderAll() {
    renderPreview();
    renderCompliance();
  }

  // Event bindings
  els.btnRatio3x4.addEventListener('click', () => setRatio('3:4'));
  els.btnRatio4x3.addEventListener('click', () => setRatio('4:3'));
  els.btnToggleGuides.addEventListener('click', () => setGuides(!state.showGuides));
  els.btnExportMode.addEventListener('click', () => setExportMode(true));
  els.btnExitExport.addEventListener('click', () => setExportMode(false));

  els.btnZoom40.addEventListener('click', () => setZoom('zoom-40'));
  els.btnZoom50.addEventListener('click', () => setZoom('zoom-50'));
  els.btnZoom65.addEventListener('click', () => setZoom('zoom-65'));
  els.btnZoom100.addEventListener('click', () => setZoom('zoom-100'));

  els.filterLocale.addEventListener('change', () => {
    populatePresetSelect(els.filterLocale.value);
  });

  els.presetSelect.addEventListener('change', () => {
    loadPresetById(els.presetSelect.value);
  });

  els.btnResetPreset.addEventListener('click', () => {
    loadPresetById(state.activePresetId);
    els.copyFeedback.textContent = `已恢复预设 ${state.activePresetId}`;
  });

  els.btnCopyJson.addEventListener('click', async () => {
    const payload = JSON.stringify(state.fields, null, 2);
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(payload);
        els.copyFeedback.textContent = `已复制 ${state.fields.id} 封面 JSON`;
      } else {
        els.copyFeedback.textContent = '当前离线环境不支持剪贴板 API，请从控制台导出。';
      }
    } catch {
      els.copyFeedback.textContent = '剪贴板写入受限，请允许本地权限后重试。';
    }
  });

  const liveInputs = [
    els.inputLocale,
    els.inputEpisodeTag,
    els.inputTitle,
    els.inputSubtitle,
    els.inputValuePill,
    els.inputFooter,
    ...els.inputChips,
  ];
  for (const input of liveInputs) {
    input.addEventListener('input', () => {
      readFieldsFromInputs();
      renderAll();
    });
    input.addEventListener('change', () => {
      readFieldsFromInputs();
      renderAll();
    });
  }

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && state.exportMode) {
      setExportMode(false);
    }
  });

  // Boot
  populatePresetSelect('all');
  setRatio('3:4');
  setZoom('zoom-50');
  setGuides(false);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCoverStudio);
  } else {
    initCoverStudio();
  }
}
