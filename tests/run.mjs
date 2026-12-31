#!/usr/bin/env node
// ToolkitSmith E2E test runner.
// Usage: node tests/run.mjs [--spec specs/<file>.mjs]... [--grep <substr>]
//        [--concurrency <n>] [--timeout <ms>] [--list] [--json <path>]
import { readdir, readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createStaticServer } from './lib/server.mjs';
import { waitIdle } from './lib/helpers.mjs';

const testsDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(testsDir, '..');

const STATUS_LABEL = { pass: 'PASS', fail: 'FAIL', missing: 'MISSING' };
const ERROR_LIMIT = 400;

function parseArgs(argv) {
  const opts = {
    specs: [],
    grep: '',
    concurrency: 4,
    timeout: 25000,
    list: false,
    json: 'tests/report.json',
  };
  const takeValue = (i, flag) => {
    const v = argv[i + 1];
    if (v === undefined || v.startsWith('--')) fail(`Missing value for ${flag}`);
    return v;
  };
  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i];
    let inline;
    if (arg.startsWith('--') && arg.includes('=')) {
      inline = arg.slice(arg.indexOf('=') + 1);
      arg = arg.slice(0, arg.indexOf('='));
    }
    const value = (flag) => (inline !== undefined ? inline : takeValue(i++, flag));
    switch (arg) {
      case '--spec': opts.specs.push(value('--spec')); break;
      case '--grep': opts.grep = value('--grep'); break;
      case '--concurrency': opts.concurrency = Math.max(1, parseInt(value('--concurrency'), 10) || 1); break;
      case '--timeout': opts.timeout = Math.max(1000, parseInt(value('--timeout'), 10) || 25000); break;
      case '--json': opts.json = value('--json'); break;
      case '--list': opts.list = true; break;
      case '--help': case '-h': opts.help = true; break;
      default: fail(`Unknown argument: ${argv[i]}`);
    }
  }
  return opts;
}

function fail(msg) {
  console.error(`Error: ${msg}`);
  process.exit(2);
}

async function existingFile(candidates) {
  for (const c of candidates) {
    try {
      const s = await stat(c);
      if (s.isFile()) return c;
    } catch { /* try next */ }
  }
  return null;
}

async function loadCatalog() {
  const file = path.join(testsDir, 'tools.json');
  let raw;
  try {
    raw = await readFile(file, 'utf8');
  } catch {
    fail(`Missing tests/tools.json. Generate it with: node tests/gen-tools.mjs`);
  }
  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    fail(`tests/tools.json is not valid JSON: ${err.message}`);
  }
  const tools = Array.isArray(data) ? data : data.tools;
  if (!Array.isArray(tools) || !tools.length) fail('tests/tools.json has no tools');
  return tools;
}

async function resolveSpecPaths(opts) {
  if (opts.specs.length) {
    const out = [];
    for (const spec of opts.specs) {
      const found = await existingFile([
        path.resolve(process.cwd(), spec),
        path.resolve(testsDir, spec),
      ]);
      if (!found) fail(`Spec file not found: ${spec}`);
      out.push(found);
    }
    return out;
  }
  const specsDir = path.join(testsDir, 'specs');
  let names;
  try {
    names = await readdir(specsDir);
  } catch {
    fail(`No spec directory at ${specsDir}`);
  }
  const files = names.filter((n) => n.endsWith('.mjs')).sort().map((n) => path.join(specsDir, n));
  if (!files.length) fail(`No spec files found in ${specsDir}`);
  return files;
}

