#!/usr/bin/env node
// ToolkitSmith performance harness.
// Usage: node tests/perf/measure.mjs [--url <origin>] [--root <dir>] [--out <file>]
//        [--label <name>] [--channel <name>] [--only <substr>]
// Measures LCP, CLS, JS bytes/requests, total transfer, load timings and
// render-blocking scripts for the home page, three category pages and ten
// popular tools, plus the scripted response time of each tool.
import { mkdtemp, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { createStaticServer } from '../lib/server.mjs';

const perfDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(perfDir, '..', '..');

const PAGE_PATHS = [
  { kind: 'home', path: '/' },
  { kind: 'category', path: '/categories/pdf-tools/' },
  { kind: 'category', path: '/categories/image-tools/' },
  { kind: 'category', path: '/categories/text-tools/' },
  { kind: 'tool', slug: 'merge-pdf', path: '/tools/merge-pdf/' },
  { kind: 'tool', slug: 'compress-image', path: '/tools/compress-image/' },
  { kind: 'tool', slug: 'word-counter', path: '/tools/word-counter/' },
  { kind: 'tool', slug: 'qr-code-generator', path: '/tools/qr-code-generator/' },
  { kind: 'tool', slug: 'password-generator', path: '/tools/password-generator/' },
  { kind: 'tool', slug: 'json-formatter', path: '/tools/json-formatter/' },
  { kind: 'tool', slug: 'uppercase-converter', path: '/tools/uppercase-converter/' },
  { kind: 'tool', slug: 'kg-to-lbs', path: '/tools/kg-to-lbs/' },
  { kind: 'tool', slug: 'base64-encoder', path: '/tools/base64-encoder/' },
  { kind: 'tool', slug: 'convert-image', path: '/tools/convert-image/' },
];

function parseArgs(argv) {
  const opts = {
    url: '',
    root: repoRoot,
    out: '',
    label: '',
    channel: '',
    only: '',
    runs: 1,
  };
  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i];
    let inline;
    if (arg.startsWith('--') && arg.includes('=')) {
      inline = arg.slice(arg.indexOf('=') + 1);
      arg = arg.slice(0, arg.indexOf('='));
    }
    const value = () => {
      if (inline !== undefined) return inline;
      const v = argv[++i];
      if (v === undefined || v.startsWith('--')) fail(`Missing value for ${arg}`);
      return v;
    };
    switch (arg) {
      case '--url': opts.url = value().replace(/\/$/, ''); break;
      case '--root': opts.root = path.resolve(value()); break;
      case '--out': opts.out = value(); break;
      case '--label': opts.label = value(); break;
      case '--channel': opts.channel = value(); break;
      case '--only': opts.only = value(); break;
      case '--runs': opts.runs = Math.max(1, parseInt(value(), 10) || 1); break;
      case '--help': case '-h':
        console.log('Usage: node tests/perf/measure.mjs [--url <origin>] [--root <dir>] [--out <file>] [--label <name>] [--channel <name>] [--only <substr>] [--runs <n>]');
        process.exit(0);
        break;
      default: fail(`Unknown argument: ${argv[i]}`);
    }
  }
  return opts;
}

function fail(msg) {
  console.error(`Error: ${msg}`);
  process.exit(2);
}

/* ------------------------------- fixtures ---------------------------------- */

const FIX = {};

function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) {
    c ^= b;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

function makePng(w, h) {
  const stride = w * 4 + 1;
  const raw = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    raw[y * stride] = 0;
    for (let x = 0; x < w; x++) {
      const o = y * stride + 1 + x * 4;
      raw[o] = (x * 5) & 255;
      raw[o + 1] = (y * 7) & 255;
      raw[o + 2] = 128;
      raw[o + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw)),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function buildPdf(text) {
  const stream = `BT /F1 24 Tf 72 720 Td (${text}) Tj ET`;
  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];
  let out = '%PDF-1.4\n';
  const offsets = [];
  for (let i = 0; i < objs.length; i++) {
    offsets.push(Buffer.byteLength(out, 'latin1'));
    out += `${i + 1} 0 obj\n${objs[i]}\nendobj\n`;
  }
  const xref = Buffer.byteLength(out, 'latin1');
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsets) out += String(o).padStart(10, '0') + ' 00000 n \n';
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}

