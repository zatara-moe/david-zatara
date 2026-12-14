// Builds web delivery files for the illustrated world from the original PNG artwork.
//
// The original PNGs stay in the artwork production archive (outside this repo).
// This script reads them and writes AVIF and WebP files at a few widths into
// public/world/art/<asset>/<version>/, which is what the site serves.
//
// Usage:  node scripts/world-art.mjs <folder with the original PNGs>
//
// To swap in corrected artwork: put the new PNG in the folder, add a line below with a
// new version name, run this script, then change the version in src/world/art.ts.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2];
if (!SRC) { console.error('Give the folder that holds the original PNGs.'); process.exit(1); }
const OUT = path.join(process.cwd(), 'public/world/art');

/* asset id, version, source file (relative to SRC), widths to make, keep transparency, optional crop {left, top, width, height}.
   Crops are for temporary concept artwork cut from the reference boards (A01–A03); the reference files themselves are never changed. */
const JOBS = [
  ['B01', 'v04', 'v04/homepage/desktop/B01-arrival-v2.png', [960, 1400, 1774]],
  ['C01', 'v04', 'v04/homepage/mobile/C01-arrival.png', [540, 820, 1086]],
  ['B02', 'b02-r1', 'b02/B02.png', [960, 1400, 1774]],
  ['C02', 'v04', 'v04/homepage/mobile/C02-design-studio.png', [540, 820, 1086]],
  ['E01', 'v1', 'dev/E01-monitor-cutout.png', [600, 1100], true],
  ['E02', 'v1', 'dev/E02-tablet-cutout.png', [480, 900], true],
  ['E03', 'v1', 'dev/E03-phone-cutout.png', [260, 520], true],
  // Temporary concept artwork (second experience concept, /world/v2/). Replace with production art.
  ['A01', 'ref', 'v04/art-direction/A01-master-world.png', [900, 1400, 1774]],
  ['T09', 'a03-dusk', 'v04/art-direction/A03-lighting-text-free.png', [887], false, { left: 890, top: 447, width: 881, height: 437 }],
  ['F01', 'a01-crop', 'v04/art-direction/A01-master-world.png', [480], false, { left: 0, top: 250, width: 480, height: 400 }],
  ['P-design-development', 'a02', 'v04/art-direction/A02-architecture.png', [480, 760], false, { left: 776, top: 8, width: 752, height: 325 }],
  ['P-digital-products', 'a02', 'v04/art-direction/A02-architecture.png', [480, 760], false, { left: 8, top: 8, width: 752, height: 325 }],
  ['P-directories', 'a02', 'v04/art-direction/A02-architecture.png', [480, 760], false, { left: 8, top: 352, width: 752, height: 312 }],
  ['P-education', 'a02', 'v04/art-direction/A02-architecture.png', [480, 760], false, { left: 776, top: 352, width: 752, height: 312 }],
  ['P-faith-community', 'a02', 'v04/art-direction/A02-architecture.png', [480, 760], false, { left: 8, top: 700, width: 752, height: 316 }],
  ['P-publishing-wellbeing', 'a02', 'v04/art-direction/A02-architecture.png', [480, 760], false, { left: 776, top: 700, width: 752, height: 316 }],
  ['P-business-automation', 'a01', 'v04/art-direction/A01-master-world.png', [480], false, { left: 1270, top: 300, width: 504, height: 240 }],
];

const only = process.argv[3]; // optional: build only ids starting with this
for (const [id, version, file, widths, alpha, crop] of JOBS) {
  if (only && !id.startsWith(only)) continue;
  const dir = path.join(OUT, id, version);
  fs.mkdirSync(dir, { recursive: true });
  const src = path.join(SRC, file);
  for (const w of widths) {
    const base = (crop ? sharp(src).extract(crop) : sharp(src)).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: alpha ? 60 : 55, effort: 6 }).toFile(path.join(dir, `${id}-${w}.avif`));
    await base.clone().webp({ quality: alpha ? 82 : 78, alphaQuality: 90 }).toFile(path.join(dir, `${id}-${w}.webp`));
  }
  console.log(id, version, widths.join(', '));
}