async function loadSpecs(specPaths, catalogSlugs) {
  const handlers = new Map();
  const owner = new Map();
  for (const specPath of specPaths) {
    let mod;
    try {
      mod = await import(pathToFileURL(specPath).href);
    } catch (err) {
      fail(`Failed to import spec ${path.relative(repoRoot, specPath)}: ${err.message}`);
    }
    let exported = mod.default;
    if (typeof exported === 'function') {
      try {
        exported = await exported();
      } catch (err) {
        fail(`Spec ${path.relative(repoRoot, specPath)} factory threw: ${err.message}`);
      }
    }
    if (!exported || typeof exported !== 'object') {
      fail(`Spec ${path.relative(repoRoot, specPath)} must default-export an object of { slug: handler } (or a function returning one)`);
    }
    for (const [slug, fn] of Object.entries(exported)) {
      if (!catalogSlugs.has(slug)) {
        fail(`Spec ${path.relative(repoRoot, specPath)} exports unknown slug "${slug}" (not in tests/tools.json)`);
      }
      if (typeof fn !== 'function') {
        fail(`Spec ${path.relative(repoRoot, specPath)}: handler for "${slug}" is not a function`);
      }
      if (handlers.has(slug)) {
        fail(`Slug "${slug}" is defined in both ${path.relative(repoRoot, owner.get(slug))} and ${path.relative(repoRoot, specPath)}`);
      }
      handlers.set(slug, fn);
      owner.set(slug, specPath);
    }
  }
  return handlers;
}

function resolveChannelOrder() {
  const env = (process.env.E2E_CHANNEL || '').trim();
  if (env && env.toLowerCase() !== 'auto') return [env.toLowerCase()];
  return ['chromium', 'msedge', 'chrome'];
}

async function launchBrowser(chromium) {
  const attempts = resolveChannelOrder();
  const failures = [];
  for (const name of attempts) {
    const launchOpts = { headless: true };
    if (name !== 'chromium') launchOpts.channel = name;
    try {
      const browser = await chromium.launch(launchOpts);
      return { browser, channel: name };
    } catch (err) {
      const firstLine = String(err.message || err).split('\n')[0];
      failures.push(`${name}: ${firstLine}`);
    }
  }
  console.error('\nCould not launch a browser for E2E tests.');
  for (const f of failures) console.error(`  - ${f}`);
  console.error('\nFix: run "npx playwright install chromium" (bundled Chromium), or set E2E_CHANNEL=msedge / chrome to use a system browser.');
  console.error('On CI Linux: run "npx playwright install --with-deps chromium" and set E2E_CHANNEL=chromium.\n');
  process.exit(2);
}

function truncateError(err) {
  const text = err && err.stack ? err.stack : String(err);
  const flat = text.replace(/\s*\n\s*/g, ' | ').trim();
  return flat.length > ERROR_LIMIT ? flat.slice(0, ERROR_LIMIT) + '…' : flat;
}