async function createFixtures() {
  const dir = await mkdtemp(path.join(tmpdir(), 'toolkitsmith-perf-'));
  const save = async (name, buf) => {
    const p = path.join(dir, name);
    await writeFile(p, buf);
    return p;
  };
  FIX.pdfA = await save('perf-a.pdf', buildPdf('Perf page A'));
  FIX.pdfB = await save('perf-b.pdf', buildPdf('Perf page B'));
  FIX.png = await save('perf-64x48.png', makePng(64, 48));
}

/* -------------------------- in-page instrumentation ------------------------- */

function initScript() {
  const perf = { lcp: 0, lcpElement: null, lcpSize: 0, cls: 0, mountAt: null };
  window.__perf = perf;
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        perf.lcp = e.startTime;
        perf.lcpSize = e.size || 0;
        const el = e.element;
        if (el) {
          const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).join('.') : '';
          perf.lcpElement = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + cls;
        }
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  } catch { /* unsupported */ }
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) if (!e.hadRecentInput) perf.cls += e.value;
    }).observe({ type: 'layout-shift', buffered: true });
  } catch { /* unsupported */ }

  const watchMount = () => {
    const mount = document.getElementById('tool-mount');
    if (!mount) return;
    if (mount.children.length) { perf.mountAt = performance.now(); return; }
    const mo = new MutationObserver(() => {
      if (mount.children.length) {
        perf.mountAt = performance.now();
        mo.disconnect();
      }
    });
    mo.observe(mount, { childList: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchMount, { once: true });
  else watchMount();
}

function collectMetrics() {
  const p = window.__perf || {};
  const nav = performance.getEntriesByType('navigation')[0] || {};
  const res = performance.getEntriesByType('resource');
  const bytes = (r) => r.transferSize || r.encodedBodySize || r.decodedBodySize || 0;
  const isJs = (r) => r.initiatorType === 'script' || /\.js(\?|#|$)/.test(r.name);
  const js = res.filter(isJs);
  let total = bytes(nav);
  for (const r of res) total += bytes(r);
  const round = (n, d = 0) => {
    const f = 10 ** d;
    return Math.round((n || 0) * f) / f;
  };
  return {
    lcp_ms: round(p.lcp),
    lcp_element: p.lcpElement || null,
    lcp_size: p.lcpSize || 0,
    cls: round(p.cls, 4),
    js_bytes: js.reduce((s, r) => s + (r.encodedBodySize || r.decodedBodySize || 0), 0),
    js_transfer_bytes: js.reduce((s, r) => s + bytes(r), 0),
    js_requests: js.length,
    total_transfer_bytes: total,
    requests: res.length + 1,
    ttfb_ms: round(nav.responseStart),
    dom_content_loaded_ms: round(nav.domContentLoadedEventEnd),
    load_ms: round(nav.loadEventEnd),
    mount_ms: p.mountAt == null ? null : round(p.mountAt),
  };
}

function installWatcher({ conditionSrc, arg, events, timeout }) {
  if (window.__perfWatch && window.__perfWatch.cancel) {
    try { window.__perfWatch.cancel(); } catch { /* already settled */ }
  }
  const cond = new Function('arg', `return (${conditionSrc})(arg)`);
  const watch = {};
  window.__perfWatch = watch;
  watch.promise = new Promise((resolve, reject) => {
    let t0 = null;
    let done = false;
    let rafId = 0;
    const cleanup = () => {
      for (const ev of events) {
        document.removeEventListener(ev, onStart, true);
        document.removeEventListener(ev, onAfter, false);
      }
      mo.disconnect();
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
    const finish = () => {
      if (done || t0 === null) return;
      let ok = false;
      try { ok = Boolean(cond(arg)); } catch { ok = false; }
      if (!ok) return;
      done = true;
      cleanup();
      resolve({ ms: Math.max(0, performance.now() - t0) });
    };
    const onStart = () => { if (t0 === null) t0 = performance.now(); };
    const onAfter = () => { if (t0 !== null) queueMicrotask(finish); };
    for (const ev of events) {
      document.addEventListener(ev, onStart, true);
      document.addEventListener(ev, onAfter, false);
    }
    const mo = new MutationObserver(finish);
    mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true });
    const loop = () => { finish(); if (!done) rafId = requestAnimationFrame(loop); };
    rafId = requestAnimationFrame(loop);
    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      cleanup();
      reject(new Error('timeout waiting for result'));
    }, timeout || 30000);
    watch.cancel = () => {
      if (done) return;
      done = true;
      cleanup();
      reject(new Error('cancelled'));
    };
  });
  watch.promise.catch(() => {});
}

