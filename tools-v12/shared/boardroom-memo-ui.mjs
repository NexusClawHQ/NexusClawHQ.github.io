// NexusClaw Tool #30 UI Controller: 1-Page Executive Boardroom Memo Builder
// Strict-CSP safe: zero inline style mutations, zero raw HTML writes, safe DOMParser SVG mounting.

import {
  buildBoardroomMemoJson,
  generateBoardroomMemo,
  renderBoardroomOverlaySvg,
} from './boardroom-memo-core.mjs';

const INDUSTRY_ZH = {
  custom_home: '定制家居（某头部定制家居企业脱敏拓扑）',
  medical_device: '医疗设备（某医疗设备企业脱敏拓扑）',
  precision_mfg: '精密制造（多工厂 ECN / BOM / 供应链协同）',
  chain_retail: '连锁零售（门店转化与加盟补货协同）',
  b2b_saas: 'B2B SaaS（Deal Desk 与全周期客户记忆）',
  cross_border_brand: '跨境品牌（多区域库存与远程售后协同）',
};

const HEADCOUNT_ZH = {
  under_25: '<25 人（小团队边界门禁）',
  '25_150': '25–150 人',
  '150_1000': '150–1000 人',
  over_1000: '1000+ 人',
};

const STACK_ZH = {
  feishu: '飞书',
  dingtalk: '钉钉',
  weaver_oa: '泛微 OA',
  kingdee_yonyou: '金蝶/用友',
  sap: 'SAP',
  salesforce: 'Salesforce',
  aliyun_dw: '阿里云数仓',
};

const BOTTLENECK_ZH = {
  human_relay_handoff: '跨岗人工接力排队与群聊上下文丢失（FLG-21）',
  approval_collapse: '多级串行审批塌方与 Copilot 过载（FLG-22）',
  turnover_memory: '离职知识断档与 CRM 填表税（FLG-23）',
  cold_dw_bi: '冷数仓周报滞后与大区越权隔离（FLG-24）',
  cross_org_partner: '跨企业经销商/工厂/远程视频售后协同（FLG-25）',
};

const els = {
  presetCustomHome: document.getElementById('preset-custom-home'),
  presetMedical: document.getElementById('preset-medical'),
  presetMfg: document.getElementById('preset-mfg'),
  presetSmall: document.getElementById('preset-small'),
  selectIndustry: document.getElementById('select-industry'),
  selectHeadcount: document.getElementById('select-headcount'),
  stackFeishu: document.getElementById('stack-feishu'),
  stackDingtalk: document.getElementById('stack-dingtalk'),
  stackWeaver: document.getElementById('stack-weaver'),
  stackKingdee: document.getElementById('stack-kingdee'),
  stackSap: document.getElementById('stack-sap'),
  stackSalesforce: document.getElementById('stack-salesforce'),
  stackAliyunDw: document.getElementById('stack-aliyun-dw'),
  selectBottleneck1: document.getElementById('select-bottleneck-1'),
  selectBottleneck2: document.getElementById('select-bottleneck-2'),
  memoHeadline: document.getElementById('memo-headline'),
  memoHorizonBadge: document.getElementById('memo-horizon-badge'),
  memoMetaTo: document.getElementById('memo-meta-to'),
  memoMetaProfile: document.getElementById('memo-meta-profile'),
  memoMetaStack: document.getElementById('memo-meta-stack'),
  memoMetaBottlenecks: document.getElementById('memo-meta-bottlenecks'),
  memoUnder25Warning: document.getElementById('memo-under25-warning'),
  memoFramingText: document.getElementById('memo-framing-text'),
  memoOverlaySvgStage: document.getElementById('memo-overlay-svg-stage'),
  memoBenchmarksTbody: document.getElementById('memo-benchmarks-tbody'),
  memoRolloutList: document.getElementById('memo-rollout-list'),
  memoTrustText: document.getElementById('memo-trust-text'),
  memoCovenantText: document.getElementById('memo-covenant-text'),
  btnPrintMemo: document.getElementById('btn-print-memo'),
  btnDownloadMd: document.getElementById('btn-download-md'),
  btnDownloadJson: document.getElementById('btn-download-json'),
  btnDownloadSvg: document.getElementById('btn-download-svg'),
  btnCopyExport: document.getElementById('btn-copy-export'),
  tabExportMd: document.getElementById('tab-export-md'),
  tabExportJson: document.getElementById('tab-export-json'),
  panelExportMd: document.getElementById('panel-export-md'),
  panelExportJson: document.getElementById('panel-export-json'),
  codeExportMd: document.getElementById('code-export-md'),
  codeExportJson: document.getElementById('code-export-json'),
  statusLine: document.getElementById('tool30-status'),
};

