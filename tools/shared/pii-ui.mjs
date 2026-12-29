import {
  PRESETS,
  ROLES,
  ENTITY_LABELS,
  compareEngines,
  restoreByRole
} from './pii-core.mjs';
import {
  copyToClipboard,
  downloadTextFile,
  createEl
} from './dom-helpers.mjs';

const state = {
  presetId: PRESETS[0].id,
  text: PRESETS[0].sample,
  roleId: 'frontline_rep',
  lastResult: null,
  lastRestore: null
};

function renderHighlightedNaive(container, source, comparison) {
  container.textContent = '';
  const { naive, leakedByNaive, falsePositivesByNaive } = comparison;
  const fpSet = new Set(falsePositivesByNaive.map((f) => `${f.start}:${f.end}`));

  // Merge naive findings and leaked spans into non-overlapping sorted intervals
  const markers = [];
  for (const f of naive.findings) {
    const isFp = fpSet.has(`${f.start}:${f.end}`);
    markers.push({
      start: f.start,
      end: f.end,
      kind: isFp ? 'fp' : 'ok',
      display: isFp ? `${f.replacement} ← 误杀(${f.value})` : f.replacement,
      title: isFp ? '业务编码被正则误杀' : '正则命中真实 PII'
    });
  }
  for (const leak of leakedByNaive) {
    const overlaps = markers.some((m) => leak.start < m.end && leak.end > m.start);
    if (!overlaps) {
      markers.push({
        start: leak.start,
        end: leak.end,
        kind: 'leak',
        display: `${leak.raw}`,
        title: `高危漏检：${ENTITY_LABELS[leak.type] ?? leak.type} 明文出域`
      });
    }
  }
  markers.sort((a, b) => a.start - b.start);

  let cursor = 0;
  for (const mk of markers) {
    if (mk.start > cursor) {
      container.appendChild(document.createTextNode(source.slice(cursor, mk.start)));
    }
    const cls = mk.kind === 'leak' ? 'hl-leak' : mk.kind === 'fp' ? 'hl-fp' : 'hl-token';
    container.appendChild(createEl('span', { className: cls, title: mk.title, text: mk.display }));
    cursor = mk.end;
  }
  if (cursor < source.length) {
    container.appendChild(document.createTextNode(source.slice(cursor)));
  }
}

function renderHighlightedGateway(container, source, gateway) {
  container.textContent = '';
  const markers = [];
  for (const f of gateway.findings) {
    markers.push({
      start: f.start,
      end: f.end,
      kind: 'token',
      display: f.token,
      title: `${f.label}：${f.reason}`
    });
  }
  for (const fp of gateway.suppressedFalsePositives) {
    const overlaps = markers.some((m) => fp.start < m.end && fp.end > m.start);
    if (!overlaps) {
      markers.push({
        start: fp.start,
        end: fp.end,
        kind: 'preserved',
        display: fp.raw,
        title: `已保护业务编码：${fp.reason}`
      });
    }
  }
  markers.sort((a, b) => a.start - b.start);

  let cursor = 0;
  for (const mk of markers) {
    if (mk.start > cursor) {
      container.appendChild(document.createTextNode(source.slice(cursor, mk.start)));
    }
    const cls = mk.kind === 'token' ? 'hl-token' : 'hl-preserved';
    container.appendChild(createEl('span', { className: cls, title: mk.title, text: mk.display }));
    cursor = mk.end;
  }
  if (cursor < source.length) {
    container.appendChild(document.createTextNode(source.slice(cursor)));
  }
}

