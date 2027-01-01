/* Developer engines */
(function () {
  const { h, ui, registerEngine } = Nivra;
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  const toBytes = (str) => enc.encode(str);
  const fromBytes = (bytes) => dec.decode(bytes);
  const bytesToHex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  const bytesToBase64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
  const base64ToBytes = (b64) => Uint8Array.from(atob(b64.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

  /* ---------------- Encoding ---------------- */
  const morseMap = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.' };
  const morseRev = Object.fromEntries(Object.entries(morseMap).map(([k, v]) => [v, k]));

  registerEngine('encode', (mount, p) => {
    const mode = p.mode;
    const input = ui.textarea({ placeholder: 'Type or paste text here…', rows: 8 });
    const out = ui.resultText('Result', 'output.txt', { rows: 8 });
    let shiftInput = null, direction = null;

    const run = () => {
      const t = input.value;
      try {
        switch (mode) {
          case 'base64e': out.set(bytesToBase64(toBytes(t))); break;
          case 'base64d': out.set(fromBytes(base64ToBytes(t))); break;
          case 'urle': out.set(encodeURIComponent(t)); break;
          case 'urld': out.set(decodeURIComponent(t.replace(/\+/g, ' '))); break;
          case 'htmlesc': out.set(t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')); break;
          case 'htmlun': { const ta = document.createElement('textarea'); ta.innerHTML = t; out.set(ta.value); break; }
          case 'hexe': out.set(bytesToHex(toBytes(t))); break;
          case 'hexd': { const m = t.replace(/[^0-9a-fA-F]/g, ''); out.set(fromBytes(Uint8Array.from(m.match(/../g) || [], (x) => parseInt(x, 16)))); break; }
          case 'bine': out.set(Array.from(toBytes(t), (b) => b.toString(2).padStart(8, '0')).join(' ')); break;
          case 'bind': { const bits = t.replace(/[^01]/g, ''); const bytes = Uint8Array.from(bits.match(/.{8}/g) || [], (x) => parseInt(x, 2)); out.set(fromBytes(bytes)); break; }
          case 'rot13': out.set(t.replace(/[a-zA-Z]/g, (c) => String.fromCharCode((c <= 'Z' ? 90 : 122) >= c.charCodeAt(0) + 13 ? c.charCodeAt(0) + 13 : c.charCodeAt(0) - 13))); break;
          case 'caesar': {
            const shift = ((parseInt(shiftInput.value, 10) || 0) % 26 + 26) % 26;
            out.set(t.replace(/[a-zA-Z]/g, (c) => {
              const base = c <= 'Z' ? 65 : 97;
              return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
            }));
            break;
          }
          case 'morse': {
            if (direction.value === 'to') {
              out.set(t.toUpperCase().split(/\s+/).map((w) => w.split('').map((c) => morseMap[c] || '').filter(Boolean).join(' ')).filter(Boolean).join('   '));
            } else {
              out.set(t.trim().split(/\s{3,}|\s*\/\s*/).map((w) => w.trim().split(/\s+/).map((code) => morseRev[code] || '').join('')).join(' '));
            }
            break;
          }
        }
      } catch (err) {
        out.set('Unable to decode this input: ' + err.message);
      }
    };

    input.addEventListener('input', run);
    if (mode === 'caesar') {
      shiftInput = ui.input({ type: 'number', value: 3, min: -25, max: 25 });
      shiftInput.addEventListener('input', run);
      mount.append(ui.field('Shift (1–25)', shiftInput));
    }
    if (mode === 'morse') {
      direction = ui.select([['to', 'Text → Morse code'], ['from', 'Morse code → Text']]);
      direction.addEventListener('change', run);
      mount.append(ui.field('Direction', direction));
    }
    mount.append(ui.field(mode === 'base64d' || mode === 'hexd' || mode === 'bind' || mode === 'urld' ? 'Encoded input' : 'Your text', input), ui.actions(ui.button('Run', run)), out.node);
  });

  /* ---------------- Hashing ---------------- */
  function md5(inputBytes) {
    const s = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
    const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);
    const origLen = inputBytes.length;
    const padLen = (((origLen + 8) >> 6) + 1) << 6;
    const buffer = new Uint8Array(padLen);
    buffer.set(inputBytes);
    buffer[origLen] = 0x80;
    const dv = new DataView(buffer.buffer);
    const bitLen = origLen * 8;
    dv.setUint32(padLen - 8, bitLen >>> 0, true);
    dv.setUint32(padLen - 4, Math.floor(bitLen / 0x100000000), true);
    let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    const rot = (x, c) => (x << c) | (x >>> (32 - c));
    for (let offset = 0; offset < padLen; offset += 64) {
      const M = new Uint32Array(16);
      for (let i = 0; i < 16; i++) M[i] = dv.getUint32(offset + i * 4, true);
      let A = a0, B = b0, C = c0, D = d0;
      for (let i = 0; i < 64; i++) {
        let F, g;
        if (i < 16) { F = (B & C) | (~B & D); g = i; }
        else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
        else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
        else { F = C ^ (B | ~D); g = (7 * i) % 16; }
        const tmp = D; D = C; C = B;
        B = (B + rot((A + F + K[i] + M[g]) >>> 0, s[i])) >>> 0;
        A = tmp;
      }
      a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
    }
    const outBytes = new Uint8Array(16);
    const odv = new DataView(outBytes.buffer);
    odv.setUint32(0, a0, true); odv.setUint32(4, b0, true); odv.setUint32(8, c0, true); odv.setUint32(12, d0, true);
    return bytesToHex(outBytes);
  }
  Nivra.md5 = md5;

  registerEngine('hash', (mount, p) => {
    const input = ui.textarea({ placeholder: 'Enter text to hash…', rows: 6 });
    const out = ui.resultText(`${p.algo.toUpperCase()} hash`, 'hash.txt', { rows: 3 });
    let seq = 0;
    const run = async () => {
      const id = ++seq;
      try {
        let value;
        if (p.algo === 'md5') value = md5(toBytes(input.value));
        else {
          const digest = await crypto.subtle.digest(p.algo.toUpperCase().replace('SHA', 'SHA-'), toBytes(input.value));
          value = bytesToHex(new Uint8Array(digest));
        }
        if (id === seq) out.set(value);
      } catch (err) {
        out.set('Hashing is unavailable in this browser context (serve the site over HTTPS or localhost).');
      }
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Text', input), out.node);
    run();
  });

  /* ---------------- JSON ---------------- */
  registerEngine('jsonTool', (mount, p) => {
    const input = ui.textarea({ placeholder: '{"name":"ToolkitSmith","tools":150}', rows: 10 });
    const status = h('span', { class: 'tn-badge', text: 'Waiting for JSON…' });
    const indent = ui.select([['2', '2 spaces'], ['4', '4 spaces'], ['tab', 'Tab'], ['0', 'Compact']]);
    const out = ui.resultText(p.op === 'toCsv' ? 'CSV output' : 'Output', p.op === 'toCsv' ? 'data.csv' : 'data.json', { rows: 10, mime: p.op === 'toCsv' ? 'text/csv' : 'application/json' });

    const run = () => {
      const text = input.value.trim();
      if (!text) { status.textContent = 'Waiting for JSON…'; status.className = 'tn-badge'; out.set(''); return; }
      let data;
      try {
        data = JSON.parse(text);
        status.textContent = 'Valid JSON ✓';
        status.className = 'tn-badge ok';
      } catch (err) {
        status.textContent = 'Invalid JSON: ' + err.message;
        status.className = 'tn-badge err';
        out.set('');
        return;
      }
      if (p.op === 'format') {
        const space = indent.value === 'tab' ? '\t' : parseInt(indent.value, 10);
        out.set(JSON.stringify(data, null, space));
      } else if (p.op === 'minify') {
        out.set(JSON.stringify(data));
      } else if (p.op === 'toCsv') {
        const arr = Array.isArray(data) ? data : [data];
        const keys = [...new Set(arr.flatMap((row) => (row && typeof row === 'object' ? Object.keys(row) : ['value'])))];
        const rows = [keys, ...arr.map((row) => keys.map((k) => {
          const v = row && typeof row === 'object' ? row[k] : row;
          return v !== null && typeof v === 'object' ? JSON.stringify(v) : v;
        }))];
        out.set(Nivra.toCsv(rows));
      }
    };
    input.addEventListener('input', run);
    if (p.op === 'format') indent.addEventListener('change', run);
    mount.append(ui.field('JSON input', input),
      p.op === 'format' ? ui.field('Indentation', indent) : null,
      ui.actions(status, ui.button('Format', run, 'secondary')),
      out.node);
  });

  registerEngine('csvToJson', (mount) => {
    const input = ui.textarea({ placeholder: 'name,age,city\nAda,36,London\nAlan,41,Manchester', rows: 9 });
    const headerBox = h('input', { type: 'checkbox', checked: true });
    const out = ui.resultText('JSON output', 'data.json', { rows: 9, mime: 'application/json' });
    const run = () => {
      const rows = Nivra.parseCsv(input.value.trim());
      if (!rows.length) { out.set(''); return; }
      let keys, dataRows;
      if (headerBox.checked) { keys = rows[0]; dataRows = rows.slice(1); }
      else { keys = rows[0].map((_, i) => 'col' + (i + 1)); dataRows = rows; }
      const convert = (v) => {
        if (v === 'true') return true;
        if (v === 'false') return false;
        if (v !== '' && !isNaN(v) && /^-?\d+(\.\d+)?$/.test(v.trim())) return Number(v);
        return v;
      };
      const outRows = dataRows.map((row) => Object.fromEntries(keys.map((k, i) => [k, convert(row[i] ?? '')])));
      out.set(JSON.stringify(outRows, null, 2));
    };
    input.addEventListener('input', run);
    headerBox.addEventListener('change', run);
    mount.append(ui.field('CSV input', input), h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, headerBox, h('span', { text: 'First row contains column names' }))), out.node);
    run();
  });

  registerEngine('xmlFormat', (mount) => {
    const input = ui.textarea({ placeholder: '<root><item id="1">Hello</item></root>', rows: 8 });
    const out = ui.resultText('Formatted XML', 'data.xml', { rows: 8, mime: 'application/xml' });
    const run = () => {
      let xml = input.value.trim();
      if (!xml) { out.set(''); return; }
      xml = xml.replace(/>\s*</g, '>\n<');
      const lines = xml.split('\n').map((l) => l.trim()).filter(Boolean);
      let pad = 0;
      out.set(lines.map((line) => {
        if (/^<\/[^>]+>/.test(line)) pad = Math.max(0, pad - 1);
        const res = '  '.repeat(pad) + line;
        if (/^<[^!?/][^>]*>$/.test(line) && !/\/>$/.test(line) && !/^<.*<\/.*>$/.test(line)) pad++;
        return res;
      }).join('\n'));
    };
    input.addEventListener('input', run);
    mount.append(ui.field('XML input', input), out.node);
  });

  registerEngine('minify', (mount, p) => {
    const input = ui.textarea({ placeholder: 'Paste ' + p.lang.toUpperCase() + ' here…', rows: 9 });
    const sizer = h('span', { class: 'tn-badge', text: '0 → 0 bytes' });
    const out = ui.resultText('Minified output', 'min.' + p.lang, { rows: 9 });
    const run = () => {
      let t = input.value;
      const before = toBytes(t).length;
      if (p.lang === 'html') {
        t = t.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
      } else if (p.lang === 'css') {
        t = t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').replace(/\s{2,}/g, ' ').trim();
      } else {
        t = t.replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
      }
      out.set(t);
      const after = toBytes(t).length;
      sizer.textContent = `${before} → ${after} bytes (${before ? Math.max(0, Math.round((1 - after / before) * 100)) : 0}% smaller)`;
    };
    input.addEventListener('input', run);
    mount.append(ui.field(p.lang.toUpperCase() + ' input', input), ui.actions(sizer), out.node);
  });

  /* ---------------- Regex ---------------- */
  registerEngine('regexTest', (mount) => {
    const pattern = ui.input({ placeholder: '\\b\\w+@\\w+\\.\\w+\\b', value: '\\b\\w+@\\w+\\.\\w+\\b' });
    const flags = ui.input({ value: 'gi', placeholder: 'flags (g, i, m, s)' });
    const text = ui.textarea({ placeholder: 'Paste text to test your regular expression…', rows: 7 });
    const replace = ui.input({ placeholder: 'Optional replacement (e.g. [redacted])' });
    const status = h('span', { class: 'tn-badge', text: '—' });
    const preview = h('div', { class: 'tn-regex-preview' });
    const matches = h('div', { class: 'tn-table-wrap' });

    const run = () => {
      let re;
      try {
        re = new RegExp(pattern.value, flags.value.includes('g') ? flags.value : flags.value + 'g');
      } catch (err) {
        status.textContent = 'Invalid pattern: ' + err.message;
        status.className = 'tn-badge err';
        preview.innerHTML = '';
        matches.innerHTML = '';
        return;
      }
      const list = [...text.value.matchAll(re)];
      status.textContent = `${list.length} match${list.length === 1 ? '' : 'es'}`;
      status.className = 'tn-badge ' + (list.length ? 'ok' : '');
      let html = '', last = 0;
      for (const m of list) {
        html += Nivra.escapeHtml(text.value.slice(last, m.index)) + '<mark>' + Nivra.escapeHtml(m[0]) + '</mark>';
        last = m.index + m[0].length;
      }
      html += Nivra.escapeHtml(text.value.slice(last));
      preview.innerHTML = html || '<span class="tn-empty">No text to preview.</span>';
      matches.innerHTML = list.length
        ? '<table class="tn-table"><thead><tr><th>#</th><th>Match</th><th>Index</th><th>Groups</th></tr></thead><tbody>' +
          list.slice(0, 200).map((m, i) => `<tr><td>${i + 1}</td><td>${Nivra.escapeHtml(m[0])}</td><td>${m.index}</td><td>${Nivra.escapeHtml(m.slice(1).filter((g) => g !== undefined).join(', ')) || '—'}</td></tr>`).join('') +
          '</tbody></table>'
        : '';
      if (replace.value) {
        try { preview.insertAdjacentHTML('beforeend', '<hr><div class="tn-regex-replaced">' + Nivra.escapeHtml(text.value.replace(re, replace.value)) + '</div>'); } catch (e) {}
      }
    };
    [pattern, flags, text, replace].forEach((el) => el.addEventListener('input', run));
    mount.append(ui.row(ui.field('Pattern', pattern), ui.field('Flags', flags)), ui.field('Test text', text), ui.field('Replace with (optional)', replace), ui.actions(status), preview, matches);
    run();
  });

  /* ---------------- JWT ---------------- */
  registerEngine('jwtDecode', (mount) => {
    const input = ui.textarea({ placeholder: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature', rows: 5 });
    const wrap = h('div', { class: 'tn-output-wrap' });
    const run = () => {
      wrap.innerHTML = '';
      const parts = input.value.trim().split('.');
      if (parts.length < 2 || !input.value.trim()) { wrap.append(h('p', { class: 'tn-empty', text: 'Paste a JWT to see its header and payload.' })); return; }
      const decode = (part) => JSON.parse(fromBytes(base64ToBytes(part)));
      try {
        const header = decode(parts[0]);
        const payload = decode(parts[1]);
        const block = (title, data) => h('div', { class: 'tn-code-block' }, h('div', { class: 'tn-output-head' }, h('span', { class: 'tn-field-label', text: title }), h('button', { class: 'tn-btn ghost', type: 'button', text: 'Copy', onClick: () => Nivra.copy(JSON.stringify(data, null, 2)) })), h('pre', { text: JSON.stringify(data, null, 2) }));
        wrap.append(block('Header', header), block('Payload', payload));
        if (payload.exp) {
          const exp = new Date(payload.exp * 1000);
          const expired = exp.getTime() < Date.now();
          wrap.append(ui.notice(`Expires: ${exp.toLocaleString()} — ${expired ? 'this token has expired.' : 'still valid.'}`, expired ? 'warn' : 'ok'));
        }
      } catch (err) {
        wrap.append(ui.notice('Could not decode this token: ' + err.message, 'warn'));
      }
    };
    input.addEventListener('input', run);
    mount.append(ui.field('JWT token', input), ui.actions(ui.button('Decode', run)), wrap);
    run();
  });

  registerEngine('timestamp', (mount) => {
    const tsInput = ui.input({ placeholder: 'e.g. 1767225600' });
    const dateInput = ui.input({ type: 'datetime-local' });
    const tsOut = ui.resultText('Human readable date', 'timestamp.txt', { rows: 3 });
    const dateOut = ui.resultText('Unix timestamp (seconds)', 'timestamp.txt', { rows: 3 });
    const nowBadge = h('span', { class: 'tn-badge', text: 'Now: ' + Math.floor(Date.now() / 1000) });

    tsInput.addEventListener('input', () => {
      const n = Number(tsInput.value);
      if (!tsInput.value.trim() || isNaN(n)) { tsOut.set(''); return; }
      const ms = tsInput.value.length >= 13 || Math.abs(n) > 99999999999 ? n : n * 1000;
      const d = new Date(ms);
      tsOut.set(`Local: ${d.toLocaleString()}\nUTC:   ${d.toUTCString()}\nISO:   ${d.toISOString()}`);
    });
    dateInput.addEventListener('input', () => {
      const d = new Date(dateInput.value);
      if (isNaN(d.getTime())) { dateOut.set(''); return; }
      dateOut.set(String(Math.floor(d.getTime() / 1000)));
    });
    mount.append(
      ui.notice('', 'info'),
      ui.row(ui.field('Unix timestamp → date', tsInput), ui.field('Date & time → timestamp', dateInput)),
      tsOut.node, dateOut.node,
      ui.actions(ui.button('Fill with current time', () => {
        const now = new Date();
        tsInput.value = Math.floor(now.getTime() / 1000);
        dateInput.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
        tsInput.dispatchEvent(new Event('input'));
        dateInput.dispatchEvent(new Event('input'));
        Nivra.toast('Filled with the current time');
      }, 'secondary'), nowBadge)
    );
  });

  /* ---------------- Colors ---------------- */
  function hexToRgb(hex) {
    const m = hex.trim().replace('#', '');
    const full = m.length === 3 ? m.split('').map((c) => c + c).join('') : m;
    if (!/^[0-9a-f]{6}$/i.test(full)) return null;
    return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
  }
  function rgbToHsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let hh = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) hh = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) hh = (b - r) / d + 2;
      else hh = (r - g) / d + 4;
      hh *= 60;
    }
    return [Math.round(hh), Math.round(s * 100), Math.round(l * 100)];
  }
  const rgbToHex = ([r, g, b]) => '#' + [r, g, b].map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');

  registerEngine('colorConvert', (mount) => {
    const picker = h('input', { type: 'color', value: '#7c5cff', class: 'tn-color-input' });
    const text = ui.input({ value: '#7c5cff', placeholder: '#7c5cff or rgb(124, 92, 255)' });
    const swatch = h('div', { class: 'tn-swatch' });
    const cards = h('div', { class: 'tn-stats-grid' });
    const run = (fromPicker) => {
      let rgb = null;
      const v = text.value.trim();
      if (fromPicker) text.value = picker.value;
      rgb = hexToRgb(v);
      if (!rgb) {
        const m = v.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
        if (m) rgb = [Number(m[1]), Number(m[2]), Number(m[3])];
      }
      if (!rgb) { swatch.style.background = 'transparent'; cards.innerHTML = '<p class="tn-empty">Enter a valid HEX or RGB color.</p>'; return; }
      const hex = rgbToHex(rgb);
      const hsl = rgbToHsl(rgb);
      const hslStr = `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`;
      picker.value = hex;
      swatch.style.background = hex;
      cards.innerHTML = [['HEX', hex], ['RGB', `rgb(${rgb.join(', ')})`], ['HSL', hslStr], ['RGB values', rgb.join(' · ')]]
        .map(([k, val]) => `<div class="tn-stat"><span>${k}</span><strong class="tn-copyable" data-copy="${val}">${val}</strong></div>`).join('');
      cards.querySelectorAll('[data-copy]').forEach((el) => el.addEventListener('click', () => Nivra.copy(el.dataset.copy)));
    };
    picker.addEventListener('input', () => run(true));
    text.addEventListener('input', () => run(false));
    mount.append(ui.row(ui.field('Pick a color', picker), ui.field('Or type HEX / RGB', text)), swatch, cards);
    run(false);
  });

  registerEngine('contrast', (mount) => {
    const fg = h('input', { type: 'color', value: '#ffffff', class: 'tn-color-input' });
    const bg = h('input', { type: 'color', value: '#0a0e1c', class: 'tn-color-input' });
    const sample = h('div', { class: 'tn-contrast-sample', text: 'Sample text — 16px regular' });
    const table = h('div', { class: 'tn-table-wrap' });
    const ratio = h('span', { class: 'tn-badge', text: '—' });
    const lum = (hex) => {
      const [r, g, b] = hexToRgb(hex).map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const run = () => {
      const l1 = lum(fg.value), l2 = lum(bg.value);
      const ratioVal = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      ratio.textContent = ratioVal.toFixed(2) + ' : 1';
      ratio.className = 'tn-badge ' + (ratioVal >= 4.5 ? 'ok' : ratioVal >= 3 ? 'warn' : 'err');
      sample.style.color = fg.value;
      sample.style.background = bg.value;
      const pass = (min) => ratioVal >= min ? '<span class="tn-pass">Pass</span>' : '<span class="tn-fail">Fail</span>';
      table.innerHTML = `<table class="tn-table"><thead><tr><th>WCAG level</th><th>Requirement</th><th>Result</th></tr></thead><tbody>
        <tr><td>AA normal text</td><td>4.5 : 1</td><td>${pass(4.5)}</td></tr>
        <tr><td>AA large text</td><td>3 : 1</td><td>${pass(3)}</td></tr>
        <tr><td>AAA normal text</td><td>7 : 1</td><td>${pass(7)}</td></tr>
        <tr><td>AAA large text</td><td>4.5 : 1</td><td>${pass(4.5)}</td></tr>
      </tbody></table>`;
    };
    fg.addEventListener('input', run); bg.addEventListener('input', run);
    mount.append(ui.row(ui.field('Text color', fg), ui.field('Background color', bg)), sample, ui.actions(ratio), table);
    run();
  });

  /* ---------------- Markdown ---------------- */
  function mdToHtml(src) {
    const esc = Nivra.escapeHtml(src);
    const lines = esc.split(/\r?\n/);
    let html = '', inCode = false, listOpen = null;
    const inline = (s) => s
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/~~([^~]+)~~/g, '<del>$1</del>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const closeList = () => { if (listOpen) { html += `</${listOpen}>`; listOpen = null; } };
    for (const line of lines) {
      if (/^```/.test(line)) { closeList(); if (inCode) { html += '</code></pre>'; inCode = false; } else { html += '<pre><code>'; inCode = true; } continue; }
      if (inCode) { html += line + '\n'; continue; }
      if (/^\s*$/.test(line)) { closeList(); continue; }
      let m;
      if ((m = line.match(/^(#{1,6})\s+(.*)$/))) { closeList(); html += `<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`; }
      else if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(line)) { closeList(); html += '<hr>'; }
      else if ((m = line.match(/^&gt;\s?(.*)$/))) { closeList(); html += `<blockquote>${inline(m[1])}</blockquote>`; }
      else if ((m = line.match(/^\s*[-*+]\s+(.*)$/))) { if (listOpen !== 'ul') { closeList(); html += '<ul>'; listOpen = 'ul'; } html += `<li>${inline(m[1])}</li>`; }
      else if ((m = line.match(/^\s*\d+\.\s+(.*)$/))) { if (listOpen !== 'ol') { closeList(); html += '<ol>'; listOpen = 'ol'; } html += `<li>${inline(m[1])}</li>`; }
      else { closeList(); html += `<p>${inline(line)}</p>`; }
    }
    closeList();
    if (inCode) html += '</code></pre>';
    return html;
  }
  registerEngine('markdown', (mount) => {
    const input = ui.textarea({ rows: 9, placeholder: '# Hello ToolkitSmith\n\nWrite **Markdown** and see the preview instantly.' });
    const preview = h('div', { class: 'tn-preview' });
    const out = ui.resultText('HTML output', 'markdown.html', { rows: 6, mime: 'text/html' });
    const run = () => { const html = mdToHtml(input.value); preview.innerHTML = html || '<p class="tn-empty">Preview appears here…</p>'; out.set(html); };
    input.addEventListener('input', run);
    mount.append(ui.field('Markdown', input), h('span', { class: 'tn-field-label', text: 'Preview' }), preview, out.node);
    run();
  });

  /* ---------------- File to Base64 ---------------- */
  registerEngine('fileToBase64', (mount) => {
    const out = ui.resultText('Base64 data URI', 'base64.txt', { rows: 6 });
    const meta = h('span', { class: 'tn-badge', text: 'No file selected' });
    const drop = ui.fileDrop('', false, async (files) => {
      const file = files[0];
      const data = await Nivra.readFile(file, 'dataURL');
      out.set(data);
      meta.textContent = `${file.name} · ${Nivra.formatBytes(file.size)}`;
    });
    mount.append(drop, ui.actions(meta), out.node);
  });

  /* ---------------- URL parser ---------------- */
  registerEngine('urlParse', (mount) => {
    const input = ui.input({ placeholder: 'https://example.com:8080/path/page?utm_source=test&id=5#section', value: 'https://example.com/path/page?utm_source=test&id=5#section' });
    const table = h('div', { class: 'tn-table-wrap' });
    const run = () => {
      try {
        const url = new URL(input.value);
        const rows = [['Protocol', url.protocol], ['Hostname', url.hostname], ['Port', url.port || '(default)'], ['Path', url.pathname], ['Hash', url.hash || '—'], ['Origin', url.origin]];
        const params = [...url.searchParams.entries()];
        table.innerHTML = '<table class="tn-table"><tbody>' + rows.map(([k, v]) => `<tr><th>${k}</th><td>${Nivra.escapeHtml(v)}</td></tr>`).join('') + '</tbody></table>' +
          '<h4 class="tn-subhead">Query parameters</h4>' +
          (params.length ? '<table class="tn-table"><thead><tr><th>Key</th><th>Value</th></tr></thead><tbody>' + params.map(([k, v]) => `<tr><td>${Nivra.escapeHtml(k)}</td><td>${Nivra.escapeHtml(v)}</td></tr>`).join('') + '</tbody></table>' : '<p class="tn-empty">No query parameters.</p>');
      } catch (err) {
        table.innerHTML = '<p class="tn-empty">Enter a full URL including https:// to parse it.</p>';
      }
    };
    input.addEventListener('input', run);
    mount.append(ui.field('URL', input), table);
    run();
  });
/* ---------------- TOTP code generator (RFC 6238) ---------------- */
  registerEngine('totp', (mount) => {
    const esc = Nivra.escapeHtml;
    const b32decode = (s) => {
      const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
      const clean = String(s).toUpperCase().replace(/[^A-Z2-7]/g, '');
      let bits = 0, value = 0;
      const out = [];
      for (const ch of clean) {
        value = (value << 5) | A.indexOf(ch);
        bits += 5;
        if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
      }
      return new Uint8Array(out);
    };
    const counterBytes = (n) => {
      const b = new Uint8Array(8);
      let v = BigInt(n);
      for (let i = 7; i >= 0; i--) { b[i] = Number(v & 255n); v >>= 8n; }
      return b;
    };
    const hotp = async (key, algo, count, digits) => {
      const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: { name: algo } }, false, ['sign']);
      const mac = new Uint8Array(await crypto.subtle.sign('HMAC', k, counterBytes(count)));
      const off = mac[mac.length - 1] & 0x0f;
      const bin = (((mac[off] & 0x7f) << 24) | (mac[off + 1] << 16) | (mac[off + 2] << 8) | mac[off + 3]) >>> 0;
      return String(bin % 10 ** digits).padStart(digits, '0');
    };

    const secret = ui.input({ placeholder: 'JBSWY3DPEHPK3PXP', value: 'JBSWY3DPEHPK3PXP' });
    const algo = ui.select([['SHA-1', 'SHA-1 (standard)'], ['SHA-256', 'SHA-256'], ['SHA-512', 'SHA-512']]);
    const digits = ui.select([['6', '6 digits'], ['8', '8 digits']]);
    const period = ui.select([['30', '30 seconds'], ['60', '60 seconds']]);

    const codeEl = h('div', { style: 'font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:clamp(2rem,8vw,3.6rem);font-weight:700;letter-spacing:.12em;text-align:center;padding:.5rem 0', text: '••• •••' });
    const barFill = h('span', { style: 'display:block;height:100%;width:100%;background:currentColor;border-radius:999px' });
    const bar = h('div', { style: 'height:6px;border-radius:999px;background:rgba(120,120,120,.25);overflow:hidden;margin:.5rem 0 .8rem' }, barFill);
    const meta = h('div', { class: 'tn-hint', text: '' });
    const nextEl = h('div', { class: 'tn-hint', text: '' });

    let timer = null;
    const run = async () => {
      const key = b32decode(secret.value);
      if (key.length < 10) {
        codeEl.textContent = '••• •••';
        meta.textContent = 'Enter a Base32 secret — TOTP keys are usually 16–32 characters (A–Z, 2–7).';
        nextEl.textContent = '';
        barFill.style.width = '0%';
        return;
      }
      const per = Number(period.value), dig = Number(digits.value);
      const now = Date.now();
      const count = Math.floor(now / 1000 / per);
      const remain = per - (now / 1000) % per;
      try {
        const code = await hotp(key, algo.value, count, dig);
        const next = await hotp(key, algo.value, count + 1, dig);
        codeEl.textContent = dig === 6 ? code.slice(0, 3) + ' ' + code.slice(3) : code.slice(0, 4) + ' ' + code.slice(4);
        barFill.style.width = ((remain / per) * 100).toFixed(1) + '%';
        nextEl.textContent = `Next code: ${next} · refreshes in ${Math.ceil(remain)}s`;
        meta.textContent = `Secret decoded to ${key.length} bytes · ${algo.value} · ${per}s period · ${dig} digits · computed locally with WebCrypto`;
      } catch (err) {
        meta.textContent = 'Could not compute the code: ' + err.message;
      }
    };
    const copyBtn = ui.button('Copy code', () => Nivra.copy(codeEl.textContent.replace(/\s+/g, '')));
    secret.addEventListener('input', run);
    algo.addEventListener('change', run);
    digits.addEventListener('change', run);
    period.addEventListener('change', run);
    timer = setInterval(() => {
      if (!document.body.contains(codeEl)) { clearInterval(timer); return; }
      run();
    }, 500);

    mount.append(
      ui.field('Base32 secret key', secret, 'Paste the secret from your 2FA setup screen. It stays in this tab and is never sent anywhere.'),
      ui.row(ui.field('Hash algorithm', algo), ui.field('Digits', digits), ui.field('Time step', period)),
      h('div', { class: 'tn-panel', style: 'padding:1rem 1.25rem' }, codeEl, bar, nextEl, meta),
      ui.actions(copyBtn, ui.button('Shuffle test secret', () => {
        const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
        const bytes = crypto.getRandomValues(new Uint8Array(20));
        secret.value = Array.from(bytes).map((b) => A[b % 32]).join('');
        run();
      }, 'secondary'))
    );
    run();
  });

  /* ---------------- Cron expression explainer ---------------- */
  registerEngine('cronExplain', (mount) => {
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const MONTH_TOKENS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const DOW_TOKENS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const DOW_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const toNum = (tok, tokens, offset) => {
      const t = tok.trim().toUpperCase();
      const i = tokens.indexOf(t);
      if (i >= 0) return i + offset;
      const n = Number(t);
      if (!Number.isFinite(n) || !/^\d+$/.test(t)) throw new Error(`"${tok}" is not a valid value`);
      return n;
    };
    const parseField = (raw, min, max, tokens, offset, isDow) => {
      const set = new Set();
      for (const part of raw.split(',')) {
        const seg = part.trim();
        if (!seg) throw new Error('Empty list item');
        const [rangeRaw, stepRaw] = seg.split('/');
        const step = stepRaw === undefined ? 1 : Number(stepRaw);
        if (!Number.isInteger(step) || step <= 0) throw new Error(`Invalid step in "${seg}"`);
        let lo, hi;
        if (rangeRaw === '*' || rangeRaw === '?') { lo = min; hi = max; }
        else if (rangeRaw.includes('-')) {
          const [a, b] = rangeRaw.split('-');
          lo = toNum(a, tokens, offset);
          hi = toNum(b, tokens, offset);
        } else {
          lo = toNum(rangeRaw, tokens, offset);
          hi = stepRaw !== undefined ? max : lo;
        }
        if (lo < min || hi > max || lo > hi) throw new Error(`"${seg}" is outside ${min}–${max}`);
        for (let v = lo; v <= hi; v += step) set.add(isDow && v === 7 ? 0 : v);
      }
      return [...set].sort((a, b) => a - b);
    };

    const pad = (n) => String(n).padStart(2, '0');
    const fmt = (d) => `${DOW_NAMES[d.getDay()].slice(0, 3)} ${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

    const run = () => {
      const expr = (input.value || '').trim().replace(/\s+/g, ' ');
      const parts = expr.split(' ');
      if (parts.length !== 5) {
        out.set(`Cron expressions need exactly 5 fields: minute hour day-of-month month day-of-week.\nGot ${parts.length} field(s): ${expr || '(empty)'}\n\nExample: 30 8 * * 1-5  →  08:30 at weekdays`);
        return;
      }
      try {
        const [mRaw, hRaw, domRaw, moRaw, dowRaw] = parts;
        const mins = parseField(mRaw, 0, 59, [], 0);
        const hours = parseField(hRaw, 0, 23, [], 0);
        const doms = parseField(domRaw, 1, 31, [], 0);
        const mons = parseField(moRaw, 1, 12, MONTH_TOKENS, 1);
        const dows = parseField(dowRaw, 0, 7, DOW_TOKENS, 0, true);
        const domRestricted = domRaw !== '*' && domRaw !== '?';
        const dowRestricted = dowRaw !== '*' && dowRaw !== '?';

        const lines = [];
        const list = (arr, fmtFn) => arr.length > 8 ? `${fmtFn(arr[0])} … ${fmtFn(arr[arr.length - 1])} (${arr.length} values)` : arr.map(fmtFn).join(', ');
        lines.push('EXPRESSION: ' + expr);
        lines.push('');
        lines.push('Minute      : ' + list(mins, (v) => pad(v)));
        lines.push('Hour        : ' + list(hours, (v) => pad(v)));
        lines.push('Day of month: ' + (domRestricted ? list(doms, (v) => String(v)) : 'every day'));
        lines.push('Month       : ' + list(mons, (v) => MONTHS[v - 1]));
        lines.push('Day of week : ' + (dowRestricted ? list(dows, (v) => DOW_NAMES[v]) : 'every weekday'));

        const everyMin = mins.length === 60;
        const everyHour = hours.length === 24;
        let summary;
        if (everyMin && everyHour) summary = 'Runs every minute.';
        else if (everyMin) summary = `Runs every minute during ${hours.map((h) => pad(h)).join(', ')} hours.`;
        else summary = `Runs at ${mins.length === 1 ? 'minute ' + pad(mins[0]) : 'minutes ' + list(mins, (v) => pad(v))} ${everyHour ? 'of every hour' : 'during hour' + (hours.length > 1 ? 's ' : ' ') + list(hours, (v) => pad(v))}.`;
        if (domRestricted || dowRestricted) {
          const dayBits = [];
          if (domRestricted) dayBits.push(`on day${doms.length > 1 ? 's' : ''} ${list(doms, (v) => String(v))} of the month`);
          if (dowRestricted) dayBits.push(`on ${list(dows, (v) => DOW_NAMES[v])}`);
          summary += ' ' + (domRestricted && dowRestricted ? 'It runs when either condition matches (standard cron OR rule): ' : '') + dayBits.join(', ') + '.';
        }
        if (mons.length < 12) summary += ` Only in ${list(mons, (v) => MONTHS[v - 1])}.`;
        lines.push('');
        lines.push('SUMMARY: ' + summary);
        lines.push('');
        lines.push('NEXT RUNS (in this device\'s timezone):');

        const start = new Date();
        start.setSeconds(0, 0);
        start.setMinutes(start.getMinutes() + 1);
        const results = [];
        const limitYear = start.getFullYear() + 5;
        const day = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        for (; day.getFullYear() <= limitYear && results.length < 10; day.setDate(day.getDate() + 1)) {
          if (!mons.includes(day.getMonth() + 1)) continue;
          const domOk = doms.includes(day.getDate());
          const dowOk = dows.includes(day.getDay());
          if (!(domRestricted && dowRestricted ? domOk || dowOk : domOk && dowOk)) continue;
          for (const hh of hours) {
            for (const mm of mins) {
              const cand = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hh, mm);
              if (cand >= start) {
                results.push(fmt(cand));
                if (results.length >= 10) break;
              }
            }
            if (results.length >= 10) break;
          }
        }
        lines.push(results.length ? results.map((r, i) => `${String(i + 1).padStart(2, ' ')}. ${r}`).join('\n') : 'No run time found in the next 5 years — check the day-of-month/month combination.');
        out.set(lines.join('\n'));
      } catch (err) {
        out.set('Invalid cron expression: ' + err.message);
      }
    };

    const input = ui.input({ value: '*/15 * * * *', placeholder: '*/15 * * * *' });
    const out = ui.resultText('Explanation and next run times', 'cron-schedule.txt', { rows: 20 });
    const presets = ['*/15 * * * *', '0 * * * *', '30 8 * * 1-5', '0 0 1 * *', '0 9-17 * * MON-FRI'];
    input.addEventListener('input', run);
    mount.append(
      ui.field('Cron expression (5 fields: minute hour day month weekday)', input, 'Supports *, ranges (5-10), lists (1,15,30), steps (*/5) and names (MON-FRI, JAN-DEC).'),
      ui.actions(...presets.map((p) => ui.button(p, () => { input.value = p; run(); }, 'secondary'))),
      out.node
    );
    run();
  });

  /* ---------------- IBAN validator ---------------- */
  registerEngine('iban', (mount) => {
    const esc = Nivra.escapeHtml;
    const LENGTHS = {
      AD: 24, AE: 23, AL: 28, AT: 20, AZ: 28, BA: 20, BE: 16, BG: 22, BH: 22, BI: 27, BR: 29, BY: 28, CH: 21, CR: 22, CY: 28, CZ: 24,
      DE: 22, DJ: 27, DK: 18, DO: 28, EE: 20, EG: 29, ES: 24, FI: 18, FO: 18, FR: 27, GB: 22, GE: 22, GI: 23, GL: 18, GR: 27, GT: 28,
      HR: 21, HU: 28, IE: 22, IL: 23, IQ: 23, IS: 26, IT: 27, JO: 30, KW: 30, KZ: 20, LB: 28, LC: 32, LI: 21, LT: 20, LU: 20, LV: 21,
      LY: 25, MC: 27, MD: 24, ME: 22, MK: 19, MN: 20, MR: 27, MT: 31, MU: 30, NI: 28, NL: 18, NO: 15, OM: 23, PK: 24, PL: 28, PS: 29,
      PT: 25, QA: 29, RO: 24, RS: 22, RU: 33, SA: 24, SC: 31, SD: 18, SE: 24, SI: 19, SK: 24, SM: 27, SO: 23, ST: 25, SV: 28, TL: 23,
      TN: 24, TR: 26, UA: 29, VA: 22, VG: 24, XK: 20, YE: 30
    };
    const mod97 = (str) => {
      let rem = 0;
      for (const ch of str) {
        if (ch >= '0' && ch <= '9') { rem = (rem * 10 + Number(ch)) % 97; continue; }
        const v = ch.charCodeAt(0) - 55;
        rem = (rem * 10 + Math.floor(v / 10)) % 97;
        rem = (rem * 10 + (v % 10)) % 97;
      }
      return rem;
    };
    const check = (raw) => {
      const iban = String(raw).toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (iban.length < 5) return { iban, ok: false, note: 'Too short' };
      const country = iban.slice(0, 2);
      if (!/^[A-Z]{2}$/.test(country)) return { iban, ok: false, note: 'Country code must be two letters' };
      if (!/^\d{2}$/.test(iban.slice(2, 4))) return { iban, ok: false, note: 'Check digits must be two numbers' };
      if (!(country in LENGTHS)) return { iban, ok: false, note: `Country ${country} is not in the ISO 13616 IBAN registry` };
      if (iban.length !== LENGTHS[country]) return { iban, ok: false, note: `${country} IBANs have ${LENGTHS[country]} characters, this one has ${iban.length}` };
      const rearranged = iban.slice(4) + iban.slice(0, 4);
      if (mod97(rearranged) !== 1) return { iban, ok: false, note: 'Checksum failed (mod 97 ≠ 1)' };
      return { iban, ok: true, note: `${country} · ${iban.length} characters` };
    };
    const spaced = (s) => s.replace(/(.{4})/g, '$1 ').trim();

    const input = ui.textarea({ rows: 8, placeholder: 'GB82 WEST 1234 5698 7654 32\nDE89 3704 0044 0532 0130 00' });
    const out = h('div', { class: 'tn-table-wrap' });
    const run = () => {
      const rows = input.value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (!rows.length) { out.innerHTML = '<p class="tn-empty">Paste one IBAN per line.</p>'; return; }
      const results = rows.map(check);
      const valid = results.filter((r) => r.ok).length;
      out.innerHTML = `<p class="tn-hint">${valid} of ${results.length} valid</p><table class="tn-table"><thead><tr><th>IBAN</th><th>Status</th><th>Details</th></tr></thead><tbody>` +
        results.map((r) => `<tr><td><code>${esc(r.iban ? spaced(r.iban) : '—')}</code></td><td>${r.ok ? '✅ Valid' : '❌ Invalid'}</td><td>${esc(r.note)}</td></tr>`).join('') +
        '</tbody></table>';
    };
    input.addEventListener('input', run);
    mount.append(
      ui.field('IBANs to validate (one per line)', input, 'Checks the country code, length from the ISO 13616 registry and the mod-97 checksum. Runs entirely offline.'),
      out
    );
    run();
  });

  /* ---------------- VIN validator ---------------- */
  registerEngine('vin', (mount) => {
    const esc = Nivra.escapeHtml;
    const TRANSLIT = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9 };
    const WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
    const REGIONS = [
      ['1', 'United States'], ['2', 'Canada'], ['3', 'Mexico'], ['4', 'United States'], ['5', 'United States'],
      ['6', 'Australia'], ['7', 'New Zealand'], ['8', 'Argentina / Chile / Ecuador / Peru / Venezuela'], ['9', 'Brazil'],
      ['J', 'Japan'], ['K', 'South Korea'], ['L', 'China'], ['M', 'India / Indonesia / Thailand'], ['N', 'Turkey / Pakistan'],
      ['P', 'Philippines / Malaysia'], ['R', 'UAE / Taiwan'], ['S', 'United Kingdom / Poland / Sweden'], ['T', 'Switzerland / Czechia / Hungary'],
      ['V', 'France / Spain'], ['W', 'Germany'], ['X', 'Russia / Netherlands / Sweden'], ['Y', 'Belgium / Finland / Greece'], ['Z', 'Italy / Slovenia']
    ];
    const YEAR_CODES = { A: 2010, B: 2011, C: 2012, D: 2013, E: 2014, F: 2015, G: 2016, H: 2017, J: 2018, K: 2019, L: 2020, M: 2021, N: 2022, P: 2023, R: 2024, S: 2025, T: 2026, V: 2027, W: 2028, X: 2029, Y: 2030 };
    const decodeYear = (ch) => {
      if (/[1-9]/.test(ch)) return 2030 + Number(ch);
      const y = YEAR_CODES[ch];
      if (!y) return null;
      const nowYear = new Date().getFullYear();
      return y > nowYear + 1 ? y - 30 : y;
    };
    const decode = (raw) => {
      const vin = String(raw).toUpperCase().replace(/[^A-Z0-9]/g, '');
      const notes = [];
      if (vin.length !== 17) return { vin, ok: false, notes: [`A VIN must be exactly 17 characters — this one has ${vin.length}.`] };
      if (/[IOQ]/.test(vin)) return { vin, ok: false, notes: ['VINs never contain the letters I, O or Q (they look like 1 and 0).'] };
      let sum = 0;
      for (let i = 0; i < 17; i++) {
        const ch = vin[i];
        const val = /[0-9]/.test(ch) ? Number(ch) : TRANSLIT[ch];
        if (val === undefined) return { vin, ok: false, notes: [`Character "${ch}" is not valid in a VIN.`] };
        sum += val * WEIGHTS[i];
      }
      const expected = '0123456789X'[sum % 11];
      const actual = vin[8];
      const checkOk = expected === actual;
      notes.push(checkOk ? `Check digit ${actual} is correct (ISO 3779, mod 11).` : `Check digit mismatch — the 9th character should be ${expected}, not ${actual}. VINs outside North America often skip the check digit, or the VIN has a typo.`);
      const first = vin[0];
      const region = REGIONS.find(([c]) => c === first);
      const year = decodeYear(vin[9]);
      return {
        vin, ok: checkOk, expected, actual,
        country: region ? region[1] : 'Unknown region',
        wmi: vin.slice(0, 3),
        year,
        plant: vin[10],
        serial: vin.slice(11),
        notes
      };
    };

    const input = ui.input({ placeholder: '1HGCM82633A004352', value: '1HGCM82633A004352' });
    const out = h('div', { class: 'tn-table-wrap' });
    const run = () => {
      const r = decode(input.value);
      const rows = [
        ['VIN', r.vin || '—'],
        ['Status', r.ok ? '✅ Valid' : '⚠️ Not valid / needs a look'],
        ['World manufacturer', r.wmi || '—'],
        ['Region', r.country || '—'],
        ['Model year', r.year ? String(r.year) : '—'],
        ['Plant code', r.plant || '—'],
        ['Serial number', r.serial || '—']
      ];
      out.innerHTML = '<table class="tn-table"><tbody>' + rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('') + '</tbody></table>' +
        '<ul class="tn-hint">' + r.notes.map((n) => `<li>${esc(n)}</li>`).join('') + '</ul>';
    };
    input.addEventListener('input', run);
    mount.append(
      ui.field('Vehicle Identification Number', input, 'Validates the 17-character VIN, recomputes the ISO 3779 check digit and reads the region and model-year code.'),
      out
    );
    run();
  });

  /* ---------------- JSON to TypeScript ---------------- */
  registerEngine('jsonToTs', (mount) => {
    const input = ui.textarea({ rows: 10, placeholder: '{"id": 42, "name": "Ada", "tags": ["math"], "address": {"city": "London"}}' });
    const out = ui.resultText('TypeScript interfaces', 'types.ts', { rows: 14 });
    const rootNameInput = ui.input({ value: 'Root' });
    const pascal = (s) => String(s).replace(/[^A-Za-z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/^[a-z]/, (c) => c.toUpperCase()).replace(/[^A-Za-z0-9]/g, '') || 'Item';
    const keyName = (k) => (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) ? k : JSON.stringify(k));

    const run = () => {
      const text = input.value.trim();
      if (!text) { out.set('Paste a JSON object or array to generate TypeScript interfaces.'); return; }
      let data;
      try { data = JSON.parse(text); } catch (err) { out.set('Invalid JSON: ' + err.message); return; }
      const interfaces = new Map();
      const nameCount = new Map();
      const uniqueName = (base) => {
        const n = nameCount.get(base) || 0;
        nameCount.set(base, n + 1);
        return n ? base + n : base;
      };
      const typeOf = (value, hint) => {
        if (value === null) return 'null';
        if (Array.isArray(value)) {
          if (!value.length) return 'unknown[]';
          const parts = [...new Set(value.map((v) => typeOf(v, hint + 'Item')))];
          const t = parts.length === 1 ? parts[0] : '(' + parts.join(' | ') + ')';
          return /[|&]/.test(t) && !t.startsWith('(') ? '(' + t + ')[]' : t.length > 60 ? 'Array<unknown>' : t + '[]';
        }
        const t = typeof value;
        if (t === 'object') return interfaceFor(value, hint);
        if (t === 'string') return 'string';
        if (t === 'number') return 'number';
        if (t === 'boolean') return 'boolean';
        return 'unknown';
      };
      const interfaceFor = (obj, hint) => {
        const name = uniqueName(pascal(hint));
        const lines = [];
        interfaces.set(name, null);
        for (const [k, v] of Object.entries(obj)) {
          lines.push(`  ${keyName(k)}: ${typeOf(v, k)};`);
        }
        interfaces.set(name, `export interface ${name} {\n${lines.join('\n')}\n}`);
        return name;
      };
      if (Array.isArray(data)) {
        if (!data.length) { out.set('The array is empty — add at least one sample object.'); return; }
        const sample = data.find((x) => x && typeof x === 'object' && !Array.isArray(x));
        if (!sample) { out.set('export type ' + pascal(rootNameInput.value) + ' = ' + typeOf(data[0], rootNameInput.value) + '[];'); return; }
        const merged = {};
        const allKeys = new Set(data.flatMap((x) => (x && typeof x === 'object' ? Object.keys(x) : [])));
        for (const k of allKeys) {
          const values = data.map((x) => (x && typeof x === 'object' ? x[k] : undefined));
          merged[k] = values.find((v) => v !== undefined);
        }
        const root = interfaceFor(merged, rootNameInput.value);
        out.set([...interfaces.values()].join('\n\n') + `\n\nexport type ${pascal(rootNameInput.value)}List = ${root}[];\n`);
        return;
      }
      if (data === null || typeof data !== 'object') {
        out.set('export type ' + pascal(rootNameInput.value) + ' = ' + typeOf(data, rootNameInput.value) + ';');
        return;
      }
      const root = interfaceFor(data, rootNameInput.value);
      out.set([...interfaces.values()].join('\n\n') + '\n');
    };
    input.addEventListener('input', run);
    rootNameInput.addEventListener('input', run);
    mount.append(
      ui.field('JSON sample', input, 'Generates nested TypeScript interfaces from a real payload. Arrays of objects are merged into one interface.'),
      ui.field('Root type name', rootNameInput),
      out.node
    );
    run();
  });

  /* ---------------- YAML ---------------- */
  const yamlQuote = (s) => JSON.stringify(s);
  const yamlIsPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const yamlIsEmpty = (v) => (Array.isArray(v) ? v.length === 0 : yamlIsPlainObject(v) ? Object.keys(v).length === 0 : false);
  const yamlIsSeqItem = (text) => text === '-' || /^-\s/.test(text);
  const yamlIsBlockHeader = (text) => /^[|>][+-]?[0-9]?[+-]?$/.test(text);
  const yamlInline = (v) => (Array.isArray(v) ? '[]' : yamlIsPlainObject(v) ? '{}' : yamlScalar(v));

  function yamlString(s) {
    if (s === '') return '""';
    if (/^(?:true|false|null|yes|no|on|off|y|n|~)$/i.test(s)) return yamlQuote(s);
    if (/^[-+]?(?:\.inf|\.nan|0x[0-9a-f]+|0o[0-7]+|\d+(?:\.\d+)?(?:e[-+]?\d+)?)$/i.test(s)) return yamlQuote(s);
    if (/^\s|\s$/.test(s) || /[\n\r\t\u0000-\u001f\u007f]/.test(s)) return yamlQuote(s);
    if (/^[-?:,\[\]{}#&*!|>'"%@`]/.test(s)) return yamlQuote(s);
    if (/: |\s#|:$/.test(s)) return yamlQuote(s);
    return s;
  }

  function yamlScalar(v) {
    if (v === null || v === undefined) return 'null';
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    if (typeof v === 'number') return Number.isFinite(v) ? String(v) : 'null';
    return yamlString(String(v));
  }

  function yamlKey(k) {
    const s = String(k);
    return /^[A-Za-z_][A-Za-z0-9_.-]*$/.test(s) && !/^(?:true|false|null|yes|no|on|off|y|n)$/i.test(s) ? s : yamlQuote(s);
  }

  function yamlMapLines(obj, indent, lines) {
    const pad = ' '.repeat(indent);
    for (const key of Object.keys(obj)) {
      const k = yamlKey(key);
      const v = obj[key];
      if (yamlIsEmpty(v)) lines.push(`${pad}${k}: ${yamlInline(v)}`);
      else if (Array.isArray(v)) { lines.push(`${pad}${k}:`); yamlSeqLines(v, indent + 2, lines); }
      else if (yamlIsPlainObject(v)) { lines.push(`${pad}${k}:`); yamlMapLines(v, indent + 2, lines); }
      else lines.push(`${pad}${k}: ${yamlScalar(v)}`);
    }
  }

  function yamlSeqLines(arr, indent, lines) {
    const pad = ' '.repeat(indent);
    for (const item of arr) {
      if (yamlIsEmpty(item)) { lines.push(`${pad}- ${yamlInline(item)}`); continue; }
      if (yamlIsPlainObject(item) || Array.isArray(item)) {
        const sub = [];
        if (Array.isArray(item)) yamlSeqLines(item, indent + 2, sub);
        else yamlMapLines(item, indent + 2, sub);
        sub[0] = `${pad}- ${sub[0].slice(indent + 2)}`;
        lines.push(...sub);
      } else {
        lines.push(`${pad}- ${yamlScalar(item)}`);
      }
    }
  }

  function toYaml(value) {
    if (yamlIsEmpty(value)) return yamlInline(value) + '\n';
    const lines = [];
    if (Array.isArray(value)) yamlSeqLines(value, 0, lines);
    else if (yamlIsPlainObject(value)) yamlMapLines(value, 0, lines);
    else lines.push(yamlScalar(value));
    return lines.join('\n') + '\n';
  }

  function yamlErr(line, message) {
    const err = new Error(`Line ${line}: ${message}`);
    err.yamlLine = line;
    return err;
  }

  function yamlIsQuoteStart(src, i) {
    return i === 0 || /[\s\[{,:]/.test(src[i - 1]);
  }

  function yamlStripComment(line) {
    let inS = false, inD = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (inD) { if (c === '\\') { i++; continue; } if (c === '"') inD = false; continue; }
      if (inS) { if (c === "'") { if (line[i + 1] === "'") { i++; continue; } inS = false; } continue; }
      if (c === '"' && yamlIsQuoteStart(line, i)) { inD = true; continue; }
      if (c === "'" && yamlIsQuoteStart(line, i)) { inS = true; continue; }
      if (c === '#' && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i);
    }
    return line;
  }

  function yamlReadQuoted(src, pos, line) {
    const q = src[pos];
    let i = pos + 1;
    let out = '';
    const simple = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', '0': '\0', '"': '"', '\\': '\\', '/': '/', ' ': ' ' };
    while (i < src.length) {
      const c = src[i++];
      if (q === "'") {
        if (c === "'") {
          if (src[i] === "'") { out += "'"; i++; } else return { value: out, next: i };
        } else out += c;
      } else if (c === '"') {
        return { value: out, next: i };
      } else if (c === '\\') {
        if (i >= src.length) throw yamlErr(line, 'Unterminated escape sequence in double-quoted string');
        const e = src[i++];
        if (e === 'u' || e === 'x') {
          const size = e === 'u' ? 4 : 2;
          const hex = src.slice(i, i + size);
          if (!new RegExp('^[0-9a-fA-F]{' + size + '}$').test(hex)) throw yamlErr(line, `Invalid \\${e} escape sequence`);
          out += String.fromCharCode(parseInt(hex, 16));
          i += size;
        } else if (Object.prototype.hasOwnProperty.call(simple, e)) out += simple[e];
        else throw yamlErr(line, `Unknown escape sequence \\${e}`);
      } else out += c;
    }
    throw yamlErr(line, q === "'" ? 'Unterminated single-quoted string' : 'Unterminated double-quoted string');
  }

  function yamlPlainScalar(raw) {
    const s = String(raw).trim();
    if (s === '' || /^(?:null|~|Null|NULL)$/.test(s)) return null;
    if (/^(?:true|True|TRUE)$/.test(s)) return true;
    if (/^(?:false|False|FALSE)$/.test(s)) return false;
    if (/^[-+]?(?:0|[1-9][0-9]*)$/.test(s)) return Number(s);
    if (/^0x[0-9a-fA-F]+$/.test(s)) return Number(s);
    if (/^[-+]?0o[0-7]+$/.test(s)) return Number(s.replace(/0o/i, '0o'));
    if (/^[-+]?(?:[0-9]+\.[0-9]*|\.[0-9]+|[0-9]+)(?:[eE][-+]?[0-9]+)?$/.test(s)) return Number(s);
    if (/^[-+]?\.(?:inf|Inf|INF)$/.test(s)) return s[0] === '-' ? -Infinity : Infinity;
    if (/^\.(?:nan|NaN|NAN)$/.test(s)) return NaN;
    return s;
  }

  function yamlParseFlow(src, line) {
    let i = 0;
    const len = src.length;
    const fail = (msg) => { throw yamlErr(line, msg); };
    const ws = () => { while (i < len && /\s/.test(src[i])) i++; };
    const readScalar = (isKey) => {
      if (src[i] === '"' || src[i] === "'") {
        const res = yamlReadQuoted(src, i, line);
        i = res.next;
        return res.value;
      }
      const start = i;
      while (i < len) {
        const c = src[i];
        if (c === ',' || c === ']' || c === '}') break;
        if (c === ':' && (isKey || i + 1 >= len || /[\s,\]}]/.test(src[i + 1]))) break;
        i++;
      }
      return src.slice(start, i).trim();
    };
    const parseValue = () => {
      ws();
      if (i >= len) fail('Unexpected end of flow collection');
      const ch = src[i];
      if (ch === '[') return parseSeq();
      if (ch === '{') return parseMap();
      if (ch === '"' || ch === "'") return readScalar(false);
      const raw = readScalar(false);
      if (raw === '') fail('Missing value in flow collection');
      return yamlPlainScalar(raw);
    };
    const parseSeq = () => {
      i++;
      const arr = [];
      ws();
      if (src[i] === ']') { i++; return arr; }
      for (;;) {
        ws();
        if (i >= len) fail('Unclosed flow sequence — missing "]"');
        arr.push(parseValue());
        ws();
        if (src[i] === ',') { i++; ws(); if (src[i] === ']') { i++; return arr; } continue; }
        if (src[i] === ']') { i++; return arr; }
        fail('Expected "," or "]" in flow sequence');
      }
    };
    const parseMap = () => {
      i++;
      const obj = {};
      ws();
      if (src[i] === '}') { i++; return obj; }
      for (;;) {
        ws();
        if (i >= len) fail('Unclosed flow mapping — missing "}"');
        const key = readScalar(true);
        if (key === '') fail('Missing key in flow mapping');
        ws();
        if (src[i] !== ':') fail('Expected ":" after key in flow mapping');
        i++;
        ws();
        let val = null;
        if (i < len && src[i] !== ',' && src[i] !== '}') val = parseValue();
        obj[String(key)] = val;
        ws();
        if (src[i] === ',') { i++; ws(); if (src[i] === '}') { i++; return obj; } continue; }
        if (src[i] === '}') { i++; return obj; }
        fail('Expected "," or "}" in flow mapping');
      }
    };
    const value = parseValue();
    ws();
    if (i < len) fail('Unexpected characters after flow collection');
    return value;
  }

  function yamlSplitMapEntry(text) {
    let inS = false, inD = false, depth = 0;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inD) { if (c === '\\') { i++; continue; } if (c === '"') inD = false; continue; }
      if (inS) { if (c === "'") { if (text[i + 1] === "'") { i++; continue; } inS = false; } continue; }
      if (c === '"' && yamlIsQuoteStart(text, i)) { inD = true; continue; }
      if (c === "'" && yamlIsQuoteStart(text, i)) { inS = true; continue; }
      if (c === '[' || c === '{') { depth++; continue; }
      if (c === ']' || c === '}') { depth = Math.max(0, depth - 1); continue; }
      if (c === ':' && depth === 0 && (i + 1 === text.length || /\s/.test(text[i + 1]))) {
        return { key: text.slice(0, i).trim(), value: text.slice(i + 1).trim() };
      }
    }
    return null;
  }

  function parseYaml(text) {
    const rawLines = String(text).replace(/\r\n?/g, '\n').split('\n');
    const tokens = [];
    for (let i = 0; i < rawLines.length; i++) {
      const cleaned = yamlStripComment(rawLines[i]);
      const lead = /^[ \t]*/.exec(cleaned)[0];
      const content = cleaned.slice(lead.length).replace(/\s+$/, '');
      if (!content) continue;
      if (lead.includes('\t')) throw yamlErr(i + 1, 'Tab characters cannot be used for indentation');
      if (lead.length === 0 && (content === '---' || content === '...')) continue;
      tokens.push({ indent: lead.length, text: content, line: i + 1 });
    }
    let idx = 0;
    const peek = () => tokens[idx];

    const parseBlockScalar = (header, parentIndent, headerLine) => {
      const style = header[0];
      const chomp = header.includes('-') ? 'strip' : header.includes('+') ? 'keep' : 'clip';
      const parts = [];
      let blockIndent = null;
      let r = headerLine;
      for (; r < rawLines.length; r++) {
        const ln = rawLines[r];
        if (!ln.trim()) { parts.push(null); continue; }
        const ind = /^[ \t]*/.exec(ln)[0].length;
        if (blockIndent === null) {
          if (ind <= parentIndent) break;
          blockIndent = ind;
        }
        if (ind < blockIndent) break;
        parts.push(ln.slice(blockIndent).replace(/\s+$/, ''));
      }
      while (idx < tokens.length && tokens[idx].line <= r) idx++;
      while (parts.length && parts[parts.length - 1] === null) parts.pop();
      let value;
      if (style === '|') {
        value = parts.map((p) => (p === null ? '' : p)).join('\n');
      } else {
        let folded = '';
        for (const p of parts) {
          if (p === null) { folded += '\n'; continue; }
          if (folded !== '' && !folded.endsWith('\n')) folded += ' ';
          folded += p;
        }
        value = folded;
      }
      if (chomp === 'strip' || value === '') return value;
      return value + '\n';
    };

    const parseInline = (text, line) => {
      if (text === '') return null;
      const c = text[0];
      if (c === '[' || c === '{' || c === '"' || c === "'") return yamlParseFlow(text, line);
      return yamlPlainScalar(text);
    };

    const parseMapping = (indent, firstText, firstLine) => {
      const obj = {};
      let pending = firstText !== undefined ? { text: firstText, line: firstLine } : null;
      for (;;) {
        let t;
        if (pending) { t = pending; pending = null; }
        else {
          const p = peek();
          if (!p) break;
          if (p.indent < indent) break;
          if (p.indent > indent) throw yamlErr(p.line, 'Unexpected indentation');
          if (yamlIsSeqItem(p.text)) break;
          idx++;
          t = p;
        }
        const entry = yamlSplitMapEntry(t.text);
        if (!entry) throw yamlErr(t.line, 'Expected "key: value" in mapping');
        const keyRaw = entry.key;
        const key = keyRaw[0] === '"' || keyRaw[0] === "'" ? yamlParseFlow(keyRaw, t.line) : keyRaw;
        let val;
        if (entry.value === '') {
          const nxt = peek();
          if (nxt && (nxt.indent > indent || (nxt.indent === indent && yamlIsSeqItem(nxt.text)))) val = parseBlock(nxt.indent);
          else val = null;
        } else if (yamlIsBlockHeader(entry.value)) {
          val = parseBlockScalar(entry.value, indent, t.line);
        } else {
          val = parseInline(entry.value, t.line);
        }
        obj[String(key)] = val;
      }
      return obj;
    };

    const parseSequence = (indent, firstText, firstLine) => {
      const arr = [];
      let pending = firstText !== undefined ? { text: firstText, line: firstLine } : null;
      for (;;) {
        let t;
        if (pending) { t = pending; pending = null; }
        else {
          const p = peek();
          if (!p) break;
          if (p.indent < indent) break;
          if (p.indent > indent) throw yamlErr(p.line, 'Unexpected indentation');
          if (!yamlIsSeqItem(p.text)) break;
          idx++;
          t = p;
        }
        const rest = t.text.slice(1).replace(/^\s+/, '');
        const col = indent + (t.text.length - rest.length);
        if (rest === '') {
          const nxt = peek();
          if (nxt && nxt.indent > indent) arr.push(parseBlock(nxt.indent));
          else arr.push(null);
        } else if (yamlIsBlockHeader(rest)) {
          arr.push(parseBlockScalar(rest, indent, t.line));
        } else if (yamlIsSeqItem(rest)) {
          arr.push(parseSequence(col, rest, t.line));
        } else if (yamlSplitMapEntry(rest)) {
          arr.push(parseMapping(col, rest, t.line));
        } else {
          arr.push(parseInline(rest, t.line));
        }
      }
      return arr;
    };

    const parseBlock = (indent) => {
      const t = peek();
      if (!t) return null;
      if (t.indent !== indent) throw yamlErr(t.line, 'Unexpected indentation');
      if (yamlIsSeqItem(t.text)) return parseSequence(indent);
      if (yamlSplitMapEntry(t.text)) return parseMapping(indent);
      idx++;
      if (yamlIsBlockHeader(t.text)) return parseBlockScalar(t.text, indent, t.line);
      return parseInline(t.text, t.line);
    };

    if (!tokens.length) return null;
    if (tokens[0].indent !== 0) throw yamlErr(tokens[0].line, 'Top-level content must not be indented');
    const value = parseBlock(0);
    if (idx < tokens.length) throw yamlErr(tokens[idx].line, 'Unexpected content — check the indentation');
    return value;
  }

  registerEngine('jsonToYaml', (mount) => {
    const input = ui.textarea({ placeholder: '{"name":"ToolkitSmith","tools":["json-to-yaml","yaml-to-json"]}', rows: 10 });
    const status = h('span', { class: 'tn-badge', text: 'Waiting for JSON…' });
    const out = ui.resultText('YAML output', 'data.yaml', { rows: 10, mime: 'application/yaml' });
    const run = () => {
      const text = input.value.trim();
      if (!text) { status.textContent = 'Waiting for JSON…'; status.className = 'tn-badge'; out.set(''); return; }
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        status.textContent = 'Invalid JSON: ' + err.message;
        status.className = 'tn-badge err';
        out.set('');
        return;
      }
      status.textContent = 'Valid JSON ✓';
      status.className = 'tn-badge ok';
      out.set(toYaml(data));
    };
    input.addEventListener('input', run);
    mount.append(ui.field('JSON input', input), ui.actions(status, ui.button('Convert', run, 'secondary')), out.node);
    run();
  });

  registerEngine('yamlToJson', (mount) => {
    const input = ui.textarea({ placeholder: 'name: ToolkitSmith\ntools:\n  - json-to-yaml\n  - yaml-to-json', rows: 10 });
    const status = h('span', { class: 'tn-badge', text: 'Waiting for YAML…' });
    const out = ui.resultText('JSON output', 'data.json', { rows: 10, mime: 'application/json' });
    const run = () => {
      const text = input.value;
      if (!text.trim()) { status.textContent = 'Waiting for YAML…'; status.className = 'tn-badge'; out.set(''); return; }
      let data;
      try {
        data = parseYaml(text);
      } catch (err) {
        status.textContent = 'Invalid YAML: ' + err.message;
        status.className = 'tn-badge err';
        out.set('');
        return;
      }
      status.textContent = 'Valid YAML ✓';
      status.className = 'tn-badge ok';
      out.set(JSON.stringify(data, null, 2));
    };
    input.addEventListener('input', run);
    mount.append(ui.field('YAML input', input), ui.actions(status, ui.button('Convert', run, 'secondary')), out.node);
    run();
  });
/* ---------------- File checksum verifier ---------------- */
  registerEngine('fileChecksum', (mount) => {
    const esc = Nivra.escapeHtml;
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite', text: 'Choose a file to compute its checksums. The file never leaves this device.' });
    const table = h('div', { class: 'tn-table-wrap' });
    const compareIn = ui.input({ placeholder: 'Paste an expected checksum to verify…' });
    const verdict = h('div', { class: 'tn-hint' });

    const md5 = (bytes) => {
      const S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
      const K = new Uint32Array(64);
      for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296);
      const len = bytes.length;
      const buf = new Uint8Array((((len + 8) >> 6) + 1) << 6);
      buf.set(bytes);
      buf[len] = 0x80;
      const dv = new DataView(buf.buffer);
      const bits = len * 8;
      dv.setUint32(buf.length - 8, bits >>> 0, true);
      dv.setUint32(buf.length - 4, Math.floor(bits / 4294967296) >>> 0, true);
      let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
      const M = new Uint32Array(16);
      for (let off = 0; off < buf.length; off += 64) {
        for (let i = 0; i < 16; i++) M[i] = dv.getUint32(off + i * 4, true);
        let a = a0, b = b0, c = c0, d = d0;
        for (let i = 0; i < 64; i++) {
          let f, g;
          if (i < 16) { f = (b & c) | (~b & d); g = i; }
          else if (i < 32) { f = (d & b) | (~d & c); g = (5 * i + 1) % 16; }
          else if (i < 48) { f = b ^ c ^ d; g = (3 * i + 5) % 16; }
          else { f = c ^ (b | ~d); g = (7 * i) % 16; }
          const x = (a + f + K[i] + M[g]) >>> 0;
          const rot = (x << S[i]) | (x >>> (32 - S[i]));
          const tmp = d; d = c; c = b;
          b = (b + rot) >>> 0;
          a = tmp;
        }
        a0 = (a0 + a) >>> 0; b0 = (b0 + b) >>> 0; c0 = (c0 + c) >>> 0; d0 = (d0 + d) >>> 0;
      }
      const out = new Uint8Array(16);
      const odv = new DataView(out.buffer);
      odv.setUint32(0, a0, true); odv.setUint32(4, b0, true); odv.setUint32(8, c0, true); odv.setUint32(12, d0, true);
      return Array.from(out).map((b) => b.toString(16).padStart(2, '0')).join('');
    };
    const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    let hashes = {};

    const renderCompare = () => {
      const expected = (compareIn.value || '').trim().toLowerCase().replace(/\s+/g, '');
      if (!expected) { verdict.textContent = ''; return; }
      const hit = Object.entries(hashes).find(([, v]) => v === expected);
      verdict.innerHTML = hit
        ? `<span class="tn-notice ok">✅ Matches the ${esc(hit[0])} checksum.</span>`
        : '<span class="tn-notice err">❌ No checksum of this file matches — the expected value is different.</span>';
    };

    const onFile = async (file) => {
      status.textContent = 'Computing checksums…';
      table.innerHTML = '';
      verdict.textContent = '';
      try {
        const buf = await file.arrayBuffer();
        const bytes = new Uint8Array(buf);
        hashes = {
          MD5: md5(bytes),
          'SHA-1': hex(await crypto.subtle.digest('SHA-1', buf)),
          'SHA-256': hex(await crypto.subtle.digest('SHA-256', buf)),
          'SHA-512': hex(await crypto.subtle.digest('SHA-512', buf))
        };
        table.innerHTML = '<table class="tn-table"><tbody>' + Object.entries(hashes).map(([k, v]) =>
          `<tr><th>${esc(k)}</th><td><code style="word-break:break-all">${esc(v)}</code></td><td><button type="button" class="tn-btn ghost" data-copy="${esc(v)}">Copy</button></td></tr>`
        ).join('') + '</tbody></table>';
        table.querySelectorAll('button[data-copy]').forEach((b) => b.addEventListener('click', () => Nivra.copy(b.dataset.copy)));
        status.textContent = `${file.name} · ${Nivra.formatBytes(file.size)} — checksums computed locally.`;
        renderCompare();
      } catch (err) {
        status.textContent = 'Could not read this file: ' + err.message;
      }
    };

    compareIn.addEventListener('input', renderCompare);
    mount.append(
      ui.fileDrop('', false, (files) => onFile(files[0])),
      status, table,
      ui.field('Verify against an expected checksum', compareIn, 'Paste the hash you were given. Matching ignores letter case and spaces.'),
      verdict
    );
  });
})();