const STACK_CHECKBOXES = [
  els.stackFeishu,
  els.stackDingtalk,
  els.stackWeaver,
  els.stackKingdee,
  els.stackSap,
  els.stackSalesforce,
  els.stackAliyunDw,
];

let activeTab = 'md';
let latestMemo = null;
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
    els.statusLine.textContent = `离线浏览器限制自动写入剪贴板，请直接从预览框复制${label}。`;
  }
}

function buildLocalizedMarkdown(memo) {
  const { industry, headcount, stackSystems, top2Bottlenecks, citedBenchmarks, starterObjects, starterRoles } = memo.profile;
  const stackZh = stackSystems.map((s) => STACK_ZH[s.id] || s.labelEn).join(' / ');
  const b1Zh = BOTTLENECK_ZH[top2Bottlenecks[0].id];
  const b2Zh = BOTTLENECK_ZH[top2Bottlenecks[1].id];

  const lines = [
    `# 董事会一页纸立项备忘录：${INDUSTRY_ZH[industry.id]}非侵入式 AI 原生组织操作系统叠加方案`,
    '',
    `- **呈报对象**：公司董事会 / 经营管理委员会`,
    `- **日期**：${memo.date}`,
    `- **企业画像**：${INDUSTRY_ZH[industry.id]} · 规模 \`${HEADCOUNT_ZH[headcount.id]}\``,
    `- **现有系统栈（全部零替换保留）**：${stackZh}`,
    `- **锁定 Top 2 组织瓶颈**：① ${b1Zh}；② ${b2Zh}`,
    '',
  ];

  if (memo.under25Warning.triggered) {
    lines.push(
      '> **客观适用边界警告（<25 人规模）**：当前规模低于 25 人，建议优先采用 **Dify / Coze / n8n** 在 1–2 周内验证核心流程，无需过早引入企业级 72 对象组织操作系统。',
      ''
    );
  }

  lines.push(
    '## 一、核心架构主张：不推倒现有系统，叠加 72 业务对象 × 26 数字员工行动层',
    '',
    `- **零推倒重来**：完整保留现有 \`${stackZh}\` 作为人类协同界面与记录系统，在其上方非侵入式叠加 NexusClaw 业务对象脊柱（首发 \`${starterObjects.join(' / ')}\`）与岗位数字员工（\`${starterRoles.join(' / ')}\`）。`,
    '- **破解个人 Copilot 协同悖论**：将规则内常规流转切入 24×7 可回滚 HOTL 绿通，把主管从机械审批与手工搬运数据中解放出来。',
    '',
    '## 二、FLG-21..25 五大确定性合成仿真基准引证（101,400 次模拟，非商业收益承诺）',
    '',
    ...citedBenchmarks.map(
      (b) =>
        `- **${b.id}**（\`seed ${b.seed}\`，\`${b.runs}\` 次仿真）：旧模式 \`${b.baselineEn}\` → NexusClaw **${b.nexusclawEn}** ｜ 不可替代人类边界：\`${b.humanBoundaryEn}\`。`
    ),
    '',
    '## 三、推进节奏与可控信任底线',
    '',
    ...memo.rollout90d.map((r) => `- **${r.phase}**：${r.actionEn}`),
    '',
    '- **可控信任底座（<=15% 支撑层）**：多区域 RBAC 隔离（FLG-24 `1,800/1,800`）、PII/毛利脱敏、预写回滚快照与 SHA-256 血缘账本，让 CEO / CIO 敢于放权 HOTL 绿通。',
    '- **不可替代人类判断底线**：战略特价、非常规法务条款、高情绪客诉、`10.40%` 隐性关系温热交接（`FLG-23`）与 `13.84%` 现场物理/争议处置（`FLG-25`）100% 路由人类专家拍板。',
    '- **客观适用边界**：`<25` 人小团队或 `1–2` 周 POC 优先选用 **Dify / Coze / n8n**。'
  );

  return lines.join('\n');
}

function readInput() {
  const stackIds = STACK_CHECKBOXES.filter((cb) => cb.checked).map((cb) => cb.value);
  return {
    industryId: els.selectIndustry.value,
    headcountId: els.selectHeadcount.value,
    stackIds,
    bottleneck1Id: els.selectBottleneck1.value,
    bottleneck2Id: els.selectBottleneck2.value,
  };
}

