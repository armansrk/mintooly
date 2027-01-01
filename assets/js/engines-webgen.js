/* Web/SEO and generator engines */
(function () {
  const { h, ui, registerEngine } = Nivra;

  /* ---------------- Code 128 ---------------- */
  const CODE128_PATTERNS = [
    '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
    '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
    '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
    '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
    '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
    '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
    '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
    '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
    '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
    '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
    '114131', '311141', '411131', '211412', '211214', '211232', '2331112'
  ];

  function encodeCode128B(text) {
    if (typeof text !== 'string' || !text.length) throw new Error('Enter text or numbers to generate a barcode.');
    if (text.length > 200) throw new Error('Keep the input to 200 characters or fewer.');
    const codes = [104];
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      if (code < 32 || code > 126) throw new Error('Code 128B cannot encode “' + text[i] + '” — use printable ASCII letters, numbers, spaces and punctuation only.');
      codes.push(code - 32);
    }
    let sum = 104;
    for (let i = 1; i < codes.length; i++) sum += i * codes[i];
    const checksum = sum % 103;
    codes.push(checksum, 106);
    const runs = [];
    for (const c of codes) {
      const pattern = CODE128_PATTERNS[c];
      for (let i = 0; i < pattern.length; i++) runs.push(Number(pattern[i]));
    }
    return { codes, checksum, runs, modules: runs.reduce((a, b) => a + b, 0) };
  }
  Nivra.code128 = { encode: encodeCode128B };

  /* ---------------- Slug ---------------- */
  registerEngine('slug', (mount) => {
    const input = ui.input({ placeholder: '10 Best Free Online PDF Tools in 2026!', value: '10 Best Free Online PDF Tools in 2026!' });
    const sep = ui.select([['-', 'Hyphen ( - )'], ['_', 'Underscore ( _ )'], ['', 'No separator']]);
    const out = ui.resultText('URL slug', 'slug.txt', { rows: 2 });
    const make = () => {
      const d = sep.value;
      const s = input.value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, d);
      out.set(d ? s.replace(new RegExp('^' + d + '+|' + d + '+$', 'g'), '') : s);
    };
    [input, sep].forEach((el) => el.addEventListener('input', make));
    sep.addEventListener('change', make);
    mount.append(ui.field('Title or text', input), ui.field('Separator', sep), out.node);
    make();
  });

  /* ---------------- Meta tags ---------------- */
  registerEngine('metaTags', (mount) => {
    const title = ui.input({ value: 'ToolkitSmith — Free Online Tools', placeholder: 'Page title' });
    const desc = ui.input({ value: '150+ free online tools for PDF, images, text and more. Private, fast and works offline.', placeholder: 'Meta description' });
    const url = ui.input({ value: 'https://example.com/tools/', placeholder: 'https://…' });
    const image = ui.input({ placeholder: 'Social preview image URL (optional)', });
    const robots = ui.select([['index,follow', 'index, follow'], ['noindex,nofollow', 'noindex, nofollow'], ['index,nofollow', 'index, nofollow']]);
    const lang = ui.input({ value: 'en', placeholder: 'Language' });
    const out = ui.resultText('Meta tags (paste inside <head>)', 'meta-tags.html', { rows: 9, mime: 'text/html' });
    const run = () => {
      const lines = [
        `<meta charset="utf-8">`,
        `<meta name="viewport" content="width=device-width, initial-scale=1">`,
        `<title>${title.value || 'Page title'}</title>`
      ];
      if (desc.value) lines.push(`<meta name="description" content="${desc.value}">`);
      lines.push(`<meta name="robots" content="${robots.value}">`);
      if (url.value) lines.push(`<link rel="canonical" href="${url.value}">`);
      if (lang.value) lines.push(`<meta http-equiv="content-language" content="${lang.value}">`);
      lines.push('', `<!-- Open Graph -->`);
      if (url.value) lines.push(`<meta property="og:url" content="${url.value}">`);
      if (title.value) lines.push(`<meta property="og:title" content="${title.value}">`);
      if (desc.value) lines.push(`<meta property="og:description" content="${desc.value}">`);
      if (image.value) lines.push(`<meta property="og:image" content="${image.value}">`);
      lines.push(`<meta property="og:type" content="website">`, '', `<!-- Twitter -->`, `<meta name="twitter:card" content="${image.value ? 'summary_large_image' : 'summary'}">`);
      if (title.value) lines.push(`<meta name="twitter:title" content="${title.value}">`);
      if (desc.value) lines.push(`<meta name="twitter:description" content="${desc.value}">`);
      if (image.value) lines.push(`<meta name="twitter:image" content="${image.value}">`);
      out.set(lines.join('\n'));
    };
    [title, desc, url, image, lang].forEach((el) => el.addEventListener('input', run));
    robots.addEventListener('change', run);
    mount.append(ui.row(ui.field('Title', title), ui.field('Description', desc)), ui.row(ui.field('Canonical URL', url), ui.field('Preview image', image)), ui.row(ui.field('Robots', robots), ui.field('Language', lang)), out.node);
    run();
  });

  registerEngine('openGraph', (mount) => {
    const f = {
      title: ui.input({ value: 'My Awesome Page' }), desc: ui.input({ value: 'A short description that makes people want to click.' }),
      url: ui.input({ value: 'https://example.com/page' }), image: ui.input({ value: 'https://example.com/cover.jpg' }),
      site: ui.input({ value: 'MyWebsite' }), type: ui.select([['website', 'Website'], ['article', 'Article'], ['product', 'Product'], ['video.other', 'Video']]),
      twitter: ui.input({ placeholder: '@username (optional)' })
    };
    const out = ui.resultText('Open Graph & Twitter tags', 'open-graph.html', { rows: 10, mime: 'text/html' });
    const run = () => {
      const lines = [
        '<meta property="og:type" content="' + f.type.value + '">',
        '<meta property="og:title" content="' + f.title.value + '">',
        '<meta property="og:description" content="' + f.desc.value + '">',
        '<meta property="og:url" content="' + f.url.value + '">',
        '<meta property="og:image" content="' + f.image.value + '">',
        '<meta property="og:site_name" content="' + f.site.value + '">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:title" content="' + f.title.value + '">',
        '<meta name="twitter:description" content="' + f.desc.value + '">',
        '<meta name="twitter:image" content="' + f.image.value + '">'
      ];
      if (f.twitter.value) lines.push('<meta name="twitter:site" content="' + f.twitter.value + '">');
      out.set(lines.join('\n'));
    };
    Object.values(f).forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
    mount.append(ui.row(ui.field('Title', f.title), ui.field('Site name', f.site)), ui.field('Description', f.desc), ui.row(ui.field('Page URL', f.url), ui.field('Image URL', f.image)), ui.row(ui.field('Type', f.type), ui.field('Twitter handle', f.twitter)), out.node);
    run();
  });

  registerEngine('robotsTxt', (mount) => {
    const disallow = ui.textarea({ rows: 4, placeholder: '/admin/\n/private/\n/cart/' });
    const allow = ui.textarea({ rows: 3, placeholder: '/public/' });
    const sitemap = ui.input({ placeholder: 'https://example.com/sitemap.xml' });
    const delay = ui.input({ type: 'number', placeholder: 'e.g. 10 (optional)' });
    const blockAll = h('input', { type: 'checkbox' });
    const out = ui.resultText('robots.txt', 'robots.txt', { rows: 9 });
    const run = () => {
      const lines = ['User-agent: *'];
      if (blockAll.checked) lines.push('Disallow: /');
      else {
        lines.push('Allow: /');
        disallow.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).forEach((p) => lines.push('Disallow: ' + (p.startsWith('/') ? p : '/' + p)));
        allow.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).forEach((p) => lines.push('Allow: ' + (p.startsWith('/') ? p : '/' + p)));
      }
      if (delay.value) lines.push('Crawl-delay: ' + delay.value);
      if (sitemap.value) { lines.push('', 'Sitemap: ' + sitemap.value); }
      out.set(lines.join('\n') + '\n');
    };
    [disallow, allow, sitemap, delay, blockAll].forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
    mount.append(ui.row(ui.field('Disallowed paths (one per line)', disallow), ui.field('Allowed paths (one per line)', allow)), ui.row(ui.field('Sitemap URL', sitemap), ui.field('Crawl-delay seconds', delay)), h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, blockAll, h('span', { text: 'Block all crawlers (Disallow: /)' }))), out.node);
    run();
  });

  registerEngine('sitemapXml', (mount) => {
    const urls = ui.textarea({ rows: 6, placeholder: 'https://example.com/\nhttps://example.com/about/' });
    const freq = ui.select([['weekly', 'weekly'], ['daily', 'daily'], ['monthly', 'monthly'], ['always', 'always'], ['yearly', 'yearly'], ['never', 'never']]);
    const priority = ui.input({ type: 'number', value: '0.8', min: 0, max: 1, step: 0.1 });
    const out = ui.resultText('sitemap.xml', 'sitemap.xml', { rows: 9, mime: 'application/xml' });
    const run = () => {
      const list = urls.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      const today = new Date().toISOString().slice(0, 10);
      out.set('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        list.map((u) => `  <url>\n    <loc>${Nivra.escapeHtml(u)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq.value}</changefreq>\n    <priority>${priority.value || '0.5'}</priority>\n  </url>`).join('\n') +
        '\n</urlset>\n');
    };
    [urls, priority].forEach((el) => el.addEventListener('input', run));
    freq.addEventListener('change', run);
    mount.append(ui.field('URLs (one per line)', urls), ui.row(ui.field('Change frequency', freq), ui.field('Priority (0–1)', priority)), out.node);
    run();
  });

  registerEngine('utm', (mount) => {
    const f = {
      url: ui.input({ value: 'https://example.com/landing', placeholder: 'https://example.com/page' }),
      source: ui.input({ value: 'google', placeholder: 'google, newsletter, facebook…' }),
      medium: ui.input({ value: 'cpc', placeholder: 'cpc, email, social…' }),
      campaign: ui.input({ value: 'spring_sale' }),
      term: ui.input({ placeholder: 'paid keyword (optional)' }),
      content: ui.input({ placeholder: 'ad variation (optional)' })
    };
    const out = ui.resultText('Campaign URL', 'utm-url.txt', { rows: 3 });
    const run = () => {
      try {
        const u = new URL(f.url.value);
        const pairs = [['utm_source', f.source.value], ['utm_medium', f.medium.value], ['utm_campaign', f.campaign.value], ['utm_term', f.term.value], ['utm_content', f.content.value]];
        pairs.forEach(([k, v]) => { if (v) u.searchParams.set(k, v); });
        out.set(u.toString());
      } catch (err) { out.set(f.url.value); }
    };
    Object.values(f).forEach((el) => el.addEventListener('input', run));
    mount.append(ui.field('Destination URL', f.url), ui.row(ui.field('Campaign source (utm_source)', f.source), ui.field('Campaign medium (utm_medium)', f.medium)), ui.row(ui.field('Campaign name (utm_campaign)', f.campaign), ui.field('Campaign term (utm_term)', f.term)), ui.field('Campaign content (utm_content)', f.content), out.node);
    run();
  });

  registerEngine('htaccess', (mount) => {
    const paths = ui.textarea({ rows: 4, placeholder: '/old-page\n/old-folder/' });
    const target = ui.input({ value: 'https://example.com/new-page', placeholder: 'https://example.com/new-page' });
    const code = ui.select([['301', '301 — Permanent redirect'], ['302', '302 — Temporary redirect']]);
    const out = ui.resultText('.htaccess rules', '.htaccess.txt', { rows: 6 });
    const run = () => {
      const list = paths.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      out.set(list.map((p) => {
        const clean = p.startsWith('/') ? p : '/' + p;
        return `Redirect ${code.value} ${clean} ${target.value}`;
      }).join('\n') + '\n\n# Alternatively use mod_rewrite:\n# RewriteEngine On\n' + list.map((p) => {
        const clean = p.startsWith('/') ? p : '/' + p;
        return `# RewriteRule ^${clean.replace(/^\//, '').replace(/\/$/, '')}/?$ ${target.value} [R=${code.value},L]`;
      }).join('\n'));
    };
    [paths, target].forEach((el) => el.addEventListener('input', run));
    code.addEventListener('change', run);
    mount.append(ui.field('Old paths (one per line)', paths), ui.row(ui.field('Target URL', target), ui.field('Redirect type', code)), out.node);
    run();
  });

  /* ---------------- Generators ---------------- */
  registerEngine('password', (mount) => {
    const length = ui.input({ type: 'number', value: 16, min: 4, max: 128 });
    const opts = {
      upper: h('input', { type: 'checkbox', checked: true }), lower: h('input', { type: 'checkbox', checked: true }),
      digits: h('input', { type: 'checkbox', checked: true }), symbols: h('input', { type: 'checkbox', checked: true })
    };
    const out = ui.resultText('Generated password', 'password.txt', { rows: 2 });
    const strength = h('span', { class: 'tn-badge', text: 'Strength: —' });
    const generate = () => {
      const sets = [];
      if (opts.upper.checked) sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
      if (opts.lower.checked) sets.push('abcdefghijkmnopqrstuvwxyz');
      if (opts.digits.checked) sets.push('23456789');
      if (opts.symbols.checked) sets.push('!@#$%^&*()-_=+[]{};:,.?');
      if (!sets.length) { out.set('Select at least one character set.'); return; }
      const len = Math.min(128, Math.max(4, parseInt(length.value, 10) || 16));
      const pool = sets.join('');
      const rnd = (n) => { const arr = new Uint32Array(n); crypto.getRandomValues(arr); return arr; };
      const rand = rnd(len);
      const chars = Array.from({ length: len }, (_, i) => pool[rand[i] % pool.length]);
      sets.forEach((set, i) => { chars[i] = set[rnd(1)[0] % set.length]; });
      for (let i = len - 1; i > 0; i--) { const j = rnd(1)[0] % (i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
      out.set(chars.join(''));
      const score = len * sets.length;
      strength.textContent = 'Strength: ' + (score >= 50 ? 'Very strong' : score >= 30 ? 'Strong' : score >= 16 ? 'Okay' : 'Weak');
      strength.className = 'tn-badge ' + (score >= 30 ? 'ok' : score >= 16 ? 'warn' : 'err');
    };
    [length, ...Object.values(opts)].forEach((el) => el.addEventListener('input', generate));
    Object.values(opts).forEach((el) => el.addEventListener('change', generate));
    mount.append(ui.field('Password length', length),
      h('div', { class: 'tn-inline-options' },
        h('label', { class: 'tn-check' }, opts.upper, h('span', { text: 'Uppercase A–Z' })),
        h('label', { class: 'tn-check' }, opts.lower, h('span', { text: 'Lowercase a–z' })),
        h('label', { class: 'tn-check' }, opts.digits, h('span', { text: 'Numbers 0–9' })),
        h('label', { class: 'tn-check' }, opts.symbols, h('span', { text: 'Symbols !@#$' }))),
      ui.actions(ui.button('Generate new password', generate, 'primary'), strength), out.node);
    generate();
  });

  registerEngine('uuid', (mount) => {
    const count = ui.input({ type: 'number', value: 5, min: 1, max: 500 });
    const upper = h('input', { type: 'checkbox' });
    const out = ui.resultText('UUIDs (v4)', 'uuids.txt', { rows: 8 });
    const generate = () => {
      const n = Math.min(500, Math.max(1, parseInt(count.value, 10) || 1));
      const list = Array.from({ length: n }, () => crypto.randomUUID());
      out.set((upper.checked ? list.map((u) => u.toUpperCase()) : list).join('\n'));
    };
    [count, upper].forEach((el) => { el.addEventListener('input', generate); el.addEventListener('change', generate); });
    mount.append(ui.row(ui.field('How many', count), h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, upper, h('span', { text: 'Uppercase' })))), ui.actions(ui.button('Generate', generate)), out.node);
    generate();
  });

  registerEngine('qr', (mount) => {
    const text = ui.textarea({ rows: 3, placeholder: 'https://example.com', value: 'https://example.com' });
    const size = ui.select([['256', '256 × 256 px'], ['512', '512 × 512 px'], ['1024', '1024 × 1024 px']]);
    const level = ui.select([['M', 'Medium (15%)'], ['L', 'Low (7%)'], ['Q', 'Quartile (25%)'], ['H', 'High (30%)']]);
    const canvas = h('canvas', { class: 'tn-qr-canvas', width: 256, height: 256 });
    const holder = h('div', { class: 'tn-qr-holder' }, canvas);
    const status = h('span', { class: 'tn-badge', text: '' });
    const render = () => {
      if (!text.value.trim()) { holder.classList.add('empty'); status.textContent = 'Enter text to generate a QR code'; return; }
      holder.classList.remove('empty');
      try {
        const qr = window.qrcode(0, level.value);
        qr.addData(text.value);
        qr.make();
        const count = qr.getModuleCount();
        const px = parseInt(size.value, 10);
        const quiet = 4;
        const cell = px / (count + quiet * 2);
        canvas.width = px; canvas.height = px;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, px, px);
        ctx.fillStyle = '#0a0e1c';
        for (let r = 0; r < count; r++) for (let c = 0; c < count; c++) if (qr.isDark(r, c)) {
          ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
        }
        status.textContent = `${px} × ${px} px · ${count} modules`;
      } catch (err) {
        status.textContent = 'Text is too long for a QR code — try shorter content.';
        holder.classList.add('empty');
      }
    };
    text.addEventListener('input', render);
    size.addEventListener('change', render);
    level.addEventListener('change', render);
    mount.append(ui.field('Text or URL', text), ui.row(ui.field('Image size', size), ui.field('Error correction', level)),
      ui.actions(ui.button('Download PNG', () => canvas.toBlob((blob) => Nivra.downloadBlob(blob, 'qr-code.png'), 'image/png')), status),
      holder);

    Nivra.loadScript(Nivra.asset('assets/vendor/qrcode.js')).then(render).catch(() => { status.textContent = 'QR library failed to load'; });
  });

  registerEngine('barcode', (mount) => {
    const input = ui.input({ value: 'TOOLKITSMITH-128', placeholder: 'e.g. ORDER-2026-001', maxlength: 200 });
    const barWidth = ui.select([['1', '1 px — thin'], ['2', '2 px — standard'], ['3', '3 px — wide'], ['4', '4 px — extra wide']]);
    barWidth.value = '2';
    const height = ui.input({ type: 'number', value: 100, min: 30, max: 300, step: 10 });
    const showText = h('input', { type: 'checkbox', checked: true });
    const holder = h('div', { class: 'tn-qr-holder' });
    const status = h('span', { class: 'tn-badge', role: 'status', 'aria-live': 'polite' });
    let svgEl = null;
    let svgMarkup = '';
    const esc = Nivra.escapeHtml;

    const downloadSvg = ui.button('Download SVG', () => {
      if (!svgMarkup) return;
      Nivra.downloadText(svgMarkup, 'barcode.svg', 'image/svg+xml;charset=utf-8');
    }, 'secondary');
    const downloadPng = ui.button('Download PNG', () => {
      if (!svgEl) return;
      const xml = new XMLSerializer().serializeToString(svgEl);
      const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
      const img = new Image();
      img.onload = () => {
        const w = Math.round(parseFloat(svgEl.getAttribute('width'))) * 2;
        const hgt = Math.round(parseFloat(svgEl.getAttribute('height'))) * 2;
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = hgt;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, hgt);
        ctx.drawImage(img, 0, 0, w, hgt);
        URL.revokeObjectURL(url);
        canvas.toBlob((blob) => { if (blob) Nivra.downloadBlob(blob, 'barcode.png'); }, 'image/png');
      };
      img.onerror = () => { URL.revokeObjectURL(url); Nivra.toast('Could not create the PNG — try the SVG download.'); };
      img.src = url;
    }, 'primary');

    const draw = () => {
      const value = input.value;
      try {
        const { runs, modules } = encodeCode128B(value);
        const bw = Math.max(1, Math.min(4, parseInt(barWidth.value, 10) || 2));
        const barH = Math.max(30, Math.min(300, parseInt(height.value, 10) || 100));
        const quiet = 10, pad = 10;
        const width = (modules + quiet * 2) * bw;
        const font = Math.max(10, Math.min(20, Math.floor(width / (Math.max(1, value.length) * 0.62))));
        const textArea = showText.checked ? Math.ceil(font * 1.6) : 0;
        const hgt = pad * 2 + barH + textArea;
        const label = esc('Code 128 barcode for ' + value);
        const parts = [
          `<svg xmlns="http://www.w3.org/2000/svg" class="tn-barcode-svg" width="${width}" height="${hgt}" viewBox="0 0 ${width} ${hgt}" role="img" aria-label="${label}">`,
          `<title>${label}</title>`,
          `<rect width="${width}" height="${hgt}" fill="#ffffff"/>`,
          '<g fill="#000000" shape-rendering="crispEdges">'
        ];
        let x = quiet * bw;
        runs.forEach((w, i) => {
          if (i % 2 === 0) parts.push(`<rect x="${x}" y="${pad}" width="${w * bw}" height="${barH}"/>`);
          x += w * bw;
        });
        parts.push('</g>');
        if (showText.checked) {
          parts.push(`<text x="${width / 2}" y="${pad + barH + Math.round(font * 1.15)}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="${font}" fill="#000000">${esc(value)}</text>`);
        }
        parts.push('</svg>');
        svgMarkup = parts.join('');
        holder.innerHTML = svgMarkup;
        svgEl = holder.querySelector('svg');
        status.textContent = `Code 128B · ${value.length} char${value.length === 1 ? '' : 's'} · ${width} × ${hgt} px`;
        status.className = 'tn-badge ok';
        downloadSvg.disabled = false;
        downloadPng.disabled = false;
      } catch (err) {
        svgMarkup = '';
        svgEl = null;
        holder.innerHTML = '';
        holder.append(h('p', { class: 'tn-empty', text: err.message }));
        status.textContent = 'Check the input';
        status.className = 'tn-badge err';
        downloadSvg.disabled = true;
        downloadPng.disabled = true;
      }
    };

    [input, height].forEach((el) => el.addEventListener('input', draw));
    [barWidth, showText].forEach((el) => el.addEventListener('change', draw));
    mount.append(ui.field('Text or number', input, 'Printable ASCII: letters, numbers, spaces and punctuation.'),
      ui.row(ui.field('Bar width', barWidth), ui.field('Height (px)', height),
        h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, showText, h('span', { text: 'Show text below' })))),
      ui.actions(downloadSvg, downloadPng, status), holder);
    draw();
  });

  registerEngine('lorem', (mount) => {
    const paras = ui.input({ type: 'number', value: 3, min: 1, max: 20 });
    const sentences = ui.input({ type: 'number', value: 4, min: 1, max: 15 });
    const startClassic = h('input', { type: 'checkbox', checked: true });
    const out = ui.resultText('Lorem ipsum text', 'lorem.txt', { rows: 10 });
    const vocab = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');
    const classic = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
    const make = () => {
      const p = Math.max(1, Math.min(20, parseInt(paras.value, 10) || 1));
      const s = Math.max(1, Math.min(15, parseInt(sentences.value, 10) || 4));
      const items = [];
      for (let i = 0; i < p; i++) {
        let text = (i === 0 && startClassic.checked) ? classic : '';
        const need = (i === 0 && startClassic.checked) ? s - 1 : s;
        const parts = [];
        for (let k = 0; k < need; k++) {
          const len = 8 + Math.floor(Math.random() * 10);
          const words = Array.from({ length: len }, () => vocab[Math.floor(Math.random() * vocab.length)]);
          words[0] = words[0][0].toUpperCase() + words[0].slice(1);
          parts.push(words.join(' ') + '.');
        }
        items.push(((i === 0 && startClassic.checked) ? text + ' ' : '') + parts.join(' '));
      }
      out.set(items.join('\n\n'));
    };
    [paras, sentences, startClassic].forEach((el) => { el.addEventListener('input', make); el.addEventListener('change', make); });
    mount.append(ui.row(ui.field('Paragraphs', paras), ui.field('Sentences per paragraph', sentences)),
      h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, startClassic, h('span', { text: 'Start with “Lorem ipsum dolor sit amet…”' }))),
      ui.actions(ui.button('Generate new text', make)), out.node);
    make();
  });

  registerEngine('randomNumber', (mount) => {
    const min = ui.input({ type: 'number', value: 1 });
    const max = ui.input({ type: 'number', value: 100 });
    const count = ui.input({ type: 'number', value: 1, min: 1, max: 1000 });
    const unique = h('input', { type: 'checkbox' });
    const out = ui.resultText('Random numbers', 'numbers.txt', { rows: 4 });
    const generate = () => {
      const lo = Math.ceil(parseFloat(min.value) || 0), hi = Math.floor(parseFloat(max.value) || 0);
      if (hi < lo) { out.set('Maximum must be greater than or equal to the minimum.'); return; }
      const n = Math.min(1000, Math.max(1, parseInt(count.value, 10) || 1));
      const span = hi - lo + 1;
      if (unique.checked) {
        if (n > span) { out.set('Cannot pick more unique numbers than the range contains.'); return; }
        const set = new Set();
        while (set.size < n) set.add(lo + Math.floor(Math.random() * span));
        out.set([...set].join(', '));
      } else {
        out.set(Array.from({ length: n }, () => lo + Math.floor(Math.random() * span)).join(', '));
      }
    };
    [min, max, count, unique].forEach((el) => { el.addEventListener('input', generate); el.addEventListener('change', generate); });
    mount.append(ui.row(ui.field('Minimum', min), ui.field('Maximum', max), ui.field('How many', count)),
      h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, unique, h('span', { text: 'Unique numbers only' }))),
      ui.actions(ui.button('Generate', generate)), out.node);
    generate();
  });

  registerEngine('randomPick', (mount, p) => {
    const kind = p.kind;
    const out = h('div', { class: 'tn-verdict', text: '—' });

    if (kind === 'coin') {
      const flip = () => {
        const result = crypto.getRandomValues(new Uint8Array(1))[0] % 2 ? 'Heads' : 'Tails';
        out.textContent = result;
        out.className = 'tn-verdict';
      };
      mount.append(ui.actions(ui.button('Flip coin', flip)), out);
      return;
    }

    if (kind === 'dice') {
      const sides = ui.input({ type: 'number', value: 6, min: 2, max: 100 });
      const count = ui.input({ type: 'number', value: 2, min: 1, max: 20 });
      const roll = () => {
        const s = Math.max(2, parseInt(sides.value, 10) || 6);
        const n = Math.min(20, Math.max(1, parseInt(count.value, 10) || 1));
        const rolls = Array.from({ length: n }, () => 1 + (crypto.getRandomValues(new Uint8Array(1))[0] % s));
        out.textContent = `${rolls.join('  ·  ')}   (total ${rolls.reduce((a, b) => a + b, 0)})`;
        out.className = 'tn-verdict';
      };
      [sides, count].forEach((el) => el.addEventListener('input', roll));
      mount.append(ui.row(ui.field('Sides per die', sides), ui.field('Number of dice', count)), ui.actions(ui.button('Roll dice', roll)), out);
      return;
    }

    const list = ui.textarea({ rows: 6, placeholder: 'Alice\nBob\nCharlie\nDiana' });
    const count = ui.input({ type: 'number', value: 1, min: 1, max: 100 });
    const noDup = h('input', { type: 'checkbox', checked: true });
    const pick = () => {
      const items = list.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      if (!items.length) { out.textContent = 'Add some items to the list first.'; out.className = 'tn-verdict'; return; }
      const n = Math.min(items.length, Math.max(1, parseInt(count.value, 10) || 1));
      let picks;
      if (noDup.checked) {
        const pool = [...items];
        picks = [];
        for (let i = 0; i < n; i++) picks.push(pool.splice(crypto.getRandomValues(new Uint32Array(1))[0] % pool.length, 1)[0]);
      } else {
        picks = Array.from({ length: n }, () => items[crypto.getRandomValues(new Uint32Array(1))[0] % items.length]);
      }
      out.textContent = '🎉 ' + picks.join(' · ');
      out.className = 'tn-verdict';
    };
    [list, count, noDup].forEach((el) => { el.addEventListener('input', pick); el.addEventListener('change', pick); });
    mount.append(ui.field('Items (one per line)', list), ui.row(ui.field('How many to pick', count), h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, noDup, h('span', { text: 'No duplicates' })))), ui.actions(ui.button('Pick random', pick)), out);
  });

  /* ============================ RANDOM TEAM GENERATOR ============================ */
  registerEngine('teamGen', (mount) => {
    const names = ui.textarea({ rows: 6, placeholder: 'Alice\nBob\nCharlie\nDiana\nEve\nFrank' });
    const teamCount = ui.input({ type: 'number', value: 2, min: 2, max: 50 });
    const out = ui.resultText('Teams', 'teams.txt', { rows: 12 });
    const shuffle = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    const make = () => {
      const list = names.value.split('\n').map((s) => s.trim()).filter(Boolean);
      if (list.length < 2) { out.set('Add at least two names — one per line.'); return; }
      const n = Math.min(list.length, Math.max(2, parseInt(teamCount.value, 10) || 2));
      const mixed = shuffle(list);
      const teams = Array.from({ length: n }, () => []);
      mixed.forEach((name, i) => teams[i % n].push(name));
      out.set(teams.map((t, i) => `Team ${i + 1} (${t.length})\n${t.map((x) => '• ' + x).join('\n')}`).join('\n\n'));
    };
    [names, teamCount].forEach((el) => el.addEventListener('input', make));
    mount.append(ui.field('Names (one per line)', names), ui.field('Number of teams', teamCount), ui.actions(ui.button('Shuffle into teams', make)), out.node);
    make();
  });

  /* ============================ PASSWORD STRENGTH ============================ */
  registerEngine('pwStrength', (mount) => {
    const input = ui.input({ type: 'password', value: '' });
    input.setAttribute('autocomplete', 'off');
    const box = h('div', { class: 'tn-result-box' });
    const bar = h('div', { class: 'tn-strength' }, h('i'));
    const run = () => {
      const pwd = input.value;
      box.innerHTML = '';
      if (!pwd) { box.append(h('p', { class: 'tn-empty', text: 'Type a password to check its strength.' })); bar.style.setProperty('--pct', '0%'); return; }
      let pool = 0;
      if (/[a-z]/.test(pwd)) pool += 26;
      if (/[A-Z]/.test(pwd)) pool += 26;
      if (/[0-9]/.test(pwd)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(pwd)) pool += 33;
      if (/^\d+$/.test(pwd)) pool = 10;
      const entropy = Math.round(pwd.length * Math.log2(pool || 1));
      const guesses = Math.pow(2, entropy) / 2;
      const perSecond = 1e10;
      const seconds = guesses / perSecond;
      let label = 'Very weak', level = 0;
      if (entropy >= 120) { label = 'Very strong'; level = 4; }
      else if (entropy >= 90) { label = 'Strong'; level = 3; }
      else if (entropy >= 60) { label = 'Good'; level = 2; }
      else if (entropy >= 36) { label = 'Fair'; level = 1; }
      bar.style.setProperty('--pct', (level + 1) * 20 + '%');
      bar.className = 'tn-strength level-' + level;
      const human = seconds < 1 ? 'instantly' : seconds < 60 ? `${Math.round(seconds)} seconds` : seconds < 3600 ? `${Math.round(seconds / 60)} minutes` : seconds < 86400 ? `${Math.round(seconds / 3600)} hours` : seconds < 31536000 ? `${Math.round(seconds / 86400)} days` : `${(seconds / 31536000).toExponential(1)} years`;
      box.append(h('strong', { class: 'tn-result-main', text: label }));
      box.append(h('span', { class: 'tn-result-sub', text: `${entropy} bits of entropy · offline crack time: ${human}` }));
      const table = h('table', { class: 'tn-table' });
      const body = h('tbody');
      [['Length', `${pwd.length} characters`], ['Lowercase', /[a-z]/.test(pwd) ? 'Yes' : 'No'], ['Uppercase', /[A-Z]/.test(pwd) ? 'Yes' : 'No'], ['Numbers', /[0-9]/.test(pwd) ? 'Yes' : 'No'], ['Symbols', /[^a-zA-Z0-9]/.test(pwd) ? 'Yes' : 'No']]
        .forEach(([k, v]) => body.append(h('tr', null, h('th', { text: k }), h('td', { text: v }))));
      table.append(body);
      box.append(table);
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Password to check', input, 'Checked locally — the password never leaves this page.'), bar, box);
    run();
  });

  /* ============================ DESIGN SYSTEM GENERATOR ============================ */
  registerEngine('designTokens', (mount) => {
    const hexToHsl = (hex) => {
      const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-fd]{2})$/i.exec(hex) || /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      let r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let hh = 0, s = 0; const l = (max + min) / 2;
      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) hh = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        else if (max === g) hh = ((b - r) / d + 2) / 6;
        else hh = ((r - g) / d + 4) / 6;
      }
      return { h: Math.round(hh * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
    };
    const hslToHex = ({ h, s, l }) => {
      const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
      const f = (n) => { const k = (n + h / 30) % 12; const c = l / 100 - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1))); return Math.round(255 * c).toString(16).padStart(2, '0'); };
      return `#${f(0)}${f(8)}${f(4)}`;
    };
    const base = ui.input({ type: 'color', value: '#0e9f6e' });
    const radius = ui.input({ type: 'number', value: 12, min: 0, max: 32, step: 2 });
    const ratio = ui.select([['1.2', '1.200 — compact'], ['1.25', '1.250 — default'], ['1.333', '1.333 — editorial']]);
    ratio.value = '1.25';
    const out = h('div', { class: 'tn-tokens' });
    const cssOut = ui.resultText('CSS custom properties', 'design-tokens.css', { rows: 16 });

    const build = () => {
      const hsl = hexToHsl(base.value);
      const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
      const shades = steps.map((step) => {
        const l = Math.min(96, Math.max(8, 96 - (step / 900) * 84));
        return { step, hex: hslToHex({ h: hsl.h, s: hsl.s, l }) };
      });
      const r = parseFloat(ratio.value) || 1.25;
      const scale = [1, 1.2, 1.44, 1.728, 2.074, 2.488].map((v, i) => ({ name: ['sm', 'base', 'lg', 'xl', '2xl', '3xl'][i], px: Math.round(16 * Math.pow(r, i)) }));
      out.innerHTML = '';
      const swatchRow = h('div', { class: 'tn-tokens-row' });
      shades.forEach(({ step, hex }) => {
        swatchRow.append(h('button', { type: 'button', class: 'tn-swatch', title: 'Copy ' + hex, onClick: () => Nivra.copy(hex) },
          h('span', { class: 'tn-swatch-chip', style: `background:${hex}` }), h('strong', { text: String(step) }), h('small', { text: hex })));
      });
      out.append(swatchRow);
      const css = `:root {\n` +
        shades.map(({ step, hex }) => `  --brand-${step}: ${hex};`).join('\n') +
        `\n\n  /* type scale — ratio ${r} */\n` + scale.map((s) => `  --text-${s.name}: ${s.px}px;`).join('\n') +
        `\n\n  /* spacing — 4px base */\n` + [1, 2, 3, 4, 6, 8, 12].map((n, i) => `  --space-${i + 1}: ${n * 4}px;`).join('\n') +
        `\n\n  /* shape */\n  --radius: ${Math.max(0, parseInt(radius.value, 10) || 0)}px;\n  --radius-sm: ${Math.max(0, Math.round((parseInt(radius.value, 10) || 0) * 0.66))}px;\n}\n`;
      cssOut.set(css);
    };
    [base, radius, ratio].forEach((el) => { el.addEventListener('input', build); el.addEventListener('change', build); });
    mount.append(ui.row(ui.field('Base colour', base, 'Everything is derived from this hue.'), ui.field('Base radius (px)', radius)), ui.field('Type scale ratio', ratio), out, cssOut.node);
    build();
  });

  /* ============================ WEB DESIGN CHECKLIST ============================ */
  registerEngine('designAudit', (mount) => {
    const RULES = [
      ['Accessibility', [
        'Icon-only buttons have an aria-label',
        'Every form control has a visible label or aria-label',
        'Meaningful images have alt text; decorative ones use alt=""',
        'Headings run in order: h1 → h2 → h3, one h1 per page',
        'A “Skip to content” link exists for keyboard users',
        'Toasts and async updates use aria-live="polite"',
      ]],
      ['Keyboard & focus', [
        'Every interactive element is reachable with Tab',
        'Focus rings are visible (:focus-visible), never removed',
        'Sticky headers do not cover the focused element',
        'Buttons are <button>; navigation is <a href>',
      ]],
      ['Forms', [
        'Inputs use the right type (email, number, url, search…)',
        'Placeholders end with “…” and show a real example',
        'Paste is never blocked on any field',
        'Errors appear next to the field and say how to fix them',
        'Non-auth fields have autocomplete="off"',
      ]],
      ['Colour & contrast', [
        'Body text contrast is at least 4.5:1 (3:1 for large text)',
        'Secondary or faint text still meets 4.5:1',
        'Colour is never the only signal for state',
        'Dark mode: <meta name="theme-color"> matches the background',
      ]],
      ['Typography', [
        'Ellipsis is “…” (not "...") and quotes are curly',
        'Headings use text-wrap: balance to avoid widows',
        'Number columns use tabular-nums',
        'Line length stays under 80 characters where possible',
      ]],
      ['Layout & motion', [
        'No horizontal scroll at 360px width',
        'prefers-reduced-motion disables parallax, marquees and loops',
        'Animations only touch transform and opacity',
        'No transition: all anywhere in the CSS',
        'Long text truncates or wraps without breaking the layout',
      ]],
      ['Images & performance', [
        'Every <img> has explicit width and height (no layout shift)',
        'Below-the-fold images use loading="lazy"',
        'No animated GIF where a muted video or WebP would do',
        'Large lists stay smooth (virtualised or content-visibility)',
      ]],
      ['Touch & interaction', [
        'Tap targets are at least 44×44px on mobile',
        'touch-action: manipulation is set to kill the tap delay',
        'Hover-only features have a tap equivalent',
        'Destructive actions ask for confirmation or offer undo',
      ]],
    ];

    const state = {};
    let total = 0;
    const box = h('div', { class: 'tn-audit' });
    const result = h('div', { class: 'tn-result-box' });
    const bar = h('div', { class: 'tn-strength' }, h('i'));

    const score = () => {
      const passed = Object.values(state).filter(Boolean).length;
      const pct = Math.round((passed / total) * 100);
      bar.style.setProperty('--pct', pct + '%');
      result.innerHTML = '';
      result.append(h('strong', { class: 'tn-result-main', text: `${pct}%` }));
      result.append(h('span', { class: 'tn-result-sub', text: `${passed} of ${total} checks passed` }));
      let verdict = 'Needs work — fix the accessibility items first.';
      if (pct >= 90) verdict = 'Excellent — ship it.';
      else if (pct >= 70) verdict = 'Good — polish the remaining items.';
      else if (pct >= 45) verdict = 'Fair — several guidelines are violated.';
      result.append(h('p', { class: 'tn-result-note', text: verdict }));
    };

    RULES.forEach(([group, items], gi) => {
      const list = h('div', { class: 'tn-audit-items' });
      items.forEach((text, ii) => {
        const id = `audit-${gi}-${ii}`;
        const cb = h('input', { type: 'checkbox', id });
        cb.addEventListener('change', () => { state[id] = cb.checked; score(); });
        list.append(h('label', { class: 'tn-check tn-audit-item', for: id }, cb, h('span', { text })));
        total++;
      });
      box.append(h('details', { open: gi === 0 }, h('summary', { text: group }), list));
    });

    mount.append(box, bar, result, ui.actions(ui.button('Reset checklist', () => {
      mount.querySelectorAll('.tn-audit input[type=checkbox]').forEach((cb) => { cb.checked = false; });
      Object.keys(state).forEach((k) => { state[k] = false; });
      score();
    }, 'secondary')));
    score();
  });
