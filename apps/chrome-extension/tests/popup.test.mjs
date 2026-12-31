import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const here = dirname(fileURLToPath(import.meta.url));
const extRoot = resolve(here, '..');
const extension = join(extRoot, 'extension');

const data = JSON.parse(readFileSync(join(extension, 'tools.json'), 'utf8'));
const html = readFileSync(join(extension, 'popup.html'), 'utf8');
const script = readFileSync(join(extension, 'popup.js'), 'utf8');

let failures = 0;
function check(ok, label) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
  if (!ok) failures += 1;
}

const tick = () => new Promise((resolveTick) => setTimeout(resolveTick, 0));

const dom = new JSDOM(html, { url: 'chrome-extension://toolkitsmith/popup.html', runScripts: 'outside-only' });
const { window } = dom;
const document = window.document;
const opened = [];

window.chrome = {
  runtime: { getURL: (path) => `chrome-extension://toolkitsmith/${path}` },
  tabs: { create: (options) => opened.push(options.url) },
  storage: { local: { get: (key, cb) => cb({}), set: () => {} } },
};
window.fetch = async () => ({ ok: true, status: 200, json: async () => data });
window.open = (url) => opened.push(url);

window.eval(script);
await tick();
await tick();

const items = () => document.querySelectorAll('#list li').length;
const status = () => document.getElementById('status').textContent;
const search = document.getElementById('search');

check(items() === data.tools.length, `full catalog renders: ${items()} list items for ${data.tools.length} tools`);
check(status() === `${data.tools.length} tools`, `status line reads "${status()}"`);
check(document.querySelectorAll('#chips .chip').length === data.categories.length + 1, `category chips rendered: ${document.querySelectorAll('#chips .chip').length}`);
check(document.getElementById('empty').hidden === true, 'empty state hidden while results exist');

const expectedFor = (q) => data.tools.filter((tool) => {
  const text = [tool.title, tool.slug, tool.description, tool.category, tool.categoryName, tool.keywords].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).every((part) => text.includes(part));
});
const typeQuery = async (q) => {
  search.value = q;
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
  await tick();
};

for (const query of ['merge pdf', 'base64', 'qr code']) {
  await typeQuery(query);
  const expected = expectedFor(query);
  check(items() === expected.length, `search "${query}" → ${items()} results (expected ${expected.length})`);
  check(expected.length > 0 && expected.length < data.tools.length, `search "${query}" actually narrows the list`);
}

await typeQuery('merge pdf');
const firstSlug = document.querySelector('#list li button').getAttribute('data-slug');
opened.length = 0;
search.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
check(opened[0] === `https://toolkitsmith.com/tools/${firstSlug}/`, `Enter opens the first result: ${opened[0]}`);

opened.length = 0;
document.querySelector('#list li button').click();
check(opened[0] === `https://toolkitsmith.com/tools/${firstSlug}/`, `clicking a tool opens its page: ${opened[0]}`);

await typeQuery('');
[...document.querySelectorAll('#chips .chip')].find((el) => el.getAttribute('data-category') === 'text').click();
await tick();
const textCount = data.tools.filter((tool) => tool.category === 'text').length;
check(items() === textCount, `category chip "text" shows ${items()} tools (expected ${textCount})`);
const activeChip = [...document.querySelectorAll('#chips .chip')].find((el) => el.getAttribute('data-category') === 'text');
check(activeChip.getAttribute('aria-pressed') === 'true', 'active category chip reports aria-pressed="true"');

await typeQuery('zzzz-no-such-tool');
check(items() === 0 && document.getElementById('empty').hidden === false, 'no-match query renders the empty state');

await typeQuery('');
[...document.querySelectorAll('#chips .chip')].find((el) => el.getAttribute('data-category') === 'all').click();
await tick();
check(items() === data.tools.length, `"All" chip restores ${items()} tools`);

opened.length = 0;
document.getElementById('open-site').click();
check(opened[0] === 'https://toolkitsmith.com', `footer button opens ${opened[0]}`);

const urls = data.tools.map((tool) => `https://toolkitsmith.com/tools/${tool.slug}/`);
check(new Set(urls).size === data.tools.length, 'every tool maps to a unique URL');

console.log(failures === 0 ? '\nALL DOM CHECKS PASSED' : `\n${failures} DOM CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
