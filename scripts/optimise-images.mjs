// Runs after `astro build` (see package.json).
// For every JPEG in dist/, makes WebP copies at 480, 800, 1200 and 1600px wide,
// then adds a srcset to every <img> that points at a JPEG, so phones download
// a small file and big screens a big one. The original JPEG stays as a fallback.
import sharp from 'sharp';
import { readFile, writeFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve('dist');
const WIDTHS = [480, 800, 1200, 1600];
const DEFAULT_SIZES = '(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw';

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = await walk(DIST);
const variants = new Map(); // "/fleet/x.jpg" -> [[url, width], ...]
const dims = new Map(); // "/fleet/x.jpg" -> [width, height] as displayed (EXIF rotation applied)

for (const f of files.filter((f) => /\.jpe?g$/i.test(f))) {
  const meta = await sharp(f).metadata();
  const list = [];
  for (const w of WIDTHS) {
    if (w > meta.width && list.length) break;
    const width = Math.min(w, meta.width);
    const outFile = f.replace(/\.jpe?g$/i, `.w${width}.webp`);
    try { await stat(outFile); } catch {
      await sharp(f).rotate().resize({ width }).webp({ quality: 72 }).toFile(outFile);
    }
    list.push(['/' + path.relative(DIST, outFile).split(path.sep).join('/'), width]);
    if (width === meta.width) break;
  }
  const key = '/' + path.relative(DIST, f).split(path.sep).join('/');
  variants.set(key, list);
  const turned = (meta.orientation || 1) >= 5;
  dims.set(key, turned ? [meta.height, meta.width] : [meta.width, meta.height]);
}

let pages = 0;
for (const f of files.filter((f) => f.endsWith('.html'))) {
  let html = await readFile(f, 'utf8');
  const updated = html.replace(/<img\b[^>]*>/g, (tag) => {
    const m = tag.match(/\ssrc="([^"]+\.jpe?g)"/i);
    if (!m || !variants.has(m[1])) return tag;
    // Width and height let the browser reserve space before the photo arrives.
    // Only added where neither is set; global CSS keeps height:auto so this never stretches a photo.
    let extra = '';
    if (!/\swidth=/.test(tag) && !/\sheight=/.test(tag)) {
      const [w, h] = dims.get(m[1]);
      extra += ` width="${w}" height="${h}"`;
    }
    if (!/\ssrcset=/.test(tag)) {
      const srcset = variants.get(m[1]).map(([u, w]) => `${u} ${w}w`).join(', ');
      const sizes = /\ssizes=/.test(tag) ? '' : ` sizes="${DEFAULT_SIZES}"`;
      extra = ` srcset="${srcset}"${sizes}` + extra;
    }
    return extra ? tag.replace(/<img\b/, `<img${extra}`) : tag;
  });
  if (updated !== html) { await writeFile(f, updated); pages++; }
}
console.log(`optimise-images: ${variants.size} photos, ${pages} pages updated`);