const MOUNT = '#tool-mount';
const IN_TEXT = `${MOUNT} textarea.tn-input:not(.tn-output)`;
const OUT_TEXT = `${MOUNT} textarea.tn-output`;
const RESULT_MAIN = `${MOUNT} .tn-result-box .tn-result-main`;

function fieldInput(label) {
  const esc = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = `.tn-field:has(.tn-field-label:text-is("${label}"))`;
  return `${MOUNT} ${match} input, ${MOUNT} ${match} textarea, ${MOUNT} ${match} select`;
}

async function runTimed(page, { events, condition, arg = null, timeout = 30000 }, trigger) {
  await page.evaluate(installWatcher, { conditionSrc: condition.toString(), arg, events, timeout });
  await trigger();
  const res = await page.evaluate(() => window.__perfWatch.promise);
  return Math.round(res.ms);
}

/* --------------------------- tool interactions ------------------------------ */

const TOOL_RUNNERS = {
  'word-counter': async (page) => {
    const text = 'The quick brown fox jumps over the lazy dog. Hello world.';
    return runTimed(page, {
      events: ['input', 'change'],
      arg: String(text.trim().split(/\s+/).length),
      condition: (expected) => {
        const card = [...document.querySelectorAll('#tool-mount .tn-stat')]
          .find((s) => (s.querySelector('span')?.textContent || '').trim() === 'Words');
        return !!card && (card.querySelector('strong')?.textContent || '').trim() === expected;
      },
    }, () => page.locator(IN_TEXT).first().fill(text));
  },

  'uppercase-converter': async (page) => {
    await page.locator(IN_TEXT).first().fill('Hello World 123');
    return runTimed(page, {
      events: ['click'],
      arg: 'HELLO WORLD 123',
      condition: (expected) => document.querySelector('#tool-mount textarea.tn-output')?.value === expected,
    }, () => page.locator(`${MOUNT} button:has-text("Transform")`).first().click());
  },

  'json-formatter': async (page) => {
    const input = '{"b":1,"a":[1,2,{"c":true}]}';
    const expected = JSON.stringify(JSON.parse(input), null, 2);
    return runTimed(page, {
      events: ['input', 'change'],
      arg: expected,
      condition: (exp) => document.querySelector('#tool-mount textarea.tn-output')?.value === exp,
    }, () => page.locator(IN_TEXT).first().fill(input));
  },

  'base64-encoder': async (page) => {
    return runTimed(page, {
      events: ['input', 'change'],
      arg: 'SGVsbG8sIFdvcmxkIQ==',
      condition: (exp) => document.querySelector('#tool-mount textarea.tn-output')?.value === exp,
    }, () => page.locator(IN_TEXT).first().fill('Hello, World!'));
  },

  'kg-to-lbs': async (page) => {
    return runTimed(page, {
      events: ['input', 'change'],
      arg: '4.40924884 Pound',
      condition: (exp) => (document.querySelector('#tool-mount .tn-result-box .tn-result-main')?.textContent || '').trim() === exp,
    }, () => page.locator(fieldInput('Kilogram → Pound')).first().fill('2'));
  },

  'password-generator': async (page) => {
    const before = await page.locator(OUT_TEXT).first().inputValue();
    return runTimed(page, {
      events: ['click'],
      arg: before,
      condition: (prev) => {
        const v = document.querySelector('#tool-mount textarea.tn-output')?.value || '';
        return v.length > 0 && v !== prev;
      },
    }, () => page.locator(`${MOUNT} button:has-text("Generate new password")`).first().click());
  },

  'qr-code-generator': async (page) => {
    const before = await page.evaluate(() => document.querySelector('#tool-mount canvas')?.toDataURL() || '');
    return runTimed(page, {
      events: ['input', 'change'],
      arg: before,
      timeout: 15000,
      condition: (prev) => {
        const c = document.querySelector('#tool-mount canvas');
        return !!c && c.toDataURL() !== prev;
      },
    }, () => page.locator(fieldInput('Text or URL')).first().fill('https://toolkitsmith.com/perf-check'));
  },

  'merge-pdf': async (page) => {
    await page.locator(`${MOUNT} input[type=file]`).first().setInputFiles([FIX.pdfA, FIX.pdfB]);
    await page.locator(`${MOUNT} button:has-text("Process file")`).first().waitFor({ timeout: 15000 });
    return runTimed(page, {
      events: ['click'],
      timeout: 30000,
      condition: () => {
        const status = document.querySelector('#tool-mount .tn-status')?.textContent || '';
        const card = [...document.querySelectorAll('#tool-mount .tn-file-card strong')]
          .some((s) => (s.textContent || '').includes('merged.pdf'));
        return card || /Merged \d+ files/i.test(status);
      },
    }, () => page.locator(`${MOUNT} button:has-text("Process file")`).first().click());
  },

  'compress-image': async (page) => {
    return runTimed(page, {
      events: ['change', 'input'],
      timeout: 30000,
      condition: () => document.querySelectorAll('#tool-mount .tn-file-card').length > 0,
    }, () => page.locator(`${MOUNT} input[type=file]`).first().setInputFiles(FIX.png));
  },

  'convert-image': async (page) => {
    return runTimed(page, {
      events: ['change', 'input'],
      timeout: 30000,
      condition: () => document.querySelectorAll('#tool-mount .tn-file-card').length > 0,
    }, () => page.locator(`${MOUNT} input[type=file]`).first().setInputFiles(FIX.png));
  },
};