/* ---------------- SPF record analyzer ---------------- */
  registerEngine('spfCheck', (mount) => {
    const esc = Nivra.escapeHtml;
    const DOMAIN_RE = /^(?=.{1,253}$)([a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9_])?\.)+[a-z]{2,63}$/i;
    const IPV4_CIDR = /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}(\/(3[0-2]|[12]?\d))?$/;
    const IPV6_CIDR = /^[0-9a-f:]+(\/(12[0-8]|1[01]\d|\d?\d))?$/i;
    const QUAL = { '+': 'pass', '-': 'fail', '~': 'softfail', '?': 'neutral' };

    const analyze = (raw) => {
      const record = String(raw).trim().replace(/\s+/g, ' ');
      const findings = [];
      const terms = [];
      const add = (sev, text) => findings.push({ sev, text });
      if (!record) { add('error', 'No record pasted.'); return { findings, terms, lookups: 0, record }; }
      if (!/^v=spf1(\s|$)/i.test(record)) add('error', 'An SPF record must start with "v=spf1". This does not look like an SPF record.');
      if (record.length > 255) add('warning', `The record is ${record.length} characters — longer than the 255-character limit of a single DNS TXT string and must be split across multiple strings.`);
      const tokens = record.split(' ').slice(1);
      if (!tokens.length) add('warning', 'The record has no mechanisms — a bare "v=spf1" does nothing.');
      let lookups = 0;
      let sawAll = false;
      let sawRedirect = false;
      const includes = new Set();
      tokens.forEach((tok, i) => {
        if (!tok) return;
        if (sawAll) add('error', `"${tok}" appears after the "all" mechanism — nothing after "all" is ever evaluated.`);
        const modMatch = tok.match(/^(redirect|exp)=(.+)$/i);
        if (modMatch) {
          const [, key, value] = modMatch;
          if (!DOMAIN_RE.test(value)) add('error', `"${key}=${value}" is not a valid domain name.`);
          if (/^redirect$/i.test(key)) { sawRedirect = true; lookups++; terms.push(['redirect', value, 'counts as 1 DNS lookup']); }
          else terms.push(['exp', value, 'does not count as a lookup']);
          return;
        }
        const m = tok.match(/^([+\-~?])?(all|include|a|mx|ptr|ip4|ip6|exists)(?::(.+))?$/i);
        if (!m) { add('error', `Unrecognised term "${tok}".`); return; }
        const qualifier = m[1] || '+';
        const mech = m[2].toLowerCase();
        const arg = m[3] || '';
        const qual = QUAL[qualifier];
        if (mech === 'all') {
          sawAll = true;
          if (qualifier === '+') add('critical', '"all" with the + qualifier allows every server on the internet to send mail as your domain — anyone can spoof you. Use "~all" or "-all" instead.');
          else if (qualifier === '?') add('warning', '"?all" (neutral) gives receivers no instruction about unauthorised mail. Use "~all" or "-all".');
          else if (qualifier === '~') add('info', '"~all" (softfail) is the common safe default: unlisted senders are marked, not rejected.');
          else add('info', '"-all" (fail) is the strictest ending — make sure every legitimate sender is listed first.');
          terms.push(['all', 'qualifier ' + qualifier, qual]);
        } else if (mech === 'include') {
          lookups++;
          if (!DOMAIN_RE.test(arg)) add('error', `include:${arg || '(missing)'} is not a valid domain.`);
          else if (includes.has(arg.toLowerCase())) add('warning', `include:${arg} appears more than once.`);
          includes.add(arg.toLowerCase());
          terms.push(['include:' + arg, 'counts as 1 DNS lookup', qual]);
        } else if (mech === 'a' || mech === 'mx' || mech === 'ptr' || mech === 'exists') {
          lookups++;
          if (arg && !DOMAIN_RE.test(arg.split('/')[0])) add('warning', `${mech}:${arg} — check the domain part; only the hostname is validated here.`);
          if (mech === 'ptr') add('warning', 'The "ptr" mechanism is slow and widely ignored by receivers — avoid it.');
          terms.push([mech + (arg ? ':' + arg : ''), 'counts as 1 DNS lookup', qual]);
        } else if (mech === 'ip4') {
          const ok = IPV4_CIDR.test(arg);
          if (!ok) add('error', `ip4:${arg} is not a valid IPv4 address or CIDR range.`);
          if (ok && /\/0$/.test(arg)) add('critical', `ip4:${arg} authorises every IPv4 address in the world.`);
          terms.push(['ip4:' + arg, ok ? 'no lookup cost' : 'invalid', qual]);
        } else if (mech === 'ip6') {
          const ok = IPV6_CIDR.test(arg) && arg.includes(':');
          if (!ok) add('error', `ip6:${arg} is not a valid IPv6 address or prefix.`);
          terms.push(['ip6:' + arg, ok ? 'no lookup cost' : 'invalid', qual]);
        }
      });
      if (lookups > 10) add('error', `This record uses ${lookups} DNS-lookup terms. SPF allows at most 10 per check — receivers will return a permerror and your mail may fail authentication.`);
      else if (lookups >= 8) add('warning', `This record uses ${lookups} of the 10 allowed DNS lookups. Included domains have their own lookups, so you can hit the limit by surprise.`);
      if (!sawAll && !sawRedirect) add('warning', 'The record has no "all" mechanism and no redirect. Add "~all" (softfail) or "-all" (fail) at the end.');
      if (sawAll && sawRedirect) add('info', '"redirect=" is ignored when an "all" mechanism is present.');
      if (!findings.length) add('info', 'No syntax problems found.');
      return { findings, terms, lookups, record };
    };

    const input = ui.textarea({ rows: 3, placeholder: 'v=spf1 ip4:203.0.113.0/24 include:_spf.google.com ~all' });
    const out = h('div', { class: 'tn-table-wrap' });
    const run = () => {
      const r = analyze(input.value);
      const icon = { critical: '🛑', error: '❌', warning: '⚠️', info: '✅' };
      const order = { critical: 0, error: 1, warning: 2, info: 3 };
      const sorted = r.findings.slice().sort((a, b) => order[a.sev] - order[b.sev]);
      out.innerHTML =
        `<p class="tn-hint">DNS-lookup terms: <strong>${r.lookups}</strong> of 10 allowed · ${r.terms.length} term${r.terms.length === 1 ? '' : 's'} parsed</p>` +
        (r.terms.length ? '<table class="tn-table"><thead><tr><th>Term</th><th>Notes</th><th>Result if matched</th></tr></thead><tbody>' +
          r.terms.map(([t, n, q]) => `<tr><td><code>${esc(t)}</code></td><td>${esc(n)}</td><td>${esc(q)}</td></tr>`).join('') + '</tbody></table>' : '') +
        '<ul class="tn-list">' + sorted.map((f) => `<li>${icon[f.sev]} <strong>${f.sev.toUpperCase()}</strong> — ${esc(f.text)}</li>`).join('') + '</ul>' +
        '<p class="tn-hint">Offline analysis: this checks syntax, structure and lookup terms. It cannot fetch the included domains, so it does not know their contents or their lookup counts.</p>';
    };
    input.addEventListener('input', run);
    mount.append(
      ui.field('SPF record', input, 'Paste the TXT record your domain publishes. Everything is checked locally.'),
      out
    );
    run();
  });

  /* ---------------- DMARC record generator ---------------- */
  registerEngine('dmarc', (mount) => {
    const esc = Nivra.escapeHtml;
    const domain = ui.input({ placeholder: 'example.com', value: 'example.com' });
    const policy = ui.select([['none', 'p=none — monitor only'], ['quarantine', 'p=quarantine — send to spam'], ['reject', 'p=reject — block outright']]);
    const sp = ui.select([['', 'same as p'], ['none', 'sp=none'], ['quarantine', 'sp=quarantine'], ['reject', 'sp=reject']]);
    const pct = ui.select([['100', '100% of mail'], ['50', '50%'], ['25', '25%'], ['10', '10%']], { value: '100' });
    const rua = ui.input({ placeholder: 'dmarc@example.com', value: 'dmarc@example.com' });
    const ruf = ui.input({ placeholder: 'forensic@example.com (optional)' });
    const adkim = ui.select([['r', 'relaxed (default)'], ['s', 'strict']]);
    const aspf = ui.select([['r', 'relaxed (default)'], ['s', 'strict']]);
    const fo = ui.select([['1', 'fo=1 — any failure'], ['0', 'fo=0 — SPF and DKIM both fail'], ['d', 'fo=d — DKIM failure'], ['s', 'fo=s — SPF failure']]);
    const ri = ui.select([['86400', 'every 24 hours'], ['3600', 'every hour'], ['604800', 'every week']]);
    const out = ui.resultText('DMARC record', 'dmarc-record.txt', { rows: 3 });
    const hostEl = h('div', { class: 'tn-hint' });
    const notesEl = h('div', { class: 'tn-hint' });

    const mailto = (v) => String(v).trim().split(/[,\s]+/).filter(Boolean).map((a) => (/^mailto:/i.test(a) ? a : 'mailto:' + a)).join(',');

    const run = () => {
      const parts = ['v=DMARC1', 'p=' + policy.value];
      if (sp.value) parts.push('sp=' + sp.value);
      if (pct.value !== '100') parts.push('pct=' + pct.value);
      const r = mailto(rua.value);
      if (r) parts.push('rua=' + r);
      const f = mailto(ruf.value);
      if (f) parts.push('ruf=' + f);
      if (fo.value !== '0') parts.push('fo=' + fo.value);
      if (adkim.value === 's') parts.push('adkim=s');
      if (aspf.value === 's') parts.push('aspf=s');
      if (ri.value !== '86400') parts.push('ri=' + ri.value);
      const record = parts.join('; ');
      out.set(record);
      const d = domain.value.trim().toLowerCase();
      const validDomain = /^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(d);
      hostEl.innerHTML = validDomain
        ? `Publish this TXT record at the host <code>_dmarc.${esc(d)}</code> · record length ${record.length} characters${record.length > 255 ? ' (⚠️ too long for one TXT string)' : ''}`
        : 'Enter your domain (for example example.com) to see the exact DNS host name.';
      notesEl.innerHTML = policy.value === 'none'
        ? 'Start with p=none while you collect reports and find every legitimate sender. Once reports look clean, move to p=quarantine, then p=reject.'
        : policy.value === 'quarantine'
        ? 'With p=quarantine, failing mail is sent to spam. Keep rua reporting on so you can see what is still failing before switching to reject.'
        : 'With p=reject, failing mail is refused outright. Make sure SPF and DKIM are aligned for every legitimate sender before you publish it.';
    };
    [domain, policy, sp, pct, rua, ruf, adkim, aspf, fo, ri].forEach((el) => {
      el.addEventListener('input', run);
      el.addEventListener('change', run);
    });
    mount.append(
      ui.row(ui.field('Domain', domain), ui.field('Policy (p)', policy), ui.field('Subdomain policy (sp)', sp)),
      ui.row(ui.field('Sampling (pct)', pct), ui.field('Aggregate reports (rua)', rua), ui.field('Forensic reports (ruf)', ruf)),
      ui.row(ui.field('DKIM alignment (adkim)', adkim), ui.field('SPF alignment (aspf)', aspf), ui.field('Failure reporting (fo)', fo)),
      ui.field('Report interval (ri)', ri),
      out.node, hostEl, notesEl,
      ui.actions(ui.button('Start with monitoring policy', () => { policy.value = 'none'; run(); }, 'secondary'), ui.button('Lock it down', () => { policy.value = 'reject'; sp.value = 'reject'; run(); }, 'secondary'))
    );
    run();
  });