function renderRestoredText(container, redactedText, restoredDetails) {
  container.textContent = '';
  if (restoredDetails.length === 0) {
    container.textContent = redactedText;
    return;
  }

  // Replace token occurrences safely into DOM nodes
  const tokenMap = new Map(restoredDetails.map((d) => [d.token, d]));
  const escapedTokens = restoredDetails
    .map((d) => d.token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const splitRe = new RegExp(`(${escapedTokens})`, 'g');
  const parts = redactedText.split(splitRe);

  for (const part of parts) {
    const meta = tokenMap.get(part);
    if (meta) {
      container.appendChild(
        createEl('span', {
          className: 'hl-restored',
          title: `${meta.token} → ${meta.policyNote}`,
          text: meta.restoredValue
        })
      );
    } else if (part) {
      container.appendChild(document.createTextNode(part));
    }
  }
}

function buildMarkdownReport(comp, restore) {
  const roleMeta = ROLES.find((r) => r.id === restore.roleId);
  const leakLines = comp.leakedByNaive.length === 0
    ? '- 无漏检项'
    : comp.leakedByNaive.map((l) => `- **${ENTITY_LABELS[l.type] ?? l.type}**：\`${l.raw}\` → 网关替换 \`${l.token}\`（${l.reason}）`).join('\n');
  const fpLines = comp.falsePositivesByNaive.length === 0
    ? '- 无误杀项'
    : comp.falsePositivesByNaive.map((f) => `- **${f.value}**（被正则误杀为 \`${f.replacement}\`）：${f.reason}`).join('\n');

  return `# PII 脱敏漏检与误杀在线对照报告

## 1. 核心对比指标
- 门外网关识别真实 PII：**${comp.summary.gatewayTotal} 处**
- 简单正则高危漏检：**${comp.summary.leakedCount} 处**（召回率 ${comp.summary.naiveRecall}%）
- 简单正则业务编码误杀：**${comp.summary.falsePositiveCount} 处**（精确率 ${comp.summary.naivePrecision}%）
- 网关上下文识别并保护业务编码：**${comp.summary.suppressedCount} 处**

## 2. 正则高危漏检清单（明文出域风险）
${leakLines}

## 3. 正则业务编码误杀清单（导致推理失真）
${fpLines}

## 4. 门外网关脱敏后报文（发往外部模型）
\`\`\`text
${comp.gateway.redactedText}
\`\`\`

## 5. 按角色分级还原预览（当前角色：${roleMeta?.label ?? restore.roleId}）
\`\`\`text
${restore.restoredText}
\`\`\`
`;
}

function renderAll() {
  const comp = compareEngines(state.text);
  const restore = restoreByRole(comp.gateway.redactedText, comp.gateway.vault, state.roleId);
  state.lastResult = comp;
  state.lastRestore = restore;

  // Update KPI Strip
  document.getElementById('kpi-gw-total').textContent = String(comp.summary.gatewayTotal);
  const leakEl = document.getElementById('kpi-naive-leak');
  leakEl.textContent = String(comp.summary.leakedCount);
  leakEl.className = `stat-value ${comp.summary.leakedCount > 0 ? 'is-danger' : 'is-ok'}`;

  const fpEl = document.getElementById('kpi-naive-fp');
  fpEl.textContent = String(comp.summary.falsePositiveCount);
  fpEl.className = `stat-value ${comp.summary.falsePositiveCount > 0 ? 'is-warn' : 'is-ok'}`;

  document.getElementById('kpi-gw-preserved').textContent = String(comp.summary.suppressedCount);
  document.getElementById('kpi-naive-rate').textContent = `${comp.summary.naiveRecall}% / ${comp.summary.naivePrecision}%`;

  // Render side-by-side highlighted surfaces
  renderHighlightedNaive(document.getElementById('naive-output'), state.text, comp);
  renderHighlightedGateway(document.getElementById('gateway-output'), state.text, comp.gateway);

  // Render Role Restoration surface
  const activeRole = ROLES.find((r) => r.id === state.roleId);
  document.getElementById('role-policy-desc').textContent = activeRole ? activeRole.desc : '';
  renderRestoredText(document.getElementById('restored-output'), comp.gateway.redactedText, restore.restoredDetails);

  // Render Leaked + False Positive diagnostic table
  const diagBody = document.getElementById('diag-tbody');
  diagBody.textContent = '';

  const rows = [];
  for (const l of comp.leakedByNaive) {
    rows.push({
      badgeClass: 'badge-danger',
      kind: '正则漏检 (高危)',
      entity: ENTITY_LABELS[l.type] ?? l.type,
      raw: l.raw,
      gatewayAction: l.token,
      reason: l.reason
    });
  }
  for (const fp of comp.falsePositivesByNaive) {
    rows.push({
      badgeClass: 'badge-warn',
      kind: '正则误杀业务码',
      entity: fp.type,
      raw: fp.value,
      gatewayAction: '原样保留不脱敏',
      reason: fp.reason
    });
  }
  for (const sup of comp.gateway.suppressedFalsePositives) {
    const alreadyListed = comp.falsePositivesByNaive.some((f) => f.start === sup.start && f.end === sup.end);
    if (!alreadyListed) {
      rows.push({
        badgeClass: 'badge-accent',
        kind: '网关抑制误报',
        entity: sup.attemptedType,
        raw: sup.raw,
        gatewayAction: '原样保留',
        reason: sup.reason
      });
    }
  }

  if (rows.length === 0) {
    diagBody.appendChild(
      createEl('tr', {}, [
        createEl('td', { colspan: '5', text: '当前输入中未检测到正则与门外网关的差异项。尝试粘贴含空格/全角身份证、银行卡或 SKU/BOM 料号的报文。' })
      ])
    );
  } else {
    for (const r of rows) {
      diagBody.appendChild(
        createEl('tr', {}, [
          createEl('td', {}, createEl('span', { className: `badge ${r.badgeClass}`, text: r.kind })),
          createEl('td', { text: r.entity }),
          createEl('td', { className: 'mono', text: r.raw }),
          createEl('td', { className: 'mono', text: r.gatewayAction }),
          createEl('td', { text: r.reason })
        ])
      );
    }
  }

  // Render Vault & Role Restore mapping table
  const vaultBody = document.getElementById('vault-tbody');
  vaultBody.textContent = '';
  if (restore.restoredDetails.length === 0) {
    vaultBody.appendChild(
      createEl('tr', {}, [
        createEl('td', { colspan: '5', text: '当前输入未发现需要入库的真实 PII 实体。' })
      ])
    );
  } else {
    for (const d of restore.restoredDetails) {
      const modeBadge =
        d.mode === 'full_audited'
          ? createEl('span', { className: 'badge badge-accent', text: '授权明文 + 审计' })
          : d.mode === 'full'
            ? createEl('span', { className: 'badge badge-ok', text: '分级还原明文' })
            : createEl('span', { className: 'badge badge-neutral', text: '角色掩码遮蔽' });

      vaultBody.appendChild(
        createEl('tr', {}, [
          createEl('td', { className: 'mono', text: d.token }),
          createEl('td', { text: d.label }),
          createEl('td', {}, modeBadge),
          createEl('td', { className: 'mono', text: d.restoredValue }),
          createEl('td', { text: d.policyNote })
        ])
      );
    }
  }
}

function init() {
  const presetBar = document.getElementById('preset-bar');
  const presetDesc = document.getElementById('preset-desc');
  const inputArea = document.getElementById('pii-input');
  const roleBar = document.getElementById('role-bar');

  // Render Preset Buttons
  const renderPresetButtons = () => {
    presetBar.textContent = '';
    for (const p of PRESETS) {
      const btn = createEl('button', {
        type: 'button',
        className: 'preset-btn',
        'aria-pressed': String(state.presetId === p.id),
        text: p.label
      });
      btn.addEventListener('click', () => {
        state.presetId = p.id;
        state.text = p.sample;
        inputArea.value = p.sample;
        presetDesc.textContent = `${p.badge} — ${p.description}`;
        renderPresetButtons();
        renderAll();
      });
      presetBar.appendChild(btn);
    }
  };

  // Render Role Switcher
  const renderRoleButtons = () => {
    roleBar.textContent = '';
    for (const r of ROLES) {
      const btn = createEl('button', {
        type: 'button',
        className: 'preset-btn',
        'aria-pressed': String(state.roleId === r.id),
        text: r.label
      });
      btn.addEventListener('click', () => {
        state.roleId = r.id;
        renderRoleButtons();
        renderAll();
      });
      roleBar.appendChild(btn);
    }
  };

  inputArea.value = state.text;
  presetDesc.textContent = `${PRESETS[0].badge} — ${PRESETS[0].description}`;

  inputArea.addEventListener('input', () => {
    state.presetId = 'custom';
    state.text = inputArea.value;
    presetDesc.textContent = '自定义输入模式 — 全部计算仅在当前浏览器本地执行，不上传任何服务器。';
    renderPresetButtons();
    renderAll();
  });

  document.getElementById('btn-copy-md').addEventListener('click', () => {
    if (!state.lastResult || !state.lastRestore) return;
    copyToClipboard(buildMarkdownReport(state.lastResult, state.lastRestore), '已复制 Markdown 对照报告');
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    if (!state.lastResult || !state.lastRestore) return;
    const payload = {
      generatedAt: new Date().toISOString(),
      summary: state.lastResult.summary,
      leakedByNaive: state.lastResult.leakedByNaive,
      falsePositivesByNaive: state.lastResult.falsePositivesByNaive,
      gatewayRedactedText: state.lastResult.gateway.redactedText,
      roleRestore: state.lastRestore
    };
    downloadTextFile('pii-redaction-comparison.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
  });

  document.getElementById('btn-print').addEventListener('click', () => {
    window.print();
  });

  renderPresetButtons();
  renderRoleButtons();
  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
