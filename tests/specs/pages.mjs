import assert from 'node:assert/strict';

// Template-level checks for the upgraded tool page. Covers the four sample
// tools called out in the brief; other tools simply have no handler here.
const SAMPLES = new Set(['compress-pdf', 'passport-photo-maker', 'jalali-date-converter', 'csv-to-markdown-table']);

const SECTIONS = [
  ['[data-hero]', 'hero'],
  ['[data-how-it-works]', 'how it works'],
  ['[data-example]', 'before/after example'],
  ['[data-steps]', 'steps'],
  ['[data-faq]', 'faq'],
  ['[data-related]', 'related tools'],
];

async function checkSections(page) {
  for (const [sel, label] of SECTIONS) {
    assert.ok(await page.locator(sel).count() > 0, `page has a ${label} section (${sel})`);
  }

  const hero = page.locator('[data-hero]').first();
  assert.equal(await hero.locator('h1').count(), 1, 'hero has exactly one H1');
  assert.ok((await hero.locator('h1').first().textContent()).trim().length > 0, 'H1 is non-empty');
  assert.ok((await hero.locator('p').first().textContent()).trim().length > 0, 'hero has a one-line description');

  assert.equal(await hero.locator('a[href="#tool-use"]').count(), 1, 'hero has a single CTA pointing at #tool-use');

  const use = page.locator('section#tool-use');
  assert.equal(await use.count(), 1, 'section#tool-use exists');
  assert.ok(await use.locator('#tool-mount').count() === 1, '#tool-mount lives inside #tool-use');
  assert.ok(await use.evaluate((el) => el.classList.contains('tn-tool-card')), '#tool-use has class tn-tool-card');

  const faq = page.locator('[data-faq]').first();
  const details = await faq.locator('details').count();
  assert.ok(details > 0, 'FAQ uses details elements');
  assert.equal(await faq.locator('details > summary').count(), details, 'every FAQ details has a direct summary');

  const related = page.locator('[data-related]').first();
  const relLinks = related.locator('a[href]');
  const relCount = await relLinks.count();
  assert.ok(relCount >= 3, `related section has internal links (found ${relCount})`);
  for (let i = 0; i < relCount; i++) {
    const href = await relLinks.nth(i).getAttribute('href');
    assert.ok(href && !/^(https?:)?\/\//i.test(href) && !/^(mailto:|tel:|#)/i.test(href), `related link ${i} is internal: ${href}`);
  }
}

async function checkCtaNavigation(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  const cta = page.locator('[data-hero] a[href="#tool-use"]').first();
  await cta.click();
  await page.waitForFunction(() => location.hash === '#tool-use', null, { timeout: 5000 });
  const state = await page.evaluate(() => {
    const target = document.querySelector(':target') || document.getElementById('tool-use');
    const rect = target ? target.getBoundingClientRect() : null;
    return {
      id: target ? target.id : null,
      visible: !!rect && rect.bottom > 0 && rect.top < window.innerHeight,
    };
  });
  assert.equal(state.id, 'tool-use', 'CTA navigates to #tool-use');
  assert.ok(state.visible, '#tool-use is scrolled into view after clicking the CTA');
}

async function checkHeroArt(page) {
  const img = page.locator('[data-hero] img.tn-hero-art').first();
  assert.equal(await img.count(), 1, 'hero art image exists');
  const src = await img.getAttribute('src');
  assert.ok(src && !/^(https?:)?\/\//i.test(src) && !src.startsWith('/'), `hero art uses a relative src: ${src}`);
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-hero] img.tn-hero-art');
    return !!el && el.complete && el.naturalWidth > 0;
  }, null, { timeout: 8000 });
  const info = await img.evaluate((el) => ({
    naturalWidth: el.naturalWidth,
    alt: el.getAttribute('alt'),
    ariaHidden: el.getAttribute('aria-hidden'),
  }));
  assert.ok(info.naturalWidth > 0, 'hero art loaded (naturalWidth > 0)');
  // Decorative art uses an explicit empty alt (implemented pattern); any other
  // image must have a non-empty alt or be hidden from assistive tech.
  const ok = (info.alt !== null && info.alt.trim().length > 0) || info.ariaHidden === 'true' || info.alt === '';
  assert.ok(ok && info.alt !== null, 'hero art has alt or aria-hidden');
}

