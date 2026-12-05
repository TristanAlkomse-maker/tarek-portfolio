// Converts the raw PNG/JPG assets into optimised WebP files under public/images.
// Usage: node scripts/convert-images.mjs [sourceDir]
// Originals stay outside public/ (default source: ../portfolio-assets).
import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve(process.argv[2] ?? '../portfolio-assets');
const OUT = path.resolve('public');
const Q = 82;

/** [source, destination, options] */
const jobs = [
  ['profile/tarek.jpg', 'images/profile/tarek.webp', { width: 1100 }],
  ['projects/hm-mall/02-fashion.png', 'images/projects/hm-mall/02-fashion.webp', {}],
  ['projects/hm-mall/03-catalog.png', 'images/projects/hm-mall/03-catalog.webp', {}],
  ['projects/hm-mall/04-offers.png', 'images/projects/hm-mall/04-offers.webp', {}],
  ['projects/hm-mall/05-mobile.png', 'images/projects/hm-mall/05-mobile.webp', { width: 780 }],
  ['projects/hm-mall/06-admin-login.png', 'images/projects/hm-mall/06-admin-login.webp', {}],
  ['projects/mazad/01-home.png', 'images/projects/mazad/01-home.webp', {}],
  ['projects/mazad/02-browse-filters.png', 'images/projects/mazad/02-browse-filters.webp', {}],
  ['projects/mazad/03-mobile.png', 'images/projects/mazad/03-mobile.webp', { width: 780 }],
  ['projects/packagetrack/01-dashboard.png', 'images/projects/packagetrack/01-dashboard.webp', {}],
  ['projects/packagetrack/02-mobile.png', 'images/projects/packagetrack/02-mobile.webp', { width: 780 }],
  // Salahiyati: the capture is a phone mock on beige; keep only the real screen.
  ['projects/salahiyati/01-mobile.png', 'images/projects/salahiyati/01-mobile.webp', { extract: { left: 362, top: 792, width: 446, height: 950 } }],
  ...['home', 'store', 'cart', 'tracking', 'login'].map((n) => [`projects/tawsil/${n}.png`, `images/projects/tawsil/${n}.webp`, { width: 780 }]),
  // ---- Round 2: screenshots taken by Tarek (assets/new). Browser crops are trimmed of
  // their thin uneven dark edges; boxes were measured per file (left, top, width, height).
  ['new/hm-mall/hero-a.png', 'images/projects/hm-mall/hero-a.webp', { extract: { left: 0, top: 9, width: 1895, height: 854 }, width: 1600 }],
  ['new/hm-mall/hero-b.png', 'images/projects/hm-mall/hero-b.webp', { extract: { left: 2, top: 7, width: 1339, height: 806 } }],
  // Amar Cars: drop the black browser bands but keep a little breathing room above the nav.
  ['new/amar-cars/01-home.png', 'images/projects/amar-cars/01-home.webp', { extract: { left: 17, top: 40, width: 1879, height: 840 }, width: 1600 }],
  ['new/amar-cars/02-inventory.png', 'images/projects/amar-cars/02-inventory.webp', { extract: { left: 5, top: 20, width: 773, height: 847 } }],
  ['new/amar-cars/03-car-details.png', 'images/projects/amar-cars/03-car-details.webp', { extract: { left: 0, top: 14, width: 637, height: 845 } }],
  ['new/amar-cars/04-mobile.png', 'images/projects/amar-cars/04-mobile.webp', { extract: { left: 13, top: 28, width: 510, height: 869 } }],
  ['new/natura-tourism/01-home.png', 'images/projects/natura-tourism/01-home.webp', { width: 1600 }],
  ['new/natura-tourism/02-packages.png', 'images/projects/natura-tourism/02-packages.webp', { extract: { left: 0, top: 1, width: 1875, height: 869 }, width: 1600 }],
  ['new/natura-tourism/03-day-tours.png', 'images/projects/natura-tourism/03-day-tours.webp', { extract: { left: 0, top: 3, width: 768, height: 863 } }],
  ['new/natura-tourism/04-mobile.png', 'images/projects/natura-tourism/04-mobile.webp', { extract: { left: 1, top: 0, width: 386, height: 795 } }],
  ['new/reka-market/01-home.png', 'images/projects/reka-market/01-home.webp', { width: 1600 }],
  ['new/reka-market/02-mobile.png', 'images/projects/reka-market/02-mobile.webp', {}],
  // Barber & Co.: the capture includes a phone bezel; keep only the screen (our CSS frame adds its own).
  ['new/barber-co/01-home-mobile.png', 'images/projects/barber-co-app/01-home-mobile.webp', { extract: { left: 22, top: 23, width: 386, height: 867 } }],
  // Login UI practice project. 02-mobile already contains its own phone frame (transparent corners kept).
  ['new/login-ui/01-desktop.png', 'images/projects/login-ui/01-desktop.webp', { width: 1600 }],
  ['new/login-ui/02-mobile.png', 'images/projects/login-ui/02-mobile.webp', { keyCorners: true }],
  ...['home', 'reminder', 'chat'].map((n) => [`projects/dawaee/${n}.png`, `images/projects/dawaee/${n}.webp`, { width: 780 }]),
];

/**
 * Makes the flat background around a phone mock-up transparent: flood-fills from the four
 * corners, clearing pixels close to the corner colour (the device frame itself stops the fill).
 */
async function keyCorners(input) {
  const { data, info } = await input.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const at = (x, y) => (y * w + x) * 4;
  const ref = data.slice(0, 3);
  const close = (i) => Math.abs(data[i] - ref[0]) + Math.abs(data[i + 1] - ref[1]) + Math.abs(data[i + 2] - ref[2]) < 24;
  const seen = new Uint8Array(w * h);
  const stack = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]];
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h || seen[y * w + x]) continue;
    seen[y * w + x] = 1;
    const i = at(x, y);
    if (!close(i)) continue;
    data[i + 3] = 0;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } });
}

for (const [src, dest, opts] of jobs) {
  const out = path.join(OUT, dest);
  await mkdir(path.dirname(out), { recursive: true });
  let img = sharp(path.join(SRC, src));
  if (opts.extract) img = img.extract(opts.extract);
  if (opts.keyCorners) img = await keyCorners(img);
  if (opts.width) img = img.resize({ width: opts.width, withoutEnlargement: true });
  const info = await img.webp({ quality: Q, effort: 5 }).toFile(out);
  console.log(`${dest}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}

await mkdir(path.join(OUT, 'documents'), { recursive: true });
await copyFile(path.join(SRC, 'documents/Tarek-Mukhtar-CV.pdf'), path.join(OUT, 'documents/Tarek-Mukhtar-CV.pdf'));
console.log('documents/Tarek-Mukhtar-CV.pdf copied');