/* ---------------- Invoice generator ---------------- */
  registerEngine('invoice', (mount) => {
    const esc = Nivra.escapeHtml;
    const CURRENCIES = { USD: '$', EUR: '€', GBP: '£', IRR: '﷼', AED: 'AED ', CAD: 'C$', AUD: 'A$', INR: '₹' };
    const today = new Date();
    const iso = (d) => d.toISOString().slice(0, 10);
    const due = new Date(today.getTime() + 14 * 86400000);

    const bizName = ui.input({ value: 'Acme Studio', placeholder: 'Your business name' });
    const bizDetails = ui.textarea({ rows: 3, placeholder: '123 Main Street\nCity, Country\nhello@example.com' });
    const cliName = ui.input({ placeholder: 'Client name' });
    const cliDetails = ui.textarea({ rows: 3, placeholder: 'Client address\nclient@example.com' });
    const invNo = ui.input({ value: 'INV-0001' });
    const issueDate = ui.input({ type: 'date', value: iso(today) });
    const dueDate = ui.input({ type: 'date', value: iso(due) });
    const currency = ui.select(Object.keys(CURRENCIES).map((c) => [c, c]));
    const taxRate = ui.input({ type: 'number', value: 0, min: 0, max: 100, step: 0.1 });
    const notes = ui.textarea({ rows: 2, placeholder: 'Payment terms, thank-you note or bank details…' });

    const itemsBox = h('div', { class: 'tn-invoice-items' });
    const items = [{ desc: '', qty: 1, rate: 0 }];

    const preview = h('div', { id: 'tn-invoice-print', class: 'tn-invoice-preview' });
    const totalLine = h('p', { class: 'tn-hint' });

    if (!document.getElementById('tn-invoice-print-style')) {
      const st = document.createElement('style');
      st.id = 'tn-invoice-print-style';
      st.textContent = '@media print{body *{visibility:hidden}#tn-invoice-print,#tn-invoice-print *{visibility:visible}#tn-invoice-print{position:absolute;left:0;top:0;width:100%;padding:24px;background:#fff;color:#111}}';
      document.head.append(st);
    }

    const money = (n) => {
      const sym = CURRENCIES[currency.value] || '';
      return sym + (Number(n) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    const callLine = (item) => item.qty * item.rate;

    const renderItems = () => {
      itemsBox.innerHTML = '';
      items.forEach((item, idx) => {
        const row = h('div', { class: 'tn-invoice-row', style: 'display:flex;gap:.5rem;margin-bottom:.5rem;flex-wrap:wrap' });
        const desc = ui.input({ placeholder: 'Service or product', value: item.desc });
        desc.style.flex = '1 1 200px';
        const qty = ui.input({ type: 'number', value: item.qty, min: 0, step: 0.5 });
        qty.style.width = '5rem';
        const rate = ui.input({ type: 'number', value: item.rate, min: 0, step: 0.01 });
        rate.style.width = '7rem';
        const del = ui.button('×', () => { items.splice(idx, 1); if (!items.length) items.push({ desc: '', qty: 1, rate: 0 }); renderItems(); draw(); }, 'secondary');
        desc.addEventListener('input', () => { item.desc = desc.value; draw(); });
        qty.addEventListener('input', () => { item.qty = Number(qty.value) || 0; draw(); });
        rate.addEventListener('input', () => { item.rate = Number(rate.value) || 0; draw(); });
        row.append(desc, qty, rate, del);
        itemsBox.append(row);
      });
    };

    const draw = () => {
      const subtotal = items.reduce((s, it) => s + callLine(it), 0);
      const tax = subtotal * ((Number(taxRate.value) || 0) / 100);
      const total = subtotal + tax;
      const rows = items.filter((it) => it.desc.trim() || callLine(it)).map((it) =>
        `<tr><td style="padding:6px 8px;border-bottom:1px solid #e2e2e2">${esc(it.desc || '(item)')}</td><td style="padding:6px 8px;border-bottom:1px solid #e2e2e2;text-align:right">${esc(String(it.qty))}</td><td style="padding:6px 8px;border-bottom:1px solid #e2e2e2;text-align:right">${esc(money(it.rate))}</td><td style="padding:6px 8px;border-bottom:1px solid #e2e2e2;text-align:right">${esc(money(callLine(it)))}</td></tr>`
      ).join('');
      preview.innerHTML = `
        <div style="font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#111;background:#fff;padding:24px;border:1px solid #e2e2e2;border-radius:10px">
          <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:18px">
            <div><strong style="font-size:1.15rem">${esc(bizName.value || 'Your business')}</strong>${bizDetails.value ? `<div style="white-space:pre-line;color:#555;font-size:.9rem;margin-top:4px">${esc(bizDetails.value)}</div>` : ''}</div>
            <div style="text-align:right"><div style="font-size:1.35rem;font-weight:700;letter-spacing:.02em">INVOICE</div><div style="color:#555;font-size:.9rem">${esc(invNo.value || 'INV-0001')}</div></div>
          </div>
          <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:18px;font-size:.9rem">
            <div><div style="text-transform:uppercase;font-size:.7rem;letter-spacing:.08em;color:#888">Bill to</div><strong>${esc(cliName.value || 'Client name')}</strong>${cliDetails.value ? `<div style="white-space:pre-line;color:#555">${esc(cliDetails.value)}</div>` : ''}</div>
            <div style="text-align:right"><div>Issued: ${esc(issueDate.value || '—')}</div><div>Due: ${esc(dueDate.value || '—')}</div></div>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:.92rem">
            <thead><tr style="text-align:left;border-bottom:2px solid #111">
              <th style="padding:6px 8px">Description</th><th style="padding:6px 8px;text-align:right">Qty</th><th style="padding:6px 8px;text-align:right">Rate</th><th style="padding:6px 8px;text-align:right">Amount</th>
            </tr></thead>
            <tbody>${rows || '<tr><td colspan="4" style="padding:10px 8px;color:#888">Add a line item…</td></tr>'}</tbody>
          </table>
          <div style="margin-top:16px;margin-left:auto;width:min(280px,100%);font-size:.95rem">
            <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Subtotal</span><span>${esc(money(subtotal))}</span></div>
            ${tax ? `<div style="display:flex;justify-content:space-between;padding:4px 0"><span>Tax (${esc(String(taxRate.value || 0))}%)</span><span>${esc(money(tax))}</span></div>` : ''}
            <div style="display:flex;justify-content:space-between;padding:8px 0;border-top:2px solid #111;font-weight:700"><span>Total</span><span>${esc(money(total))}</span></div>
          </div>
          ${notes.value.trim() ? `<div style="margin-top:18px;padding-top:12px;border-top:1px solid #e2e2e2;white-space:pre-line;color:#555;font-size:.88rem">${esc(notes.value)}</div>` : ''}
        </div>`;
      totalLine.textContent = `Total: ${money(total)}`;
    };

    [bizName, bizDetails, cliName, cliDetails, invNo, issueDate, dueDate, currency, taxRate, notes].forEach((el) => {
      el.addEventListener('input', draw);
      el.addEventListener('change', draw);
    });

    mount.append(
      ui.field('Your business', bizName),
      ui.field('Business address & contact', bizDetails),
      ui.row(ui.field('Client name', cliName), ui.field('Invoice number', invNo)),
      ui.field('Client address & contact', cliDetails),
      ui.row(ui.field('Issue date', issueDate), ui.field('Due date', dueDate), ui.field('Currency', currency), ui.field('Tax %', taxRate)),
      h('div', { class: 'tn-panel' }, h('h3', { text: 'Line items' }), itemsBox, ui.actions(ui.button('Add line item', () => { items.push({ desc: '', qty: 1, rate: 0 }); renderItems(); draw(); }, 'secondary'))),
      ui.field('Notes / payment terms', notes),
      h('div', { class: 'tn-panel' }, preview),
      ui.actions(ui.button('Print or save as PDF', () => window.print()), ui.button('Download HTML', () => {
        const html = `<!doctype html><meta charset="utf-8"><title>${esc(invNo.value || 'Invoice')}</title>${preview.innerHTML}`;
        Nivra.downloadText(html, `${(invNo.value || 'invoice').replace(/[^\w-]+/g, '-')}.html`, 'text/html;charset=utf-8');
      }, 'secondary'))
    );
    renderItems();
    draw();
  });
})();
