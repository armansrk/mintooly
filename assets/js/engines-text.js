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

  /* ============================ FANCY TEXT ============================ */
  function mapRange(upperStart, lowerStart, digitStart) {
    const out = {};
    for (let i = 0; i < 26; i++) {
      out[String.fromCharCode(65 + i)] = String.fromCodePoint(upperStart + i);
      out[String.fromCharCode(97 + i)] = String.fromCodePoint(lowerStart + i);
    }
    if (digitStart) for (let i = 0; i < 10; i++) out[String(i)] = String.fromCodePoint(digitStart + i);
    return out;
  }
  const STYLES = {
    bold: mapRange(0x1D400, 0x1D41A, 0x1D7CE),
    italic: mapRange(0x1D434, 0x1D44E),
    boldItalic: mapRange(0x1D468, 0x1D482),
    script: mapRange(0x1D49C, 0x1D4B6),
    boldScript: mapRange(0x1D4D0, 0x1D4EA),
    fraktur: mapRange(0x1D504, 0x1D51E),
    doubleStruck: mapRange(0x1D538, 0x1D552, 0x1D7D8),
    monospace: mapRange(0x1D670, 0x1D68A, 0x1D7F6),
    circled: mapRange(0x24B6, 0x24D0),
    squared: mapRange(0x1F130, 0x1F130),
    fullwidth: mapRange(0xFF21, 0xFF41, 0xFF10),
    smallCaps: (() => { const m = {}; const pairs = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘQʀsᴛᴜᴠᴡxʏᴢ'.match(/\S/g); pairs.forEach((ch, i) => { m[String.fromCharCode(65 + i)] = ch; m[String.fromCharCode(97 + i)] = ch; }); return m; })()
  };
  const applyStyle = (text, style) => Array.from(text).map((ch) => (STYLES[style] && STYLES[style][ch]) || ch).join('');

  registerEngine('fancyText', (mount) => {
    const input = ui.textarea({ placeholder: 'Type your text to make it fancy…', rows: 4 });
    const list = h('div', { class: 'tn-fancy-list' });
    const styles = Object.keys(STYLES);
    const render = () => {
      const text = input.value || 'ToolkitSmith';
      list.innerHTML = '';
      styles.forEach((style) => {
        const value = applyStyle(text, style);
        const row = h('div', { class: 'tn-fancy-row' },
          h('span', { class: 'tn-fancy-text', text: value }),
          h('button', { type: 'button', class: 'tn-btn ghost', text: 'Copy', onClick: () => Nivra.copy(value) })
        );
        list.append(row);
      });
    };
    input.addEventListener('input', render);
    mount.append(ui.field('Your text', input), list);
    render();
  });

  /* ============================ EMOJI REMOVER ============================ */
  registerEngine('emojiRemover', (mount) => {
    const input = ui.textarea({ placeholder: 'Paste text with emoji 😀 to clean it…', rows: 8 });
    const out = ui.resultText('Clean text', 'clean.txt', { rows: 8 });
    const keepSpacing = h('input', { type: 'checkbox', checked: true });
    const run = () => {
      const emoji = /[\p{Extended_Pictographic}\p{Emoji_Presentation}]|\uFE0F|\u200D/gu;
      let text = input.value.replace(emoji, '');
      text = keepSpacing.checked ? text.replace(/[ \t]{2,}/g, ' ').replace(/ +$/gm, '') : text;
      out.set(text);
    };
    input.addEventListener('input', run);
    keepSpacing.addEventListener('change', run);
    mount.append(ui.field('Text with emoji', input), h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, keepSpacing, h('span', { text: 'Tidy leftover spaces' }))), ui.actions(ui.button('Remove emoji', run)), out.node);
    run();
  });

  /* ============================ READING TIME ============================ */
  registerEngine('readingTime', (mount) => {
    const input = ui.textarea({ placeholder: 'Paste an article or paragraph…', rows: 8 });
    const box = h('div', { class: 'tn-result-box' });
    const run = () => {
      const text = input.value.trim();
      const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
      const chars = input.value.length;
      const slow = Math.max(1, Math.round(words / 150));
      const avg = Math.max(1, Math.round(words / 220));
      const fast = Math.max(1, Math.round(words / 300));
      box.innerHTML = '';
      if (!words) { box.append(h('p', { class: 'tn-empty', text: 'Paste text to estimate reading time.' })); return; }
      box.append(h('strong', { class: 'tn-result-main', text: `${avg} min read` }));
      box.append(h('span', { class: 'tn-result-sub', text: `${words.toLocaleString()} words · ${chars.toLocaleString()} characters` }));
      const table = h('table', { class: 'tn-table' });
      const body = h('tbody');
      [['Fast reader (300 wpm)', `${fast} min`], ['Average (220 wpm)', `${avg} min`], ['Careful (150 wpm)', `${slow} min`], ['Speaking aloud (~130 wpm)', `${Math.max(1, Math.round(words / 130))} min`]]
        .forEach(([label, val]) => body.append(h('tr', null, h('th', { text: label }), h('td', { text: val }))));
      table.append(body);
      box.append(table);
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Your text', input), box);
    run();
  });

  /* ============================ NUMBERS TO WORDS ============================ */
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const SCALES = ['', 'thousand', 'million', 'billion', 'trillion'];
  function chunkToWords(n) {
    if (n === 0) return '';
    let out = '';
    if (n >= 100) { out += ONES[Math.floor(n / 100)] + ' hundred'; n %= 100; if (n) out += ' '; }
    if (n >= 20) { out += TENS[Math.floor(n / 10)]; n %= 10; if (n) out += '-' + ONES[n]; }
    else if (n > 0) out += ONES[n];
    return out;
  }
  function numberToWords(num) {
    if (!Number.isFinite(num)) return '';
    const neg = num < 0;
    num = Math.abs(num);
    const whole = Math.floor(num);
    const frac = Math.round((num - whole) * 100);
    if (whole === 0) {
      return (neg ? 'minus ' : '') + 'zero' + (frac ? ' and ' + frac + '/100' : '');
    }
    let n = whole, scaleIndex = 0, parts = [];
    while (n > 0) {
      const chunk = n % 1000;
      if (chunk) parts.unshift(chunkToWords(chunk) + (SCALES[scaleIndex] ? ' ' + SCALES[scaleIndex] : ''));
      n = Math.floor(n / 1000); scaleIndex++;
    }
    let result = parts.join(' ');
    if (frac) result += ' and ' + frac + '/100';
    return (neg ? 'minus ' : '') + result;
  }
  registerEngine('numberToWords', (mount) => {
    const input = ui.input({ type: 'number', value: 1234, step: 'any' });
    const out = ui.resultText('In words', 'number-in-words.txt', { rows: 3 });
    const run = () => {
      const v = parseFloat(input.value);
      out.set(Number.isFinite(v) ? numberToWords(v) : '');
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Enter a number', input), ui.actions(ui.button('Convert to words', run)), out.node);
    run();
  });
/* ---------------- CSV to Markdown table ---------------- */
  registerEngine('csvToMd', (mount) => {
    const parse = (text, delimiter) => {
      const rows = [];
      let row = [], field = '', inQuotes = false;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (inQuotes) {
          if (c === '"') {
            if (text[i + 1] === '"') { field += '"'; i++; }
            else inQuotes = false;
          } else field += c;
        } else if (c === '"') inQuotes = true;
        else if (c === delimiter) { row.push(field); field = ''; }
        else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
        else if (c !== '\r') field += c;
      }
      if (field.length || row.length) { row.push(field); rows.push(row); }
      return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
    };
    const detect = (text) => {
      const first = text.split(/\r?\n/).find((l) => l.trim()) || '';
      const counts = [',', '\t', ';', '|'].map((d) => [d, first.split(d).length - 1]);
      counts.sort((a, b) => b[1] - a[1]);
      return counts[0][1] > 0 ? counts[0][0] : ',';
    };
    const cell = (v) => String(v).replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>').trim();

    const input = ui.textarea({ rows: 10, placeholder: 'name,role,score\nAda,engineer,99\nLinus,maintainer,95' });
    const delimSel = ui.select([['auto', 'Auto-detect'], [',', 'Comma ,'], ['\t', 'Tab'], [';', 'Semicolon ;'], ['|', 'Pipe |']]);
    const out = ui.resultText('Markdown table', 'table.md', { rows: 12 });
    const run = () => {
      const text = input.value;
      if (!text.trim()) { out.set('Paste CSV, TSV or pipe-separated data to get a ready-to-paste Markdown table.'); return; }
      const delimiter = delimSel.value === 'auto' ? detect(text) : delimSel.value;
      const rows = parse(text, delimiter);
      if (!rows.length) { out.set('No rows found.'); return; }
      const width = Math.max(...rows.map((r) => r.length));
      const grid = rows.map((r) => Array.from({ length: width }, (_, i) => cell(r[i] ?? '')));
      const header = grid[0];
      const body = grid.slice(1);
      const numeric = header.map((_, i) => body.length > 0 && body.every((r) => r[i] === '' || /^-?[\d.,]+%?$/.test(r[i])));
      const align = header.map((_, i) => (numeric[i] ? '---:' : '---'));
      const lines = [
        '| ' + header.join(' | ') + ' |',
        '| ' + align.join(' | ') + ' |',
        ...body.map((r) => '| ' + r.join(' | ') + ' |')
      ];
      out.set(lines.join('\n'));
    };
    input.addEventListener('input', run);
    delimSel.addEventListener('change', run);
    mount.append(
      ui.field('Paste your CSV, TSV or pipe-separated rows', input, 'The first row becomes the table header. Numeric columns are right-aligned automatically.'),
      ui.row(ui.field('Delimiter', delimSel)),
      out.node
    );
    run();
  });
/* ---------------- Subtitle converter (SRT / WebVTT) ---------------- */
  registerEngine('subtitle', (mount) => {
    const parseTime = (s) => {
      const m = String(s).trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{2})[.,](\d{1,3})$/);
      if (!m) return null;
      const h = Number(m[1] || 0), mi = Number(m[2]), se = Number(m[3]);
      const ms = Number((m[4] + '00').slice(0, 3));
      return ((h * 60 + mi) * 60 + se) * 1000 + ms;
    };
    const fmt = (ms, sep) => {
      ms = Math.max(0, Math.round(ms));
      const h = Math.floor(ms / 3600000); ms -= h * 3600000;
      const m = Math.floor(ms / 60000); ms -= m * 60000;
      const s = Math.floor(ms / 1000); ms -= s * 1000;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}${sep}${String(ms).padStart(3, '0')}`;
    };
    const parseCues = (text) => {
      const lines = text.replace(/\r/g, '').split('\n');
      const cues = [];
      let i = 0;
      while (i < lines.length) {
        const line = lines[i].trim();
        const m = line.match(/^(.+?)\s*-->\s*(.+?)$/);
        if (m) {
          const start = parseTime(m[1].trim().split(/\s+/)[0]);
          const end = parseTime(m[2].trim().split(/\s+/)[0]);
          if (start !== null && end !== null) {
            i++;
            const body = [];
            while (i < lines.length && lines[i].trim() !== '') { body.push(lines[i]); i++; }
            cues.push({ start, end, text: body.join('\n') });
            continue;
          }
        }
        i++;
      }
      return cues;
    };

    const input = ui.textarea({ rows: 10, placeholder: '1\n00:00:01,000 --> 00:00:04,000\nHello, world!\n\n2\n00:00:05,500 --> 00:00:08,000\nSubtitles shift cleanly.' });
    const outFormat = ui.select([['srt', 'SubRip (.srt)'], ['vtt', 'WebVTT (.vtt)']]);
    const shift = ui.input({ type: 'number', value: 0, step: 0.1, placeholder: 'seconds' });
    const rate = ui.select([['1', 'Keep timing'], ['23.976/25', 'Frame rate 23.976 → 25 fps'], ['25/23.976', 'Frame rate 25 → 23.976 fps'], ['24/25', 'Frame rate 24 → 25 fps'], ['25/24', 'Frame rate 25 → 24 fps']]);
    const out = ui.resultText('Converted subtitles', 'subtitles.srt', { rows: 12 });
    const status = h('p', { class: 'tn-hint' });

    const run = () => {
      const text = input.value;
      if (!text.trim()) { out.set(''); status.textContent = 'Paste an SRT or WebVTT file to convert it.'; return; }
      const cues = parseCues(text);
      if (!cues.length) { status.textContent = 'No cues found — make sure the file has SRT or WebVTT timecodes (00:00:01,000 --> 00:00:04,000).'; return; }
      const factor = rate.value === '1' ? 1 : rate.value.split('/').map(Number).reduce((a, b) => a / b);
      const delta = (Number(shift.value) || 0) * 1000;
      const sep = outFormat.value === 'srt' ? ',' : '.';
      const lines = [];
      if (outFormat.value === 'vtt') lines.push('WEBVTT', '');
      cues.forEach((cue, i) => {
        const start = cue.start * factor + delta;
        const end = cue.end * factor + delta;
        if (outFormat.value === 'srt') lines.push(String(i + 1));
        lines.push(`${fmt(start, sep)} --> ${fmt(end, sep)}`, cue.text, '');
      });
      out.set(lines.join('\n').trim() + '\n');
      status.textContent = `${cues.length} cue${cues.length === 1 ? '' : 's'} converted to ${outFormat.value === 'srt' ? 'SubRip' : 'WebVTT'}${delta ? `, shifted by ${delta > 0 ? '+' : ''}${delta / 1000}s` : ''}${factor !== 1 ? `, frame rate ×${factor.toFixed(4)}` : ''}.`;
    };
    [input, outFormat, shift, rate].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });

    mount.append(
      ui.field('SRT or WebVTT content', input, 'Paste the subtitle file here — it never leaves your browser.'),
      ui.row(ui.field('Output format', outFormat), ui.field('Shift by (seconds)', shift), ui.field('Frame rate conversion', rate)),
      out.node, status
    );
    run();
  });
})();
