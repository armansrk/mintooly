/* Image pack engines — HEIC decoding, WebP/AVIF encoding, batch conversion, collage and comparison.
   Every codec runs locally in the browser; self-hosted WASM is fetched only when a tool needs it. */
(function () {
  const { h, ui, registerEngine } = Nivra;

  const makeCanvas = (w, hh) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; return c; };
  const toBlob = (canvas, type = 'image/png', quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));
  const baseName = (name) => String(name || 'image').replace(/\.[^.]+$/, '') || 'image';
  const asset = (path) => (Nivra.asset ? Nivra.asset(path) : path);

  function loadImage(file) {
    const url = URL.createObjectURL(file);
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Unsupported image')); };
      img.src = url;
    });
  }

  /* Assign a unique file name inside a batch */
  function uniqueName(name, used) {
    if (!used.has(name)) { used.add(name); return name; }
    const dot = name.lastIndexOf('.');
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : '';
    let n = 2;
    while (used.has(`${stem}-${n}${ext}`)) n++;
    const out = `${stem}-${n}${ext}`;
    used.add(out);
    return out;
  }

  /* ============================== WASM CODECS ============================== */

  let heifPromise = null;
  function loadLibheif() {
    if (window.libheif) return Promise.resolve(window.libheif);
    if (!heifPromise) {
      heifPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = asset('assets/vendor/libheif/libheif-bundle.js');
        s.onload = () => (window.libheif ? resolve(window.libheif) : reject(new Error('HEIC decoder could not start')));
        s.onerror = () => { heifPromise = null; reject(new Error('HEIC decoder could not be downloaded')); };
        document.head.append(s);
      });
    }
    return heifPromise;
  }

  /* Decode one HEIC/HEIF file to something drawable. Uses the browser's native decoder when it
     supports HEIC (Safari) and otherwise the bundled libheif WebAssembly build. */
  async function decodeHeic(file) {
    try {
      const img = await loadImage(file);
      return { el: img, width: img.naturalWidth, height: img.naturalHeight };
    } catch (err) { /* fall back to libheif */ }
    const factory = await loadLibheif();
    const lib = typeof factory === 'function' ? await factory() : factory;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const decoder = new lib.HeifDecoder();
    const images = decoder.decode(bytes);
    if (!images || !images.length) throw new Error('This file is not a readable HEIC or HEIF image');
    const frame = images[0];
    const w = frame.get_width();
    const hh = frame.get_height();
    const target = new ImageData(w, hh);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('HEIC decoding timed out')), 60000);
      try {
        frame.display(target, (result) => {
          clearTimeout(timer);
          if (result) resolve(result); else reject(new Error('This HEIC photo could not be decoded'));
        });
      } catch (err) { clearTimeout(timer); reject(err); }
    });
    const canvas = makeCanvas(w, hh);
    canvas.getContext('2d').putImageData(target, 0, 0);
    return { el: canvas, width: w, height: hh };
  }

  /* Lazy Emscripten module loaders (ES modules served from our own vendor folder). */
  const wasmModules = {};
  function loadWasmModule(key, path) {
    if (!wasmModules[key]) {
      wasmModules[key] = (async () => {
        const mod = await import(asset(path));
        const factory = mod.default || mod;
        const instance = await factory({ noInitialRun: true });
        return instance;
      })().catch((err) => { delete wasmModules[key]; throw err; });
    }
    return wasmModules[key];
  }

  const WEBP_OPTIONS = {
    quality: 75, target_size: 0, target_PSNR: 0, method: 4, sns_strength: 50, filter_strength: 60,
    filter_sharpness: 0, filter_type: 1, partitions: 0, segments: 4, pass: 1, show_compressed: 0,
    preprocessing: 0, autofilter: 0, partition_limit: 0, alpha_compression: 1, alpha_filtering: 1,
    alpha_quality: 100, lossless: 0, exact: 0, image_hint: 0, emulate_jpeg_size: 0, thread_level: 0,
    low_memory: 0, near_lossless: 100, use_delta_palette: 0, use_sharp_yuv: 0, qmin: 0, qmax: 100
  };

  async function encodeWebpWasm(imageData, quality) {
    const mod = await loadWasmModule('webp', 'assets/vendor/jsquash/webp/webp_enc_simd.js');
    const result = mod.encode(imageData.data, imageData.width, imageData.height, Object.assign({}, WEBP_OPTIONS, { quality }));
    if (!result) throw new Error('WebP encoding failed');
    return new Blob([result], { type: 'image/webp' });
  }

  const AVIF_OPTIONS = {
    quality: 50, qualityAlpha: -1, denoiseLevel: 0, tileColsLog2: 0, tileRowsLog2: 0, speed: 6,
    subsample: 1, chromaDeltaQ: false, sharpness: 0, tune: 0, enableSharpYUV: false, bitDepth: 8, lossless: false
  };

  async function encodeAvifWasm(imageData, quality) {
    const mod = await loadWasmModule('avif', 'assets/vendor/jsquash/avif/avif_enc.js');
    const pixels = new Uint8Array(imageData.data.buffer, imageData.data.byteOffset, imageData.data.byteLength);
    const result = mod.encode(pixels, imageData.width, imageData.height, Object.assign({}, AVIF_OPTIONS, { quality }));
    if (!result) throw new Error('AVIF encoding failed');
    return new Blob([result], { type: 'image/avif' });
  }

  /* Encode a canvas to the requested type. Falls back to the bundled WASM encoders whenever the
     browser cannot encode that format from a canvas (AVIF everywhere, WebP on Safari). */
  async function encodeCanvas(canvas, type, quality) {
    if (type === 'image/png') return toBlob(canvas, 'image/png');
    const q = typeof quality === 'number' ? Math.min(1, Math.max(0.05, quality)) : undefined;
    if (type === 'image/jpeg') return toBlob(canvas, 'image/jpeg', q);
    const data = () => canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
    if (type === 'image/webp') {
      const native = await toBlob(canvas, 'image/webp', q);
      if (native && native.type === 'image/webp') return native;
      return encodeWebpWasm(data(), Math.round((q ?? 0.8) * 100));
    }
    if (type === 'image/avif') return encodeAvifWasm(data(), Math.round((q ?? 0.6) * 100));
    return toBlob(canvas, type, q);
  }

  const extFor = (type) => ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif' }[type] || 'png');

  /* Draw an image (or canvas) into a fresh canvas, flattening onto white for JPG. */
  function flatten(el, width, height, type) {
    const canvas = makeCanvas(width, height);
    const ctx = canvas.getContext('2d');
    if (type === 'image/jpeg') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, width, height); }
    ctx.drawImage(el, 0, 0, width, height);
    return canvas;
  }

  function showOnPreview(preview, source) {
    const scale = Math.min(1, 900 / Math.max(source.width, source.height));
    preview.width = Math.max(1, Math.round(source.width * scale));
    preview.height = Math.max(1, Math.round(source.height * scale));
    preview.getContext('2d').drawImage(source.el, 0, 0, preview.width, preview.height);
  }

  const describe = (blob, before) => {
    const size = Nivra.formatBytes(blob.size);
    if (!before) return size;
    const saved = Math.round((1 - blob.size / before) * 100);
    return `${size} (was ${Nivra.formatBytes(before)} · ${saved > 0 ? saved + '% smaller' : Math.abs(saved) + '% larger'})`;
  };

  /* ============================== HEIC → JPG / PNG ============================== */
  registerEngine('heic', (mount) => {
    const fmt = ui.select([['image/jpeg', 'JPG'], ['image/png', 'PNG']]);
    const quality = ui.input({ type: 'range', min: 10, max: 100, value: 90 });
    const qBadge = h('span', { class: 'tn-badge', text: '90%' });
    quality.addEventListener('input', () => { qBadge.textContent = quality.value + '%'; });
    const info = h('span', { class: 'tn-badge', text: 'No image selected' });
    const status = h('p', { class: 'tn-status', text: 'Choose a HEIC or HEIF photo to convert it to JPG or PNG.' });
    const preview = h('canvas', { class: 'tn-preview-canvas' });
    const previewWrap = h('div', { class: 'tn-preview-wrap' });
    const result = h('div', { class: 'tn-result-area' });
    let state = null;

    const run = async () => {
      if (!state) return;
      const type = fmt.value;
      status.textContent = 'Converting…';
      try {
        const canvas = flatten(state.el, state.width, state.height, type);
        const blob = await toBlob(canvas, type, type === 'image/jpeg' ? quality.value / 100 : undefined);
        result.innerHTML = '';
        result.append(ui.fileCard(baseName(state.name) + '.' + extFor(type), blob, `${state.width} × ${state.height} px · ${describe(blob, state.size)}`));
        status.textContent = '';
      } catch (err) {
        status.textContent = 'Could not convert this file: ' + err.message;
      }
    };

    const onFiles = async ([file]) => {
      result.innerHTML = '';
      status.textContent = 'Reading photo…';
      try {
        const decoded = await decodeHeic(file);
        state = { name: file.name, size: file.size, el: decoded.el, width: decoded.width, height: decoded.height };
        info.textContent = `${file.name} · ${decoded.width}×${decoded.height} · ${Nivra.formatBytes(file.size)}`;
        showOnPreview(preview, decoded);
        await run();
      } catch (err) {
        state = null;
        info.textContent = 'No image selected';
        status.textContent = 'Could not open this file: ' + err.message;
      }
    };

    const drop = ui.fileDrop('.heic,.heif,image/heic,image/heif,image/*', false, onFiles);
    fmt.addEventListener('change', () => { if (state) run(); });
    quality.addEventListener('change', () => { if (state && fmt.value === 'image/jpeg') run(); });
    previewWrap.append(preview);
    mount.append(
      drop,
      h('div', { class: 'tn-controls' },
        ui.field('Convert to', fmt),
        ui.field('Quality (JPG)', h('div', { class: 'tn-range-wrap' }, quality, qBadge))
      ),
      ui.actions(info),
      previewWrap, status, result
    );
  });

  /* ============================== WebP / AVIF CONVERTER ============================== */
  registerEngine('imageNext', (mount, p) => {
    const isAvif = p.op === 'avif';
    const defaultQ = isAvif ? 60 : 80;
    const fmt = ui.select(isAvif
      ? [['image/avif', 'AVIF'], ['image/jpeg', 'JPG'], ['image/png', 'PNG']]
      : [['image/webp', 'WebP'], ['image/jpeg', 'JPG'], ['image/png', 'PNG']]);
    const quality = ui.input({ type: 'range', min: 10, max: 100, value: defaultQ });
    const qBadge = h('span', { class: 'tn-badge', text: defaultQ + '%' });
    quality.addEventListener('input', () => { qBadge.textContent = quality.value + '%'; });
    const info = h('span', { class: 'tn-badge', text: 'No image selected' });
    const status = h('p', { class: 'tn-status', text: 'Choose an image to convert it in your browser.' });
    const preview = h('canvas', { class: 'tn-preview-canvas' });
    const previewWrap = h('div', { class: 'tn-preview-wrap' });
    const result = h('div', { class: 'tn-result-area' });
    let state = null;
    let token = 0;

    const run = async () => {
      if (!state) return;
      const type = fmt.value;
      const mine = ++token;
      status.textContent = type === 'image/avif' ? 'Encoding AVIF…' : 'Converting…';
      try {
        const canvas = flatten(state.el, state.width, state.height, type);
        const blob = await encodeCanvas(canvas, type, type === 'image/png' ? undefined : quality.value / 100);
        if (mine !== token) return;
        result.innerHTML = '';
        result.append(ui.fileCard(baseName(state.name) + '.' + extFor(type), blob, `${state.width} × ${state.height} px · ${describe(blob, state.size)}`));
        status.textContent = '';
      } catch (err) {
        if (mine !== token) return;
        status.textContent = 'Could not convert this image: ' + err.message;
      }
    };

    const onFiles = async ([file]) => {
      result.innerHTML = '';
      try {
        const img = await loadImage(file);
        state = { name: file.name, size: file.size, el: img, width: img.naturalWidth, height: img.naturalHeight };
        info.textContent = `${file.name} · ${state.width}×${state.height} · ${Nivra.formatBytes(file.size)}`;
        showOnPreview(preview, state);
        await run();
      } catch (err) {
        state = null;
        info.textContent = 'No image selected';
        status.textContent = 'Could not open this image — try a JPG, PNG, WebP or AVIF file.';
      }
    };

    const drop = ui.fileDrop('image/*', false, onFiles);
    fmt.addEventListener('change', () => { if (state) run(); });
    quality.addEventListener('change', () => { if (state) run(); });
    previewWrap.append(preview);
    mount.append(
      drop,
      h('div', { class: 'tn-controls' },
        ui.field('Convert to', fmt, isAvif
          ? 'AVIF is encoded in your browser with WebAssembly, so the first run downloads a 3.5 MB encoder and a large photo can take several seconds.'
          : 'WebP is encoded by your browser when it can and by a small bundled encoder otherwise.'),
        ui.field('Quality', h('div', { class: 'tn-range-wrap' }, quality, qBadge))
      ),
      ui.actions(info),
      previewWrap, status, result
    );
  });

  /* ============================== BATCH IMAGE CONVERTER ============================== */
  registerEngine('imageBatch', (mount) => {
    const fmt = ui.select([['image/jpeg', 'JPG'], ['image/webp', 'WebP'], ['image/png', 'PNG']]);
    const quality = ui.input({ type: 'range', min: 10, max: 100, value: 80 });
    const qBadge = h('span', { class: 'tn-badge', text: '80%' });
    quality.addEventListener('input', () => { qBadge.textContent = quality.value + '%'; });
    const maxW = ui.input({ type: 'number', min: 16, max: 12000, placeholder: 'Original' });
    const convertBtn = ui.button('Convert images', () => convert(), 'primary', { disabled: 'disabled' });
    const info = h('span', { class: 'tn-badge', text: 'No images selected' });
    const status = h('p', { class: 'tn-status', text: 'Choose two or more images to convert them all at once.' });
    const list = h('div', { class: 'tn-result-area' });
    const result = h('div', { class: 'tn-result-area' });
    let files = [];

    const convert = async () => {
      if (!files.length) return;
      convertBtn.disabled = true;
      result.innerHTML = '';
      list.innerHTML = '';
      const type = fmt.value;
      const used = new Set();
      const outputs = [];
      let failed = 0;
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        status.textContent = `Converting ${i + 1} of ${files.length}…`;
        try {
          const img = await loadImage(file);
          let W = img.naturalWidth;
          let H = img.naturalHeight;
          const limit = parseInt(maxW.value, 10);
          if (limit > 0 && W > limit) { H = Math.max(1, Math.round(H * limit / W)); W = limit; }
          const canvas = flatten(img, W, H, type);
          const blob = await encodeCanvas(canvas, type, type === 'image/png' ? undefined : quality.value / 100);
          const name = uniqueName(baseName(file.name) + '.' + extFor(type), used);
          outputs.push({ name, blob });
          const row = h('div', { class: 'tn-file-card' },
            h('div', { class: 'tn-file-meta' },
              h('strong', { text: name }),
              h('small', { text: `${W} × ${H} px · ${describe(blob, file.size)}` })
            ),
            h('a', { class: 'tn-btn ghost', href: URL.createObjectURL(blob), download: name, text: 'Download' })
          );
          list.append(row);
        } catch (err) {
          failed++;
          list.append(ui.notice(`Could not convert ${file.name}: ${err.message}`, 'err'));
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      if (outputs.length) {
        status.textContent = `Converted ${outputs.length} of ${files.length} image${files.length === 1 ? '' : 's'}.`;
        const zipItems = [];
        for (const out of outputs) zipItems.push({ name: out.name, data: new Uint8Array(await out.blob.arrayBuffer()) });
        const zip = Nivra.makeZip(zipItems);
        result.append(ui.fileCard('converted-images.zip', zip, `${outputs.length} file${outputs.length === 1 ? '' : 's'} · ${Nivra.formatBytes(zip.size)}`));
      } else {
        status.textContent = failed ? 'None of the selected files could be converted.' : '';
      }
      convertBtn.disabled = false;
    };

    const drop = ui.fileDrop('image/*', true, (picked) => {
      files = picked;
      list.innerHTML = '';
      result.innerHTML = '';
      info.textContent = `${files.length} image${files.length === 1 ? '' : 's'} selected`;
      status.textContent = 'Press Convert images to start.';
      convertBtn.disabled = false;
    });

    mount.append(
      drop,
      h('div', { class: 'tn-controls' },
        ui.field('Convert to', fmt),
        ui.field('Quality', h('div', { class: 'tn-range-wrap' }, quality, qBadge)),
        ui.field('Max width (px)', maxW, 'Leave empty to keep the original width. Smaller images are never enlarged.')
      ),
      ui.actions(info, convertBtn),
      status, list, result
    );
  });

  /* ============================== COLLAGE MAKER ============================== */
  registerEngine('collage', (mount) => {
    const cols = ui.input({ type: 'number', min: 1, max: 6, value: 3 });
    const cellSize = ui.input({ type: 'number', min: 64, max: 1200, value: 400 });
    const gap = ui.input({ type: 'number', min: 0, max: 60, value: 8 });
    const bg = ui.input({ type: 'color', value: '#ffffff' });
    const fit = ui.select([['cover', 'Crop to fill'], ['contain', 'Fit whole image']]);
    const fmt = ui.select([['image/png', 'PNG'], ['image/jpeg', 'JPG']]);
    const buildBtn = ui.button('Make collage', () => build(), 'primary', { disabled: 'disabled' });
    const info = h('span', { class: 'tn-badge', text: 'No images selected' });
    const status = h('p', { class: 'tn-status', text: 'Choose two or more images to arrange them in a grid.' });
    const preview = h('canvas', { class: 'tn-preview-canvas' });
    const previewWrap = h('div', { class: 'tn-preview-wrap' });
    const result = h('div', { class: 'tn-result-area' });
    let images = [];

    const build = async () => {
      if (images.length < 2) { status.textContent = 'Add at least two images to build a collage.'; return; }
      const n = images.length;
      let c = Math.max(1, Math.min(6, parseInt(cols.value, 10) || 3));
      let gapPx = Math.max(0, Math.min(60, parseInt(gap.value, 10) || 0));
      let cell = Math.max(32, Math.min(1200, parseInt(cellSize.value, 10) || 400));
      const rows = Math.ceil(n / c);
      const limit = 8192;
      const room = Math.min((limit - (c + 1) * gapPx) / c, (limit - (rows + 1) * gapPx) / rows);
      if (room > 0 && cell > room) cell = Math.max(16, Math.floor(room));
      const W = c * cell + (c + 1) * gapPx;
      const H = rows * cell + (rows + 1) * gapPx;
      const canvas = makeCanvas(W, H);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = bg.value || '#ffffff';
      ctx.fillRect(0, 0, W, H);
      images.forEach((img, i) => {
        const x = gapPx + (i % c) * (cell + gapPx);
        const y = gapPx + Math.floor(i / c) * (cell + gapPx);
        const iw = img.naturalWidth, ih = img.naturalHeight;
        if (fit.value === 'cover') {
          const s = Math.max(cell / iw, cell / ih);
          const sw = cell / s, sh = cell / s;
          ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, cell, cell);
        } else {
          const s = Math.min(cell / iw, cell / ih);
          const dw = iw * s, dh = ih * s;
          ctx.drawImage(img, x + (cell - dw) / 2, y + (cell - dh) / 2, dw, dh);
        }
      });
      const type = fmt.value;
      const blob = await toBlob(canvas, type, type === 'image/jpeg' ? 0.92 : undefined);
      const scale = Math.min(1, 900 / Math.max(W, H));
      preview.width = Math.max(1, Math.round(W * scale));
      preview.height = Math.max(1, Math.round(H * scale));
      preview.getContext('2d').drawImage(canvas, 0, 0, preview.width, preview.height);
      result.innerHTML = '';
      result.append(ui.fileCard('collage.' + extFor(type), blob, `${W} × ${H} px · ${n} images · ${Nivra.formatBytes(blob.size)}`));
      status.textContent = '';
    };

    const drop = ui.fileDrop('image/*', true, async (picked) => {
      images = [];
      result.innerHTML = '';
      status.textContent = 'Loading images…';
      for (const file of picked) {
        try { images.push(await loadImage(file)); } catch (err) { /* skip unreadable file */ }
      }
      if (!images.length) { status.textContent = 'Could not open these files — try JPG, PNG or WebP images.'; buildBtn.disabled = true; return; }
      info.textContent = `${images.length} image${images.length === 1 ? '' : 's'} selected`;
      buildBtn.disabled = images.length < 2;
      cols.value = Math.min(6, Math.max(1, Math.round(Math.sqrt(images.length))));
      if (images.length < 2) { status.textContent = 'Add at least two images to build a collage.'; return; }
      await build();
    });

    [cols, cellSize, gap, bg, fit, fmt].forEach((el) => el.addEventListener('change', () => { if (images.length >= 2) build(); }));
    previewWrap.append(preview);
    mount.append(
      drop,
      h('div', { class: 'tn-controls' },
        ui.row(ui.field('Columns', cols), ui.field('Cell size (px)', cellSize), ui.field('Gap (px)', gap)),
        ui.row(ui.field('Fit', fit), ui.field('Format', fmt), ui.field('Background', bg))
      ),
      ui.actions(info, buildBtn),
      previewWrap, status, result
    );
  });

  /* ============================== COMPARE IMAGES ============================== */
  registerEngine('compare', (mount) => {
    const view = ui.select([['slider', 'Slider'], ['side', 'Side by side'], ['diff', 'Difference']]);
    const reveal = ui.input({ type: 'range', min: 0, max: 100, value: 50 });
    const revealBadge = h('span', { class: 'tn-badge', text: '50%' });
    const downloadBtn = ui.button('Download comparison', () => download(), 'primary', { disabled: 'disabled' });
    const status = h('p', { class: 'tn-status', text: 'Add two images to compare them side by side.' });
    const previewWrap = h('div', { class: 'tn-preview-wrap' });
    const preview = h('canvas', { class: 'tn-preview-canvas' });
    const labelA = h('span', { class: 'tn-badge', text: 'Image A (before): none' });
    const labelB = h('span', { class: 'tn-badge', text: 'Image B (after): none' });
    const state = { a: null, b: null };
    let raf = 0;

    const fitDraw = (ctx, img, x, y, w, hh) => {
      const s = Math.min(w / img.naturalWidth, hh / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      ctx.drawImage(img, x + (w - dw) / 2, y + (hh - dh) / 2, dw, dh);
    };

    const render = () => {
      raf = 0;
      const { a, b } = state;
      if (!a || !b) return;
      const mode = view.value;
      const pos = Math.min(100, Math.max(0, parseFloat(reveal.value) || 0)) / 100;
      const maxW = mode === 'side' ? 860 : 1100;
      const scale = Math.max(0.05, Math.min(1, maxW / a.naturalWidth));
      const W = Math.max(1, Math.round(a.naturalWidth * scale));
      const H = Math.max(1, Math.round(a.naturalHeight * scale));
      let canvas;
      if (mode === 'side') {
        const gapPx = 8;
        canvas = makeCanvas(W * 2 + gapPx, H);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#e9ece7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        fitDraw(ctx, a, 0, 0, W, H);
        fitDraw(ctx, b, W + gapPx, 0, W, H);
        ctx.fillStyle = 'rgba(0,0,0,.65)';
        ctx.fillRect(6, 6, 22, 22); ctx.fillRect(W + gapPx + 6, 6, 22, 22);
        ctx.fillStyle = '#fff';
        ctx.font = '700 14px sans-serif';
        ctx.fillText('A', 13, 22);
        ctx.fillText('B', W + gapPx + 13, 22);
      } else if (mode === 'diff') {
        canvas = makeCanvas(W, H);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(a, 0, 0, W, H);
        const da = ctx.getImageData(0, 0, W, H);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);
        fitDraw(ctx, b, 0, 0, W, H);
        const db = ctx.getImageData(0, 0, W, H);
        const out = da.data;
        for (let i = 0; i < out.length; i += 4) {
          out[i] = Math.min(255, Math.abs(da.data[i] - db.data[i]) * 2);
          out[i + 1] = Math.min(255, Math.abs(da.data[i + 1] - db.data[i + 1]) * 2);
          out[i + 2] = Math.min(255, Math.abs(da.data[i + 2] - db.data[i + 2]) * 2);
          out[i + 3] = 255;
        }
        ctx.putImageData(da, 0, 0);
      } else {
        canvas = makeCanvas(W, H);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(a, 0, 0, W, H);
        const split = Math.round(W * pos);
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, split, H); ctx.clip();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, split, H);
        fitDraw(ctx, b, 0, 0, W, H);
        ctx.restore();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(split - 1, 0, 2, H);
        ctx.fillStyle = 'rgba(0,0,0,.6)';
        ctx.fillRect(split - 1, 0, 1, H);
        ctx.fillStyle = 'rgba(0,0,0,.65)';
        ctx.fillRect(6, 6, 22, 22);
        ctx.fillRect(Math.max(6, W - 28), 6, 22, 22);
        ctx.fillStyle = '#fff';
        ctx.font = '700 14px sans-serif';
        ctx.fillText('B', 13, 22);
        ctx.fillText('A', Math.max(13, W - 21), 22);
      }
      preview.width = canvas.width;
      preview.height = canvas.height;
      preview.getContext('2d').drawImage(canvas, 0, 0);
      downloadBtn.disabled = false;
    };

    const schedule = () => { if (!raf) raf = requestAnimationFrame(render); };

    const download = () => {
      if (!preview.width) return;
      preview.toBlob((blob) => { if (blob) Nivra.downloadBlob(blob, 'comparison.png'); }, 'image/png');
    };

    const dropA = ui.fileDrop('image/*', false, async ([file]) => {
      try { state.a = await loadImage(file); labelA.textContent = `Image A (before): ${file.name}`; status.textContent = ''; schedule(); } catch (err) { status.textContent = 'Could not open image A.'; }
    });
    const dropB = ui.fileDrop('image/*', false, async ([file]) => {
      try { state.b = await loadImage(file); labelB.textContent = `Image B (after): ${file.name}`; status.textContent = ''; schedule(); } catch (err) { status.textContent = 'Could not open image B.'; }
    });

    reveal.addEventListener('input', () => { revealBadge.textContent = reveal.value + '%'; schedule(); });
    view.addEventListener('change', schedule);

    /* Drag on the preview to move the reveal divider in slider mode. */
    let dragging = false;
    const moveReveal = (event) => {
      if (view.value !== 'slider') return;
      const rect = preview.getBoundingClientRect();
      const pct = Math.round(((event.clientX - rect.left) / rect.width) * 100);
      reveal.value = String(Math.min(100, Math.max(0, pct)));
      revealBadge.textContent = reveal.value + '%';
      schedule();
    };
    preview.addEventListener('pointerdown', (event) => { dragging = true; preview.setPointerCapture(event.pointerId); moveReveal(event); });
    preview.addEventListener('pointermove', (event) => { if (dragging) moveReveal(event); });
    preview.addEventListener('pointerup', () => { dragging = false; });

    previewWrap.append(preview);
    mount.append(
      h('div', { class: 'tn-row' },
        h('div', { class: 'tn-field' }, h('span', { class: 'tn-field-label', text: 'Image A (before)' }), dropA),
        h('div', { class: 'tn-field' }, h('span', { class: 'tn-field-label', text: 'Image B (after)' }), dropB)
      ),
      h('div', { class: 'tn-controls' },
        ui.row(ui.field('View', view), ui.field('Reveal position', h('div', { class: 'tn-range-wrap' }, reveal, revealBadge)))
      ),
      ui.actions(labelA, labelB, downloadBtn),
      previewWrap, status
    );
  });
})();