/* --------------------------------- measuring -------------------------------- */

function countRenderBlockingScripts(html) {
  const tags = html.match(/<script\b[^>]*>/gi) || [];
  return tags.filter((tag) => {
    if (!/\bsrc\s*=/i.test(tag)) return false;
    if (/\b(defer|async)\b/i.test(tag)) return false;
    if (/type\s*=\s*["']?module/i.test(tag)) return false;
    return true;
  }).length;
}

async function measurePage(browser, { kind, path: pagePath, slug }, baseUrl, localServer) {
  const url = localServer ? localServer.url(pagePath) : baseUrl + pagePath;
  const row = { kind, path: pagePath, ...(slug ? { slug } : {}), url };

  const html = await fetch(url).then((r) => r.text()).catch(() => '');
  row.render_blocking_scripts = html ? countRenderBlockingScripts(html) : null;

  const context = await browser.newContext({
    viewport: { width: 1366, height: 900 },
    locale: 'en-US',
    acceptDownloads: true,
    bypassCSP: false,
  });
  await context.addInitScript(initScript);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => { if (errors.length < 5) errors.push(String(e.message || e)); });

  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);

    if (kind === 'tool') {
      await page.waitForFunction(() => {
        const m = document.getElementById('tool-mount');
        return !!m && m.children.length > 0;
      }, null, { timeout: 10000 }).catch(() => {});
    }

    Object.assign(row, await page.evaluate(collectMetrics));

    if (kind === 'tool') {
      const runner = TOOL_RUNNERS[slug];
      if (!runner) {
        row.metric = 'interactive_ms';
        row.interactive_ms = row.mount_ms;
        row.note = 'no scripted interaction defined';
      } else {
        try {
          row.result_ms = await runner(page);
          row.metric = 'result_ms';
        } catch (err) {
          row.metric = 'interactive_ms';
          row.interactive_ms = row.mount_ms;
          row.interaction_error = String(err.message || err).split('\n')[0].slice(0, 200);
        }
      }
    }
    if (errors.length) row.page_errors = errors;
  } finally {
    await context.close().catch(() => {});
  }
  return row;
}

/* ---------------------------------- output ---------------------------------- */

const kB = (n) => (n == null ? '-' : (n / 1024).toFixed(1));

function printTable(result) {
  const all = [...result.pages];
  const cols = [
    ['page', (r) => r.kind === 'tool' ? r.slug : r.path === '/' ? '/' : r.path.replace('/categories/', '').replace(/\/$/, '')],
    ['LCP ms', (r) => r.lcp_ms ?? '-'],
    ['CLS', (r) => r.cls ?? '-'],
    ['JS kB', (r) => kB(r.js_bytes)],
    ['JS req', (r) => r.js_requests ?? '-'],
    ['total kB', (r) => kB(r.total_transfer_bytes)],
    ['DCL ms', (r) => r.dom_content_loaded_ms ?? '-'],
    ['load ms', (r) => r.load_ms ?? '-'],
    ['block', (r) => r.render_blocking_scripts ?? '-'],
    ['mount ms', (r) => r.mount_ms ?? '-'],
    ['result ms', (r) => (r.metric === 'result_ms' ? r.result_ms : r.metric === 'interactive_ms' ? `int ${r.interactive_ms ?? '-'}` : '-')],
  ];
  const cells = [cols.map(([h]) => h), ...all.map((r) => cols.map(([, f]) => String(f(r))))];
  const widths = cols.map((_, i) => Math.max(...cells.map((row) => row[i].length)));
  const line = (row) => row.map((c, i) => c.padEnd(widths[i])).join('  ');
  console.log(`\nToolkitSmith perf — ${result.label || 'run'} — ${result.target} (${result.mode}) — ${result.browser} — ${result.viewport}\n`);
  console.log(line(cells[0]));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  for (const row of cells.slice(1)) console.log(line(row));
  console.log('');
}

