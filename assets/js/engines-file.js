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
    const status = h('p', { class: 'tn-status' });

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
    const status = h('p', { class: 'tn-status' });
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
    const status = h('p', { class: 'tn-status', text: 'Drop an image to extract its colour palette.' });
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
})();
