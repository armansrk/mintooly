/* ToolkitSmith shell: theme, mobile nav, command palette search. No dependencies. */
(function () {
  var root = document.documentElement;
  var body = document.body;
  var base = body.dataset.base || '';

  /* ---------------- Theme ---------------- */
  var stored = null;
  try { stored = localStorage.getItem('tn-theme'); } catch (e) {}
  if (stored !== 'dark' && stored !== 'light') {
    stored = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.dataset.theme = stored;

  var themeBtn = document.querySelector('[data-theme-toggle]');
  var syncTheme = function () {
    var dark = root.dataset.theme === 'dark';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0D0F12' : '#FBFBF9');
    if (!themeBtn) return;
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.setAttribute('title', dark ? 'Light theme' : 'Dark theme');
    themeBtn.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
  };
  syncTheme();
  themeBtn && themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('tn-theme', root.dataset.theme); } catch (e) {}
    syncTheme();
  });

  /* ---------------- Mobile nav ---------------- */
  var navToggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');
  var setNav = function (open) {
    if (!navToggle || !nav) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  navToggle && navToggle.addEventListener('click', function () {
    setNav(!nav.classList.contains('is-open'));
  });
  nav && nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setNav(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) { setNav(false); navToggle && navToggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!nav || !nav.classList.contains('is-open')) return;
    if (!e.target.closest('#site-nav') && !e.target.closest('[data-nav-toggle]')) setNav(false);
  });

  /* ---------------- Command palette ---------------- */
  var ICONS = {
    pdf: '<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5-5-9 9"/>',
    text: '<path d="M4 6h16M4 11h10M4 16h13M4 21h7"/>',
    dev: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    convert: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21M12 3c-2.5 2.7-3.8 5.7-3.8 9S9.5 18.3 12 21"/>',
    gen: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.5"/>',
    guide: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M8 7h8M8 11h6"/>'
  };
  var iconSvg = function (name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.gen) + '</svg>';
  };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };

  var palette = null, input = null, list = null, index = null, indexPromise = null;
  var results = [], active = 0, lastFocus = null, isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');

  var loadIndex = function () {
    if (indexPromise) return indexPromise;
    indexPromise = fetch(base + 'assets/search-index.json')
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) { index = data; return data; })
      .catch(function () { index = []; return index; });
    return indexPromise;
  };

  var buildPalette = function () {
    palette = document.createElement('div');
    palette.className = 'tn-palette';
    palette.hidden = true;
    palette.innerHTML =
      '<div class="tn-cmdk-panel" role="dialog" aria-modal="true" aria-label="Search ToolkitSmith">' +
        '<div class="tn-cmdk-search">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
          '<input class="tn-cmdk-input" type="search" placeholder="Search tools and guides" aria-label="Search tools and guides" autocomplete="off" spellcheck="false" aria-controls="tn-cmdk-list">' +
          '<span class="tn-cmdk-esc">Esc</span>' +
        '</div>' +
        '<ul class="tn-cmdk-list" id="tn-cmdk-list" aria-label="Search results"></ul>' +
        '<div class="tn-cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> Move</span><span><kbd>Enter</kbd> Open</span><span><kbd>Esc</kbd> Close</span></div>' +
      '</div>';
    document.body.appendChild(palette);
    input = palette.querySelector('.tn-cmdk-input');
    list = palette.querySelector('.tn-cmdk-list');

    input.addEventListener('input', function () { render(input.value); });
    palette.addEventListener('mousedown', function (e) { if (e.target === palette) closePalette(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); pick(); }
      else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
      else if (e.key === 'Tab') {
        var items = list.querySelectorAll('.tn-cmdk-item');
        if (!items.length) return;
        e.preventDefault();
        if (e.shiftKey) move(-1); else move(1);
      }
    });
    list.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a) closePalette(false);
    });
  };

  var score = function (item, terms) {
    var t = item.t.toLowerCase(), d = (item.d || '').toLowerCase(), c = (item.c || '').toLowerCase();
    var s = 0;
    for (var i = 0; i < terms.length; i++) {
      var q = terms[i];
      if (t === q) s += 100;
      else if (t.indexOf(q) === 0) s += 60;
      else if (t.indexOf(q) !== -1) s += 40;
      else if (c.indexOf(q) !== -1) s += 18;
      else if (d.indexOf(q) !== -1) s += 12;
      else return 0;
    }
    if (item.k === 'tool') s += 2;
    return s;
  };

  var render = function (query) {
    var q = (query || '').trim().toLowerCase();
    var terms = q.split(/\s+/).filter(Boolean);
    var pool = index || [];
    if (!terms.length) {
      results = pool.filter(function (it) { return it.k === 'tool'; }).slice(0, 8);
    } else {
      results = pool
        .map(function (it) { return { it: it, s: score(it, terms) }; })
        .filter(function (x) { return x.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 12)
        .map(function (x) { return x.it; });
    }
    active = 0;
    if (!results.length) {
      list.innerHTML = '<li class="tn-cmdk-empty">No tools or guides match “' + esc(query.trim()) + '”. Try a shorter word like “pdf” or “json”.</li>';
      return;
    }
    list.innerHTML = results.map(function (it, i) {
      return '<li><a class="tn-cmdk-item" role="option" aria-selected="' + (i === 0 ? 'true' : 'false') + '" href="' + esc(it.u) + '">' +
        '<span class="tn-cmdk-ico">' + iconSvg(it.i) + '</span>' +
        '<span class="tn-cmdk-text"><strong>' + esc(it.t) + '</strong><small>' + esc(it.d || '') + '</small></span>' +
        '<span class="tn-cmdk-tag">' + esc(it.c || '') + '</span>' +
        '<span class="tn-cmdk-go" aria-hidden="true">→</span></a></li>';
    }).join('');
  };

  var move = function (dir) {
    var items = list.querySelectorAll('.tn-cmdk-item');
    if (!items.length) return;
    items[active].setAttribute('aria-selected', 'false');
    active = (active + dir + items.length) % items.length;
    items[active].setAttribute('aria-selected', 'true');
    items[active].scrollIntoView({ block: 'nearest' });
  };
  var pick = function () {
    var items = list.querySelectorAll('.tn-cmdk-item');
    if (items[active]) items[active].click();
  };

  var openPalette = function (initial) {
    if (!palette) buildPalette();
    lastFocus = document.activeElement;
    palette.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    input.value = initial || '';
    input.focus();
    if (index) render(input.value);
    else {
      list.innerHTML = '<li class="tn-cmdk-empty">Loading tools…</li>';
      loadIndex().then(function () { if (!palette.hidden) render(input.value); });
    }
  };
  var closePalette = function (restoreFocus) {
    if (!palette || palette.hidden) return;
    palette.hidden = true;
    document.documentElement.style.overflow = '';
    if (restoreFocus !== false && lastFocus && lastFocus.focus) lastFocus.focus();
  };

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-search-open]');
    if (trigger) { e.preventDefault(); openPalette(); }
  });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      if (palette && !palette.hidden) closePalette(); else openPalette();
      return;
    }
    if (e.key === '/' && !(palette && !palette.hidden)) {
      var el = e.target;
      var tag = el && el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) return;
      e.preventDefault();
      openPalette();
    }
    if (e.key === 'Escape' && palette && !palette.hidden) closePalette();
  });

  /* Warm the index on idle so the first open is instant. */
  if ('requestIdleCallback' in window) window.requestIdleCallback(function () { loadIndex(); }, { timeout: 3000 });
  else setTimeout(function () { loadIndex(); }, 1200);

  /* ---------------- Year ---------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
