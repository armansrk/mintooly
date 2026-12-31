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
})();
