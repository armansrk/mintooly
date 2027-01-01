import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const OUT = '#tool-mount textarea.tn-output';

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const F = (page, label) => page.locator('#tool-mount .tn-field').filter({
  has: page.locator('.tn-field-label', { hasText: new RegExp('^' + escapeRe(label) + '$') }),
}).locator('input, textarea, select').first();

const CHK = (page, text) => page.locator('#tool-mount label.tn-check').filter({ hasText: text }).locator('input[type=checkbox]');

async function output(page) {
  return page.locator(OUT).first().inputValue();
}

async function downloadOutput(page, buttonText = 'Download') {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator(`#tool-mount button:has-text("${buttonText}")`).first().click(),
  ]);
  const buf = await readFile(await download.path());
  return { download, buf, text: buf.toString('utf8') };
}

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const LOREM_VOCAB = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');
const LOREM_CLASSIC = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

export default {
  /* ================================ WEB & SEO ================================ */

  'slug-generator': async (page) => {
    assert.equal(await output(page), '10-best-free-online-pdf-tools-in-2026');
    await output(page); // no-op read keeps the following assertions ordered

    await F(page, 'Title or text').fill('Héllo Wörld — 100% Café!');
    assert.equal(await output(page), 'hello-world-100-cafe');
    await F(page, 'Title or text').fill("Don't Stop Believin' (Live)");
    assert.equal(await output(page), 'dont-stop-believin-live');

    await F(page, 'Separator').selectOption('_');
    assert.equal(await output(page), 'dont_stop_believin_live');
    await F(page, 'Separator').selectOption('');
    assert.equal(await output(page), 'dontstopbelievinlive');

    await F(page, 'Title or text').fill('  ---Hello---World---  ');
    await F(page, 'Separator').selectOption('-');
    assert.equal(await output(page), 'hello-world');

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'slug.txt');
    assert.equal(text, 'hello-world');
  },

  'meta-tag-generator': async (page) => {
    const defaults = [
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<title>ToolkitSmith — Free Online Tools</title>',
      '<meta name="description" content="150+ free online tools for PDF, images, text and more. Private, fast and works offline.">',
      '<meta name="robots" content="index,follow">',
      '<link rel="canonical" href="https://example.com/tools/">',
      '<meta http-equiv="content-language" content="en">',
      '',
      '<!-- Open Graph -->',
      '<meta property="og:url" content="https://example.com/tools/">',
      '<meta property="og:title" content="ToolkitSmith — Free Online Tools">',
      '<meta property="og:description" content="150+ free online tools for PDF, images, text and more. Private, fast and works offline.">',
      '<meta property="og:type" content="website">',
      '',
      '<!-- Twitter -->',
      '<meta name="twitter:card" content="summary">',
      '<meta name="twitter:title" content="ToolkitSmith — Free Online Tools">',
      '<meta name="twitter:description" content="150+ free online tools for PDF, images, text and more. Private, fast and works offline.">',
    ].join('\n');
    assert.equal(await output(page), defaults);

    await F(page, 'Title').fill('Demo Page');
    await F(page, 'Description').fill('A demo description.');
    await F(page, 'Canonical URL').fill('https://demo.test/p');
    await F(page, 'Preview image').fill('https://demo.test/i.png');
    await F(page, 'Robots').selectOption('noindex,nofollow');
    await F(page, 'Language').fill('fa');

    const expected = [
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      '<title>Demo Page</title>',
      '<meta name="description" content="A demo description.">',
      '<meta name="robots" content="noindex,nofollow">',
      '<link rel="canonical" href="https://demo.test/p">',
      '<meta http-equiv="content-language" content="fa">',
      '',
      '<!-- Open Graph -->',
      '<meta property="og:url" content="https://demo.test/p">',
      '<meta property="og:title" content="Demo Page">',
      '<meta property="og:description" content="A demo description.">',
      '<meta property="og:image" content="https://demo.test/i.png">',
      '<meta property="og:type" content="website">',
      '',
      '<!-- Twitter -->',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:title" content="Demo Page">',
      '<meta name="twitter:description" content="A demo description.">',
      '<meta name="twitter:image" content="https://demo.test/i.png">',
    ].join('\n');
    assert.equal(await output(page), expected);

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'meta-tags.html');
    assert.equal(text, expected);
  },

  'open-graph-generator': async (page) => {
    const defaults = [
      '<meta property="og:type" content="website">',
      '<meta property="og:title" content="My Awesome Page">',
      '<meta property="og:description" content="A short description that makes people want to click.">',
      '<meta property="og:url" content="https://example.com/page">',
      '<meta property="og:image" content="https://example.com/cover.jpg">',
      '<meta property="og:site_name" content="MyWebsite">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:title" content="My Awesome Page">',
      '<meta name="twitter:description" content="A short description that makes people want to click.">',
      '<meta name="twitter:image" content="https://example.com/cover.jpg">',
    ].join('\n');
    assert.equal(await output(page), defaults);

    await F(page, 'Title').fill('Launch Post');
    await F(page, 'Site name').fill('Demo');
    await F(page, 'Description').fill('We shipped it.');
    await F(page, 'Page URL').fill('https://demo.test/launch');
    await F(page, 'Image URL').fill('https://demo.test/launch.png');
    await F(page, 'Type').selectOption('article');
    await F(page, 'Twitter handle').fill('@toolkitsmith');

    const expected = [
      '<meta property="og:type" content="article">',
      '<meta property="og:title" content="Launch Post">',
      '<meta property="og:description" content="We shipped it.">',
      '<meta property="og:url" content="https://demo.test/launch">',
      '<meta property="og:image" content="https://demo.test/launch.png">',
      '<meta property="og:site_name" content="Demo">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:title" content="Launch Post">',
      '<meta name="twitter:description" content="We shipped it.">',
      '<meta name="twitter:image" content="https://demo.test/launch.png">',
      '<meta name="twitter:site" content="@toolkitsmith">',
    ].join('\n');
    assert.equal(await output(page), expected);

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'open-graph.html');
    assert.equal(text, expected);
  },

  'robots-txt-generator': async (page) => {
    assert.equal(await output(page), 'User-agent: *\nAllow: /\n');

    await F(page, 'Disallowed paths (one per line)').fill('/admin/\n/private/\n/cart/');
    await F(page, 'Allowed paths (one per line)').fill('/public/');
    await F(page, 'Sitemap URL').fill('https://example.com/sitemap.xml');
    await F(page, 'Crawl-delay seconds').fill('10');
    assert.equal(await output(page), [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin/',
      'Disallow: /private/',
      'Disallow: /cart/',
      'Allow: /public/',
      'Crawl-delay: 10',
      '',
      'Sitemap: https://example.com/sitemap.xml',
      '',
    ].join('\n'));

    await CHK(page, 'Block all crawlers').check();
    assert.equal(await output(page), [
      'User-agent: *',
      'Disallow: /',
      'Crawl-delay: 10',
      '',
      'Sitemap: https://example.com/sitemap.xml',
      '',
    ].join('\n'));

    await CHK(page, 'Block all crawlers').uncheck();
    await F(page, 'Disallowed paths (one per line)').fill('admin\n\n  /api/v1  ');
    await F(page, 'Allowed paths (one per line)').fill('');
    await F(page, 'Sitemap URL').fill('');
    await F(page, 'Crawl-delay seconds').fill('');
    assert.equal(await output(page), 'User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/v1\n');

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'robots.txt');
    assert.equal(text, 'User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/v1\n');
  },

  'sitemap-generator': async (page) => {
    await F(page, 'URLs (one per line)').fill('https://example.com/\nhttps://example.com/about/');
    await F(page, 'Change frequency').selectOption('daily');
    await F(page, 'Priority (0–1)').fill('0.9');
    const today = new Date().toISOString().slice(0, 10);
    const expected = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '  <url>',
      '    <loc>https://example.com/</loc>',
      `    <lastmod>${today}</lastmod>`,
      '    <changefreq>daily</changefreq>',
      '    <priority>0.9</priority>',
      '  </url>',
      '  <url>',
      '    <loc>https://example.com/about/</loc>',
      `    <lastmod>${today}</lastmod>`,
      '    <changefreq>daily</changefreq>',
      '    <priority>0.9</priority>',
      '  </url>',
      '</urlset>',
      '',
    ].join('\n');
    assert.equal(await output(page), expected);

    await F(page, 'URLs (one per line)').fill('https://example.com/?a=1&b=2');
    await F(page, 'Change frequency').selectOption('monthly');
    await F(page, 'Priority (0–1)').fill('');
    const one = await output(page);
    assert.ok(one.includes('<loc>https://example.com/?a=1&amp;b=2</loc>'), 'URL is XML-escaped');
    assert.ok(one.includes('<changefreq>monthly</changefreq>'), 'frequency applied');
    assert.ok(one.includes('<priority>0.5</priority>'), 'empty priority falls back to 0.5');

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'sitemap.xml');
    assert.equal(text, one);
  },

  'utm-builder': async (page) => {
    assert.equal(await output(page), 'https://example.com/landing?utm_source=google&utm_medium=cpc&utm_campaign=spring_sale');

    await F(page, 'Destination URL').fill('https://shop.example/item?color=red');
    await F(page, 'Campaign term (utm_term)').fill('running shoes');
    await F(page, 'Campaign content (utm_content)').fill('banner1');
    assert.equal(await output(page), 'https://shop.example/item?color=red&utm_source=google&utm_medium=cpc&utm_campaign=spring_sale&utm_term=running+shoes&utm_content=banner1');

    await F(page, 'Campaign source (utm_source)').fill('');
    await F(page, 'Campaign term (utm_term)').fill('');
    assert.equal(await output(page), 'https://shop.example/item?color=red&utm_medium=cpc&utm_campaign=spring_sale&utm_content=banner1');

    await F(page, 'Destination URL').fill('not a url');
    assert.equal(await output(page), 'not a url');

    await F(page, 'Destination URL').fill('https://example.com/landing');
    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'utm-url.txt');
    assert.equal(text, 'https://example.com/landing?utm_medium=cpc&utm_campaign=spring_sale&utm_content=banner1');
  },

  'htaccess-redirect-generator': async (page) => {
    await F(page, 'Old paths (one per line)').fill('/old-page\n/old-folder/\nno-slash');
    await F(page, 'Target URL').fill('https://new.example/');
    await F(page, 'Redirect type').selectOption('302');
    const expected = [
      'Redirect 302 /old-page https://new.example/',
      'Redirect 302 /old-folder/ https://new.example/',
      'Redirect 302 /no-slash https://new.example/',
      '',
      '# Alternatively use mod_rewrite:',
      '# RewriteEngine On',
      '# RewriteRule ^old-page/?$ https://new.example/ [R=302,L]',
      '# RewriteRule ^old-folder/?$ https://new.example/ [R=302,L]',
      '# RewriteRule ^no-slash/?$ https://new.example/ [R=302,L]',
    ].join('\n');
    assert.equal(await output(page), expected);

    await F(page, 'Redirect type').selectOption('301');
    const one = await output(page);
    assert.ok(one.startsWith('Redirect 301 /old-page https://new.example/\n'), '301 default switch applies');
    assert.ok(one.includes('# RewriteRule ^old-page/?$ https://new.example/ [R=301,L]'));

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'htaccess.txt');
    assert.equal(text, one);
  },

  /* ================================ GENERATORS ================================ */

  'password-generator': async (page) => {
    const UPPER = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const LOWER = 'abcdefghijkmnopqrstuvwxyz';
    const DIGITS = '23456789';
    const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?';
    const ALL = UPPER + LOWER + DIGITS + SYMBOLS;

    let pwd = await output(page);
    assert.equal(pwd.length, 16);
    for (const ch of pwd) assert.ok(ALL.includes(ch), `unexpected char ${ch}`);
    assert.equal((await page.locator('#tool-mount .tn-actions .tn-badge').textContent()).trim(), 'Strength: Very strong');

    await F(page, 'Password length').fill('4');
    await CHK(page, 'Uppercase').uncheck();
    await CHK(page, 'Numbers').uncheck();
    await CHK(page, 'Symbols').uncheck();
    pwd = await output(page);
    assert.equal(pwd.length, 4);
    for (const ch of pwd) assert.ok(LOWER.includes(ch), `unexpected char ${ch}`);
    assert.equal((await page.locator('#tool-mount .tn-actions .tn-badge').textContent()).trim(), 'Strength: Weak');

    await F(page, 'Password length').fill('128');
    await CHK(page, 'Uppercase').check();
    await CHK(page, 'Numbers').check();
    await CHK(page, 'Symbols').check();
    pwd = await output(page);
    assert.equal(pwd.length, 128);
    for (const ch of pwd) assert.ok(ALL.includes(ch), `unexpected char ${ch}`);

    await page.locator('#tool-mount button:has-text("Generate new password")').click();
    assert.equal((await output(page)).length, 128);
  },

  'uuid-generator': async (page) => {
    let lines = (await output(page)).split('\n');
    assert.equal(lines.length, 5);
    for (const line of lines) assert.match(line, UUID_V4);
    assert.equal(new Set(lines).size, 5, 'UUIDs are distinct');

    await F(page, 'How many').fill('3');
    lines = (await output(page)).split('\n');
    assert.equal(lines.length, 3);
    for (const line of lines) assert.match(line, UUID_V4);

    await CHK(page, 'Uppercase').check();
    lines = (await output(page)).split('\n');
    assert.equal(lines.length, 3);
    for (const line of lines) assert.match(line, /^[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}$/);

    await page.locator('#tool-mount button:has-text("Generate")').click();
    const next = (await output(page)).split('\n');
    assert.equal(next.length, 3);
    for (const line of next) assert.match(line, /^[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}$/);
    assert.notDeepEqual(next, lines, 'Generate produces a fresh set');
  },

  'qr-code-generator': async (page) => {
    const status = page.locator('#tool-mount .tn-actions .tn-badge');
    await page.waitForFunction(() => /^\d+ × \d+ px · \d+ modules$/.test(document.querySelector('#tool-mount .tn-actions .tn-badge')?.textContent || ''), null, { timeout: 15000 });

    const text = (await status.textContent()).trim();
    assert.match(text, /^256 × 256 px · \d+ modules$/);
    const canvas = page.locator('#tool-mount canvas');
    const dims = await canvas.evaluate((c) => ({ w: c.width, h: c.height }));
    assert.deepEqual(dims, { w: 256, h: 256 });

    const nonWhite = await canvas.evaluate((c) => {
      const ctx = c.getContext('2d');
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      let dark = 0;
      for (let i = 0; i < data.length; i += 4) if (data[i] < 64 && data[i + 1] < 64 && data[i + 2] < 64) dark++;
      return dark;
    });
    assert.ok(nonWhite > 1000, 'QR canvas has dark modules drawn');

    await F(page, 'Image size').selectOption('512');
    await page.waitForFunction(() => /^512 × 512 px ·/.test(document.querySelector('#tool-mount .tn-actions .tn-badge')?.textContent || ''), null, { timeout: 5000 });
    assert.deepEqual(await canvas.evaluate((c) => ({ w: c.width, h: c.height })), { w: 512, h: 512 });

    await F(page, 'Text or URL').fill('https://example.com/hello-world?x=1');
    const updated = (await status.textContent()).trim();
    assert.match(updated, /^512 × 512 px · \d+ modules$/);

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#tool-mount button:has-text("Download PNG")').click(),
    ]);
    assert.equal(download.suggestedFilename(), 'qr-code.png');
    const buf = await readFile(await download.path());
    assert.deepEqual([...buf.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 'PNG signature');
    assert.equal(buf.readUInt32BE(16), 512, 'PNG width');
    assert.equal(buf.readUInt32BE(20), 512, 'PNG height');
    assert.ok(buf.length > 1000, 'PNG has content');
  },

  'barcode-generator': async (page) => {
    const svg = page.locator('#tool-mount svg[role="img"]');
    await svg.waitFor({ state: 'visible', timeout: 10000 });
    assert.equal(await svg.getAttribute('aria-label'), 'Code 128 barcode for TOOLKITSMITH-128');
    assert.equal(await svg.locator('text').textContent(), 'TOOLKITSMITH-128');

    await F(page, 'Text or number').fill('ABC');
    await F(page, 'Bar width').selectOption('1');
    await F(page, 'Height (px)').fill('100');
    await CHK(page, 'Show text below').uncheck();
    await page.waitForFunction(() => document.querySelector('#tool-mount svg[role="img"]')?.getAttribute('width') === '88');

    const dims = await svg.evaluate((el) => ({ w: el.getAttribute('width'), h: el.getAttribute('height') }));
    assert.deepEqual(dims, { w: '88', h: '120' }, 'SVG fits the 68-module Code 128B pattern plus quiet zones');
    const bars = await svg.evaluate((el) => [...el.querySelectorAll('g rect')].map((r) => ({
      x: Number(r.getAttribute('x')), y: Number(r.getAttribute('y')),
      w: Number(r.getAttribute('width')), h: Number(r.getAttribute('height')),
    })));
    assert.deepEqual(bars.map((b) => b.w), [2, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2, 2, 2, 2, 2, 3, 1, 2], 'bar widths follow the Code 128B pattern for ABC');
    assert.equal(bars[0].x, 10, 'left quiet zone is 10 modules');
    for (const b of bars) {
      assert.equal(b.y, 10);
      assert.equal(b.h, 100);
    }

    await CHK(page, 'Show text below').check();
    assert.equal(await svg.locator('text').textContent(), 'ABC');
    assert.equal(await svg.getAttribute('height'), '152', 'text adds height when shown');

    await F(page, 'Text or number').fill('café');
    await page.waitForFunction(() => !document.querySelector('#tool-mount svg[role="img"]'));
    assert.match(await page.locator('#tool-mount .tn-qr-holder').textContent(), /Code 128B cannot encode/);
    assert.ok(await page.locator('#tool-mount button:has-text("Download SVG")').isDisabled(), 'SVG download disabled on invalid input');

    await F(page, 'Text or number').fill('ABC');
    await CHK(page, 'Show text below').uncheck();
    await svg.waitFor({ state: 'visible' });

    const [svgDl] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#tool-mount button:has-text("Download SVG")').click(),
    ]);
    assert.equal(svgDl.suggestedFilename(), 'barcode.svg');
    const svgText = await readFile(await svgDl.path(), 'utf8');
    assert.ok(svgText.includes('aria-label="Code 128 barcode for ABC"'));
    assert.ok(svgText.includes('width="88"'));

    const [pngDl] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#tool-mount button:has-text("Download PNG")').click(),
    ]);
    assert.equal(pngDl.suggestedFilename(), 'barcode.png');
    const png = await readFile(await pngDl.path());
    assert.deepEqual([...png.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 'PNG signature');
    assert.equal(png.readUInt32BE(16), 176, 'PNG width is 2x the SVG width');
    assert.equal(png.readUInt32BE(20), 240, 'PNG height is 2x the SVG height');
    assert.ok(png.length > 500, 'PNG has content');
  },

  'lorem-ipsum-generator': async (page) => {
    const paras = (await output(page)).split('\n\n');
    assert.equal(paras.length, 3);
    assert.ok(paras[0].startsWith(LOREM_CLASSIC + ' '), 'first paragraph opens with the classic sentence');
    for (const p of paras) {
      const sentences = p.split('. ').map((s) => s.trim()).filter(Boolean);
      assert.equal(sentences.length, 4, 'four sentences per paragraph');
      assert.ok(p.endsWith('.'), 'paragraph ends with a period');
      for (const s of sentences) {
        const words = s.replace(/\.$/, '').split(' ');
        assert.match(words[0], /^[A-Z]/, 'sentence starts with a capital');
        for (const w of words) assert.ok(LOREM_VOCAB.includes(w.toLowerCase().replace(/[.,]/g, '')), `word "${w}" is from the lorem vocab`);
      }
    }

    await F(page, 'Paragraphs').fill('2');
    await F(page, 'Sentences per paragraph').fill('2');
    const two = (await output(page)).split('\n\n');
    assert.equal(two.length, 2);
    assert.ok(two[0].startsWith(LOREM_CLASSIC + ' '));
    assert.equal(two[0].split('. ').length, 2, 'first paragraph has classic + 1 generated sentence');
    assert.equal(two[1].split('. ').length, 2, 'second paragraph has 2 sentences');

    await CHK(page, 'Start with').uncheck();
    await F(page, 'Paragraphs').fill('1');
    await F(page, 'Sentences per paragraph').fill('1');
    const single = await output(page);
    assert.ok(!single.startsWith('Lorem ipsum dolor sit amet, consectetur'), 'classic opener is off');
    assert.ok(single.endsWith('.'));
    const wordCount = single.replace(/\.$/, '').split(' ').length;
    assert.ok(wordCount >= 8 && wordCount <= 17, `single sentence word count ${wordCount} in 8..17`);

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'lorem.txt');
    assert.equal(text, await output(page), 'download matches the displayed lorem text');
    assert.equal(text.split('\n\n').length, 1);
    assert.ok(!text.startsWith('Lorem ipsum dolor sit amet, consectetur'));
    assert.ok(text.endsWith('.'));
  },

  'random-number-generator': async (page) => {
    await F(page, 'Minimum').fill('5');
    await F(page, 'Maximum').fill('5');
    await F(page, 'How many').fill('3');
    assert.equal(await output(page), '5, 5, 5');

    await CHK(page, 'Unique numbers only').check();
    await F(page, 'Minimum').fill('10');
    await F(page, 'Maximum').fill('12');
    await F(page, 'How many').fill('3');
    assert.deepEqual((await output(page)).split(', ').map(Number).sort((a, b) => a - b), [10, 11, 12]);

    await F(page, 'How many').fill('4');
    assert.equal(await output(page), 'Cannot pick more unique numbers than the range contains.');

    await CHK(page, 'Unique numbers only').uncheck();
    await F(page, 'Minimum').fill('50');
    assert.equal(await output(page), 'Maximum must be greater than or equal to the minimum.');

    await F(page, 'Minimum').fill('10');
    await F(page, 'Maximum').fill('12');
    await F(page, 'How many').fill('10');
    const nums = (await output(page)).split(', ');
    assert.equal(nums.length, 10);
    for (const n of nums) assert.ok(['10', '11', '12'].includes(n), `value ${n} in 10..12`);

    await page.locator('#tool-mount button:has-text("Generate")').click();
    const again = (await output(page)).split(', ');
    assert.equal(again.length, 10);
    for (const n of again) assert.ok(['10', '11', '12'].includes(n), `value ${n} in 10..12`);
  },

  'coin-flip': async (page) => {
    const out = page.locator('#tool-mount .tn-verdict');
    const seen = new Set();
    for (let i = 0; i < 20; i++) {
      await page.locator('#tool-mount button:has-text("Flip coin")').click();
      const res = (await out.textContent()).trim();
      assert.ok(res === 'Heads' || res === 'Tails', `flip ${i} returned ${res}`);
      seen.add(res);
    }
    assert.equal(seen.size, 2, 'both Heads and Tails appear across 20 flips');
  },

  'dice-roller': async (page) => {
    const out = page.locator('#tool-mount .tn-verdict');
    await F(page, 'Sides per die').fill('2');
    await F(page, 'Number of dice').fill('3');
    await page.locator('#tool-mount button:has-text("Roll dice")').click();
    let txt = (await out.textContent()).trim();
    let m = /^(\d+(?:  ·  \d+)*)   \(total (\d+)\)$/.exec(txt);
    assert.ok(m, `unexpected dice text: ${txt}`);
    let rolls = m[1].split('  ·  ').map(Number);
    assert.equal(rolls.length, 3);
    for (const r of rolls) assert.ok(r >= 1 && r <= 2, `roll ${r} in 1..2`);
    assert.equal(Number(m[2]), rolls.reduce((a, b) => a + b, 0));

    await F(page, 'Sides per die').fill('20');
    await F(page, 'Number of dice').fill('20');
    await page.locator('#tool-mount button:has-text("Roll dice")').click();
    txt = (await out.textContent()).trim();
    m = /^(\d+(?:  ·  \d+)*)   \(total (\d+)\)$/.exec(txt);
    assert.ok(m, `unexpected dice text: ${txt}`);
    rolls = m[1].split('  ·  ').map(Number);
    assert.equal(rolls.length, 20);
    for (const r of rolls) assert.ok(r >= 1 && r <= 20, `roll ${r} in 1..20`);
    assert.equal(Number(m[2]), rolls.reduce((a, b) => a + b, 0));
  },

  'random-picker': async (page) => {
    const out = page.locator('#tool-mount .tn-verdict');
    const items = ['Alice', 'Bob', 'Charlie', 'Diana'];
    await F(page, 'Items (one per line)').fill('Alice');
    await F(page, 'Items (one per line)').fill('');
    assert.equal(await out.textContent(), 'Add some items to the list first.');

    await F(page, 'Items (one per line)').fill(items.join('\n'));
    await F(page, 'How many to pick').fill('2');
    const readPicks = async () => {
      const txt = (await out.textContent()).trim();
      assert.ok(txt.startsWith('🎉 '), 'picker output is prefixed with a celebration emoji');
      return txt.replace(/^🎉 /, '').split(' · ');
    };
    let picks = await readPicks();
    assert.equal(picks.length, 2);
    assert.equal(new Set(picks).size, 2, 'no duplicates by default');
    for (const p of picks) assert.ok(items.includes(p), `pick ${p} from list`);

    await F(page, 'How many to pick').fill('4');
    picks = await readPicks();
    assert.equal(picks.length, 4);
    assert.deepEqual([...picks].sort(), [...items].sort());

    await F(page, 'How many to pick').fill('6');
    picks = await readPicks();
    assert.equal(picks.length, 4, 'clamped to the list length');
    assert.deepEqual([...picks].sort(), [...items].sort());

    await CHK(page, 'No duplicates').uncheck();
    await F(page, 'How many to pick').fill('6');
    picks = await readPicks();
    assert.equal(picks.length, 4, 'clamped to the list length even when duplicates are allowed');
    for (const p of picks) assert.ok(items.includes(p), `pick ${p} from list`);

    await page.locator('#tool-mount button:has-text("Pick random")').click();
    assert.equal((await readPicks()).length, 4);
  },

  'random-team-generator': async (page) => {
    const names = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank'];
    await F(page, 'Names (one per line)').fill(names.join('\n'));
    await F(page, 'Number of teams').fill('2');
    await page.locator('#tool-mount button:has-text("Shuffle into teams")').click();

    let out = await output(page);
    let blocks = out.split('\n\n');
    assert.equal(blocks.length, 2);
    const seen = [];
    blocks.forEach((block, i) => {
      const lines = block.split('\n');
      assert.equal(lines[0], `Team ${i + 1} (3)`);
      const members = lines.slice(1).map((l) => l.replace(/^• /, ''));
      assert.equal(members.length, 3);
      for (const m of members) assert.ok(names.includes(m), `member ${m} is a real name`);
      seen.push(...members);
    });
    assert.deepEqual([...seen].sort(), [...names].sort(), 'every name appears exactly once');

    await F(page, 'Number of teams').fill('4');
    out = await output(page);
    blocks = out.split('\n\n');
    assert.equal(blocks.length, 4);
    const sizes = blocks.map((b) => Number(/^Team \d+ \((\d+)\)$/.exec(b.split('\n')[0])[1]));
    assert.deepEqual(sizes.sort(), [1, 1, 2, 2], '6 people split across 4 teams as 2,2,1,1');

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'teams.txt');
    assert.equal(text, out);

    await F(page, 'Names (one per line)').fill('Solo');
    assert.equal(await output(page), 'Add at least two names — one per line.');
  },

  'password-strength-checker': async (page) => {
    const main = page.locator('#tool-mount .tn-result-main');
    const sub = page.locator('#tool-mount .tn-result-sub');
    const input = F(page, 'Password to check');

    assert.equal(await page.locator('#tool-mount .tn-empty').textContent(), 'Type a password to check its strength.');
    assert.equal(await main.count(), 0);

    await input.fill('password');
    assert.equal((await main.textContent()).trim(), 'Fair');
    assert.equal((await sub.textContent()).trim(), '38 bits of entropy · offline crack time: 14 seconds');
    const cells = await page.locator('#tool-mount .tn-result-box table td').allTextContents();
    assert.deepEqual(cells.map((c) => c.trim()), ['8 characters', 'Yes', 'No', 'No', 'No']);

    await input.fill('Abc123!@#XyZ890');
    assert.equal((await main.textContent()).trim(), 'Strong');
    assert.equal((await sub.textContent()).trim(), '99 bits of entropy · offline crack time: 1.0e+12 years');
    const cells2 = await page.locator('#tool-mount .tn-result-box table td').allTextContents();
    assert.deepEqual(cells2.map((c) => c.trim()), ['15 characters', 'Yes', 'Yes', 'Yes', 'Yes']);

    await input.fill('12345678');
    assert.equal((await main.textContent()).trim(), 'Very weak');
    assert.equal((await sub.textContent()).trim(), '27 bits of entropy · offline crack time: instantly');
  },

  'design-system-generator': async (page) => {
    const css = await output(page);
    const expectedDefault = [
      ':root {',
      '  --brand-50: #d6fbef;',
      '  --brand-100: #c0fae7;',
      '  --brand-200: #95f6d5;',
      '  --brand-300: #69f2c4;',
      '  --brand-400: #3deeb3;',
      '  --brand-500: #14e7a1;',
      '  --brand-600: #10bc83;',
      '  --brand-700: #0d9064;',
      '  --brand-800: #096446;',
      '  --brand-900: #053827;',
      '',
      '  /* type scale — ratio 1.25 */',
      '  --text-sm: 16px;',
      '  --text-base: 20px;',
      '  --text-lg: 25px;',
      '  --text-xl: 31px;',
      '  --text-2xl: 39px;',
      '  --text-3xl: 49px;',
      '',
      '  /* spacing — 4px base */',
      '  --space-1: 4px;',
      '  --space-2: 8px;',
      '  --space-3: 12px;',
      '  --space-4: 16px;',
      '  --space-5: 24px;',
      '  --space-6: 32px;',
      '  --space-7: 48px;',
      '',
      '  /* shape */',
      '  --radius: 12px;',
      '  --radius-sm: 8px;',
      '}',
      '',
    ].join('\n');
    assert.equal(css, expectedDefault);

    assert.equal(await page.locator('#tool-mount .tn-tokens .tn-swatch').count(), 10);
    assert.equal((await page.locator('#tool-mount .tn-tokens .tn-swatch').first().textContent()).trim(), '50#d6fbef');

    await F(page, 'Base colour').fill('#ff0000');
    await F(page, 'Base radius (px)').fill('20');
    await F(page, 'Type scale ratio').selectOption('1.333');
    const changed = await output(page);
    assert.ok(changed.includes('--brand-50: #ffd3d3;'), 'red scale step 50');
    assert.ok(changed.includes('--brand-500: #fc0000;'), 'red scale step 500');
    assert.ok(changed.includes('--brand-900: #3d0000;'), 'red scale step 900');
    assert.ok(changed.includes('/* type scale — ratio 1.333 */'));
    assert.ok(changed.includes('  --text-sm: 16px;\n  --text-base: 21px;\n  --text-lg: 28px;\n  --text-xl: 38px;\n  --text-2xl: 51px;\n  --text-3xl: 67px;'), 'type scale at ratio 1.333');
    assert.ok(changed.includes('--radius: 20px;\n  --radius-sm: 13px;'), 'radius derived from 20px');

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'design-tokens.css');
    assert.equal(text, changed);
  },

  'web-design-checklist': async (page) => {
    const boxes = page.locator('#tool-mount .tn-audit input[type=checkbox]');
    assert.equal(await boxes.count(), 36);
    const main = page.locator('#tool-mount .tn-result-main');
    const sub = page.locator('#tool-mount .tn-result-sub');
    const note = page.locator('#tool-mount .tn-result-note');

    assert.equal((await main.textContent()).trim(), '0%');
    assert.equal((await sub.textContent()).trim(), '0 of 36 checks passed');
    assert.equal((await note.textContent()).trim(), 'Needs work — fix the accessibility items first.');

    const tick = (loc) => loc.evaluate((el) => { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); });
    for (let i = 0; i < 9; i++) await tick(boxes.nth(i));
    assert.equal((await main.textContent()).trim(), '25%');
    assert.equal((await sub.textContent()).trim(), '9 of 36 checks passed');
    assert.equal((await note.textContent()).trim(), 'Needs work — fix the accessibility items first.');

    for (let i = 9; i < 32; i++) await tick(boxes.nth(i));
    assert.equal((await main.textContent()).trim(), '89%');
    assert.equal((await sub.textContent()).trim(), '32 of 36 checks passed');
    assert.equal((await note.textContent()).trim(), 'Good — polish the remaining items.');

    for (let i = 32; i < 36; i++) await tick(boxes.nth(i));
    assert.equal((await main.textContent()).trim(), '100%');
    assert.equal((await sub.textContent()).trim(), '36 of 36 checks passed');
    assert.equal((await note.textContent()).trim(), 'Excellent — ship it.');

    await page.locator('#tool-mount button:has-text("Reset checklist")').click();
    assert.equal((await main.textContent()).trim(), '0%');
    assert.equal((await sub.textContent()).trim(), '0 of 36 checks passed');
    assert.equal(await page.locator('#tool-mount .tn-audit input[type=checkbox]:checked').count(), 0);
  },

  /* ================================ NEW TOOLS ================================ */

  'spf-validator': async (page) => {
    const input = page.locator('#tool-mount textarea.tn-input').first();
    const hint = page.locator('#tool-mount .tn-table-wrap > p.tn-hint').first();
    const footer = page.locator('#tool-mount .tn-table-wrap > p.tn-hint').last();
    const rows = () => page.locator('#tool-mount table.tn-table tbody tr').evaluateAll((trs) =>
      trs.map((tr) => Array.from(tr.querySelectorAll('td')).map((td) => td.textContent)));
    const findings = () => page.locator('#tool-mount ul.tn-list li').evaluateAll((lis) => lis.map((li) => li.textContent.trim()));

    assert.equal((await hint.textContent()).trim(), 'DNS-lookup terms: 0 of 10 allowed · 0 terms parsed');
    assert.deepEqual(await findings(), ['❌ ERROR — No record pasted.']);
    assert.ok((await footer.textContent()).startsWith('Offline analysis: this checks syntax, structure and lookup terms.'));

    await input.fill('v=spf1 ip4:203.0.113.0/24 include:amazonses.com ~all');
    assert.equal((await hint.textContent()).trim(), 'DNS-lookup terms: 1 of 10 allowed · 3 terms parsed');
    assert.deepEqual(await rows(), [
      ['ip4:203.0.113.0/24', 'no lookup cost', 'pass'],
      ['include:amazonses.com', 'counts as 1 DNS lookup', 'pass'],
      ['all', 'qualifier ~', 'softfail'],
    ]);
    assert.deepEqual(await findings(), ['✅ INFO — "~all" (softfail) is the common safe default: unlisted senders are marked, not rejected.']);

    await input.fill('v=spf1 +all');
    assert.equal((await hint.textContent()).trim(), 'DNS-lookup terms: 0 of 10 allowed · 1 term parsed');
    assert.deepEqual(await rows(), [['all', 'qualifier +', 'pass']]);
    assert.deepEqual(await findings(), ['🛑 CRITICAL — "all" with the + qualifier allows every server on the internet to send mail as your domain — anyone can spoof you. Use "~all" or "-all" instead.']);

    await input.fill('v=spf1 ip4:999.1.1.1 -all');
    assert.deepEqual(await rows(), [
      ['ip4:999.1.1.1', 'invalid', 'pass'],
      ['all', 'qualifier -', 'fail'],
    ]);
    assert.deepEqual(await findings(), [
      '❌ ERROR — ip4:999.1.1.1 is not a valid IPv4 address or CIDR range.',
      '✅ INFO — "-all" (fail) is the strictest ending — make sure every legitimate sender is listed first.',
    ]);

    await input.fill('v=spf1 include:a.com include:b.com include:c.com include:d.com include:e.com include:f.com include:g.com include:h.com include:i.com -all');
    assert.equal((await hint.textContent()).trim(), 'DNS-lookup terms: 9 of 10 allowed · 10 terms parsed');
    assert.deepEqual(await findings(), [
      '⚠️ WARNING — This record uses 9 of the 10 allowed DNS lookups. Included domains have their own lookups, so you can hit the limit by surprise.',
      '✅ INFO — "-all" (fail) is the strictest ending — make sure every legitimate sender is listed first.',
    ]);

    await input.fill('v=spf1 include:a.com include:b.com include:c.com include:d.com include:e.com include:f.com include:g.com include:h.com include:i.com include:j.com include:k.com -all');
    assert.equal((await hint.textContent()).trim(), 'DNS-lookup terms: 11 of 10 allowed · 12 terms parsed');
    assert.equal((await findings())[0], '❌ ERROR — This record uses 11 DNS-lookup terms. SPF allows at most 10 per check — receivers will return a permerror and your mail may fail authentication.');

    await input.fill('v=spf1 ~all ip4:1.2.3.4');
    assert.deepEqual(await rows(), [
      ['all', 'qualifier ~', 'softfail'],
      ['ip4:1.2.3.4', 'no lookup cost', 'pass'],
    ]);
    assert.deepEqual(await findings(), [
      '❌ ERROR — "ip4:1.2.3.4" appears after the "all" mechanism — nothing after "all" is ever evaluated.',
      '✅ INFO — "~all" (softfail) is the common safe default: unlisted senders are marked, not rejected.',
    ]);

    await input.fill('v=spf1 include:a.example.com include:b.example.com redirect=example.com mx');
    assert.equal((await hint.textContent()).trim(), 'DNS-lookup terms: 4 of 10 allowed · 4 terms parsed');
    assert.deepEqual(await rows(), [
      ['include:a.example.com', 'counts as 1 DNS lookup', 'pass'],
      ['include:b.example.com', 'counts as 1 DNS lookup', 'pass'],
      ['redirect', 'example.com', 'counts as 1 DNS lookup'],
      ['mx', 'counts as 1 DNS lookup', 'pass'],
    ]);
    assert.deepEqual(await findings(), ['✅ INFO — No syntax problems found.']);

    await input.fill('v=spf1 ip4:0.0.0.0/0 -all');
    assert.deepEqual(await findings(), [
      '🛑 CRITICAL — ip4:0.0.0.0/0 authorises every IPv4 address in the world.',
      '✅ INFO — "-all" (fail) is the strictest ending — make sure every legitimate sender is listed first.',
    ]);

    await input.fill('v=spf2.0/pra ip4:1.2.3.4');
    assert.deepEqual(await findings(), [
      '❌ ERROR — An SPF record must start with "v=spf1". This does not look like an SPF record.',
      '⚠️ WARNING — The record has no "all" mechanism and no redirect. Add "~all" (softfail) or "-all" (fail) at the end.',
    ]);
  },

  'dmarc-record-generator': async (page) => {
    const hostEl = page.locator('#tool-mount > div.tn-hint').nth(0);
    const notesEl = page.locator('#tool-mount > div.tn-hint').nth(1);

    assert.equal(await output(page), 'v=DMARC1; p=none; rua=mailto:dmarc@example.com; fo=1');
    assert.equal(await hostEl.textContent(),
      `Publish this TXT record at the host _dmarc.example.com · record length ${(await output(page)).length} characters`);
    assert.equal(await notesEl.textContent(),
      'Start with p=none while you collect reports and find every legitimate sender. Once reports look clean, move to p=quarantine, then p=reject.');

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'dmarc-record.txt');
    assert.equal(text, await output(page));

    await F(page, 'Domain').fill('mail.example.org');
    await F(page, 'Policy (p)').selectOption('reject');
    await F(page, 'Subdomain policy (sp)').selectOption('quarantine');
    await F(page, 'Sampling (pct)').selectOption('50');
    await F(page, 'Aggregate reports (rua)').fill('a@example.org, b@example.org');
    await F(page, 'Forensic reports (ruf)').fill('forensic@example.org');
    await F(page, 'DKIM alignment (adkim)').selectOption('s');
    await F(page, 'SPF alignment (aspf)').selectOption('s');
    await F(page, 'Failure reporting (fo)').selectOption('d');
    await F(page, 'Report interval (ri)').selectOption('3600');
    const record = 'v=DMARC1; p=reject; sp=quarantine; pct=50; rua=mailto:a@example.org,mailto:b@example.org; ruf=mailto:forensic@example.org; fo=d; adkim=s; aspf=s; ri=3600';
    assert.equal(await output(page), record);
    assert.equal(await hostEl.textContent(),
      `Publish this TXT record at the host _dmarc.mail.example.org · record length ${record.length} characters`);
    assert.equal(await notesEl.textContent(),
      'With p=reject, failing mail is refused outright. Make sure SPF and DKIM are aligned for every legitimate sender before you publish it.');

    await page.locator('#tool-mount button:has-text("Lock it down")').click();
    assert.equal(await output(page), 'v=DMARC1; p=reject; sp=reject; pct=50; rua=mailto:a@example.org,mailto:b@example.org; ruf=mailto:forensic@example.org; fo=d; adkim=s; aspf=s; ri=3600');
    await page.locator('#tool-mount button:has-text("Start with monitoring policy")').click();
    assert.equal(await output(page), 'v=DMARC1; p=none; sp=reject; pct=50; rua=mailto:a@example.org,mailto:b@example.org; ruf=mailto:forensic@example.org; fo=d; adkim=s; aspf=s; ri=3600');

    await F(page, 'Domain').fill('localhost');
    assert.equal(await hostEl.textContent(), 'Enter your domain (for example example.com) to see the exact DNS host name.');
  },

  'invoice-generator': async (page) => {
    const preview = page.locator('#tn-invoice-print');
    const itemRows = page.locator('#tool-mount .tn-invoice-row');
    const totals = () => page.evaluate(() => {
      const root = document.getElementById('tn-invoice-print');
      const box = [...root.querySelectorAll('div')].find((d) => d.style.marginLeft === 'auto');
      if (!box) return [];
      return [...box.children].map((d) => [d.children[0].textContent, d.children[1].textContent]);
    });
    const items = () => page.locator('#tn-invoice-print tbody tr').evaluateAll((trs) =>
      trs.map((tr) => Array.from(tr.querySelectorAll('td')).map((td) => td.textContent)));

    assert.ok((await preview.innerText()).includes('INVOICE'));
    assert.ok((await preview.innerText()).includes('Acme Studio'));
    assert.ok((await preview.innerText()).includes('INV-0001'));
    assert.deepEqual(await totals(), [['Subtotal', '$0.00'], ['Total', '$0.00']]);

    await itemRows.first().locator('input').nth(0).fill('Design work');
    await itemRows.first().locator('input').nth(1).fill('2');
    await itemRows.first().locator('input').nth(2).fill('150');
    assert.deepEqual(await items(), [['Design work', '2', '$150.00', '$300.00']]);
    assert.deepEqual(await totals(), [['Subtotal', '$300.00'], ['Total', '$300.00']]);

    await F(page, 'Tax %').fill('10');
    assert.deepEqual(await totals(), [['Subtotal', '$300.00'], ['Tax (10%)', '$30.00'], ['Total', '$330.00']]);

    await page.locator('#tool-mount button:has-text("Add line item")').click();
    assert.equal(await itemRows.count(), 2);
    await itemRows.nth(1).locator('input').nth(0).fill('Hosting');
    await itemRows.nth(1).locator('input').nth(1).fill('1');
    await itemRows.nth(1).locator('input').nth(2).fill('20.5');
    assert.deepEqual(await items(), [
      ['Design work', '2', '$150.00', '$300.00'],
      ['Hosting', '1', '$20.50', '$20.50'],
    ]);
    assert.deepEqual(await totals(), [['Subtotal', '$320.50'], ['Tax (10%)', '$32.05'], ['Total', '$352.55']]);

    await F(page, 'Currency').selectOption('EUR');
    assert.deepEqual(await totals(), [['Subtotal', '€320.50'], ['Tax (10%)', '€32.05'], ['Total', '€352.55']]);

    await F(page, 'Invoice number').fill('INV-7');
    await F(page, 'Client name').fill('Globex');
    assert.ok((await preview.innerText()).includes('Globex'));

    const { download, text } = await downloadOutput(page, 'Download HTML');
    assert.equal(download.suggestedFilename(), 'INV-7.html');
    assert.ok(text.startsWith('<!doctype html><meta charset="utf-8"><title>INV-7</title>'));
    assert.ok(text.includes('Hosting'), 'exported HTML contains the line items');
    assert.ok(text.includes('€352.55'), 'exported HTML contains the computed total');
    assert.ok(text.includes('Globex'), 'exported HTML contains the client name');

    await itemRows.nth(1).locator('button').click();
    assert.equal(await itemRows.count(), 1, 'removing the second line item leaves one row');
    assert.deepEqual(await totals(), [['Subtotal', '€300.00'], ['Tax (10%)', '€30.00'], ['Total', '€330.00']]);
  },
};