function applyPresetConfig(cfg) {
  els.selectIndustry.value = cfg.industryId;
  els.selectHeadcount.value = cfg.headcountId;
  const set = new Set(cfg.stackIds);
  for (const cb of STACK_CHECKBOXES) {
    cb.checked = set.has(cb.value);
  }
  els.selectBottleneck1.value = cfg.bottleneck1Id;
  els.selectBottleneck2.value = cfg.bottleneck2Id;
  recomputeAndRender();
}

function recomputeAndRender() {
  const memo = generateBoardroomMemo(readInput());
  latestMemo = memo;
  latestSvg = renderBoardroomOverlaySvg(memo);
  latestMd = buildLocalizedMarkdown(memo);
  latestJson = buildBoardroomMemoJson(memo);

  const { industry, headcount, stackSystems, top2Bottlenecks, citedBenchmarks, starterObjects, starterRoles } = memo.profile;
  const stackZh = stackSystems.map((s) => STACK_ZH[s.id] || s.labelEn).join(' + ');

  els.memoHeadline.textContent = `${INDUSTRY_ZH[industry.id]}：非侵入式 AI 原生组织操作系统立项建议`;
  els.memoHorizonBadge.textContent = headcount.under25 ? '1–2 周轻量 POC（Dify/Coze/n8n）' : '90 天零替换叠加落地';
  els.memoMetaTo.textContent = '公司董事会 / CEO / COO / CIO';
  els.memoMetaProfile.textContent = `${INDUSTRY_ZH[industry.id]} · ${HEADCOUNT_ZH[headcount.id]}`;
  els.memoMetaStack.textContent = stackZh;
  els.memoMetaBottlenecks.textContent = `① ${BOTTLENECK_ZH[top2Bottlenecks[0].id]} ｜ ② ${BOTTLENECK_ZH[top2Bottlenecks[1].id]}`;

  els.memoUnder25Warning.classList.toggle('is-hidden', !memo.under25Warning.triggered);

  els.memoFramingText.textContent = memo.under25Warning.triggered
    ? `鉴于贵司当前处于 ${HEADCOUNT_ZH[headcount.id]} 阶段，建议暂缓引入完整 72 对象操作系统，先用 Dify / Coze / n8n 在现有 ${stackZh} 之上验证 1–2 个高频瓶颈；下方架构图展示了未来突破 25+ 人规模后的非侵入式叠加蓝图。`
    : `在不推倒现有 ${stackZh} 的前提下，NexusClaw 在其上方叠加结构化业务对象脊柱（首发 ${starterObjects.join(' / ')}）与岗位数字员工（${starterRoles.join(' / ')}），优先打通「${BOTTLENECK_ZH[top2Bottlenecks[0].id]}」与「${BOTTLENECK_ZH[top2Bottlenecks[1].id]}」两大堵点，将常规流转交由 24×7 HOTL 绿通执行，例外事项携带一页纸证据升级人类决策。`;

  renderSvgSafely(els.memoOverlaySvgStage, latestSvg);

  // Render Pentad Citations Table
  clearNode(els.memoBenchmarksTbody);
  for (const b of citedBenchmarks) {
    const tr = document.createElement('tr');
    const cells = [
      `${b.id}（${b.runs.toLocaleString()} 次仿真 / seed ${b.seed}）`,
      b.baselineEn,
      b.nexusclawEn,
      b.humanBoundaryEn,
    ];
    cells.forEach((txt, idx) => {
      const td = document.createElement('td');
      if (idx === 0) {
        const strong = document.createElement('strong');
        strong.textContent = txt;
        td.appendChild(strong);
      } else {
        td.textContent = txt;
      }
      tr.appendChild(td);
    });
    els.memoBenchmarksTbody.appendChild(tr);
  }

  // Render Rollout List
  clearNode(els.memoRolloutList);
  for (const step of memo.rollout90d) {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = `${step.phase}：`;
    li.appendChild(strong);
    li.appendChild(document.createTextNode(step.actionEn));
    els.memoRolloutList.appendChild(li);
  }

  els.memoTrustText.textContent =
    '可控信任底座（<=15% 支撑层）：多区域 RBAC 隔离（FLG-24 1,800/1,800 零泄露）、PII/毛利脱敏、预写回滚快照与不可变 SHA-256 对象血缘，保障 CEO / CIO 放心放权 HOTL 自主绿通。';
  els.memoCovenantText.textContent =
    '不可替代人类底线：战略底价特批、非常规法务条款、高情绪升级、10.40% 隐性高层关系温热交接（FLG-23）与 13.84% 物理现场/争议处置（FLG-25）100% 保持人类决策权。';

  els.codeExportMd.textContent = latestMd;
  els.codeExportJson.textContent = latestJson;
}

