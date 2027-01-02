/* Image and PDF engines — everything runs locally in the browser */
(function () {
  const { h, ui, registerEngine } = Nivra;

  const makeCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const toBlob = (canvas, type = 'image/png', quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

  async function loadImage(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = () => reject(new Error('Unsupported image')); img.src = url; });
      return img;
    } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  }

  const extFor = (mime) => ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[mime] || 'png');
  const baseName = (name) => name.replace(/\.[^.]+$/, '');

  /* ============================== IMAGE ENGINE ============================== */
  registerEngine('image', (mount, p) => {
    const op = p.op;
    const state = { img: null, file: null };
    const controls = h('div', { class: 'tn-controls' });
    const preview = h('canvas', { class: 'tn-preview-canvas' });
    const previewWrap = h('div', { class: 'tn-preview-wrap' });
    const result = h('div', { class: 'tn-result-area' });
    const info = h('span', { class: 'tn-badge', text: 'No image selected' });
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite' });

    let builder;
    const showResult = (canvas, blob, filename, meta) => {
      const pv = preview.getContext('2d');
      preview.width = canvas.width; preview.height = canvas.height;
      pv.drawImage(canvas, 0, 0);
      result.innerHTML = '';
      result.append(ui.fileCard(filename, blob, meta || Nivra.formatBytes(blob.size)));
    };

    const run = async () => {
      if (!state.img || !builder || !builder.run) return;
      status.textContent = 'Working…';
      try {
        const out = await builder.run(state.img, state.file);
        if (out) {
          showResult(out.canvas, out.blob, out.filename, out.meta);
          status.textContent = '';
        } else status.textContent = '';
      } catch (err) {
        status.textContent = 'Could not process this image: ' + err.message;
      }
    };

    const drawOriginal = (img) => {
      const scale = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight));
      preview.width = Math.round(img.naturalWidth * scale);
      preview.height = Math.round(img.naturalHeight * scale);
      preview.getContext('2d').drawImage(img, 0, 0, preview.width, preview.height);
    };

    const builders = {
      'compress': () => {
        const quality = ui.input({ type: 'range', min: 10, max: 95, value: 80 });
        const qLabel = h('span', { class: 'tn-badge', text: '80%' });
        const format = ui.select([['image/jpeg', 'JPG'], ['image/webp', 'WebP'], ['image/png', 'PNG (lossless)']]);
        quality.addEventListener('input', () => { qLabel.textContent = quality.value + '%'; });
        return {
          controls: [ui.field('Quality', h('div', { class: 'tn-range-wrap' }, quality, qLabel)), ui.field('Output format', format)],
          auto: true, watch: [quality, format],
          run: async (img, file) => {
            const type = format.value;
            const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
            const ctx = canvas.getContext('2d');
            if (type === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
            ctx.drawImage(img, 0, 0);
            const blob = await toBlob(canvas, type, type === 'image/png' ? undefined : quality.value / 100);
            const saved = Math.round((1 - blob.size / file.size) * 100);
            return { canvas, blob, filename: baseName(file.name) + '-compressed.' + extFor(type), meta: `${Nivra.formatBytes(file.size)} → ${Nivra.formatBytes(blob.size)} (${saved > 0 ? saved + '% smaller' : 'slightly larger'})` };
          }
        };
      },
      'resize': () => {
        const w = ui.input({ type: 'number', min: 1, value: '' });
        const hh = ui.input({ type: 'number', min: 1, value: '' });
        const lock = h('input', { type: 'checkbox', checked: true });
        const btn = ui.button('Resize image', run);
        return {
          controls: [ui.row(ui.field('Width (px)', w), ui.field('Height (px)', hh)), h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, lock, h('span', { text: 'Keep aspect ratio' }))), ui.actions(btn)],
          onLoad: (img) => { w.value = img.naturalWidth; hh.value = img.naturalHeight; w.dataset.ratio = img.naturalWidth / img.naturalHeight; },
          run: async (img, file) => {
            let W = Math.max(1, parseInt(w.value, 10) || img.naturalWidth);
            let H = Math.max(1, parseInt(hh.value, 10) || img.naturalHeight);
            if (lock.checked) { const r = img.naturalWidth / img.naturalHeight; if (W / H > r) W = Math.round(H * r); else H = Math.round(W / r); }
            const canvas = makeCanvas(W, H);
            canvas.getContext('2d').drawImage(img, 0, 0, W, H);
            const blob = await toBlob(canvas, 'image/png');
            return { canvas, blob, filename: baseName(file.name) + `-${W}x${H}.png`, meta: `${W} × ${H} px · ${Nivra.formatBytes(blob.size)}` };
          }
        };
      },
      'convert': () => {
        const format = ui.select([['image/png', 'PNG'], ['image/jpeg', 'JPG'], ['image/webp', 'WebP']]);
        const quality = ui.input({ type: 'range', min: 10, max: 100, value: 90 });
        return {
          controls: [ui.field('Convert to', format), ui.field('Quality (JPG / WebP)', quality)], auto: true, watch: [format, quality],
          run: async (img, file) => {
            const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
            const ctx = canvas.getContext('2d');
            if (format.value === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
            ctx.drawImage(img, 0, 0);
            const blob = await toBlob(canvas, format.value, quality.value / 100);
            return { canvas, blob, filename: baseName(file.name) + '.' + extFor(format.value), meta: `${Nivra.formatBytes(blob.size)} · ${format.value.split('/')[1].toUpperCase()}` };
          }
        };
      },
      'rotate': () => {
        const angle = ui.select([['90', '90° clockwise'], ['180', '180°'], ['270', '90° counter-clockwise']]);
        return {
          controls: [ui.field('Rotation', angle)], auto: true, watch: [angle],
          run: async (img, file) => {
            const a = parseInt(angle.value, 10);
            const swap = a === 90 || a === 270;
            const canvas = makeCanvas(swap ? img.naturalHeight : img.naturalWidth, swap ? img.naturalWidth : img.naturalHeight);
            const ctx = canvas.getContext('2d');
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(a * Math.PI / 180);
            ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
            const blob = await toBlob(canvas, 'image/png');
            return { canvas, blob, filename: baseName(file.name) + `-rotated-${a}.png`, meta: `${canvas.width} × ${canvas.height} px` };
          }
        };
      },
      'flip': () => {
        const dir = ui.select([['h', 'Horizontal (mirror)'], ['v', 'Vertical']]);
        return {
          controls: [ui.field('Direction', dir)], auto: true, watch: [dir],
          run: async (img, file) => {
            const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
            const ctx = canvas.getContext('2d');
            if (dir.value === 'h') { ctx.translate(canvas.width, 0); ctx.scale(-1, 1); }
            else { ctx.translate(0, canvas.height); ctx.scale(1, -1); }
            ctx.drawImage(img, 0, 0);
            const blob = await toBlob(canvas, 'image/png');
            return { canvas, blob, filename: baseName(file.name) + '-flipped.png', meta: `${canvas.width} × ${canvas.height} px` };
          }
        };
      },
      'grayscale': () => ({
        controls: [], auto: true,
        run: async (img, file) => {
          const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
          const ctx = canvas.getContext('2d');
          ctx.filter = 'grayscale(1)';
          ctx.drawImage(img, 0, 0);
          const blob = await toBlob(canvas, 'image/png');
          return { canvas, blob, filename: baseName(file.name) + '-grayscale.png', meta: `${canvas.width} × ${canvas.height} px` };
        }
      }),
      'blur': () => {
        const radius = ui.input({ type: 'range', min: 1, max: 30, value: 8 });
        return {
          controls: [ui.field('Blur radius', radius)], auto: true, watch: [radius],
          run: async (img, file) => {
            const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
            const ctx = canvas.getContext('2d');
            ctx.filter = `blur(${radius.value}px)`;
            ctx.drawImage(img, 0, 0);
            const blob = await toBlob(canvas, 'image/png');
            return { canvas, blob, filename: baseName(file.name) + '-blurred.png', meta: `${canvas.width} × ${canvas.height} px` };
          }
        };
      },
      'watermark': () => {
        const text = ui.input({ value: '© ToolkitSmith' });
        const position = ui.select([['br', 'Bottom right'], ['bl', 'Bottom left'], ['tr', 'Top right'], ['tl', 'Top left'], ['c', 'Center']]);
        const size = ui.input({ type: 'number', value: 42, min: 8, max: 400 });
        const opacity = ui.input({ type: 'range', min: 10, max: 100, value: 65 });
        return {
          controls: [ui.field('Watermark text', text), ui.field('Position', position), ui.row(ui.field('Font size (px)', size), ui.field('Opacity (%)', opacity)), ui.actions(ui.button('Apply watermark', run))],
          run: async (img, file) => {
            const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            const fs = Math.max(8, parseInt(size.value, 10) || 42);
            ctx.font = `700 ${fs}px sans-serif`;
            ctx.textBaseline = 'middle';
            const m = ctx.measureText(text.value || ' ');
            const pad = Math.round(fs * 0.6);
            const pos = {
              br: [canvas.width - m.width - pad, canvas.height - fs], bl: [pad, canvas.height - fs],
              tr: [canvas.width - m.width - pad, fs], tl: [pad, fs],
              c: [(canvas.width - m.width) / 2, canvas.height / 2]
            }[position.value];
            ctx.globalAlpha = opacity.value / 100;
            ctx.fillStyle = 'rgba(0,0,0,.55)';
            ctx.fillText(text.value, pos[0] + 2, pos[1] + 2);
            ctx.fillStyle = '#ffffff';
            ctx.fillText(text.value, pos[0], pos[1]);
            ctx.globalAlpha = 1;
            const blob = await toBlob(canvas, 'image/png');
            return { canvas, blob, filename: baseName(file.name) + '-watermarked.png', meta: `${canvas.width} × ${canvas.height} px` };
          }
        };
      },
      'crop': () => {
        const top = ui.input({ type: 'number', value: 0, min: 0, max: 95 });
        const right = ui.input({ type: 'number', value: 0, min: 0, max: 95 });
        const bottom = ui.input({ type: 'number', value: 0, min: 0, max: 95 });
        const left = ui.input({ type: 'number', value: 0, min: 0, max: 95 });
        return {
          controls: [ui.row(ui.field('Top (%)', top), ui.field('Bottom (%)', bottom)), ui.row(ui.field('Left (%)', left), ui.field('Right (%)', right)), ui.actions(ui.button('Crop image', run))],
          run: async (img, file) => {
            const W = img.naturalWidth, H = img.naturalHeight;
            const x = Math.round(W * (parseFloat(left.value) || 0) / 100);
            const y = Math.round(H * (parseFloat(top.value) || 0) / 100);
            const cw = Math.max(1, Math.round(W - x - W * (parseFloat(right.value) || 0) / 100));
            const ch = Math.max(1, Math.round(H - y - H * (parseFloat(bottom.value) || 0) / 100));
            const canvas = makeCanvas(cw, ch);
            canvas.getContext('2d').drawImage(img, x, y, cw, ch, 0, 0, cw, ch);
            const blob = await toBlob(canvas, 'image/png');
            return { canvas, blob, filename: baseName(file.name) + '-cropped.png', meta: `${cw} × ${ch} px` };
          }
        };
      },
      'favicon': () => ({
        controls: [], auto: true,
        run: async (img, file) => {
          const sizes = [16, 32, 48, 180, 192, 512];
          const files = [];
          for (const s of sizes) {
            const canvas = makeCanvas(s, s);
            canvas.getContext('2d').drawImage(img, 0, 0, s, s);
            const blob = await toBlob(canvas, 'image/png');
            files.push({ name: `favicon-${s}x${s}.png`, data: new Uint8Array(await blob.arrayBuffer()) });
          }
          const zip = Nivra.makeZip(files);
          const previewCanvas = makeCanvas(180, 180);
          previewCanvas.getContext('2d').drawImage(img, 0, 0, 180, 180);
          return { canvas: previewCanvas, blob: zip, filename: baseName(file.name || 'favicon') + '-favicons.zip', meta: `${sizes.length} PNG icons (16–512 px)` };
        }
      }),
      'ico': () => {
        const allSizes = [16, 32, 48, 64, 256];
        const defaults = [16, 32, 48, 256];
        const boxes = {};
        const frames = h('div', { class: 'tn-ico-frames' });
        let runSeq = 0;
        const pickers = allSizes.map((s) => {
          const box = h('input', { type: 'checkbox', checked: defaults.includes(s) });
          boxes[s] = box;
          return h('label', { class: 'tn-check' }, box, h('span', { text: `${s}×${s}` }));
        });
        return {
          controls: [ui.field('Sizes to include', h('div', { class: 'tn-inline-options' }, pickers)), frames],
          auto: true, watch: allSizes.map((s) => boxes[s]),
          run: async (img, file) => {
            const chosen = allSizes.filter((s) => boxes[s].checked);
            if (!chosen.length) throw new Error('choose at least one icon size');
            const seq = ++runSeq;
            const entries = [];
            const nodes = [];
            let largest = null;
            for (const s of chosen) {
              const canvas = makeCanvas(s, s);
              const ctx = canvas.getContext('2d');
              ctx.imageSmoothingQuality = 'high';
              ctx.drawImage(img, 0, 0, s, s);
              const blob = await toBlob(canvas, 'image/png');
              entries.push({ size: s, data: new Uint8Array(await blob.arrayBuffer()) });
              const frame = makeCanvas(s, s);
              frame.getContext('2d').drawImage(canvas, 0, 0);
              nodes.push(h('div', { class: 'tn-ico-frame' }, frame, h('span', { text: `${s}×${s}` })));
              largest = canvas;
            }
            if (seq !== runSeq) return null;
            frames.innerHTML = '';
            nodes.forEach((node) => frames.append(node));
            const blob = new Blob([Nivra.packIco(entries)], { type: 'image/x-icon' });
            return { canvas: largest, blob, filename: 'favicon.ico', meta: `${chosen.length} sizes · ${chosen.join(', ')} px · ${Nivra.formatBytes(blob.size)}` };
          }
        };
      },
      'circle': () => ({
        controls: [], auto: true,
        run: async (img, file) => {
          const s = Math.min(img.naturalWidth, img.naturalHeight);
          const canvas = makeCanvas(s, s);
          const ctx = canvas.getContext('2d');
          ctx.beginPath();
          ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, s, s);
          const blob = await toBlob(canvas, 'image/png');
          return { canvas, blob, filename: baseName(file.name) + '-circle.png', meta: `${s} × ${s} px · transparent background` };
        }
      }),
      'picker': () => {
        const swatch = h('span', { class: 'tn-picker-swatch' });
        const value = h('strong', { class: 'tn-picker-value', text: 'Click the image to pick a color' });
        preview.addEventListener('click', (event) => {
          if (!state.img) return;
          const rect = preview.getBoundingClientRect();
          const x = Math.floor((event.clientX - rect.left) / rect.width * preview.width);
          const y = Math.floor((event.clientY - rect.top) / rect.height * preview.height);
          const data = preview.getContext('2d').getImageData(x, y, 1, 1).data;
          const hex = '#' + [data[0], data[1], data[2]].map((v) => v.toString(16).padStart(2, '0')).join('');
          swatch.style.background = hex;
          value.textContent = `${hex} · rgb(${data[0]}, ${data[1]}, ${data[2]})`;
        });
        return { controls: [h('div', { class: 'tn-picker-row' }, swatch, value)], run: null };
      },
      'toBase64': () => {
        const out = ui.resultText('Base64 data URI', 'image-base64.txt', { rows: 5 });
        return {
          controls: [], run: null, after: async (file) => { out.set(await Nivra.readFile(file, 'dataURL')); mount.append(out.node); }
        };
      }
    };

    builder = builders[op] ? builders[op]() : null;
    if (builder) {
      if (builder.controls) builder.controls.forEach((c) => controls.append(c));
      if (builder.watch) builder.watch.forEach((el) => { el.addEventListener('input', run); el.addEventListener('change', run); });
    }

    const drop = ui.fileDrop('image/*', false, async (files) => {
      try {
        state.file = files[0];
        state.img = await loadImage(state.file);
        info.textContent = `${state.file.name} · ${state.img.naturalWidth}×${state.img.naturalHeight} · ${Nivra.formatBytes(state.file.size)}`;
        result.innerHTML = '';
        drawOriginal(state.img);
        if (builder) {
          if (builder.onLoad) builder.onLoad(state.img);
          if (builder.after) await builder.after(state.file);
          if (builder.auto) run();
        }
      } catch (err) {
        info.textContent = 'Could not open this image — try a PNG, JPG or WebP file.';
      }
    });

    previewWrap.append(preview);
    mount.append(drop, controls, ui.actions(info), previewWrap, status, result);
  });

  registerEngine('base64Image', (mount) => {
    const input = ui.textarea({ rows: 6, placeholder: 'Paste a Base64 string or data:image/png;base64,…' });
    const holder = h('div', { class: 'tn-preview-wrap' });
    const status = h('span', { class: 'tn-badge', text: 'Waiting for input' });
    let blobUrl = null;
    const run = () => {
      const raw = input.value.trim();
      holder.innerHTML = '';
      if (blobUrl) { URL.revokeObjectURL(blobUrl); blobUrl = null; }
      if (!raw) { status.textContent = 'Waiting for input'; return; }
      try {
        const uri = raw.startsWith('data:') ? raw : 'data:image/png;base64,' + raw.replace(/\s+/g, '');
        const img = h('img', { src: uri, alt: 'Decoded image', class: 'tn-preview-img' });
        img.onload = () => { status.textContent = `Decoded image · ${img.naturalWidth}×${img.naturalHeight}`; };
        img.onerror = () => { status.textContent = 'Could not decode this Base64 image.'; holder.innerHTML = ''; };
        holder.append(img);
      } catch (err) { status.textContent = 'Invalid Base64 data'; }
    };
    input.addEventListener('input', run);
    mount.append(ui.field('Base64 input', input), ui.actions(ui.button('Decode image', run), status), holder);
  });

  /* =============================== PDF ENGINE =============================== */
  const PDFLib = () => Nivra.loadScript(Nivra.asset('assets/vendor/pdf-lib.min.js')).then(() => window.PDFLib);
  const pdfjs = () => Nivra.loadScript(Nivra.asset('assets/vendor/pdf.min.js')).then(() => {
    const lib = window.pdfjsLib;
    lib.GlobalWorkerOptions.workerSrc = Nivra.asset('assets/vendor/pdf.worker.min.js');
    return lib;
  });

  function parseRanges(str, max) {
    const set = new Set();
    for (const part of String(str).split(',')) {
      const t = part.trim();
      let m;
      if ((m = t.match(/^(\d+)\s*-\s*(\d+)$/))) { for (let i = +m[1]; i <= +m[2]; i++) if (i >= 1 && i <= max) set.add(i); }
      else if (/^\d+$/.test(t)) { const n = +t; if (n >= 1 && n <= max) set.add(n); }
    }
    return [...set].sort((a, b) => a - b);
  }

  async function savePdf(doc, filename, container) {
    const bytes = await doc.save();
    const blob = new Blob([bytes], { type: 'application/pdf' });
    container.innerHTML = '';
    container.append(ui.fileCard(filename, blob, Nivra.formatBytes(blob.size)));
  }

  async function bytesOf(file) {
    return new Uint8Array(await file.arrayBuffer());
  }

  registerEngine('pdf', (mount, p) => {
    const op = p.op;
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite' });
    const result = h('div', { class: 'tn-result-area' });
    const state = { files: [] };
    let opts = {};

    const setStatus = (text, isError) => { status.textContent = text; status.classList.toggle('err', !!isError); };

    const process = async () => {
      if (!state.files.length) { setStatus('Choose a file first.', true); return; }
      setStatus('Working on your file…');
      result.innerHTML = '';
      try {
        const { PDFDocument, StandardFonts, rgb, degrees } = await PDFLib();

        if (op === 'merge') {
          if (state.files.length < 2) { setStatus('Add at least two PDF files to merge.', true); return; }
          const out = await PDFDocument.create();
          for (const file of state.files) {
            const src = await PDFDocument.load(await bytesOf(file));
            const pages = await out.copyPages(src, src.getPageIndices());
            pages.forEach((pg) => out.addPage(pg));
          }
          await savePdf(out, 'merged.pdf', result);
          setStatus(`Merged ${state.files.length} files into one PDF.`);
          return;
        }
        if (op === 'imagesToPdf') {
          const out = await PDFDocument.create();
          const sizeMode = opts.size.value;
          const margin = Math.max(0, parseFloat(opts.margin.value) || 0);
          const pageSizes = { a4: [595.28, 841.89], letter: [612, 792] };
          for (const file of state.files) {
            let bytes = await bytesOf(file);
            let mime = file.type;
            if (mime === 'image/webp' || (!/jpe?g|png/.test(mime))) {
              const img = await loadImage(file);
              const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
              canvas.getContext('2d').drawImage(img, 0, 0);
              bytes = new Uint8Array(await (await toBlob(canvas, 'image/png')).arrayBuffer());
              mime = 'image/png';
            }
            const embedded = mime === 'image/png' ? await out.embedPng(bytes) : await out.embedJpg(bytes);
            if (sizeMode === 'fit') {
              const page = out.addPage([embedded.width + margin * 2, embedded.height + margin * 2]);
              page.drawImage(embedded, { x: margin, y: margin, width: embedded.width, height: embedded.height });
            } else {
              const [pw, ph] = pageSizes[sizeMode];
              const page = out.addPage([pw, ph]);
              const availW = pw - margin * 2, availH = ph - margin * 2;
              const scale = Math.min(availW / embedded.width, availH / embedded.height);
              const w = embedded.width * scale, hgt = embedded.height * scale;
              page.drawImage(embedded, { x: (pw - w) / 2, y: (ph - hgt) / 2, width: w, height: hgt });
            }
          }
          await savePdf(out, 'images.pdf', result);
          setStatus(`Created a PDF with ${state.files.length} page${state.files.length === 1 ? '' : 's'}.`);
          return;
        }

        const file = state.files[0];

        if (op === 'toText') {
          const lib = await pdfjs();
          const doc = await lib.getDocument({ data: await bytesOf(file) }).promise;
          let text = '';
          for (let i = 1; i <= doc.numPages; i++) {
            const page = await doc.getPage(i);
            const content = await page.getTextContent();
            text += content.items.map((it) => it.str + (it.hasEOL ? '\n' : ' ')).join('').trim() + `\n\n----- Page ${i} of ${doc.numPages} -----\n\n`;
          }
          const box = ui.resultText('Extracted text', baseName(file.name) + '.txt', { rows: 12 });
          box.set(text.trim());
          result.append(box.node);
          setStatus(`Extracted text from ${doc.numPages} page${doc.numPages === 1 ? '' : 's'}.`);
          return;
        }

        if (op === 'toImages') {
          const lib = await pdfjs();
          const scale = parseFloat(opts.scale.value) || 1.5;
          const doc = await lib.getDocument({ data: await bytesOf(file) }).promise;
          const zipFiles = [];
          for (let i = 1; i <= doc.numPages; i++) {
            const page = await doc.getPage(i);
            const viewport = page.getViewport({ scale });
            const canvas = makeCanvas(Math.max(1, Math.round(viewport.width)), Math.max(1, Math.round(viewport.height)));
            await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
            const blob = await toBlob(canvas, 'image/png');
            zipFiles.push({ name: `page-${String(i).padStart(3, '0')}.png`, data: new Uint8Array(await blob.arrayBuffer()) });
            setStatus(`Rendering page ${i} of ${doc.numPages}…`);
          }
          if (zipFiles.length === 1) {
            const blob = new Blob([zipFiles[0].data], { type: 'image/png' });
            result.innerHTML = '';
            result.append(ui.fileCard(zipFiles[0].name, blob, Nivra.formatBytes(blob.size)));
          } else {
            const zip = Nivra.makeZip(zipFiles);
            result.innerHTML = '';
            result.append(ui.fileCard(baseName(file.name) + '-images.zip', zip, `${zipFiles.length} PNG pages · ${Nivra.formatBytes(zip.size)}`));
          }
          setStatus(`Converted ${doc.numPages} page${doc.numPages === 1 ? '' : 's'} to PNG images.`);
          return;
        }

        const src = await PDFDocument.load(await bytesOf(file));

        if (op === 'info') {
          const pages = src.getPages();
          const rows = [
            ['Pages', String(pages.length)],
            ['Title', src.getTitle() || '—'],
            ['Author', src.getAuthor() || '—'],
            ['Subject', src.getSubject() || '—'],
            ['Creator', src.getCreator() || '—'],
            ['Producer', src.getProducer() || '—'],
            ['Created', src.getCreationDate() ? src.getCreationDate().toLocaleString() : '—'],
            ['Modified', src.getModificationDate() ? src.getModificationDate().toLocaleString() : '—'],
            ['First page size', pages[0] ? `${Math.round(pages[0].getWidth())} × ${Math.round(pages[0].getHeight())} pt` : '—']
          ];
          result.innerHTML = '<table class="tn-table"><tbody>' + rows.map(([k, v]) => `<tr><th>${k}</th><td>${Nivra.escapeHtml(String(v))}</td></tr>`).join('') + '</tbody></table>';
          setStatus(`Read ${pages.length} page${pages.length === 1 ? '' : 's'} from ${file.name}.`);
          return;
        }

        if (op === 'split') {
          const total = src.getPageCount();
          const ranges = opts.ranges.value.trim() ? opts.ranges.value.split(';').map((s) => parseRanges(s, total)).filter((r) => r.length) : Array.from({ length: total }, (_, i) => [i + 1]);
          const files = [];
          for (let i = 0; i < ranges.length; i++) {
            const doc = await PDFDocument.create();
            const pages = await doc.copyPages(src, ranges[i].map((n) => n - 1));
            pages.forEach((pg) => doc.addPage(pg));
            const bytes = await doc.save();
            if (ranges.length === 1) {
              const blob = new Blob([bytes], { type: 'application/pdf' });
              result.innerHTML = '';
              result.append(ui.fileCard(`part-${i + 1}.pdf`, blob, Nivra.formatBytes(blob.size)));
              setStatus('Split complete.');
              return;
            }
            files.push({ name: `part-${i + 1}.pdf`, data: bytes });
          }
          const zip = Nivra.makeZip(files);
          result.innerHTML = '';
          result.append(ui.fileCard(baseName(file.name) + '-split.zip', zip, `${files.length} PDF files · ${Nivra.formatBytes(zip.size)}`));
          setStatus(`Split into ${files.length} PDF files.`);
          return;
        }

        if (op === 'extract' || op === 'delete') {
          const total = src.getPageCount();
          const selected = parseRanges(opts.ranges.value, total);
          if (!selected.length) { setStatus('Enter valid page numbers, e.g. 1-3, 5.', true); return; }
          const keep = op === 'extract' ? selected : Array.from({ length: total }, (_, i) => i + 1).filter((n) => !selected.includes(n));
          if (!keep.length) { setStatus('This would remove every page — choose fewer pages.', true); return; }
          const out = await PDFDocument.create();
          const pages = await out.copyPages(src, keep.map((n) => n - 1));
          pages.forEach((pg) => out.addPage(pg));
          await savePdf(out, baseName(file.name) + (op === 'extract' ? '-extracted.pdf' : '-edited.pdf'), result);
          setStatus(`${op === 'extract' ? 'Extracted' : 'Kept'} ${keep.length} of ${total} pages.`);
          return;
        }

        if (op === 'rotate') {
          const angle = parseInt(opts.angle.value, 10) || 90;
          const total = src.getPageCount();
          const selected = opts.pages.value.trim() ? parseRanges(opts.pages.value, total) : null;
          src.getPages().forEach((pg, i) => { if (!selected || selected.includes(i + 1)) pg.setRotation(degrees((pg.getRotation().angle + angle) % 360)); });
          await savePdf(src, baseName(file.name) + '-rotated.pdf', result);
          setStatus(`Rotated ${selected ? selected.length : total} page${(selected ? selected.length : total) === 1 ? '' : 's'} by ${angle}°.`);
          return;
        }

        if (op === 'pageNumbers') {
          const font = await src.embedFont(StandardFonts.Helvetica);
          const start = parseInt(opts.start.value, 10) || 1;
          const size = Math.max(6, parseInt(opts.size.value, 10) || 12);
          const pos = opts.pos.value;
          src.getPages().forEach((pg, i) => {
            const label = String(start + i);
            const w = font.widthOfTextAtSize(label, size);
            const { width, height } = pg.getSize();
            const x = pos.includes('left') ? 36 : pos.includes('right') ? width - w - 36 : (width - w) / 2;
            const y = pos.includes('top') ? height - size - 24 : 24;
            pg.drawText(label, { x, y, size, font, color: rgb(0.35, 0.38, 0.45) });
          });
          await savePdf(src, baseName(file.name) + '-numbered.pdf', result);
          setStatus(`Numbered ${src.getPageCount()} pages.`);
          return;
        }

        if (op === 'watermark') {
          const text = opts.text.value.trim() || 'CONFIDENTIAL';
          const font = await src.embedFont(StandardFonts.HelveticaBold);
          const opacity = (parseFloat(opts.opacity.value) || 25) / 100;
          const diagonal = opts.diagonal.checked;
          const size = Math.max(12, parseInt(opts.size.value, 10) || 48);
          src.getPages().forEach((pg) => {
            const { width, height } = pg.getSize();
            const tw = font.widthOfTextAtSize(text, size);
            const optsDraw = { size, font, color: rgb(0.45, 0.45, 0.5), opacity };
            if (diagonal) {
              const angle = Math.atan2(height, width) * 180 / Math.PI;
              optsDraw.rotate = degrees(angle);
              optsDraw.x = width / 2 - (tw / 2) * Math.cos(angle * Math.PI / 180);
              optsDraw.y = height / 2 - (tw / 2) * Math.sin(angle * Math.PI / 180);
            } else {
              optsDraw.x = (width - tw) / 2;
              optsDraw.y = height / 2;
            }
            pg.drawText(text, optsDraw);
          });
          await savePdf(src, baseName(file.name) + '-watermarked.pdf', result);
          setStatus(`Watermarked ${src.getPageCount()} pages.`);
        }
      } catch (err) {
        console.error(err);
        setStatus('Could not process this file: ' + err.message, true);
      }
    };

    const multiple = op === 'merge' || op === 'imagesToPdf';
    const drop = ui.fileDrop(multiple ? (op === 'imagesToPdf' ? 'image/*' : 'application/pdf,.pdf') : (op === 'imagesToPdf' ? 'image/*' : 'application/pdf,.pdf'), multiple, (files) => {
      state.files = files;
      setStatus(`${files.length} file${files.length === 1 ? '' : 's'} ready.`);
      result.innerHTML = '';
      if (op === 'info' || op === 'toText') process();
    });

    const controls = h('div', { class: 'tn-controls' });
    const optsMap = {
      merge: [],
      split: [ui.field('Ranges (optional; separate parts with “;”)', ui.input({ placeholder: '1-3; 4-6; 7', id: 'pdf-ranges' }), 'Leave empty to save every page as a separate PDF.')],
      extract: [ui.field('Pages to extract', ui.input({ placeholder: '1-3, 5', value: '1' }))],
      delete: [ui.field('Pages to delete', ui.input({ placeholder: '2, 4-5' }))],
      rotate: [ui.field('Rotation', ui.select([['90', '90° clockwise'], ['180', '180°'], ['270', '90° counter-clockwise']])), ui.field('Pages (optional)', ui.input({ placeholder: 'All pages' }))],
      imagesToPdf: [ui.row(ui.field('Page size', ui.select([['fit', 'Fit to image'], ['a4', 'A4'], ['letter', 'US Letter']])), ui.field('Margin (pt)', ui.input({ type: 'number', value: 20, min: 0, max: 150 })))],
      toImages: [ui.field('Image quality (scale)', ui.select([['1', 'Standard (1×)'], ['1.5', 'High (1.5×)'], ['2', 'Very high (2×)']]))],
      pageNumbers: [ui.row(ui.field('Position', ui.select([['br', 'Bottom right'], ['bc', 'Bottom center'], ['bl', 'Bottom left'], ['tr', 'Top right'], ['tc', 'Top center'], ['tl', 'Top left']])), ui.field('Starting number', ui.input({ type: 'number', value: 1, min: 1 })), ui.field('Font size', ui.input({ type: 'number', value: 12, min: 6, max: 48 })))],
      watermark: [ui.field('Watermark text', ui.input({ value: 'CONFIDENTIAL' })), ui.row(ui.field('Font size', ui.input({ type: 'number', value: 48, min: 12, max: 200 })), ui.field('Opacity (%)', ui.input({ type: 'number', value: 25, min: 5, max: 100 }))), h('div', { class: 'tn-inline-options' }, h('label', { class: 'tn-check' }, h('input', { type: 'checkbox', checked: true }), h('span', { text: 'Diagonal across the page' })))],
      toText: [],
      info: []
    };
    const list = optsMap[op] || [];
    list.forEach((node) => controls.append(node));
    if (list.length) opts = { ranges: controls.querySelectorAll('input')[0], angle: null };
    // Bind option elements to friendly names
    if (op === 'split') opts.ranges = controls.querySelector('input');
    if (op === 'extract' || op === 'delete') opts.ranges = controls.querySelector('input');
    if (op === 'rotate') { const [sel, pages] = controls.querySelectorAll('select, input'); opts.angle = sel; opts.pages = pages || { value: '' }; }
    if (op === 'imagesToPdf') { const [sel, margin] = controls.querySelectorAll('select, input'); opts.size = sel; opts.margin = margin; }
    if (op === 'toImages') opts.scale = controls.querySelector('select');
    if (op === 'pageNumbers') { const [sel, start, size] = controls.querySelectorAll('select, input'); opts.pos = sel; opts.start = start; opts.size = size; }
    if (op === 'watermark') { const [text, size, opacity] = controls.querySelectorAll('input[type=text], input[type=number], input[type=number]'); const check = controls.querySelector('input[type=checkbox]'); opts.text = text; opts.size = size; opts.opacity = opacity; opts.diagonal = check; }

    const needsButton = !['info', 'toText'].includes(op);
    const hint = op === 'merge' ? 'Select two or more PDF files to combine them.'
      : op === 'imagesToPdf' ? 'Select one or more images (JPG, PNG, WebP).'
      : op === 'toImages' || op === 'toText' ? 'Select a PDF file to convert.'
      : 'Select a PDF file.';

    mount.append(drop, controls, ui.actions(needsButton ? ui.button(op === 'info' ? 'Read PDF info' : 'Process file', process) : null), status, result);
    if (!state.files.length) status.textContent = hint;
  });

  /* ============================== IMAGE PALETTE ============================== */
  registerEngine('imagePalette', (mount) => {
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite', text: 'Drop an image to extract its colour palette.' });
    const swatches = h('div', { class: 'tn-palette' });
    const cssOut = ui.resultText('CSS variables', 'palette.css', { rows: 8 });
    const hexOf = ({ r, g, b }) => '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
    const lum = ({ r, g, b }) => {
      const c = [r, g, b].map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const contrast = (a, b) => { const x = lum(a), y = lum(b); return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); };

    const drop = ui.fileDrop('image/*', false, async (files) => {
      const file = files[0];
      if (!file) return;
      status.textContent = 'Analysing colours…';
      try {
        const img = await loadImage(file);
        const c = makeCanvas(96, 96);
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, 96, 96);
        const data = ctx.getImageData(0, 0, 96, 96).data;
        const buckets = new Map();
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
          if (a < 128) continue;
          const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
          const cur = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 };
          cur.n++; cur.r += r; cur.g += g; cur.b += b;
          buckets.set(key, cur);
        }
        const top = [...buckets.values()].sort((a, b) => b.n - a.n).slice(0, 6)
          .map((v) => ({ r: Math.round(v.r / v.n), g: Math.round(v.g / v.n), b: Math.round(v.b / v.n), n: v.n }));
        swatches.innerHTML = '';
        if (!top.length) { status.textContent = 'No opaque pixels found in that image.'; return; }
        top.forEach((col, i) => {
          const hex = hexOf(col);
          const tile = h('button', { type: 'button', class: 'tn-swatch', title: 'Copy ' + hex, onClick: () => Nivra.copy(hex) },
            h('span', { class: 'tn-swatch-chip', style: `background:${hex}` }),
            h('strong', { text: hex.toUpperCase() }),
            h('small', { text: `vs white ${contrast(col, { r: 255, g: 255, b: 255 })}:1 · vs black ${contrast(col, { r: 0, g: 0, b: 0 })}:1` })
          );
          swatches.append(tile);
        });
        cssOut.set(':root {\n' + top.map((col, i) => `  --color-${i + 1}: ${hexOf(col)};`).join('\n') + '\n}\n');
        status.textContent = `Extracted ${top.length} dominant colours from ${file.name}. Click a swatch to copy.`;
      } catch (err) {
        status.textContent = 'Could not read that image: ' + err.message;
      }
    });
    mount.append(drop, status, swatches, cssOut.node);
  });