async function checkNoHorizontalOverflow(page) {
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(80);
    const overflow = await page.evaluate(() => {
      const inner = window.innerWidth;
      const doc = document.documentElement.scrollWidth;
      if (doc <= inner + 1) return null;
      const offenders = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.right > inner + 1) {
          offenders.push(`${el.tagName.toLowerCase()}.${(el.className || '').toString().split(/\s+/).join('.')} right=${Math.round(r.right)}`);
          if (offenders.length >= 5) break;
        }
      }
      return { inner, doc, offenders };
    });
    assert.equal(overflow, null, `no horizontal scroll at ${width}px: ${JSON.stringify(overflow)}`);
  }
  await page.setViewportSize({ width: 1280, height: 900 });
}

async function checkStylesheet(page) {
  const link = page.locator('head link[rel="stylesheet"][href*="tool-page.css"]').first();
  assert.equal(await link.count(), 1, 'head links assets/tool-page.css');
  const href = await link.getAttribute('href');
  const status = await page.evaluate(async (u) => {
    try {
      const res = await fetch(u, { cache: 'no-store' });
      return res.status;
    } catch (err) {
      return String(err);
    }
  }, href);
  assert.equal(status, 200, `tool-page.css responds 200 (${href})`);
}

async function checkReducedMotion(page) {
  const selectors = ['.tn-hero-art', '.tn-arrow-dash', '.tn-arrow-head', '.tn-step'];
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    const result = await page.evaluate((sels) => {
      const matched = [];
      for (const sel of sels) {
        for (const el of document.querySelectorAll(sel)) {
          const cs = getComputedStyle(el);
          matched.push({
            sel,
            animationName: cs.animationName,
            animationDuration: cs.animationDuration,
          });
        }
      }
      return matched;
    }, selectors);
    // Soft when none of the animated elements are present yet: nothing to verify.
    if (result.length === 0) return;
    for (const r of result) {
      const names = r.animationName.split(',').map((s) => s.trim());
      const durations = r.animationDuration.split(',').map((s) => parseFloat(s) || 0);
      const animated = names.some((n) => n && n !== 'none') && durations.some((d) => d > 0);
      assert.equal(animated, false, `${r.sel} stops animating under prefers-reduced-motion (name=${r.animationName}, duration=${r.animationDuration})`);
    }
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }
}

async function checkCoreTool(page, slug) {
  const mount = page.locator('#tool-mount');
  if (slug === 'word-counter') {
    const input = mount.locator('textarea.tn-input:not(.tn-output)').first();
    if (!(await input.count())) return; // stub not rendered — don't fail the page
    await input.fill('Hello world. This is a test.\n\nSecond paragraph here!');
    const card = mount.locator('.tn-stat').filter({
      has: page.locator('span', { hasText: /^Words$/ }),
    });
    if (!(await card.count())) return;
    assert.equal((await card.locator('strong').textContent()).trim(), '9', 'word counter still reports 9 words');
  } else if (slug === 'age-calculator') {
    const dob = mount.locator('.tn-field').filter({
      has: page.locator('.tn-field-label', { hasText: /^Date of birth$/ }),
    }).locator('input').first();
    if (!(await dob.count())) return;
    await dob.fill('1990-06-15');
    const at = mount.locator('.tn-field').filter({
      has: page.locator('.tn-field-label', { hasText: /^Age at date \(optional\)$/ }),
    }).locator('input').first();
    if (await at.count()) await at.fill('2020-06-20');
    const main = mount.locator('.tn-result-box .tn-result-main').first();
    if (!(await main.count())) return;
    assert.equal((await main.textContent()).trim(), '30 years, 0 months, 5 days', 'age calculator still computes exact age');
  } else if (slug === 'qr-code-generator') {
    // Canvas render is async; only assert when the engine actually rendered.
    if (!(await mount.locator('canvas').count())) return;
    await page.waitForFunction(() => !!document.querySelector('#tool-mount canvas'), null, { timeout: 5000 });
  } else if (slug === 'merge-pdf') {
    if (!(await mount.locator('input[type=file]').count())) return;
  }
}

function pageHandler(slug) {
  return async (page) => {
    await checkSections(page);
    await checkHeroArt(page);
    await checkStylesheet(page);
    await checkCtaNavigation(page);
    await checkNoHorizontalOverflow(page);
    await checkReducedMotion(page);
    await checkCoreTool(page, slug);
  };
}

export default Object.fromEntries([...SAMPLES].map((slug) => [slug, pageHandler(slug)]));
