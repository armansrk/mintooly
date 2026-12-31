/* Ping IndexNow (Bing, Yandex, Seznam) with every URL in sitemap.xml.
   The key file lives in the site root as <key>.txt and is served at /<key>.txt. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = 'toolkitsmith.com';
const keyFile = fs.readdirSync(ROOT).find((name) => /^[a-f0-9]{32}\.txt$/.test(name));
if (!keyFile) {
  console.error('IndexNow key file not found (expected <32 hex>.txt in the site root).');
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, '');
const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) {
  console.error('No URLs found in sitemap.xml');
  process.exit(1);
}
const payload = {
  host: HOST,
  key,
  keyLocation: `https://${HOST}/${keyFile}`,
  urlList
};
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});
console.log(`IndexNow: submitted ${urlList.length} URLs for ${HOST} -> HTTP ${response.status} ${response.statusText}`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