/* ============================ METADATA: EXIF VIEWER + CLEANER ============================ */
  const jpegSegments = (bytes) => {
    if (bytes[0] !== 0xFF || bytes[1] !== 0xD8) return null;
    const segs = [];
    let i = 2;
    while (i < bytes.length - 1) {
      if (bytes[i] !== 0xFF) break;
      const marker = bytes[i + 1];
      if (marker === 0xFF) { i += 1; continue; }
      if (marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) { segs.push({ marker, start: i, end: i + 2 }); i += 2; continue; }
      if (marker === 0xDA) { segs.push({ marker, start: i, end: bytes.length }); break; }
      const len = (bytes[i + 2] << 8) | bytes[i + 3];
      segs.push({ marker, start: i, end: i + 2 + len });
      i += 2 + len;
    }
    return segs;
  };

  const readExif = (bytes, seg) => {
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const app1 = seg.start + 4;
    if (String.fromCharCode(...bytes.slice(app1, app1 + 4)) !== 'Exif') return null;
    const t0 = app1 + 6;
    const little = bytes[t0] === 0x49;
    const u16 = (o) => dv.getUint16(t0 + o, little);
    const u32 = (o) => dv.getUint32(t0 + o, little);
    if (u16(2) !== 0x2A) return null;
    const SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
    const readIfd = (offset) => {
      const out = {};
      const n = u16(offset);
      for (let i = 0; i < n; i++) {
        const e = offset + 2 + i * 12;
        const tag = u16(e), type = u16(e + 2), count = u32(e + 4);
        const size = (SIZE[type] || 1) * count;
        const at = size > 4 ? u32(e + 8) : e + 8;
        out[tag] = { type, count, at };
      }
      return out;
    };
    const str = (ent) => {
      if (!ent) return '';
      let s = '';
      for (let i = 0; i < ent.count; i++) { const c = bytes[t0 + ent.at + i]; if (!c) break; s += String.fromCharCode(c); }
      return s.trim();
    };
    const num = (ent) => {
      if (!ent) return null;
      if (ent.type === 3) return u16(ent.at);
      if (ent.type === 4) return u32(ent.at);
      if (ent.type === 5) { const d = u32(ent.at + 4); return d ? u32(ent.at) / d : 0; }
      return null;
    };
    const rat = (ent, i) => {
      const off = ent.at + i * 8;
      const d = u32(off + 4);
      return d ? u32(off) / d : 0;
    };
    const out = {};
    try {
      const ifd0 = readIfd(u32(4));
      out.Make = str(ifd0[0x010F]);
      out.Model = str(ifd0[0x0110]);
      out.Software = str(ifd0[0x0131]);
      out.DateTime = str(ifd0[0x0132]);
      const exifPtr = ifd0[0x8769] ? u32(ifd0[0x8769].at) : 0;
      if (exifPtr) {
        const ex = readIfd(exifPtr);
        out.DateTimeOriginal = str(ex[0x9003]);
        const exp = num(ex[0x829A]);
        if (exp) out.ExposureTime = exp >= 1 ? exp + ' s' : '1/' + Math.round(1 / exp) + ' s';
        const fn = num(ex[0x829D]);
        if (fn) out.FNumber = 'f/' + fn.toFixed(1);
        const iso = num(ex[0x8827]);
        if (iso) out.ISO = String(iso);
        const fl = num(ex[0x920A]);
        if (fl) out.FocalLength = fl.toFixed(1) + ' mm';
        const sw = num(ex[0xA002]), sh = num(ex[0xA003]);
        if (sw && sh) out.Dimensions = sw + ' × ' + sh;
      }
      const gpsPtr = ifd0[0x8825] ? u32(ifd0[0x8825].at) : 0;
      if (gpsPtr) {
        const gps = readIfd(gpsPtr);
        const latRef = str(gps[0x0001]), lonRef = str(gps[0x0003]);
        if (gps[0x0002] && gps[0x0004]) {
          const lat = rat(gps[0x0002], 0) + rat(gps[0x0002], 1) / 60 + rat(gps[0x0002], 2) / 3600;
          const lon = rat(gps[0x0004], 0) + rat(gps[0x0004], 1) / 60 + rat(gps[0x0004], 2) / 3600;
          out.GPS = `${lat.toFixed(6)}° ${latRef || ''}, ${lon.toFixed(6)}° ${lonRef || ''}`;
        }
      }
      out.Orientation = num(ifd0[0x0112]) ? String(num(ifd0[0x0112])) : '';
    } catch (err) { /* damaged EXIF — skip */ }
    return out;
  };

  const pngChunks = (bytes) => {
    const out = [];
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let i = 8;
    while (i + 8 <= bytes.length) {
      const len = dv.getUint32(i);
      const type = String.fromCharCode(bytes[i + 4], bytes[i + 5], bytes[i + 6], bytes[i + 7]);
      out.push({ type, start: i, end: i + 12 + len });
      i += 12 + len;
    }
    return out;
  };

  const webpChunks = (bytes) => {
    const out = [];
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let i = 12;
    while (i + 8 <= bytes.length) {
      const id = String.fromCharCode(bytes[i], bytes[i + 1], bytes[i + 2], bytes[i + 3]);
      const size = dv.getUint32(i + 4, true);
      const end = Math.min(bytes.length, i + 8 + size + (size % 2));
      out.push({ id, start: i, end, size });
      i = end;
    }
    return out;
  };

  registerEngine('exifClean', (mount) => {
    const esc = Nivra.escapeHtml;
    const info = h('div', { class: 'tn-table-wrap' });
    const outArea = h('div', { class: 'tn-result-area' });
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite' });
    const stripBtn = ui.button('Remove metadata and download', async () => { /* replaced on file load */ }, 'primary', { disabled: 'disabled' });
    let cleanFile = null;

    const onFile = async (file) => {
      status.textContent = 'Reading file…';
      info.innerHTML = '';
      outArea.innerHTML = '';
      const bytes = new Uint8Array(await file.arrayBuffer());
      const isPng = bytes[0] === 0x89 && bytes[1] === 0x50;
      const isWebp = bytes.length > 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
      const segs = isPng || isWebp ? null : jpegSegments(bytes);
      if (!isPng && !isWebp && !segs) { status.textContent = 'Please choose a JPEG, PNG or WebP image.'; return; }

      let meta = {};
      let found = [];
      if (isPng) {
        const chunks = pngChunks(bytes);
        const textChunks = chunks.filter((c) => ['tEXt', 'iTXt', 'zTXt', 'eXIf', 'tIME'].includes(c.type));
        if (chunks.some((c) => c.type === 'eXIf')) meta['EXIF chunk'] = 'Present';
        if (textChunks.some((c) => c.type === 'tEXt' || c.type === 'iTXt' || c.type === 'zTXt')) meta['Text metadata'] = 'Present';
        if (chunks.some((c) => c.type === 'tIME')) meta['Modification time'] = 'Present';
        found = textChunks.map((c) => c.type);
        const kept = [bytes.slice(0, 8)];
        for (const c of chunks) if (!found.includes(c.type) || c.type === 'tIME') kept.push(bytes.slice(c.start, c.end));
        const merged = new Uint8Array(kept.reduce((n, a) => n + a.length, 0));
        let off = 0; for (const a of kept) { merged.set(a, off); off += a.length; }
        cleanFile = { bytes: merged, name: baseName(file.name) + '-clean.png', mime: 'image/png', removed: found };
      } else if (isWebp) {
        const chunks = webpChunks(bytes);
        const metaChunks = chunks.filter((c) => c.id === 'EXIF' || c.id === 'XMP ');
        const vp8x = chunks.find((c) => c.id === 'VP8X');
        const flags = vp8x ? bytes[vp8x.start + 8] : 0;
        if (metaChunks.length || (flags & 0x0C)) {
          meta['Metadata chunks'] = metaChunks.map((c) => c.id.trim()).join(', ') || 'VP8X flags';
          const kept = [];
          for (const c of chunks) {
            if (c.id === 'EXIF' || c.id === 'XMP ') continue;
            let part = bytes.slice(c.start, c.end);
            if (c.id === 'VP8X' && (flags & 0x0C)) { part = part.slice(); part[8] = part[8] & ~0x0C; }
            kept.push(part);
          }
          const total = 12 + kept.reduce((n, k) => n + k.length, 0);
          const merged = new Uint8Array(total);
          merged.set([0x52, 0x49, 0x46, 0x46], 0);
          new DataView(merged.buffer).setUint32(4, total - 8, true);
          merged.set([0x57, 0x45, 0x42, 0x50], 8);
          let off = 12;
          for (const k of kept) { merged.set(k, off); off += k.length; }
          cleanFile = { bytes: merged, name: baseName(file.name) + '-clean.webp', mime: 'image/webp', removed: metaChunks.map((c) => c.id.trim()), saved: bytes.length - merged.length };
          meta['Chunks removed'] = metaChunks.length ? metaChunks.map((c) => c.id.trim()).join(', ') : 'VP8X EXIF/XMP flags cleared';
        } else {
          meta['Metadata chunks'] = 'None found';
          cleanFile = { bytes: bytes.slice(), name: baseName(file.name) + '-clean.webp', mime: 'image/webp', removed: [], saved: 0 };
        }
      } else {
        const exifSeg = segs.find((s) => s.marker === 0xE1);
        if (exifSeg) {
          const parsed = readExif(bytes, exifSeg);
          if (parsed) Object.entries(parsed).forEach(([k, v]) => { if (v) meta[k] = v; });
        }
        const removedMarkers = [];
        const keep = [bytes.slice(0, 2)];
        let removed = 0;
        for (const s of segs) {
          const rm = s.marker === 0xE1 || s.marker === 0xED || s.marker === 0xFE;
          if (rm) { removedMarkers.push('0x' + s.marker.toString(16).toUpperCase()); removed++; continue; }
          keep.push(bytes.slice(s.start, s.end));
          if (s.marker === 0xDA) break;
        }
        const merged = new Uint8Array(keep.reduce((n, a) => n + a.length, 0));
        let off = 0; for (const a of keep) { merged.set(a, off); off += a.length; }
        cleanFile = { bytes: merged, name: baseName(file.name) + '-clean.jpg', mime: 'image/jpeg', removed: removedMarkers, saved: bytes.length - merged.length };
        if (!removed) meta['Metadata segments'] = 'None found';
        else meta['Segments removed'] = removedMarkers.join(', ');
      }

      const rows = Object.entries(meta);
      info.innerHTML = rows.length
        ? '<table class="tn-table"><tbody>' + rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('') + '</tbody></table>'
        : '<p class="tn-empty">No EXIF metadata found in this file.</p>';
      if (cleanFile && cleanFile.saved > 0) info.innerHTML += `<p class="tn-hint">Stripping metadata removes ${Nivra.formatBytes(cleanFile.saved)} without re-encoding the image, so the pixels stay untouched.</p>`;
      if (meta.GPS) info.innerHTML += '<p class="tn-notice err">⚠️ This photo contains GPS coordinates — anyone who downloads it can see where it was taken.</p>';
      stripBtn.removeAttribute('disabled');
      status.textContent = 'File loaded.';
      cleanFile.ext = ({ 'image/png': 'png', 'image/webp': 'webp' }[cleanFile.mime] || 'jpg');
      cleanFile.blob = new Blob([cleanFile.bytes], { type: cleanFile.mime });
      outArea.innerHTML = '';
      outArea.append(ui.fileCard(cleanFile.name, cleanFile.blob, `${Nivra.formatBytes(cleanFile.blob.size)} · metadata stripped`));
    };

    stripBtn.addEventListener('click', () => {
      if (cleanFile) Nivra.downloadBlob(cleanFile.blob, cleanFile.name);
    });

    mount.append(
      ui.fileDrop('image/jpeg,image/png,image/webp', false, (files) => onFile(files[0])),
      status, info, ui.actions(stripBtn), outArea
    );
    status.textContent = 'Choose a JPEG, PNG or WebP to see its metadata.';
  });

  /* ============================ RESIZE IMAGE TO A TARGET SIZE ============================ */
  registerEngine('imageToKb', (mount) => {
    const state = { img: null, file: null };
    const target = ui.input({ type: 'number', value: 100, min: 5, max: 20000, step: 5 });
    const maxWidth = ui.input({ type: 'number', value: 0, min: 0, max: 20000, step: 100 });
    const formatSel = ui.select([['image/jpeg', 'JPEG'], ['image/webp', 'WebP']]);
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite', text: 'Choose an image to begin.' });
    const outArea = h('div', { class: 'tn-result-area' });
    const preview = h('canvas', { class: 'tn-preview-canvas', style: 'max-width:100%;height:auto', 'aria-label': 'Preview of the resized image' });

    const drawAt = (scale) => {
      const w = Math.max(1, Math.round(state.img.naturalWidth * scale));
      const h = Math.max(1, Math.round(state.img.naturalHeight * scale));
      const c = makeCanvas(w, h);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff';
      if (formatSel.value === 'image/jpeg') ctx.fillRect(0, 0, w, h);
      ctx.drawImage(state.img, 0, 0, w, h);
      return c;
    };

    const run = async () => {
      if (!state.img) return;
      const kb = Math.max(5, Number(target.value) || 100);
      const limit = kb * 1024;
      const maxW = Number(maxWidth.value) || 0;
      let scale = Math.min(1, maxW ? maxW / state.img.naturalWidth : 1);
      const mime = formatSel.value;
      status.textContent = 'Searching for the best quality that fits…';
      try {
        let result = null;
        for (let attempt = 0; attempt < 10; attempt++) {
          const canvas = drawAt(scale);
          const lowest = await toBlob(canvas, mime, 0.3);
          if (lowest.size > limit) { scale *= 0.85; continue; }
          let lo = 0.3, hi = 0.96, bestBlob = lowest, bestQ = 0.3;
          for (let i = 0; i < 7; i++) {
            const mid = (lo + hi) / 2;
            const blob = await toBlob(canvas, mime, mid);
            if (blob.size <= limit) { bestBlob = blob; bestQ = mid; lo = mid; } else hi = mid;
          }
          result = { blob: bestBlob, canvas, q: bestQ, scale };
          break;
        }
        if (!result) { status.textContent = `Could not get under ${kb} KB even at the smallest size — lower the target or the max width.`; return; }
        const ext = mime === 'image/webp' ? 'webp' : 'jpg';
        const name = `${baseName(state.file.name)}-${kb}kb.${ext}`;
        preview.width = result.canvas.width; preview.height = result.canvas.height;
        preview.getContext('2d').drawImage(result.canvas, 0, 0);
        outArea.innerHTML = '';
        outArea.append(ui.fileCard(name, result.blob, `${Nivra.formatBytes(result.blob.size)} · ${result.canvas.width}×${result.canvas.height} · quality ${(result.q * 100).toFixed(0)}%`));
        status.textContent = `Fit under ${kb} KB at ${result.canvas.width}×${result.canvas.height} (was ${Nivra.formatBytes(state.file.size)}).`;
      } catch (err) {
        status.textContent = 'Could not process this image: ' + err.message;
      }
    };

    const onFile = async (file) => {
      state.file = file;
      state.img = await loadImage(file);
      status.textContent = '';
      run();
    };
    let runTimer = null;
    const runLater = () => { clearTimeout(runTimer); runTimer = setTimeout(run, 350); };
    [target, maxWidth, formatSel].forEach((el) => { el.addEventListener('change', run); el.addEventListener('input', runLater); });

    mount.append(
      ui.fileDrop('image/*', false, (files) => onFile(files[0])),
      ui.row(ui.field('Target size (KB)', target), ui.field('Max width in px (0 = keep)', maxWidth), ui.field('Output format', formatSel)),
      status, preview, outArea
    );
  });

  /* ============================ PASSPORT PHOTO MAKER ============================ */
  registerEngine('passportPhoto', (mount) => {
    const SPECS = {
      us: { label: 'United States — 2×2 in (51×51 mm)', w: 51, h: 51 },
      eu: { label: 'EU / Schengen — 35×45 mm', w: 35, h: 45 },
      uk: { label: 'United Kingdom — 35×45 mm', w: 35, h: 45 },
      ca: { label: 'Canada — 50×70 mm', w: 50, h: 70 },
      au: { label: 'Australia — 35×45 mm', w: 35, h: 45 },
      jp: { label: 'Japan — 35×45 mm', w: 35, h: 45 },
      cn: { label: 'China — 33×48 mm', w: 33, h: 48 },
      in: { label: 'India — 35×45 mm', w: 35, h: 45 }
    };
    const DPI = 300;
    const mmToPx = (mm) => Math.round((mm / 25.4) * DPI);
    const state = { img: null, file: null };

    const specSel = ui.select(Object.entries(SPECS).map(([k, v]) => [k, v.label]));
    const zoom = ui.input({ type: 'range', min: 100, max: 260, value: 100, step: 2 });
    const offX = ui.input({ type: 'range', min: -50, max: 50, value: 0, step: 1 });
    const offY = ui.input({ type: 'range', min: -50, max: 50, value: 0, step: 1 });
    const preview = h('canvas', { style: 'max-width:260px;width:100%;height:auto;border:1px solid rgba(120,120,120,.35);background:#fff', 'aria-label': 'Passport photo preview' });
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite', text: 'Choose a portrait photo to begin.' });
    const outArea = h('div', { class: 'tn-result-area' });
    const dims = h('p', { class: 'tn-hint' });

    const render = () => {
      if (!state.img) return null;
      const spec = SPECS[specSel.value];
      const pw = mmToPx(spec.w), ph = mmToPx(spec.h);
      const c = makeCanvas(pw, ph);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, pw, ph);
      const z = Number(zoom.value) / 100;
      const cover = Math.max(pw / state.img.naturalWidth, ph / state.img.naturalHeight);
      const scale = cover * z;
      const w = state.img.naturalWidth * scale, h = state.img.naturalHeight * scale;
      const dx = (pw - w) / 2 + (Number(offX.value) / 100) * pw * 0.5;
      const dy = (ph - h) / 2 + (Number(offY.value) / 100) * ph * 0.5;
      ctx.drawImage(state.img, dx, dy, w, h);
      preview.width = pw; preview.height = ph;
      preview.getContext('2d').drawImage(c, 0, 0);
      dims.textContent = `${spec.w} × ${spec.h} mm at ${DPI} DPI = ${pw} × ${ph} px`;
      return c;
    };

    const update = async () => {
      const c = render();
      if (!c) return;
      const blob = await toBlob(c, 'image/jpeg', 0.92);
      const spec = SPECS[specSel.value];
      // 6×4 inch print sheet at 300 dpi
      const sheet = makeCanvas(1800, 1200);
      const sx = sheet.getContext('2d');
      sx.fillStyle = '#ffffff';
      sx.fillRect(0, 0, 1800, 1200);
      const cols = Math.max(1, Math.floor(1760 / (c.width + 20)));
      const rows = Math.max(1, Math.floor(1160 / (c.height + 20)));
      for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
        const x = 20 + k * (c.width + 20), y = 20 + r * (c.height + 20);
        sx.drawImage(c, x, y);
        sx.strokeStyle = '#d0d0d0';
        sx.strokeRect(x + 0.5, y + 0.5, c.width, c.height);
      }
      const sheetBlob = await toBlob(sheet, 'image/jpeg', 0.92);
      const name = `${baseName(state.file.name || 'photo')}-${spec.w}x${spec.h}mm.jpg`;
      outArea.innerHTML = '';
      outArea.append(
        ui.fileCard(name, blob, `${c.width}×${c.height} px · ${Nivra.formatBytes(blob.size)}`),
        ui.fileCard(`${baseName(state.file.name || 'photo')}-print-sheet-4x6.jpg`, sheetBlob, `${cols * rows} photos on a 6×4 inch sheet`)
      );
    };

    [specSel, zoom, offX, offY].forEach((el) => { el.addEventListener('input', () => { render(); debounce(); }); el.addEventListener('change', () => { render(); update(); }); });
    let timer = null;
    const debounce = () => { clearTimeout(timer); timer = setTimeout(update, 250); };

    mount.append(
      ui.fileDrop('image/*', false, async (files) => {
        state.file = files[0];
        state.img = await loadImage(files[0]);
        status.textContent = 'Photo loaded — adjust zoom and position.';
        render();
        update();
      }),
      ui.field('Photo specification', specSel),
      ui.row(ui.field('Zoom', zoom), ui.field('Move horizontally', offX), ui.field('Move vertically', offY)),
      dims, preview, status, outArea
    );
  });