/* ----------------------------------- main ----------------------------------- */

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.url && !(await import('node:fs/promises')).stat(opts.root).then((s) => s.isDirectory()).catch(() => false)) {
    fail(`Root directory not found: ${opts.root}`);
  }

  const { chromium } = await import('playwright');
  const channels = [];
  if (opts.channel) channels.push(opts.channel === 'chromium' ? undefined : opts.channel);
  else if (process.env.E2E_CHANNEL) channels.push(process.env.E2E_CHANNEL === 'chromium' ? undefined : process.env.E2E_CHANNEL);
  else if (process.platform === 'win32') channels.push('msedge');
  channels.push('chromium', undefined);
  let browser;
  let browserName = '';
  for (const ch of [...new Set(channels)]) {
    try {
      browser = await chromium.launch({ headless: true, ...(ch && ch !== 'chromium' ? { channel: ch } : {}) });
      browserName = `${ch || 'chromium'} ${browser.version()}`;
      break;
    } catch { /* try the next channel */ }
  }
  if (!browser) fail('Could not launch a browser. Run "npx playwright install chromium" or use --channel msedge.');

  await createFixtures();
  let localServer = null;
  if (!opts.url) localServer = await createStaticServer(opts.root);

  const pages = opts.only ? PAGE_PATHS.filter((p) => (p.slug || p.path).includes(opts.only)) : PAGE_PATHS;
  const startedAt = new Date().toISOString();
  const result = {
    label: opts.label || '',
    target: opts.url || `local:${opts.root}`,
    mode: opts.url ? 'remote' : 'local',
    startedAt,
    browser: browserName,
    viewport: '1366x900',
    pages: [],
  };

  const NUMERIC = ['lcp_ms', 'cls', 'js_bytes', 'js_transfer_bytes', 'js_requests', 'total_transfer_bytes', 'requests',
    'ttfb_ms', 'dom_content_loaded_ms', 'load_ms', 'mount_ms', 'render_blocking_scripts', 'result_ms', 'interactive_ms'];
  const median = (nums) => {
    const a = [...nums].sort((x, y) => x - y);
    if (!a.length) return null;
    const m = Math.floor(a.length / 2);
    return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  };
  const writeOut = async () => {
    if (!opts.out) return;
    await mkdir(path.dirname(path.resolve(opts.out)), { recursive: true });
    await writeFile(path.resolve(opts.out), JSON.stringify(result, null, 2) + '\n');
  };

  for (const spec of pages) {
    const runs = [];
    for (let i = 0; i < opts.runs; i++) {
      const row = await measurePage(browser, spec, opts.url || '', localServer);
      runs.push(row);
      process.stderr.write(`measured ${row.kind}/${row.slug || row.path}${opts.runs > 1 ? ` (${i + 1}/${opts.runs})` : ''}\n`);
    }
    const row = { ...runs[0], runs: opts.runs };
    if (runs.length > 1) {
      for (const key of NUMERIC) {
        const vals = runs.map((r) => r[key]).filter((v) => typeof v === 'number');
        if (!vals.length) continue;
        const m = median(vals);
        row[key] = key === 'cls' ? Math.round(m * 10000) / 10000 : Math.round(m);
      }
      row.raw = runs.map((r) => ({ lcp_ms: r.lcp_ms, cls: r.cls, result_ms: r.result_ms ?? r.interactive_ms ?? null }));
    }
    result.pages.push(row);
    await writeOut();
  }

  await browser.close().catch(() => {});
  if (localServer) await localServer.close();

  printTable(result);
  if (opts.out) {
    await writeOut();
    console.log(`Wrote ${path.resolve(opts.out)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
