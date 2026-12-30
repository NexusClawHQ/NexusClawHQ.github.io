/**
 * NexusClaw Offline Client-Side Full-Text Search (Strict CSP ES Module, v12.0.0 Pure Org-OS Edition)
 * Zero inline scripts, zero innerHTML injection, pure DOM node construction.
 */

export function tokenize(query) {
  const cleaned = String(query || '').trim().toLowerCase();
  if (!cleaned) return [];
  return cleaned.split(/\s+/).filter(Boolean);
}

export function scoreEntry(entry, tokens) {
  const title = (entry.title || '').toLowerCase();
  const excerpt = (entry.excerpt || '').toLowerCase();
  const category = ((entry.category || '') + ' ' + (entry.categoryLabel || '')).toLowerCase();
  const keywords = (entry.keywords || []).join(' ').toLowerCase();
  const headings = (entry.headings || []).join(' ').toLowerCase();

  let score = 0;
  for (const tok of tokens) {
    let matched = false;
    if (title.includes(tok)) {
      score += title.startsWith(tok) ? 14 : 10;
      matched = true;
    }
    if (keywords.includes(tok)) {
      score += 6;
      matched = true;
    }
    if (headings.includes(tok)) {
      score += 4;
      matched = true;
    }
    if (category.includes(tok)) {
      score += 3;
      matched = true;
    }
    if (excerpt.includes(tok)) {
      score += 2;
      matched = true;
    }
    if (!matched) return 0;
  }
  return score;
}

export function searchIndexEntries(entries, query, scope = 'all', limit = 15) {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const pool = (entries || []).filter((e) => scope === 'all' || e.category === scope);
  return pool
    .map((entry) => ({ entry, score: scoreEntry(entry, tokens) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function createHitNode(entry, basePrefix) {
  const card = document.createElement('div');
  card.className = 'search-hit';

  const top = document.createElement('div');
  top.className = 'search-hit-top';

  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = entry.categoryLabel || entry.category || 'Doc';
  top.appendChild(badge);

  const link = document.createElement('a');
  link.className = 'search-hit-title';
  link.href = basePrefix + entry.url;
  link.textContent = entry.title;
  top.appendChild(link);

  const excerpt = document.createElement('p');
  excerpt.className = 'search-hit-excerpt';
  excerpt.textContent = entry.excerpt || '';

  card.appendChild(top);
  card.appendChild(excerpt);
  return card;
}

function initSearchPanel(root) {
  const indexUrl = root.getAttribute('data-search-index') || './search-index.json';
  const basePrefix = root.getAttribute('data-base-prefix') || './';
  const initialScope = root.getAttribute('data-search-scope') || 'all';
  const lang = root.getAttribute('data-lang') || 'zh-CN';
  const isEn = !String(lang).toLowerCase().startsWith('zh');

  const input = root.querySelector('[data-search-input]');
  const clearBtn = root.querySelector('[data-search-clear]');
  const statusEl = root.querySelector('[data-search-status]');
  const resultsEl = root.querySelector('[data-search-results]');
  const scopeBtns = [...root.querySelectorAll('[data-scope-choice]')];

  if (!input || !statusEl || !resultsEl) return;

  let activeScope = initialScope;
  let entries = null;
  let loadPromise = null;

  async function ensureLoaded() {
    if (entries) return entries;
    if (!loadPromise) {
      loadPromise = fetch(indexUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => {
          entries = Array.isArray(data) ? data : data.entries || [];
          return entries;
        })
        .catch(() => {
          statusEl.textContent = isEn
            ? 'Search index unavailable in direct file:// mode without local HTTP server.'
            : '当前直接以 file:// 打开时浏览器可能限制本地 fetch；通过本地静态服务或任意 CDN 托管后即可实时检索。';
          entries = [];
          return entries;
        });
    }
    return loadPromise;
  }

  function renderResults(query) {
    while (resultsEl.firstChild) resultsEl.removeChild(resultsEl.firstChild);

    const tokens = tokenize(query);
    if (tokens.length === 0) {
      const total = entries ? entries.length : 0;
      const scopedCount = entries
        ? entries.filter((e) => activeScope === 'all' || e.category === activeScope).length
        : 0;
      statusEl.textContent = entries
        ? isEn
          ? `Index ready: ${scopedCount} pages in scope (${total} total across site). Try: HOTL, Ontology, FLG-21..25, 101,400, Book, Preprint, Palantir, Klarna, Mittelstand, or Dify.`
          : `索引已就绪：当前范围 ${scopedCount} 页（全站共 ${total} 页）。输入关键词即时检索，例如：HOTL、12 章专著、FLG-24、FLG-25、101,400、Tool #27-#30、B11-B20、40 异议战卡、Palantir、飞书 Aily。`
        : '';
      return;
    }

    const ranked = searchIndexEntries(entries || [], query, activeScope, 15);
    if (ranked.length === 0) {
      statusEl.textContent = isEn
        ? `No matching pages for "${query}". Try switching scope to All 220 Pages or using shorter terms.`
        : `未找到与「${query}」匹配的页面。可尝试切换至「全站 220 页」或输入更短关键词。`;
      return;
    }

    statusEl.textContent = isEn
      ? `Showing top ${ranked.length} matches for "${query}"`
      : `为「${query}」找到 ${ranked.length} 条高相关页面：`;

    for (const item of ranked) {
      resultsEl.appendChild(createHitNode(item.entry, basePrefix));
    }
  }

  input.addEventListener('input', async () => {
    await ensureLoaded();
    renderResults(input.value);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', async () => {
      input.value = '';
      await ensureLoaded();
      renderResults('');
      input.focus();
    });
  }

  for (const btn of scopeBtns) {
    btn.addEventListener('click', async () => {
      activeScope = btn.getAttribute('data-scope-choice') || 'all';
      for (const b of scopeBtns) b.classList.toggle('active', b === btn);
      await ensureLoaded();
      renderResults(input.value);
    });
  }

  if (typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:') {
    ensureLoaded().then(() => renderResults(input.value));
  } else {
    statusEl.textContent = isEn
      ? 'Offline search ready when served over HTTP/HTTPS (e.g., npx serve dist-site or GitHub Pages).'
      : '输入关键词即可检索（推荐通过本地 HTTP 服务或静态托管打开以加载 search-index.json）。';
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const roots = document.querySelectorAll('[data-search-root]');
    for (const root of roots) initSearchPanel(root);

    document.addEventListener('keydown', (ev) => {
      if (ev.key !== '/' || ev.metaKey || ev.ctrlKey || ev.altKey) return;
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      const firstInput = document.querySelector('[data-search-input]');
      if (firstInput) {
        ev.preventDefault();
        firstInput.focus();
      }
    });
  });
}