/* ============================ COMPRESS PDF ============================ */
  registerEngine('compressPdf', (mount) => {
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite', text: 'Choose a PDF to compress.' });
    const result = h('div', { class: 'tn-result-area' });
    const dpiSel = ui.select([['1.2', '110 dpi — smallest'], ['1.6', '150 dpi — balanced'], ['2.2', '200 dpi — sharpest']], { value: '1.6' });
    const targetInput = ui.input({ type: 'number', min: 50, step: 10, placeholder: 'optional, e.g. 500 (KB)' });
    let file = null;
    let busy = false;

    const renderDoc = async (pdfjsLib, PDFDocument, src, scale, quality) => {
      const out = await PDFDocument.create();
      for (let i = 1; i <= src.numPages; i++) {
        const page = await src.getPage(i);
        const vp = page.getViewport({ scale });
        const canvas = makeCanvas(Math.max(1, Math.round(vp.width)), Math.max(1, Math.round(vp.height)));
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
        const jpg = await toBlob(canvas, 'image/jpeg', quality);
        const img = await out.embedJpg(new Uint8Array(await jpg.arrayBuffer()));
        const base = page.getViewport({ scale: 1 });
        const p = out.addPage([base.width, base.height]);
        p.drawImage(img, { x: 0, y: 0, width: base.width, height: base.height });
        status.textContent = `Rendering page ${i} of ${src.numPages}…`;
      }
      return out.save();
    };

    const run = async () => {
      if (!file || busy) return;
      busy = true;
      result.innerHTML = '';
      try {
        const lib = await pdfjs();
        const { PDFDocument } = await PDFLib();
        const src = await lib.getDocument({ data: await bytesOf(file) }).promise;
        const baseScale = Number(dpiSel.value);
        const targetKB = Number(targetInput.value) || 0;
        let bytes;
        if (targetKB) {
          const attempts = [[baseScale, 0.65], [baseScale, 0.5], [baseScale * 0.85, 0.5], [baseScale * 0.85, 0.35], [baseScale * 0.7, 0.3]];
          for (const [sc, q] of attempts) {
            bytes = await renderDoc(lib, PDFDocument, src, sc, q);
            if (bytes.length <= targetKB * 1024) break;
          }
        } else {
          bytes = await renderDoc(lib, PDFDocument, src, baseScale, 0.6);
        }
        const blob = new Blob([bytes], { type: 'application/pdf' });
        const saved = Math.max(0, Math.round((1 - blob.size / file.size) * 100));
        result.append(ui.fileCard(`${baseName(file.name)}-compressed.pdf`, blob, `${Nivra.formatBytes(file.size)} → ${Nivra.formatBytes(blob.size)} (${saved}% smaller)`));
        status.textContent = blob.size > file.size
          ? 'This PDF was already well optimised — the rasterised copy is bigger. Try 110 dpi or keep the original.'
          : `Done — ${Nivra.formatBytes(file.size)} → ${Nivra.formatBytes(blob.size)}.`;
      } catch (err) {
        status.textContent = 'Could not compress this PDF: ' + err.message;
      } finally { busy = false; }
    };

    mount.append(
      ui.fileDrop('application/pdf', false, (files) => { file = files[0]; status.textContent = 'File loaded — compressing…'; run(); }),
      ui.row(ui.field('Quality profile', dpiSel), ui.field('Target size (KB, optional)', targetInput)),
      ui.actions(ui.button('Apply settings', run, 'secondary')),
      status, result
    );
  });

  /* ============================ REDACT PDF ============================ */
  registerEngine('redactPdf', (mount) => {
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite', text: 'Choose a PDF, then drag black boxes over anything private.' });
    const result = h('div', { class: 'tn-result-area' });
    const canvas = h('canvas', { style: 'max-width:100%;display:block', 'aria-label': 'PDF page preview' });
    const overlay = h('canvas', { style: 'position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair;touch-action:none', 'aria-hidden': 'true' });
    const wrap = h('div', { style: 'position:relative;display:inline-block;max-width:100%;line-height:0' }, canvas, overlay);
    const nav = h('div', { class: 'tn-actions' });
    const prevBtn = ui.button('← Previous page', () => go(-1), 'secondary');
    const nextBtn = ui.button('Next page →', () => go(1), 'secondary');
    const info = h('span', { class: 'tn-hint' });
    const bars = [];
    let doc = null, pageNum = 1, pageCount = 0, drag = null;
    const boxes = new Map();

    const totalBoxes = () => [...boxes.values()].reduce((n, a) => n + a.length, 0);

    const drawOverlay = () => {
      const ctx = overlay.getContext('2d');
      ctx.clearRect(0, 0, overlay.width, overlay.height);
      ctx.fillStyle = '#000';
      for (const b of boxes.get(pageNum) || []) ctx.fillRect(b.x * overlay.width, b.y * overlay.height, b.w * overlay.width, b.h * overlay.height);
      if (drag) {
        const r = drag;
        ctx.fillStyle = 'rgba(0,0,0,.65)';
        ctx.fillRect(Math.min(r.x0, r.x1) * overlay.width, Math.min(r.y0, r.y1) * overlay.height, Math.abs(r.x1 - r.x0) * overlay.width, Math.abs(r.y1 - r.y0) * overlay.height);
      }
    };

    const renderPage = async (n) => {
      const page = await doc.getPage(n);
      const vp = page.getViewport({ scale: 1.4 });
      canvas.width = Math.round(vp.width); canvas.height = Math.round(vp.height);
      overlay.width = canvas.width; overlay.height = canvas.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      drawOverlay();
      info.textContent = `Page ${pageNum} of ${pageCount} · ${totalBoxes()} box${totalBoxes() === 1 ? '' : 'es'} across the document`;
    };

    const go = async (delta) => {
      if (!doc) return;
      const next = Math.min(pageCount, Math.max(1, pageNum + delta));
      if (next === pageNum) return;
      pageNum = next;
      await renderPage(pageNum);
    };

    const pt = (e) => {
      const r = overlay.getBoundingClientRect();
      return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
    };
    overlay.addEventListener('pointerdown', (e) => { overlay.setPointerCapture(e.pointerId); const p = pt(e); drag = { x0: p.x, y0: p.y, x1: p.x, y1: p.y }; });
    overlay.addEventListener('pointermove', (e) => { if (!drag) return; const p = pt(e); drag.x1 = p.x; drag.y1 = p.y; drawOverlay(); });
    const finish = () => {
      if (!drag) return;
      const x = Math.min(drag.x0, drag.x1), y = Math.min(drag.y0, drag.y1);
      const w = Math.abs(drag.x1 - drag.x0), h = Math.abs(drag.y1 - drag.y0);
      drag = null;
      if (w > 0.008 && h > 0.008) {
        if (!boxes.has(pageNum)) boxes.set(pageNum, []);
        boxes.get(pageNum).push({ x, y, w, h });
      }
      drawOverlay();
      info.textContent = `Page ${pageNum} of ${pageCount} · ${totalBoxes()} box${totalBoxes() === 1 ? '' : 'es'} across the document`;
    };
    overlay.addEventListener('pointerup', finish);
    overlay.addEventListener('pointercancel', finish);
    overlay.addEventListener('pointerleave', () => { if (drag) finish(); });

    const apply = async () => {
      if (!doc) return;
      if (!totalBoxes()) { status.textContent = 'Draw at least one black box first.'; return; }
      status.textContent = 'Flattening every page with the boxes burned in…';
      try {
        const { PDFDocument } = await PDFLib();
        const out = await PDFDocument.create();
        for (let i = 1; i <= pageCount; i++) {
          const page = await doc.getPage(i);
          const vp = page.getViewport({ scale: 1.7 });
          const c = makeCanvas(Math.round(vp.width), Math.round(vp.height));
          const ctx = c.getContext('2d');
          await page.render({ canvasContext: ctx, viewport: vp }).promise;
          ctx.fillStyle = '#000';
          for (const b of boxes.get(i) || []) ctx.fillRect(b.x * c.width, b.y * c.height, b.w * c.width, b.h * c.height);
          const jpg = await toBlob(c, 'image/jpeg', 0.85);
          const img = await out.embedJpg(new Uint8Array(await jpg.arrayBuffer()));
          const base = page.getViewport({ scale: 1 });
          const p = out.addPage([base.width, base.height]);
          p.drawImage(img, { x: 0, y: 0, width: base.width, height: base.height });
          status.textContent = `Redacting page ${i} of ${pageCount}…`;
        }
        const bytes = await out.save();
        const blob = new Blob([bytes], { type: 'application/pdf' });
        result.innerHTML = '';
        result.append(ui.fileCard('redacted.pdf', blob, `${Nivra.formatBytes(blob.size)} · ${totalBoxes()} area${totalBoxes() === 1 ? '' : 's'} permanently removed`));
        status.textContent = 'Redaction applied: pages were rasterised, so the hidden text and metadata no longer exist in the file.';
      } catch (err) {
        status.textContent = 'Could not redact this PDF: ' + err.message;
      }
    };

    nav.append(prevBtn, nextBtn, ui.button('Undo box on this page', () => { const list = boxes.get(pageNum); if (list && list.length) { list.pop(); drawOverlay(); info.textContent = `Page ${pageNum} of ${pageCount} · ${totalBoxes()} box${totalBoxes() === 1 ? '' : 'es'}`; } }, 'secondary'));
    mount.append(
      ui.fileDrop('application/pdf', false, async (files) => {
        try {
          const lib = await pdfjs();
          status.textContent = 'Opening PDF…';
          doc = await lib.getDocument({ data: await new Uint8Array(await files[0].arrayBuffer()) }).promise;
          pageCount = doc.numPages;
          pageNum = 1;
          boxes.clear();
          await renderPage(1);
          status.textContent = 'Drag across a page to mark text for removal. Anything under a box is deleted permanently.';
        } catch (err) { status.textContent = 'Could not open this PDF: ' + err.message; }
      }),
      ui.field('Mark the areas to redact', wrap, 'Draw with the mouse or a finger. Boxes are stored per page.'),
      nav, info,
      ui.actions(ui.button('Apply redaction & download', apply)),
      status, result
    );
  });

  /* ============================ SIGN PDF ============================ */
  registerEngine('signPdf', (mount) => {
    const sig = h('canvas', { width: 600, height:220, role: 'img', 'aria-label': 'Signature pad — draw your signature or type your name below', style: 'width:100%;max-width:440px;background:#fff;border:1px solid rgba(120,120,120,.35);border-radius:8px;touch-action:none;cursor:crosshair' });
    const status = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite', text: 'Draw your signature, then choose the PDF to sign.' });
    const result = h('div', { class: 'tn-result-area' });
    const pageSel = ui.select([['last', 'Last page'], ['first', 'First page'], ['custom', 'Custom page number']]);
    const pageNumInput = ui.input({ type: 'number', min: 1, value: 1, step: 1 });
    const posSel = ui.select([['br', 'Bottom right'], ['bl', 'Bottom left'], ['tr', 'Top right'], ['tl', 'Top left'], ['c', 'Centre']]);
    const widthPct = ui.input({ type: 'number', min: 5, max: 80, value: 28, step: 1 });
    let file = null;
    let hasInk = false;

    const ctx = sig.getContext('2d');
    ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#111';
    let drawing = false;
    const pos = (e) => { const r = sig.getBoundingClientRect(); return { x: (e.clientX - r.left) * (sig.width / r.width), y: (e.clientY - r.top) * (sig.height / r.height) }; };
    sig.addEventListener('pointerdown', (e) => { sig.setPointerCapture(e.pointerId); drawing = true; hasInk = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
    sig.addEventListener('pointermove', (e) => { if (!drawing) return; const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
    const stop = () => { drawing = false; };
    sig.addEventListener('pointerup', stop);
    sig.addEventListener('pointercancel', stop);

    const trimmedSignature = () => {
      const data = ctx.getImageData(0, 0, sig.width, sig.height).data;
      let minX = sig.width, minY = sig.height, maxX = 0, maxY = 0;
      for (let y = 0; y < sig.height; y++) for (let x = 0; x < sig.width; x++) {
        if (data[(y * sig.width + x) * 4 + 3] > 10) {
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
      if (minX > maxX) return null;
      const pad = 8;
      minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
      maxX = Math.min(sig.width - 1, maxX + pad); maxY = Math.min(sig.height - 1, maxY + pad);
      const c = makeCanvas(maxX - minX + 1, maxY - minY + 1);
      c.getContext('2d').drawImage(sig, minX, minY, c.width, c.height, 0, 0, c.width, c.height);
      return c;
    };

    const apply = async () => {
      if (!file) { status.textContent = 'Choose a PDF first.'; return; }
      const trimmed = trimmedSignature();
      if (!trimmed) { status.textContent = 'Draw your signature first.'; return; }
      status.textContent = 'Signing…';
      try {
        const { PDFDocument } = await PDFLib();
        const doc = await PDFDocument.load(await bytesOf(file));
        const pages = doc.getPages();
        const idx = pageSel.value === 'last' ? pages.length - 1 : pageSel.value === 'first' ? 0 : Math.min(pages.length, Math.max(1, Number(pageNumInput.value) || 1)) - 1;
        const page = pages[idx];
        const pngBytes = new Uint8Array(await (await toBlob(trimmed, 'image/png')).arrayBuffer());
        const image = await doc.embedPng(pngBytes);
        const { width: pw, height: ph } = page.getSize();
        const w = pw * Math.min(80, Math.max(5, Number(widthPct.value) || 25)) / 100;
        const h = w * (image.height / image.width);
        const m = Math.max(18, pw * 0.05);
        let x = pw - w - m, y = m;
        if (posSel.value === 'bl') { x = m; y = m; }
        else if (posSel.value === 'tr') { x = pw - w - m; y = ph - h - m; }
        else if (posSel.value === 'tl') { x = m; y = ph - h - m; }
        else if (posSel.value === 'c') { x = (pw - w) / 2; y = (ph - h) / 2; }
        page.drawImage(image, { x, y, width: w, height: h });
        const bytes = await doc.save();
        const blob = new Blob([bytes], { type: 'application/pdf' });
        result.innerHTML = '';
        result.append(ui.fileCard(`${baseName(file.name)}-signed.pdf`, blob, `${Nivra.formatBytes(blob.size)} · signed on page ${idx + 1}`));
        status.textContent = `Signed page ${idx + 1} of ${pages.length}.`;
      } catch (err) {
        status.textContent = 'Could not sign this PDF: ' + err.message;
      }
    };

    const typedName = ui.input({ placeholder: 'Type your name…' });
    const useTyped = () => {
      const name = (typedName.value || '').trim();
      if (!name) return;
      ctx.clearRect(0, 0, sig.width, sig.height);
      ctx.fillStyle = '#111';
      ctx.textBaseline = 'middle';
      let size = 96;
      const font = () => `italic ${size}px "Segoe Script", "Brush Script MT", "Comic Sans MS", cursive`;
      ctx.font = font();
      while (ctx.measureText(name).width > sig.width - 48 && size > 28) { size -= 6; ctx.font = font(); }
      ctx.fillText(name, 24, sig.height / 2);
      hasInk = true;
    };

    mount.append(
      ui.field('Your signature', sig, 'Draw with the mouse, a stylus or a finger — or type your name below. It stays on your device.'),
      ui.row(ui.field('Prefer typing?', typedName), ui.actions(ui.button('Use typed name', useTyped, 'secondary'))),
      ui.actions(ui.button('Clear signature', () => { ctx.clearRect(0, 0, sig.width, sig.height); hasInk = false; }, 'secondary')),
      ui.fileDrop('application/pdf', false, (files) => { file = files[0]; status.textContent = 'PDF loaded — press “Sign PDF”.'; }),
      ui.row(ui.field('Which page', pageSel), ui.field('Page number (custom)', pageNumInput), ui.field('Position', posSel), ui.field('Signature width (%)', widthPct)),
      ui.actions(ui.button('Sign PDF', apply)),
      status, result
    );
  });

  /* ============================ PDF TO WORD ============================ */
  const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const xmlEscape = (s) => String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function pdfTextLines(items) {
    const rows = [];
    for (const it of items) {
      if (!it.str) continue;
      const x = it.transform[4], y = it.transform[5];
      const size = Math.hypot(it.transform[2], it.transform[3]) || Math.abs(it.transform[3]) || 10;
      let row = rows.find((r) => Math.abs(r.y - y) <= Math.max(2, size * 0.4));
      if (!row) { row = { y, parts: [] }; rows.push(row); }
      row.parts.push({ x, s: it.str, w: it.width || 0, size });
    }
    rows.sort((a, b) => b.y - a.y);
    return rows.map((r) => {
      let out = '';
      let prevEnd = null;
      for (const p of r.parts.sort((a, b) => a.x - b.x)) {
        if (prevEnd !== null && p.x - prevEnd > Math.max(1.5, p.size * 0.2) && !/\s$/.test(out) && !/^\s/.test(p.s)) out += ' ';
        out += p.s;
        prevEnd = p.x + p.w;
      }
      return out.replace(/\s+/g, ' ').trim();
    }).filter(Boolean);
  }

  function buildDocx(pages) {
    const body = [];
    let wrote = false;
    for (const lines of pages) {
      if (!lines.length) continue;
      if (wrote) body.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>');
      for (const line of lines) body.push(`<w:p><w:r><w:t xml:space="preserve">${xmlEscape(line)}</w:t></w:r></w:p>`);
      wrote = true;
    }
    const enc = new TextEncoder();
    const file = (name, text) => ({ name, data: enc.encode(text) });
    const docXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
      + '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
      + body.join('')
      + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>'
      + '</w:body></w:document>';
    return Nivra.makeZip([
      file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        + '<Default Extension="xml" ContentType="application/xml"/>'
        + '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
        + '</Types>'),
      file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
        + '</Relationships>'),
      file('word/_rels/document.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>'),
      file('word/document.xml', docXml),
    ]);
  }

  registerEngine('pdfToWord', (mount) => {
    const status = h('p', { class: 'tn-status', text: 'Choose a PDF, then press “Convert to Word”.' });
    const result = h('div', { class: 'tn-result-area' });
    let file = null, busy = false;

    const fail = (text) => { status.textContent = text; status.classList.add('err'); result.innerHTML = ''; };
    const ok = (text) => { status.textContent = text; status.classList.remove('err'); };

    const run = async () => {
      if (busy) return;
      if (!file) { fail('Choose a PDF first.'); return; }
      busy = true;
      result.innerHTML = '';
      status.classList.remove('err');
      try {
        const bytes = await bytesOf(file);
        const head = new TextDecoder('latin1').decode(bytes.subarray(0, 5));
        if (head !== '%PDF-') {
          fail('That file is not a PDF. Choose a .pdf file to convert.');
          return;
        }
        status.textContent = 'Opening PDF…';
        const lib = await pdfjs();
        let doc;
        try {
          doc = await lib.getDocument({ data: bytes }).promise;
        } catch (err) {
          fail(err && err.name === 'PasswordException'
            ? 'This PDF is password-protected. Remove the password and try again.'
            : 'Could not open this PDF: ' + (err && err.message ? err.message : 'the file may be damaged.'));
          return;
        }
        const pages = [];
        for (let i = 1; i <= doc.numPages; i++) {
          status.textContent = `Extracting text from page ${i} of ${doc.numPages}…`;
          const page = await doc.getPage(i);
          const content = await page.getTextContent();
          pages.push(pdfTextLines(content.items));
        }
        if (!pages.some((lines) => lines.length)) {
          fail('This PDF has no selectable text — it looks like a scanned image, so OCR is needed before it can become a Word document.');
          return;
        }
        status.textContent = 'Building the Word document…';
        const zip = buildDocx(pages);
        const blob = new Blob([zip], { type: DOCX_MIME });
        const filled = pages.filter((l) => l.length).length;
        result.append(ui.fileCard(baseName(file.name) + '.docx', blob, `${Nivra.formatBytes(blob.size)} · ${filled} page${filled === 1 ? '' : 's'}`));
        ok(`Converted ${doc.numPages} page${doc.numPages === 1 ? '' : 's'} to Word.`);
      } catch (err) {
        fail('Could not convert this PDF: ' + (err && err.message ? err.message : String(err)));
      } finally {
        busy = false;
      }
    };

    const bar = ui.button('Convert to Word', run);
    mount.append(
      ui.fileDrop('application/pdf,.pdf', false, (files) => {
        file = files[0];
        result.innerHTML = '';
        status.textContent = `“${file.name}” is ready — press “Convert to Word”.`;
        status.classList.remove('err');
      }),
      ui.actions(bar),
      status, result
    );
  });

  /* ============================ PDF TO EXCEL ============================ */
  registerEngine('pdfToExcel', (mount) => {
    const status = h('p', { class: 'tn-status', text: 'Select a PDF file with selectable text.' });
    const result = h('div', { class: 'tn-result-area' });
    let file = null;

    const xmlEsc = (s) => String(s)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const linesOf = (content) => {
      const rows = [];
      for (const item of content.items) {
        const str = (item.str || '').trim();
        if (!str) continue;
        const x = item.transform[4], y = item.transform[5];
        let row = rows.find((r) => Math.abs(r.y - y) <= 2.5);
        if (!row) { row = { y, parts: [] }; rows.push(row); }
        row.parts.push({ x, str });
      }
      return rows
        .sort((a, b) => b.y - a.y)
        .map((r) => r.parts.sort((a, b) => a.x - b.x).map((p) => p.str).join(' ').replace(/\s+/g, ' ').trim())
        .filter(Boolean);
    };

    const sheetXml = (lines) => {
      const rows = lines.map((line, i) =>
        `<row r="${i + 1}"><c r="A${i + 1}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(line.slice(0, 32767))}</t></is></c></row>`
      ).join('');
      return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${rows}</sheetData></worksheet>`;
    };

    const buildXlsx = (pages) => {
      const enc = new TextEncoder();
      const files = [];
      const sheetOverrides = pages.map((_, i) =>
        `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
      ).join('');
      files.push({
        name: '[Content_Types].xml',
        data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheetOverrides}</Types>`)
      });
      files.push({
        name: '_rels/.rels',
        data: enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>')
      });
      const sheets = pages.map((_, i) => `<sheet name="Page ${i + 1}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('');
      files.push({
        name: 'xl/workbook.xml',
        data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets}</sheets></workbook>`)
      });
      const rels = pages.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('');
      files.push({
        name: 'xl/_rels/workbook.xml.rels',
        data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels}</Relationships>`)
      });
      pages.forEach((lines, i) => files.push({ name: `xl/worksheets/sheet${i + 1}.xml`, data: enc.encode(sheetXml(lines)) }));
      return Nivra.makeZip(files);
    };

    const convert = async () => {
      if (!file) { status.textContent = 'Choose a PDF file first.'; status.classList.add('err'); return; }
      status.textContent = 'Opening PDF…';
      status.classList.remove('err');
      result.innerHTML = '';
      try {
        const lib = await pdfjs();
        const doc = await lib.getDocument({ data: await bytesOf(file) }).promise;
        const pages = [];
        let totalLines = 0;
        for (let i = 1; i <= doc.numPages; i++) {
          status.textContent = `Reading page ${i} of ${doc.numPages}…`;
          const page = await doc.getPage(i);
          const lines = linesOf(await page.getTextContent());
          totalLines += lines.length;
          pages.push(lines);
        }
        if (!totalLines) {
          status.textContent = 'This PDF looks scanned — no selectable text was found. Run OCR on it first, then convert again.';
          status.classList.add('err');
          return;
        }
        status.textContent = 'Building spreadsheet…';
        const blob = buildXlsx(pages);
        result.append(ui.fileCard(baseName(file.name) + '.xlsx', blob, `${totalLines} line${totalLines === 1 ? '' : 's'} · ${pages.length} sheet${pages.length === 1 ? '' : 's'} · ${Nivra.formatBytes(blob.size)}`));
        status.textContent = `Converted ${pages.length} page${pages.length === 1 ? '' : 's'} into ${pages.length} sheet${pages.length === 1 ? '' : 's'}.`;
      } catch (err) {
        status.classList.add('err');
        status.textContent = 'Could not convert this PDF: ' + (err && err.message ? err.message : 'unknown error');
      }
    };

    mount.append(
      ui.fileDrop('application/pdf,.pdf', false, (files) => {
        file = files[0];
        status.classList.remove('err');
        result.innerHTML = '';
        status.textContent = `${file.name} is ready — press “Convert to Excel”.`;
      }),
      ui.actions(ui.button('Convert to Excel', convert)),
      status, result
    );
  });

  /* =========================== PROTECT PDF =========================== */
  const PDFEncryptLib = () => {
    if (window.PDFLib && window.PDFLib.PDFDocument && typeof window.PDFLib.PDFDocument.prototype.encrypt === 'function') return Promise.resolve(window.PDFLib);
    return Nivra.loadScript(Nivra.asset('assets/vendor/pdf-lib-encrypt.min.js')).then(() => window.PDFLib);
  };

  registerEngine('protectPdf', (mount) => {
    const status = h('p', { class: 'tn-status' });
    const result = h('div', { class: 'tn-result-area' });
    let file = null;
    const password = ui.input({ type: 'password', autocomplete: 'new-password', spellcheck: 'false' });
    const confirm = ui.input({ type: 'password', autocomplete: 'new-password', spellcheck: 'false' });
    const setStatus = (text, isError) => { status.textContent = text; status.classList.toggle('err', !!isError); };

    const protect = async () => {
      if (!file) { setStatus('Choose a PDF first.', true); return; }
      const pw = password.value;
      if (!pw) { setStatus('Enter a password first — an empty password cannot protect the PDF.', true); return; }
      if (pw !== confirm.value) { setStatus('The two passwords do not match. Type the same password in both fields.', true); return; }
      setStatus('Encrypting your PDF…');
      result.innerHTML = '';
      try {
        const { PDFDocument } = await PDFEncryptLib();
        let doc;
        try {
          doc = await PDFDocument.load(await bytesOf(file));
        } catch (err) {
          const msg = String((err && err.message) || err);
          if (/encrypt/i.test(msg)) throw new Error('This PDF is already password-protected. Open it with its password and save an unlocked copy first.');
          throw err;
        }
        doc.encrypt({
          userPassword: pw,
          ownerPassword: pw,
          permissions: { printing: 'highResolution', modifying: true, copying: true, annotating: true, fillingForms: true, contentAccessibility: true, documentAssembly: true }
        });
        const bytes = await doc.save();
        const blob = new Blob([bytes], { type: 'application/pdf' });
        result.innerHTML = '';
        result.append(ui.fileCard(baseName(file.name) + '-protected.pdf', blob, `${Nivra.formatBytes(blob.size)} · AES-256 encrypted`));
        const pages = doc.getPageCount();
        setStatus(`Protected ${pages} page${pages === 1 ? '' : 's'} with AES-256 encryption.`);
      } catch (err) {
        setStatus('Could not protect this PDF: ' + (err && err.message ? err.message : err), true);
      }
    };

    mount.append(
      ui.fileDrop('application/pdf,.pdf', false, (files) => {
        file = files[0];
        result.innerHTML = '';
        setStatus('PDF loaded — enter a password and press “Protect PDF”.');
      }),
      ui.row(
        ui.field('Password', password, 'Required to open the protected file.'),
        ui.field('Confirm password', confirm, 'Type the same password again.')
      ),
      ui.actions(ui.button('Protect PDF', protect)),
      status, result
    );
  });

  /* ============================== SVG OPTIMIZER ============================== */
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const XMLNS_NS = 'http://www.w3.org/2000/xmlns/';
  const SVG_EDITOR_NS = new Set([
    'http://www.inkscape.org/namespaces/inkscape',
    'http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd',
    'http://www.w3.org/1999/02/22-rdf-syntax-ns#',
    'http://creativecommons.org/ns#',
    'http://purl.org/dc/elements/1.1/',
    'http://purl.org/dc/terms/',
    'http://www.bohemiancoding.com/sketch/ns',
    'http://www.figma.com/figma/ns',
    'http://ns.adobe.com/AdobeIllustrator/10.0/',
    'http://ns.adobe.com/AdobeSVGViewerExtensions/3.0/'
  ]);
  const SVG_EDITOR_XMLNS = /^xmlns:(inkscape|sodipodi|rdf|cc|dc|dcterms|sketch|figma|i|a|serif|vectornator|graph)$/i;
  const SVG_TEXT_TAGS = new Set(['text', 'tspan', 'textpath', 'style', 'script', 'title', 'desc', 'foreignobject']);
  const SVG_DEF_TAGS = new Set(['defs', 'symbol', 'marker', 'pattern', 'clippath', 'mask', 'lineargradient', 'radialgradient', 'filter']);
  const SVG_WS_ATTRS = new Set([
    'd', 'points', 'viewbox', 'transform', 'gradienttransform', 'patterntransform', 'stroke-dasharray', 'stddeviation',
    'values', 'keytimes', 'keysplines', 'x', 'y', 'dx', 'dy', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry',
    'x1', 'y1', 'x2', 'y2', 'fx', 'fy', 'offset', 'opacity', 'fill-opacity', 'stroke-opacity', 'stroke-width',
    'stroke-miterlimit', 'stroke-dashoffset', 'font-size', 'letter-spacing', 'word-spacing', 'spreadmethod'
  ]);

  function optimizeSvg(source, mode = 'compact') {
    const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
    const parseErr = doc.getElementsByTagName('parsererror')[0];
    if (parseErr) throw new Error((parseErr.textContent || 'Invalid XML').replace(/\s+/g, ' ').trim());
    const root = doc.documentElement;
    if (!root || (root.localName || '').toLowerCase() !== 'svg') throw new Error('Not an SVG document — the root element is <' + (root ? root.nodeName : '?') + '>.');
    if (doc.doctype) doc.removeChild(doc.doctype);

    const localOf = (el) => (el.localName || el.nodeName).toLowerCase();
    const collapse = (s) => s.replace(/\s+/g, ' ').trim();

    const clean = (node) => {
      for (let child = node.firstChild; child;) {
        const next = child.nextSibling;
        if (child.nodeType === 8 || child.nodeType === 7) node.removeChild(child);
        else if (child.nodeType === 1) {
          if (localOf(child) === 'metadata' || SVG_EDITOR_NS.has(child.namespaceURI)) node.removeChild(child);
          else clean(child);
        }
        child = next;
      }
    };
    clean(root);

    const stripEditorAttrs = (el) => {
      for (const attr of Array.from(el.attributes)) {
        if (attr.namespaceURI === XMLNS_NS && SVG_EDITOR_XMLNS.test(attr.name)) el.removeAttributeNode(attr);
        else if (attr.namespaceURI && SVG_EDITOR_NS.has(attr.namespaceURI)) el.removeAttributeNode(attr);
      }
      for (const child of Array.from(el.children)) stripEditorAttrs(child);
    };
    stripEditorAttrs(root);

    const normalizeAttrs = (el) => {
      for (const attr of Array.from(el.attributes)) {
        if (attr.namespaceURI === XMLNS_NS) continue;
        const name = attr.name.toLowerCase();
        if (name === 'style') attr.value = attr.value.replace(/\s+/g, ' ').replace(/\s*([:;,])\s*/g, '$1').replace(/;+$/, '').trim();
        else if (SVG_WS_ATTRS.has(name)) attr.value = collapse(attr.value);
      }
      for (const child of Array.from(el.children)) normalizeAttrs(child);
    };
    normalizeAttrs(root);

    const hasStyleEl = !!root.getElementsByTagName('style').length;
    const insideDefs = (el) => {
      for (let p = el.parentElement; p; p = p.parentElement) if (SVG_DEF_TAGS.has(localOf(p))) return true;
      return false;
    };
    const ancestorHas = (el, name) => {
      for (let p = el.parentElement; p; p = p.parentElement) if (p.hasAttribute(name)) return true;
      return false;
    };
    const stripDefaults = (el) => {
      if (el !== root && !hasStyleEl && !el.getAttribute('id') && !insideDefs(el)) {
        const style = (el.getAttribute('style') || '').toLowerCase();
        if (el.hasAttribute('fill') && /^(black|#000|#000000)$/i.test(el.getAttribute('fill').trim()) && !style.includes('fill') && !ancestorHas(el, 'fill')) el.removeAttribute('fill');
        if (el.hasAttribute('stroke') && el.getAttribute('stroke').trim().toLowerCase() === 'none' && !style.includes('stroke') && !ancestorHas(el, 'stroke')) el.removeAttribute('stroke');
      }
      for (const child of Array.from(el.children)) stripDefaults(child);
    };
    stripDefaults(root);

    const tidy = (el, inText) => {
      const texty = inText || SVG_TEXT_TAGS.has(localOf(el));
      for (let child = el.firstChild; child;) {
        const next = child.nextSibling;
        if (child.nodeType === 3) {
          if (!texty) {
            if (!child.nodeValue.trim()) el.removeChild(child);
            else child.nodeValue = collapse(child.nodeValue);
          }
        } else if (child.nodeType === 1) tidy(child, texty);
        child = next;
      }
    };
    tidy(root, false);

    const pruneEmpty = (el) => {
      for (const child of Array.from(el.children)) pruneEmpty(child);
      if (el !== root && !el.childNodes.length && !el.getAttribute('id')) {
        const ln = localOf(el);
        if (ln === 'g' || ln === 'defs') el.parentNode.removeChild(el);
      }
    };
    pruneEmpty(root);

    const nsDecls = new Map();
    const collectNs = (el) => {
      const ti = el.tagName.indexOf(':');
      if (ti > 0) nsDecls.set(el.tagName.slice(0, ti), el.namespaceURI);
      for (const attr of el.attributes) {
        if (attr.namespaceURI === XMLNS_NS || !attr.namespaceURI) continue;
        const ai = attr.name.indexOf(':');
        if (ai > 0 && attr.name.slice(0, ai) !== 'xml') nsDecls.set(attr.name.slice(0, ai), attr.namespaceURI);
      }
      for (const child of Array.from(el.children)) collectNs(child);
    };
    collectNs(root);
    let rootDecls = root.tagName.includes(':') ? '' : ' xmlns="' + (root.namespaceURI || SVG_NS) + '"';
    for (const [prefix, uri] of nsDecls) rootDecls += ' xmlns:' + prefix + '="' + uri + '"';

    const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;').replace(/\t/g, '&#9;').replace(/\n/g, '&#10;').replace(/\r/g, '&#13;');
    const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const attrsOf = (el) => {
      let out = '';
      for (const attr of el.attributes) {
        if (attr.namespaceURI === XMLNS_NS) continue;
        out += ' ' + attr.name + '="' + escAttr(attr.value) + '"';
      }
      return out;
    };
    const pretty = mode === 'pretty';
    const serialize = (node, depth) => {
      if (node.nodeType === 3) return escText(node.nodeValue);
      if (node.nodeType !== 1) return '';
      const tag = node.tagName;
      const open = '<' + tag + (depth === 0 ? rootDecls : '') + attrsOf(node);
      const kids = Array.from(node.childNodes);
      if (!kids.length) return open + '/>';
      const texty = SVG_TEXT_TAGS.has(localOf(node)) || kids.some((k) => k.nodeType === 3 && k.nodeValue.trim());
      if (!pretty || texty) return open + '>' + kids.map((k) => serialize(k, depth + 1)).join('') + '</' + tag + '>';
      const pad = '\n' + '  '.repeat(depth + 1);
      return open + '>' + kids.map((k) => pad + serialize(k, depth + 1)).join('') + '\n' + '  '.repeat(depth) + '</' + tag + '>';
    };
    return serialize(root, 0);
  }
  Nivra.svgOptimize = optimizeSvg;

  registerEngine('svgOptimize', (mount) => {
    const input = ui.textarea({ placeholder: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">\n  <rect width="24" height="24"/>\n</svg>', rows: 9 });
    const mode = ui.select([['compact', 'Compact (minified)'], ['pretty', 'Pretty (indented)']]);
    const status = h('span', { class: 'tn-badge', text: 'Waiting for SVG…', role: 'status', 'aria-live': 'polite' });
    const out = ui.resultText('Optimized SVG', 'optimized.svg', { rows: 9, mime: 'image/svg+xml' });
    const encoder = new TextEncoder();
    const run = () => {
      const src = input.value;
      if (!src.trim()) { status.textContent = 'Waiting for SVG…'; status.className = 'tn-badge'; out.set(''); return; }
      let result;
      try { result = optimizeSvg(src, mode.value); }
      catch (err) {
        status.textContent = 'Invalid SVG: ' + err.message;
        status.className = 'tn-badge err';
        out.set('');
        return;
      }
      out.set(result);
      const before = encoder.encode(src).length;
      const after = encoder.encode(result).length;
      const saved = before ? Math.round((1 - after / before) * 100) : 0;
      status.textContent = `Valid SVG · ${Nivra.formatBytes(before)} → ${Nivra.formatBytes(after)} (${saved > 0 ? saved + '% smaller' : 'no smaller'})`;
      status.className = 'tn-badge ok';
    };
    const fileDrop = ui.fileDrop('image/svg+xml,.svg', false, async (files) => {
      const file = files[0];
      if (!file) return;
      input.value = await Nivra.readFile(file, 'text');
      run();
    });
    input.addEventListener('input', run);
    mode.addEventListener('change', run);
    mount.append(
      ui.field('SVG code', input),
      ui.row(ui.field('Output mode', mode), h('div', { class: 'tn-field' }, h('span', { class: 'tn-field-label', text: 'Or open an .svg file' }), fileDrop)),
      out.node,
      ui.actions(status, ui.button('Optimize SVG', run, 'secondary')),
    );
  });
})();
