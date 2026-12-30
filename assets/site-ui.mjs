/**
 * NexusClaw Interactive Site UI Enhancements (v12.0.0 — Pure ASCII, Strict CSP ES Module)
 * - Progressive fallback positioning & aria-expanded sync for #nc-explore-menu native popover
 * - IntersectionObserver scroll-spy highlighting for .doc-rail On This Page TOC
 * - Accessible one-click Copy buttons on .code-block terminals (pure DOM creation, strict CSP)
 */

function isZhDocument() {
  const lang = (document.documentElement && document.documentElement.getAttribute('lang')) || '';
  return lang.toLowerCase().startsWith('zh');
}

function initExplorePopover() {
  const trigger = document.querySelector('[popovertarget="nc-explore-menu"]');
  const menu = document.getElementById('nc-explore-menu');
  if (!trigger || !menu) return;

  const hasNativePopover = typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');
  const hasAnchorPos = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('position-area', 'block-end');

  function positionFallback() {
    if (hasAnchorPos) return;
    const tr = trigger.getBoundingClientRect();
    const mr = menu.getBoundingClientRect();
    const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    const vh = window.innerHeight || document.documentElement.clientHeight || 768;
    const gap = 8;
    let top = tr.bottom + gap;
    if (top + mr.height > vh - 12 && tr.top - gap - mr.height >= 12) {
      top = tr.top - gap - mr.height;
    }
    let left = tr.left;
    if (left + mr.width > vw - 12) {
      left = Math.max(12, vw - mr.width - 12);
    }
    menu.style.top = Math.round(top) + 'px';
    menu.style.left = Math.round(left) + 'px';
    menu.style.right = 'auto';
  }

  if (hasNativePopover) {
    menu.addEventListener('toggle', (ev) => {
      const opened = ev && ev.newState === 'open';
      trigger.setAttribute('aria-expanded', opened ? 'true' : 'false');
      if (opened && !hasAnchorPos) {
        requestAnimationFrame(positionFallback);
      }
    });
    window.addEventListener('resize', () => {
      if (!hasAnchorPos && menu.matches(':popover-open')) {
        positionFallback();
      }
    });
  } else {
    // Graceful zero-dependency fallback for legacy pre-Popover browsers
    function closeLegacy() {
      menu.classList.remove('is-popover-open');
      trigger.setAttribute('aria-expanded', 'false');
    }
    trigger.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const willOpen = !menu.classList.contains('is-popover-open');
      menu.classList.toggle('is-popover-open', willOpen);
      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) requestAnimationFrame(positionFallback);
    });
    document.addEventListener('click', (ev) => {
      if (!menu.contains(ev.target) && ev.target !== trigger) closeLegacy();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') closeLegacy();
    });
  }
}

function initDocRailScrollSpy() {
  const links = [...document.querySelectorAll('.rail-toc-link[href^="#"]')];
  if (links.length === 0) return;

  const byId = new Map();
  const targets = [];
  for (const link of links) {
    const rawId = link.getAttribute('href').slice(1);
    if (!rawId) continue;
    const id = decodeURIComponent(rawId);
    const target = document.getElementById(id) || document.getElementById(rawId);
    if (target) {
      byId.set(target.id, link);
      targets.push(target);
    }
  }
  if (targets.length === 0) return;

  function setActive(activeId) {
    for (const link of links) {
      const isMatch = byId.get(activeId) === link;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  setActive(targets[0].id);

  if (typeof IntersectionObserver === 'undefined') return;
  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      if (visible.size > 0) {
        for (const t of targets) {
          if (visible.has(t.id)) {
            setActive(t.id);
            return;
          }
        }
      }
    },
    {
      rootMargin: '-76px 0px -65% 0px',
      threshold: 0,
    }
  );

  for (const t of targets) observer.observe(t);
}

function initCodeCopyButtons() {
  const blocks = document.querySelectorAll('.code-block');
  if (blocks.length === 0) return;

  const zh = isZhDocument();
  const copyLabel = zh ? '\u590d\u5236' : 'Copy';
  const copiedLabel = zh ? '\u5df2\u590d\u5236' : 'Copied';

  for (const block of blocks) {
    const header = block.querySelector('.code-header');
    const codeEl = block.querySelector('pre code');
    if (!header || !codeEl) continue;
    if (header.querySelector('.code-copy-btn')) continue;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.textContent = copyLabel;
    btn.setAttribute('aria-label', copyLabel);

    let resetTimer = null;
    btn.addEventListener('click', async () => {
      const text = codeEl.textContent || '';
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
        }
        btn.textContent = copiedLabel;
        btn.classList.add('is-copied');
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.textContent = copyLabel;
          btn.classList.remove('is-copied');
        }, 1800);
      } catch {
        btn.textContent = copyLabel;
      }
    });

    header.appendChild(btn);
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initExplorePopover();
    initDocRailScrollSpy();
    initCodeCopyButtons();
  });
}
