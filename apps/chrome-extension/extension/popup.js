(function () {
  'use strict';

  var HOME_URL = 'https://toolkitsmith.com';
  var STORAGE_KEY = 'toolkitsmith.category';

  var state = { tools: [], categories: [], query: '', category: 'all', visible: [] };
  var els = {};
  var savedCategory = null;
  var savedApplied = false;

  function toolUrl(slug) {
    return HOME_URL + '/tools/' + slug + '/';
  }

  function openTab(url) {
    if (typeof chrome !== 'undefined' && chrome.tabs && typeof chrome.tabs.create === 'function') {
      chrome.tabs.create({ url: url });
      return;
    }
    window.open(url, '_blank', 'noopener');
  }

  function storageGet(key, done) {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(key, function (stored) {
          done(stored ? stored[key] : undefined);
        });
        return;
      }
    } catch (err) {
      /* storage is optional */
    }
    done(undefined);
  }

  function storageSet(key, value) {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ [key]: value });
      }
    } catch (err) {
      /* storage is optional */
    }
  }

  function haystack(tool) {
    return [tool.title, tool.slug, tool.description, tool.category, tool.categoryName, tool.keywords]
      .join(' ')
      .toLowerCase();
  }

  function matchesQuery(tool, query) {
    if (!query) return true;
    var text = haystack(tool);
    return query.split(/\s+/).every(function (part) {
      return text.indexOf(part) !== -1;
    });
  }

  function computeVisible() {
    var query = state.query.trim().toLowerCase();
    state.visible = state.tools.filter(function (tool) {
      return (state.category === 'all' || tool.category === state.category) && matchesQuery(tool, query);
    });
  }

  function renderChips() {
    var chips = els.chips;
    chips.textContent = '';
    var entries = [{ id: 'all', name: 'All', count: state.tools.length }];
    state.categories.forEach(function (category) {
      var count = state.tools.filter(function (tool) {
        return tool.category === category.id;
      }).length;
      entries.push({ id: category.id, name: category.name, count: count });
    });

    entries.forEach(function (entry) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip' + (state.category === entry.id ? ' chip--active' : '');
      button.setAttribute('data-category', entry.id);
      button.setAttribute('aria-pressed', state.category === entry.id ? 'true' : 'false');
      button.textContent = entry.name + ' (' + entry.count + ')';
      button.addEventListener('click', function () {
        state.category = entry.id;
        storageSet(STORAGE_KEY, entry.id);
        render();
      });
      chips.appendChild(button);
    });
  }

  function renderList() {
    var list = els.list;
    list.textContent = '';
    var fragment = document.createDocumentFragment();

    state.visible.forEach(function (tool) {
      var item = document.createElement('li');
      item.className = 'tool';

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'tool__button';
      button.setAttribute('data-slug', tool.slug);
      button.title = toolUrl(tool.slug);

      var title = document.createElement('span');
      title.className = 'tool__title';
      title.textContent = tool.title;

      var meta = document.createElement('span');
      meta.className = 'tool__meta';
      meta.textContent = tool.categoryName || tool.category;

      var desc = document.createElement('span');
      desc.className = 'tool__desc';
      desc.textContent = tool.description;

      button.appendChild(title);
      button.appendChild(meta);
      button.appendChild(desc);
      button.addEventListener('click', function () {
        openTab(toolUrl(tool.slug));
      });

      item.appendChild(button);
      fragment.appendChild(item);
    });

    list.appendChild(fragment);
  }

  function render() {
    computeVisible();
    renderChips();
    renderList();

    var total = state.tools.length;
    els.status.textContent = state.visible.length === total
      ? total + ' tools'
      : state.visible.length + ' of ' + total + ' tools';
    els.empty.hidden = state.visible.length !== 0;
  }

  function onSearchInput() {
    state.query = els.search.value;
    render();
  }

  function onSearchKeydown(event) {
    if (event.key !== 'Enter') return;
    var first = state.visible[0];
    if (!first) return;
    event.preventDefault();
    openTab(toolUrl(first.slug));
  }

  function applySavedCategory() {
    if (savedApplied || savedCategory === null || !state.categories.length) return false;
    var known = savedCategory === 'all' || state.categories.some(function (category) {
      return category.id === savedCategory;
    });
    if (known) state.category = savedCategory;
    savedApplied = true;
    return known;
  }

  function dataUrl() {
    if (typeof chrome !== 'undefined' && chrome.runtime && typeof chrome.runtime.getURL === 'function') {
      return chrome.runtime.getURL('tools.json');
    }
    return 'tools.json';
  }

  function loadData() {
    fetch(dataUrl())
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        state.tools = Array.isArray(data.tools) ? data.tools : [];
        state.categories = Array.isArray(data.categories) ? data.categories : [];
        applySavedCategory();
        render();
      })
      .catch(function (err) {
        els.status.textContent = 'Could not load tools: ' + (err && err.message ? err.message : err);
      });
  }

  function init() {
    els.search = document.getElementById('search');
    els.chips = document.getElementById('chips');
    els.status = document.getElementById('status');
    els.empty = document.getElementById('empty');
    els.list = document.getElementById('list');
    els.openSite = document.getElementById('open-site');

    els.search.addEventListener('input', onSearchInput);
    els.search.addEventListener('keydown', onSearchKeydown);
    els.openSite.addEventListener('click', function () {
      openTab(HOME_URL);
    });

    storageGet(STORAGE_KEY, function (saved) {
      if (typeof saved !== 'string') return;
      savedCategory = saved;
      if (applySavedCategory() && state.tools.length) render();
    });
    loadData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
