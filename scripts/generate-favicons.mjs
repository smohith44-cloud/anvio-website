import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SOURCE_LOGO = path.join(ROOT, 'src', 'assets', 'logo', 'anvio-logo-transparent.png');
const PUBLIC_DIR = path.join(ROOT, 'public');

const NAVY = { r: 10, g: 16, b: 32, alpha: 1 };

async function extractRingEmblem() {
  const { data, info } = await sharp(SOURCE_LOGO)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h, channels: c } = info;
  const colEmpty = (x) => {
    for (let y = 0; y < h; y += 1) {
      if (data[(y * w + x) * c + 3] > 10) return false;
    }
    return true;
  };

  // Locate the gap after the "I" in ANVIO and crop the circular ring emblem above "TECH"
  let x0 = Math.floor(w * 0.65);
  while (x0 < w && !colEmpty(x0)) x0 += 1;
  while (x0 < w && colEmpty(x0)) x0 += 1;

  let x1 = w - 1;
  while (x1 > x0 && colEmpty(x1)) x1 -= 1;

  const rowEmpty = (y) => {
    for (let x = x0; x <= x1; x += 1) {
      if (data[(y * w + x) * c + 3] > 10) return false;
    }
    return true;
  };

  let y0 = 0;
  while (y0 < h && rowEmpty(y0)) y0 += 1;
  let y1 = y0;
  while (y1 < h && !rowEmpty(y1)) y1 += 1;
  y1 -= 1;

  const pad = 4;
  const left = Math.max(0, x0 - pad);
  const top = Math.max(0, y0 - pad);
  const extractWidth = Math.min(w - left, x1 - x0 + 1 + pad * 2);
  const extractHeight = Math.min(h - top, y1 - y0 + 1 + pad * 2);

  return sharp(SOURCE_LOGO)
    .extract({ left, top, width: extractWidth, height: extractHeight })
    .png()
    .toBuffer();
}

async function renderIcon(ringBuffer, { size, ringRatio, rounded }) {
  const ringMax = Math.max(1, Math.round(size * ringRatio));
  const resizedRing = await sharp(ringBuffer)
    .resize(ringMax, ringMax, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const offset = Math.floor((size - ringMax) / 2);

  let canvas = sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: NAVY,
    },
  }).composite([{ input: resizedRing, left: offset, top: offset }]);

  if (rounded) {
    const radius = Math.max(2, Math.round(size * 0.22));
    const maskSvg = Buffer.from(
      `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="white"/></svg>`
    );
    const composedBuf = await canvas.png().toBuffer();
    canvas = sharp(composedBuf).composite([{ input: maskSvg, blend: 'dest-in' }]);
  }

  return canvas.png().toBuffer();
}

function buildIco(pngEntries) {
  // ICONDIR (6 bytes) + N * ICONDIRENTRY (16 bytes) + PNG payloads
  const count = pngEntries.length;
  const headerSize = 6 + count * 16;
  const header = Buffer.alloc(headerSize);

  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = ICO
  header.writeUInt16LE(count, 4);

  let offset = headerSize;
  pngEntries.forEach((entry, idx) => {
    const entryOffset = 6 + idx * 16;
    const dim = entry.size >= 256 ? 0 : entry.size;
    header.writeUInt8(dim, entryOffset + 0);
    header.writeUInt8(dim, entryOffset + 1);
    header.writeUInt8(0, entryOffset + 2); // color palette
    header.writeUInt8(0, entryOffset + 3); // reserved
    header.writeUInt16LE(1, entryOffset + 4); // color planes
    header.writeUInt16LE(32, entryOffset + 6); // bits per pixel
    header.writeUInt32LE(entry.buffer.length, entryOffset + 8);
    header.writeUInt32LE(offset, entryOffset + 12);
    offset += entry.buffer.length;
  });

  return Buffer.concat([header, ...pngEntries.map((e) => e.buffer)]);
}

async function main() {
  const ringBuffer = await extractRingEmblem();

  const icon16 = await renderIcon(ringBuffer, { size: 16, ringRatio: 0.76, rounded: true });
  const icon32 = await renderIcon(ringBuffer, { size: 32, ringRatio: 0.76, rounded: true });
  const icon48 = await renderIcon(ringBuffer, { size: 48, ringRatio: 0.68, rounded: true });
  const apple180 = await renderIcon(ringBuffer, { size: 180, ringRatio: 0.62, rounded: false });
  const icon192 = await renderIcon(ringBuffer, { size: 192, ringRatio: 0.68, rounded: true });
  const icon512 = await renderIcon(ringBuffer, { size: 512, ringRatio: 0.68, rounded: true });
  const icon192Maskable = await renderIcon(ringBuffer, { size: 192, ringRatio: 0.58, rounded: false });
  const icon512Maskable = await renderIcon(ringBuffer, { size: 512, ringRatio: 0.58, rounded: false });

  const icoBuffer = buildIco([
    { size: 16, buffer: icon16 },
    { size: 32, buffer: icon32 },
    { size: 48, buffer: icon48 },
  ]);

  const outputs = [
    ['favicon.ico', icoBuffer],
    ['favicon-16.png', icon16],
    ['favicon-32.png', icon32],
    ['apple-touch-icon.png', apple180],
    ['icon-192.png', icon192],
    ['icon-512.png', icon512],
    ['icon-192-maskable.png', icon192Maskable],
    ['icon-512-maskable.png', icon512Maskable],
  ];

  for (const [filename, buf] of outputs) {
    const outPath = path.join(PUBLIC_DIR, filename);
    fs.writeFileSync(outPath, buf);
    console.log(`${filename}: ${buf.length} bytes`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
