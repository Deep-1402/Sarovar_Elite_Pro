import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'Images_and_Videos');
const OUT_DIR = path.join(ROOT, 'public', 'media');

/**
 * Curated, visually verified media manifest.
 * - Original Images_and_Videos/ is NEVER modified or deleted.
 * - Optional crop coordinates are fractions (0..1) relative to source width/height,
 *   precisely removing social marketing text/logos while preserving subjects.
 * - All outputs are clean, lowercase, kebab-case WebP assets in 4 categories:
 *   rooms | lobby | banquet | dining
 */
const ASSETS = [
  // ── 1. ROOMS (11) ──────────────────────────────────────────────────────────
  { src: 'Hotel_Images (2).jpeg', out: 'rooms/suite-olive-wide.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (3).jpeg', out: 'rooms/suite-olive-lounge.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (17).jpeg', out: 'rooms/suite-olive-bed-detail.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (4).jpeg', out: 'rooms/room-navy-king-day.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (8).jpeg', out: 'rooms/room-navy-king-evening.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (7).jpeg', out: 'rooms/suite-navy-sitting-area.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (21).jpeg', out: 'rooms/room-navy-suite-day.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (9).jpeg', out: 'rooms/room-navy-suite-evening.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (15).jpeg', out: 'rooms/room-navy-balcony-view.webp', maxW: 1600, q: 84 },
  { src: 'Hotel_Images (18).jpeg', out: 'rooms/room-private-balcony.webp', maxW: 1600, q: 84 },
  {
    src: 'sarovar__elite_2026-10-22_10-00-06_4013306229455427594_22671215216.jpg',
    out: 'rooms/room-rattan-olive-corner.webp',
    crop: { left: 0, top: 0.295, width: 1, height: 0.705 },
    maxW: 1400,
    q: 84,
  },

  // ── 2. LOBBY & SPACES (7) ─────────────────────────────────────────────────
  {
    src: 'sarovar__elite_2026-10-20_18-54-45_4012125778498319156_22671215216.jpg',
    out: 'lobby/exterior-facade-day.webp',
    crop: { left: 0, top: 0.295, width: 1, height: 0.705 },
    maxW: 1600,
    q: 84,
  },
  { src: 'Hotel_Images (11).jpeg', out: 'lobby/lobby-reception-chandelier.webp', maxW: 1000, q: 84 },
  { src: 'Hotel_Images (13).jpeg', out: 'lobby/lobby-atrium-lounge.webp', maxW: 1000, q: 84 },
  { src: 'Hotel_Images (12).jpeg', out: 'lobby/lobby-entrance-planters.webp', maxW: 1000, q: 84 },
  { src: 'Hotel_Images (20).jpeg', out: 'lobby/washroom-rain-shower.webp', maxW: 1400, q: 84 },
  { src: 'Hotel_Images (1).jpeg', out: 'lobby/washroom-vanity-angle.webp', maxW: 1400, q: 84 },
  { src: 'Hotel_Images (5).jpeg', out: 'lobby/washroom-marble-portrait.webp', maxW: 1000, q: 84 },

  // ── 3. BANQUET & EVENTS (2) ───────────────────────────────────────────────
  {
    src: 'sarovar__elite_2026-12-10_12-30-08_4048895748283443137_22671215216_3.jpg',
    out: 'banquet/banquet-wedding-stage.webp',
    crop: { left: 0, top: 0.225, width: 1, height: 0.775 },
    maxW: 1500,
    q: 84,
  },
  {
    src: 'sarovar__elite_2026-12-10_12-30-08_4048895748417742998_22671215216_4.jpg',
    out: 'banquet/banquet-round-tables.webp',
    crop: { left: 0, top: 0.235, width: 1, height: 0.765 },
    maxW: 1500,
    q: 84,
  },

  // ── 4. DINING (11) ────────────────────────────────────────────────────────
  { src: 'Hotel_Images (19).jpeg', out: 'dining/dining-hall-interiors.webp', maxW: 1000, q: 84 },
  { src: 'Hotel_Images (14).jpeg', out: 'dining/dining-mocktail-counter.webp', maxW: 1000, q: 84 },
  {
    src: 'sarovar__elite_2026-11-02_12-12-02_4021345167675783899_22671215216.jpg',
    out: 'dining/dining-signature-spread.webp',
    crop: { left: 0, top: 0.265, width: 1, height: 0.735 },
    maxW: 1400,
    q: 84,
  },
  {
    src: 'sarovar__elite_2026-11-23_17-30-03_4036725516248621211_22671215216.jpg',
    out: 'dining/dish-paneer-signature.webp',
    crop: { left: 0, top: 0.34, width: 1, height: 0.56 },
    maxW: 1400,
    q: 84,
  },
  {
    src: 'sarovar__elite_2026-12-12_11-03-37_4050301732714998211_22671215216_2.jpg',
    out: 'dining/dish-paneer-tikka-platter.webp',
    crop: { left: 0.135, top: 0.275, width: 0.73, height: 0.44 },
    maxW: 1200,
    q: 85,
  },
  {
    src: 'sarovar__elite_2026-10-28_15-21-17_4017816533627366497_22671215216.jpg',
    out: 'dining/dish-pink-sauce-pasta.webp',
    crop: { left: 0, top: 0.255, width: 1, height: 0.645 },
    maxW: 1300,
    q: 84,
  },
  {
    src: 'sarovar__elite_2026-11-05_17-15-06_4023672034726378020_22671215216.jpg',
    out: 'dining/dish-cheese-rice.webp',
    crop: { left: 0, top: 0.275, width: 1, height: 0.62 },
    maxW: 1300,
    q: 84,
  },
  {
    src: 'sarovar__elite_2026-12-20_16-30-06_4056264281066810204_22671215216_2.jpg',
    out: 'dining/dish-garden-salad.webp',
    crop: { left: 0, top: 0, width: 1, height: 0.80 },
    maxW: 1200,
    q: 84,
  },
  {
    src: 'sarovar__elite_2026-11-17_12-30-06_4032225890151668954_22671215216.jpg',
    out: 'dining/mocktail-berry-coupe.webp',
    crop: { left: 0, top: 0.265, width: 1, height: 0.635 },
    maxW: 1200,
    q: 84,
  },
  {
    src: 'sarovar__elite_2026-12-08_13-30-13_4047476432890679428_22671215216.jpg',
    out: 'dining/mocktail-blue-citrus.webp',
    crop: { left: 0, top: 0.295, width: 1, height: 0.60 },
    maxW: 1200,
    q: 84,
  },
  {
    src: 'sarovar__elite_2026-12-16_16-35-45_4053368030279883481_22671215216.jpg',
    out: 'dining/dining-wok-flame.webp',
    crop: { left: 0, top: 0, width: 0.625, height: 0.89 },
    maxW: 1000,
    q: 84,
  },
];