function setTab(tab) {
  activeTab = tab;
  const isMd = tab === 'md';
  els.tabExportMd.classList.toggle('tab-btn-active', isMd);
  els.tabExportJson.classList.toggle('tab-btn-active', !isMd);
  els.panelExportMd.classList.toggle('is-hidden', !isMd);
  els.panelExportJson.classList.toggle('is-hidden', isMd);
}

els.presetCustomHome.addEventListener('click', () => {
  applyPresetConfig({
    industryId: 'custom_home',
    headcountId: '150_1000',
    stackIds: ['dingtalk', 'weaver_oa', 'kingdee_yonyou'],
    bottleneck1Id: 'cross_org_partner',
    bottleneck2Id: 'turnover_memory',
  });
  els.statusLine.textContent = '已载入某头部定制家居企业董事会模板。';
});

els.presetMedical.addEventListener('click', () => {
  applyPresetConfig({
    industryId: 'medical_device',
    headcountId: '150_1000',
    stackIds: ['feishu', 'sap', 'salesforce', 'aliyun_dw'],
    bottleneck1Id: 'cold_dw_bi',
    bottleneck2Id: 'approval_collapse',
  });
  els.statusLine.textContent = '已载入某医疗设备企业董事会模板。';
});

els.presetMfg.addEventListener('click', () => {
  applyPresetConfig({
    industryId: 'precision_mfg',
    headcountId: 'over_1000',
    stackIds: ['feishu', 'weaver_oa', 'kingdee_yonyou', 'sap', 'aliyun_dw'],
    bottleneck1Id: 'approval_collapse',
    bottleneck2Id: 'cross_org_partner',
  });
  els.statusLine.textContent = '已载入精密制造集团董事会模板。';
});

els.presetSmall.addEventListener('click', () => {
  applyPresetConfig({
    industryId: 'b2b_saas',
    headcountId: 'under_25',
    stackIds: ['feishu'],
    bottleneck1Id: 'approval_collapse',
    bottleneck2Id: 'turnover_memory',
  });
  els.statusLine.textContent = '已触发 <25 人诚实适用边界提醒（推荐 Dify / Coze / n8n）。';
});

els.selectIndustry.addEventListener('change', recomputeAndRender);
els.selectHeadcount.addEventListener('change', recomputeAndRender);
els.selectBottleneck1.addEventListener('change', recomputeAndRender);
els.selectBottleneck2.addEventListener('change', recomputeAndRender);
for (const cb of STACK_CHECKBOXES) {
  cb.addEventListener('change', recomputeAndRender);
}

els.tabExportMd.addEventListener('click', () => setTab('md'));
els.tabExportJson.addEventListener('click', () => setTab('json'));
els.btnPrintMemo.addEventListener('click', () => window.print());
els.btnCopyExport.addEventListener('click', () => {
  copyText(activeTab === 'md' ? latestMd : latestJson, activeTab === 'md' ? '董事会 Markdown 备忘录' : 'JSON 备忘录');
});
els.btnDownloadMd.addEventListener('click', () => {
  if (!latestMemo) return;
  downloadFile(`nexusclaw-boardroom-memo-${latestMemo.input.industryId}.md`, latestMd, 'text/markdown;charset=utf-8');
  els.statusLine.textContent = '已导出 A4 董事会备忘录 Markdown 文件。';
});
els.btnDownloadJson.addEventListener('click', () => {
  if (!latestMemo) return;
  downloadFile(`nexusclaw-boardroom-memo-${latestMemo.input.industryId}.json`, latestJson, 'application/json;charset=utf-8');
  els.statusLine.textContent = '已导出结构化 JSON 董事会备忘录。';
});
els.btnDownloadSvg.addEventListener('click', () => {
  if (!latestMemo) return;
  downloadFile(`nexusclaw-overlay-architecture-${latestMemo.input.industryId}.svg`, latestSvg, 'image/svg+xml;charset=utf-8');
  els.statusLine.textContent = '已下载 820×320 非侵入式叠加架构矢量图 SVG。';
});

setTab('md');
recomputeAndRender();
