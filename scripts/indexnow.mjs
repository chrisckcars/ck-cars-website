// Tells Bing (and other IndexNow search engines) which pages changed in this deploy.
// Usage: node scripts/indexnow.mjs <previous-hashes.json> <new-hashes.json>
// Compares a hash of each page in the sitemap with the last deploy, and submits new, changed
// and removed addresses. The first run (no previous file) submits every page.
// Never fails the deploy: any problem is logged and the script exits 0.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const [prevFile, nextFile] = process.argv.slice(2);
const SITE = 'https://www.ck-cars.co.uk';
const HOST = 'www.ck-cars.co.uk';

const keyFile = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) { console.log('indexnow: no key file in public/, skipping'); process.exit(0); }
const key = keyFile.replace('.txt', '');

// Pages Google and Bing should know about: everything listed in the built sitemap.
const sitemap = readdirSync('dist').filter((f) => /^sitemap-\d+\.xml$/.test(f))
  .map((f) => readFileSync(`dist/${f}`, 'utf8')).join('');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const hashes = {};
for (const u of urls) {
  const path = new URL(u).pathname;
  const file = `dist${path}${path.endsWith('/') ? 'index.html' : ''}`;
  if (!existsSync(file)) continue;
  hashes[u] = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 16);
}
writeFileSync(nextFile, JSON.stringify(hashes));

let prev = {};
try { prev = JSON.parse(readFileSync(prevFile, 'utf8')); } catch { /* first run */ }
const changed = Object.keys(hashes).filter((u) => prev[u] !== hashes[u]);
const removed = Object.keys(prev).filter((u) => !(u in hashes));
const urlList = [...changed, ...removed];

if (!urlList.length) { console.log('indexnow: no pages changed'); process.exit(0); }
console.log(`indexnow: submitting ${changed.length} new or changed and ${removed.length} removed pages`);
urlList.slice(0, 50).forEach((u) => console.log('  ' + u));

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${keyFile}`, urlList: urlList.slice(0, 10000) }),
  });
  console.log(`indexnow: response ${res.status}`);
  // 200 or 202 means accepted. Anything else: keep the old hashes so these pages are sent again next time.
  if (!res.ok) writeFileSync(nextFile, JSON.stringify(prev));
} catch (e) {
  console.log('indexnow: request failed, will retry next deploy: ' + e.message);
  // Keep the old hashes so these pages are sent again next time.
  writeFileSync(nextFile, JSON.stringify(prev));
}