function withTimeout(promise, ms, label) {
  promise.catch(() => {});
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timeout after ${ms}ms (${label})`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function runTool(browser, tool, handler, { origin, timeout, channel }) {
  const started = Date.now();
  let context;
  let page;
  try {
    context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
    page = await context.newPage();
    const errors = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message || err}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });
    // Never hit the real network: everything local is served, anything else is stubbed.
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith(origin) || url.startsWith('data:') || url.startsWith('blob:')) return route.continue();
      return route.fulfill({ status: 200, contentType: 'text/javascript', body: '/* e2e: external request blocked */' });
    });

    await page.goto(`${origin}/${tool.page}`, { waitUntil: 'load', timeout });
    await waitIdle(page, 0);

    await withTimeout(
      (async () => {
        await handler(page, tool);
        await page.waitForTimeout(30);
      })(),
      timeout,
      tool.slug,
    );

    if (errors.length) throw new Error(`Page errors: ${errors.join(' ; ')}`);
    return { status: 'pass', durationMs: Date.now() - started, error: null };
  } catch (err) {
    return { status: 'fail', durationMs: Date.now() - started, error: truncateError(err) };
  } finally {
    if (context) await context.close().catch(() => {});
  }
}

async function runPool(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const idx = next++;
      if (idx >= items.length) return;
      results[idx] = await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
  return results;
}

function getCommit() {
  try {
    return execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || null;
  } catch {
    return null;
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log('Usage: node tests/run.mjs [--spec specs/<file>.mjs]... [--grep <substr>] [--concurrency <n>] [--timeout <ms>] [--list] [--json <path>]');
    return;
  }
  const catalog = await loadCatalog();
  const catalogBySlug = new Map(catalog.map((t) => [t.slug, t]));
  const specPaths = await resolveSpecPaths(opts);
  const handlers = await loadSpecs(specPaths, new Set(catalogBySlug.keys()));

  const selected = opts.grep ? catalog.filter((t) => t.slug.includes(opts.grep)) : catalog;
  if (!selected.length) fail(`No tools match --grep "${opts.grep}"`);

  if (opts.list) {
    console.log(`Specs: ${specPaths.map((p) => path.relative(repoRoot, p)).join(', ')}`);
    console.log(`Tools: ${catalog.length} total, ${handlers.size} with handlers, ${selected.length} selected\n`);
    for (const t of selected) {
      const covered = handlers.has(t.slug) ? 'covered' : 'missing';
      console.log(`${covered.padEnd(8)} ${t.slug.padEnd(38)} ${String(t.category).padEnd(8)} ${t.name}`);
    }
    return;
  }

  const { chromium } = await import('playwright').catch((err) => {
    console.error('Could not load the "playwright" package. Run "npm install" first.');
    console.error(String(err.message || err).split('\n')[0]);
    process.exit(2);
  });

  const server = await createStaticServer(repoRoot);
  const { browser, channel } = await launchBrowser(chromium);
  console.log(`ToolkitSmith E2E — ${selected.length} tools, concurrency ${opts.concurrency}, timeout ${opts.timeout}ms, browser ${channel}\n`);

  const startedAll = Date.now();
  const results = await runPool(selected, opts.concurrency, async (tool) => {
    const handler = handlers.get(tool.slug);
    let outcome;
    if (!handler) {
      outcome = { status: 'missing', durationMs: 0, error: null };
    } else {
      outcome = await runTool(browser, tool, handler, { origin: server.origin, timeout: opts.timeout, channel });
    }
    const suffix = outcome.status === 'missing' ? '' : ` (${outcome.durationMs}ms)`;
    console.log(`${STATUS_LABEL[outcome.status].padEnd(7)} ${tool.slug}${suffix}`);
    return {
      slug: tool.slug,
      name: tool.name,
      category: tool.category,
      status: outcome.status,
      durationMs: outcome.durationMs,
      error: outcome.error,
    };
  });

  // Chromium's close is quick; the msedge channel on Windows can take ~30s, so cap it.
  await Promise.race([
    browser.close().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 5000).unref()),
  ]);
  await server.close();

  const summary = {
    total: results.length,
    pass: results.filter((r) => r.status === 'pass').length,
    fail: results.filter((r) => r.status === 'fail').length,
    missing: results.filter((r) => r.status === 'missing').length,
    skipped: 0,
  };

  const failed = results.filter((r) => r.status === 'fail');
  console.log(`\nSummary: total ${summary.total} | pass ${summary.pass} | fail ${summary.fail} | missing ${summary.missing} | skipped ${summary.skipped} | ${((Date.now() - startedAll) / 1000).toFixed(1)}s`);
  if (failed.length) {
    console.log('\nFailures:');
    for (const f of failed) console.log(`  ${f.slug}: ${f.error}`);
  }

  const reportPath = path.resolve(repoRoot, opts.json);
  const report = {
    timestamp: new Date().toISOString(),
    commit: getCommit(),
    browser: channel,
    total: summary.total,
    pass: summary.pass,
    fail: summary.fail,
    missing: summary.missing,
    results,
  };
  await mkdir(path.dirname(reportPath), { recursive: true });
  await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
  console.log(`\nReport: ${path.relative(repoRoot, reportPath) || reportPath}`);

  process.exitCode = summary.fail > 0 ? 1 : 0;
}

main().catch((err) => {
  console.error('Runner crashed:', err && err.stack ? err.stack : err);
  process.exit(2);
});
