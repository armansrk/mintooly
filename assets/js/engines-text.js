/* Text engines */
(function () {
  const { h, ui, registerEngine } = Nivra;

  const words = (text) => text.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(/[^A-Za-z0-9]+/).filter(Boolean);

  const transforms = {
    upper: (t) => t.toUpperCase(),
    lower: (t) => t.toLowerCase(),
    title: (t) => t.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase()),
    sentence: (t) => t.toLowerCase().replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu, (m) => m.toUpperCase()),
    camel: (t) => { const w = words(t); return w.map((x, i) => i ? x[0].toUpperCase() + x.slice(1).toLowerCase() : x.toLowerCase()).join(''); },
    pascal: (t) => words(t).map((x) => x[0].toUpperCase() + x.slice(1).toLowerCase()).join(''),
    snake: (t) => words(t).map((x) => x.toLowerCase()).join('_'),
    kebab: (t) => words(t).map((x) => x.toLowerCase()).join('-'),
    constant: (t) => words(t).map((x) => x.toUpperCase()).join('_'),
    alternate: (t) => Array.from(t).map((c, i) => (i % 2 ? c.toUpperCase() : c.toLowerCase())).join(''),
    inverse: (t) => Array.from(t).map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join(''),
    reverse: (t) => Array.from(t).reverse().join('')
  };

  registerEngine('textTransform', (mount, p) => {
    const input = ui.textarea({ placeholder: 'Type or paste your text here…', rows: 9 });
    const out = ui.resultText('Transformed text', 'text.txt', { rows: 9 });
    const run = () => out.set(transforms[p.mode](input.value));
    input.addEventListener('input', run);
    mount.append(ui.field('Your text', input), ui.actions(ui.button('Transform', run)), out.node);
  });

  registerEngine('textStats', (mount, p) => {
    const input = ui.textarea({ placeholder: 'Paste your text to see live statistics…', rows: 9 });
    const grid = h('div', { class: 'tn-stats-grid' });
    const cards = [
      ['Words', 'words'], ['Characters', 'chars'], ['Characters (no spaces)', 'charsNoSpace'],
      ['Sentences', 'sentences'], ['Paragraphs', 'paragraphs'], ['Lines', 'lines'], ['Reading time', 'reading'], ['Unique words', 'unique']
    ];
    const els = {};
    for (const [label, key] of cards) {
      const val = h('strong', { text: '0' });
      els[key] = val;
      grid.append(h('div', { class: 'tn-stat' }, h('span', { text: label }), val));
    }
    const run = () => {
      const t = input.value;
      const trimmed = t.trim();
      const w = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
      els.words.textContent = w.length;
      els.chars.textContent = t.length;
      els.charsNoSpace.textContent = t.replace(/\s/g, '').length;
      els.sentences.textContent = trimmed ? (trimmed.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || []).filter((s) => s.trim()).length : 0;
      els.paragraphs.textContent = trimmed ? trimmed.split(/\n\s*\n/).filter((x) => x.trim()).length : 0;
      els.lines.textContent = t ? t.split(/\r?\n/).length : 0;
      const mins = w.length / 200;
      els.reading.textContent = mins < 1 ? (w.length ? '< 1 min' : '0 min') : Math.round(mins) + ' min';
      els.unique.textContent = new Set(w.map((x) => x.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, '')).filter(Boolean)).size;
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Your text', input), grid, ui.actions(ui.button('Clear', () => { input.value = ''; run(); }, 'secondary')));
    run();
  });

  registerEngine('textLines', (mount, p) => {
    const input = ui.textarea({ placeholder: 'Paste one item per line…', rows: 10 });
    const out = ui.resultText('Result', 'lines.txt', { rows: 10 });
    let extra = null;

    const sortSelect = ui.select([
      ['az', 'Alphabetical A → Z'], ['za', 'Alphabetical Z → A'], ['nasc', 'Numeric ascending'], ['ndesc', 'Numeric descending'],
      ['lenasc', 'By length (short first)'], ['lendesc', 'By length (long first)']
    ]);
    const caseBox = h('input', { type: 'checkbox', checked: true });
    const options = h('div', { class: 'tn-options' });

    if (p.op === 'sort' || p.op === 'dedupe') {
      extra = ui.field('Options', h('div', { class: 'tn-inline-options' },
        p.op === 'sort' ? sortSelect : null,
        h('label', { class: 'tn-check' }, caseBox, h('span', { text: 'Case sensitive' }))
      ));
    }

    const run = () => {
      let lines = input.value.split(/\r?\n/);
      const cs = caseBox.checked;
      if (p.op === 'dedupe') {
        const seen = new Set();
        lines = lines.filter((line) => {
          const key = cs ? line : line.toLowerCase().trim();
          if (!line.trim()) return true;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      } else if (p.op === 'sort') {
        const mode = sortSelect.value;
        if (mode === 'az' || mode === 'za') lines.sort((a, b) => a.localeCompare(b, undefined, cs ? { sensitivity: 'case' } : { sensitivity: 'base' }));
        else if (mode === 'nasc') lines.sort((a, b) => (parseFloat(a) || 0) - (parseFloat(b) || 0));
        else if (mode === 'ndesc') lines.sort((a, b) => (parseFloat(b) || 0) - (parseFloat(a) || 0));
        else if (mode === 'lenasc') lines.sort((a, b) => a.length - b.length);
        else lines.sort((a, b) => b.length - a.length);
        if (mode === 'za') lines.reverse();
      } else if (p.op === 'removeEmpty') lines = lines.filter((line) => line.trim() !== '');
      else if (p.op === 'reverse') lines.reverse();
      else if (p.op === 'shuffle') {
        for (let i = lines.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [lines[i], lines[j]] = [lines[j], lines[i]]; }
      } else if (p.op === 'number') lines = lines.map((line, i) => `${i + 1}. ${line}`);
      else if (p.op === 'noBreaks') lines = [input.value.replace(/\s*\r?\n\s*/g, ' ').trim()];
      else if (p.op === 'spaces') lines = input.value.split(/\r?\n/).map((line) => line.replace(/[ \t]+/g, ' ').trim());
      else if (p.op === 'punctuation') lines = [input.value.replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim()];
      out.set(lines.join('\n'));
    };

    input.addEventListener('input', run);
    if (extra) options.append(extra);

    const rerun = () => { run(); };
    if (p.op === 'sort') sortSelect.addEventListener('change', rerun);
    caseBox.addEventListener('change', rerun);

    mount.append(ui.field('Input', input), options,
      ui.actions(ui.button('Process', run), p.op === 'shuffle' ? ui.button('Shuffle again', run, 'secondary') : null),
      out.node);
  });

  registerEngine('textExtract', (mount, p) => {
    const patterns = {
      emails: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
      urls: /(?:https?:\/\/|www\.)[^\s<>"')\]]+/gi,
      numbers: /-?\d+(?:\.\d+)?/g
    };
    const input = ui.textarea({ placeholder: 'Paste text containing the items you want to extract…', rows: 9 });
    const out = ui.resultText('Extracted items', p.what + '.txt', { rows: 9 });
    const count = h('span', { class: 'tn-badge', text: '0 found' });
    const run = () => {
      const matches = input.value.match(patterns[p.what]) || [];
      const unique = [...new Set(matches)];
      out.set(unique.join('\n'));
      count.textContent = `${matches.length} found · ${unique.length} unique`;
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Source text', input), ui.actions(count), out.node);
  });

  registerEngine('textReplace', (mount) => {
    const find = ui.input({ placeholder: 'Text to find' });
    const repl = ui.input({ placeholder: 'Replacement (leave empty to delete)' });
    const useRegex = h('input', { type: 'checkbox' });
    const caseSensitive = h('input', { type: 'checkbox', checked: true });
    const input = ui.textarea({ placeholder: 'Paste your text…', rows: 8 });
    const out = ui.resultText('Result', 'replaced.txt', { rows: 8 });
    const info = h('span', { class: 'tn-badge', text: '0 replacements' });
    const run = () => {
      if (!find.value) { out.set(input.value); info.textContent = '0 replacements'; return; }
      try {
        const flags = 'g' + (caseSensitive.checked ? '' : 'i');
        const pattern = useRegex.checked ? new RegExp(find.value, flags) : new RegExp(find.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags);
        let n = 0;
        out.set(input.value.replace(pattern, (...args) => { n++; return repl.value.replace(/\$(\d)/g, (_, d) => args[+d] || ''); }));
        info.textContent = `${n} replacement${n === 1 ? '' : 's'}`;
      } catch (err) {
        out.set('Invalid regular expression: ' + err.message);
        info.textContent = 'Error';
      }
    };
    [find, repl].forEach((el) => el.addEventListener('input', run));
    input.addEventListener('input', run);
    [useRegex, caseSensitive].forEach((el) => el.addEventListener('change', run));
    mount.append(
      ui.row(ui.field('Find', find), ui.field('Replace with', repl)),
      ui.field('Options', h('div', { class: 'tn-inline-options' },
        h('label', { class: 'tn-check' }, useRegex, h('span', { text: 'Regular expression' })),
        h('label', { class: 'tn-check' }, caseSensitive, h('span', { text: 'Case sensitive' }))
      )),
      ui.field('Your text', input),
      ui.actions(info),
      out.node
    );
  });

  registerEngine('wordFrequency', (mount) => {
    const input = ui.textarea({ placeholder: 'Paste text to count word frequency…', rows: 8 });
    const tableWrap = h('div', { class: 'tn-table-wrap' });
    const run = () => {
      const freq = new Map();
      const matches = input.value.toLowerCase().match(/[\p{L}\p{N}']+/gu) || [];
      for (const word of matches) if (word.length > 1) freq.set(word, (freq.get(word) || 0) + 1);
      const sorted = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40);
      const total = matches.length || 1;
      tableWrap.innerHTML = sorted.length
        ? '<table class="tn-table"><thead><tr><th>Word</th><th>Count</th><th>Density</th></tr></thead><tbody>' +
          sorted.map(([w, c]) => `<tr><td>${Nivra.escapeHtml(w)}</td><td>${c}</td><td>${((c / total) * 100).toFixed(2)}%</td></tr>`).join('') +
          '</tbody></table>'
        : '<p class="tn-empty">No words to analyze yet.</p>';
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Text', input), tableWrap);
    run();
  });

  registerEngine('diff', (mount) => {
    const a = ui.textarea({ placeholder: 'Original text…', rows: 7 });
    const b = ui.textarea({ placeholder: 'Changed text…', rows: 7 });
    const out = h('div', { class: 'tn-diff' });
    const summary = h('span', { class: 'tn-badge', text: 'No differences' });
    const run = () => {
      const x = a.value.split(/\r?\n/), y = b.value.split(/\r?\n/);
      const n = Math.min(x.length, 3000), m = Math.min(y.length, 3000);
      const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
      for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
        dp[i][j] = x[i] === y[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      const rows = [];
      let i = 0, j = 0, added = 0, removed = 0;
      while (i < n && j < m) {
        if (x[i] === y[j]) { rows.push(['same', x[i]]); i++; j++; }
        else if (dp[i + 1][j] >= dp[i][j + 1]) { rows.push(['del', x[i]]); i++; removed++; }
        else { rows.push(['add', y[j]]); j++; added++; }
      }
      while (i < n) { rows.push(['del', x[i++]]); removed++; }
      while (j < m) { rows.push(['add', y[j++]]); added++; }
      out.innerHTML = rows.slice(0, 1500).map(([cls, line]) => `<div class="diff-line ${cls}">${cls === 'add' ? '+ ' : cls === 'del' ? '− ' : '  '}${Nivra.escapeHtml(line) || '&nbsp;'}</div>`).join('') || '<p class="tn-empty">Paste text in both boxes to compare.</p>';
      summary.textContent = `${removed} removed · ${added} added`;
    };
    [a, b].forEach((el) => el.addEventListener('input', run));
    mount.append(ui.row(ui.field('Original', a), ui.field('Changed', b)), ui.actions(summary), out);
    run();
  });

  registerEngine('palindrome', (mount) => {
    const input = ui.input({ placeholder: 'Type a word or phrase…' });
    const out = h('div', { class: 'tn-verdict', text: 'Waiting for input…' });
    const run = () => {
      const clean = input.value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
      if (!clean) { out.textContent = 'Waiting for input…'; out.className = 'tn-verdict'; return; }
      const isPal = clean === Array.from(clean).reverse().join('');
      out.textContent = isPal ? `✓ “${input.value.trim()}” is a palindrome` : `✗ “${input.value.trim()}” is not a palindrome`;
      out.className = 'tn-verdict ' + (isPal ? 'ok' : 'no');
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Check a word or phrase', input), out);
  });
})();