async function run() {
  let totalBytes = 0;
  const manifest = [];

  for (const item of ASSETS) {
    const inputPath = path.join(SRC_DIR, item.src);
    const outputPath = path.join(OUT_DIR, item.out);
    await fs.mkdir(path.dirname(outputPath), { recursive: true });

    let pipeline = sharp(inputPath).rotate();
    const meta = await pipeline.metadata();

    if (item.crop && meta.width && meta.height) {
      const left = Math.round(meta.width * item.crop.left);
      const top = Math.round(meta.height * item.crop.top);
      const width = Math.min(meta.width - left, Math.round(meta.width * item.crop.width));
      const height = Math.min(meta.height - top, Math.round(meta.height * item.crop.height));
      pipeline = pipeline.extract({ left, top, width, height });
    }

    const info = await pipeline
      .resize({ width: item.maxW, withoutEnlargement: true })
      .webp({ quality: item.q, effort: 5 })
      .toFile(outputPath);

    totalBytes += info.size;
    const orientation =
      info.width > info.height * 1.1 ? 'landscape' : info.height > info.width * 1.1 ? 'portrait' : 'square';

    manifest.push({
      file: `/media/${item.out}`,
      w: info.width,
      h: info.height,
      orientation,
      kb: Number((info.size / 1024).toFixed(1)),
    });

    console.log(`OK  ${item.out.padEnd(40)} ${info.width}x${info.height} (${orientation}) ${(info.size / 1024).toFixed(1)} KB`);
  }

  console.log(`\nDONE: ${ASSETS.length} WebP assets -> ${(totalBytes / 1024 / 1024).toFixed(2)} MB total`);
  await fs.writeFile(path.join(ROOT, 'scripts', 'media-manifest.json'), JSON.stringify(manifest, null, 2));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
