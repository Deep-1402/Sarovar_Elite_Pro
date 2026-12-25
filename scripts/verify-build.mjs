import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'out');
const failures = [];
const assert = (cond, msg) => {
  if (!cond) failures.push(msg);
  else console.log(`PASS  ${msg}`);
};

// 1. Config hygiene
const rootFiles = await fs.readdir(ROOT);
const nextConfigs = rootFiles.filter((f) => f.startsWith('next.config.'));
assert(nextConfigs.length === 1 && nextConfigs[0] === 'next.config.ts', `Single clean config: ${nextConfigs.join(', ')}`);

// 2. Exported routes & Hostinger .htaccess
const expectedFiles = [
  'index.html',
  'rooms/index.html',
  'halls/index.html',
  'dining/index.html',
  'gallery/index.html',
  'about/index.html',
  'testimonials/index.html',
  'contact/index.html',
  '404.html',
  '.htaccess',
];
for (const rel of expectedFiles) {
  try {
    const stat = await fs.stat(path.join(OUT, rel));
    assert(stat.size > 0, `out/${rel} exists (${(stat.size / 1024).toFixed(1)} KB)`);
  } catch {
    assert(false, `MISSING out/${rel}`);
  }
}

// 3. Exact case-sensitive disk listing of public/media
async function walk(dir, base = dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const list = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) list.push(...(await walk(full, base)));
    else list.push('/' + path.relative(base, full).replaceAll('\\', '/'));
  }
  return list;
}
const diskMedia = new Set(await walk(path.join(ROOT, 'public')));
const outMedia = new Set(await walk(path.join(OUT, 'media'), OUT));
assert(outMedia.size === 31, `out/media contains exact 31 WebP assets (found ${outMedia.size})`);

// 4. Data integrity checks
const site = JSON.parse(await fs.readFile(path.join(ROOT, 'data/site.json'), 'utf8'));
const rooms = JSON.parse(await fs.readFile(path.join(ROOT, 'data/rooms.json'), 'utf8'));
const halls = JSON.parse(await fs.readFile(path.join(ROOT, 'data/halls.json'), 'utf8'));
const dining = JSON.parse(await fs.readFile(path.join(ROOT, 'data/dining.json'), 'utf8'));
const gallery = JSON.parse(await fs.readFile(path.join(ROOT, 'data/gallery.json'), 'utf8'));
const pages = JSON.parse(await fs.readFile(path.join(ROOT, 'data/pages.json'), 'utf8'));

assert(site.whatsappEnabled === false, 'site.json whatsappEnabled defaults to false');
const roomSum = rooms.reduce((s, r) => s + (r.roomCount ?? 0), 0);
assert(rooms.length === 4 && roomSum === 26, `rooms.json has 4 types totalling 26 rooms (got ${rooms.length}, ${roomSum})`);
const caps = halls.map((h) => h.capacity).sort((a, b) => b - a);
assert(halls.length === 3 && JSON.stringify(caps) === '[300,100,50]', `halls.json has 3 halls [300,100,50] (got ${JSON.stringify(caps)})`);

const allDishes = dining.categories.flatMap((c) => c.items);
const dishIds = new Set(allDishes.map((d) => d.id));
assert(dining.categories.length === 13 && allDishes.length === 240, `dining.json has 13 categories & 240 dishes (got ${dining.categories.length}, ${allDishes.length})`);
assert(dishIds.size === 240, `Zero duplicate dish IDs (unique=${dishIds.size})`);
assert(allDishes.every((d) => d.isVeg === true), 'All 240 dishes marked 100% pure vegetarian');
assert(allDishes.every((d) => d.price === null || (typeof d.price === 'number' && d.price > 0)), 'All dish prices null or positive finite numbers');

assert(gallery.length === 4, `gallery.json has exactly 4 categories (got ${gallery.length})`);
assert(!gallery.some((c) => /instagram/i.test(c.id) || /instagram/i.test(c.label)), 'Zero Instagram category in gallery.json');
const galleryItems = gallery.flatMap((c) => c.items);
assert(galleryItems.every((i) => i.type === 'image'), 'Zero videos included in Phase 1 gallery.json');
assert(galleryItems.every((i) => i.width > 0 && i.height > 0), 'Every gallery item has exact width & height');

// 5. Case-exact media path verification across ALL JSON files
const jsonBlob = JSON.stringify({ rooms, halls, dining, gallery, pages });
const referencedMedia = new Set([...jsonBlob.matchAll(/\/media\/[A-Za-z0-9_./-]+\.webp/g)].map((m) => m[0]));
for (const ref of referencedMedia) {
  assert(diskMedia.has(ref), `Case-exact media exists: ${ref}`);
}
for (const file of outMedia) {
  assert(referencedMedia.has(file), `No orphan WebP asset: ${file}`);
}

// 6. Rendered HTML hygiene (wa.me, dead href="#", royals leaks)
const forbidden = ["Royal's", 'royals_inn', '92741', '95587', 'Eru Aat', 'DGVCL', 'href="#"'];
if (site.whatsappEnabled === false) forbidden.push('wa.me/');
for (const rel of expectedFiles.filter((f) => f.endsWith('.html'))) {
  const html = await fs.readFile(path.join(OUT, rel), 'utf8');
  for (const token of forbidden) {
    assert(!html.includes(token), `out/${rel} free of "${token}"`);
  }
}

// 7. Source code check for accidental royals leftovers
const srcFiles = [
  ...(await walk(path.join(ROOT, 'app'), ROOT)),
  ...(await walk(path.join(ROOT, 'components'), ROOT)),
  ...(await walk(path.join(ROOT, 'lib'), ROOT)),
  ...(await walk(path.join(ROOT, 'contexts'), ROOT)),
];
for (const sf of srcFiles) {
  const code = await fs.readFile(path.join(ROOT, sf.slice(1)), 'utf8');
  for (const token of ["Royal's", 'royals_inn', '92741', '95587', 'Eru Aat', 'DGVCL', 'ThemeContext', 'BrandLogo']) {
    if (code.includes(token)) failures.push(`Source ${sf} contains leftover token "${token}"`);
  }
}
assert(true, `Scanned ${srcFiles.length} source files for leftover royals tokens`);

console.log(`\n${failures.length === 0 ? 'ALL CHECKS PASSED' : `FAILED (${failures.length}):\n  - ` + failures.join('\n  - ')}`);
if (failures.length > 0) process.exit(1);
