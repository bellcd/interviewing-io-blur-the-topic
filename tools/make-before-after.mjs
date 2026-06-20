/**
 * Compose the two breadcrumb screenshots into before/after images:
 * the topic-visible shot above the blurred shot, joined by a downward chevron.
 * Outputs:
 *   before-after.png     — compact, for the README / GitHub
 *   store-screenshot.png — 1280x800, for the Chrome Web Store listing
 * Usage: node tools/make-before-after.mjs
 */
import sharp from 'sharp';

const BEFORE = 'screenshots/breadcrumb-before.png'; // topic visible
const AFTER = 'screenshots/breadcrumb-after.png'; // blurred by the extension

const { width: SRC_W, height: SRC_H } = await sharp(BEFORE).metadata();

// Match each canvas to the screenshots' own dark background so they blend in.
const { data: px } = await sharp(BEFORE).raw().toBuffer({ resolveWithObject: true });
const bg = { r: px[0], g: px[1], b: px[2], alpha: 1 };

const strip = (src, w, h) => sharp(src).resize(w, h).png().toBuffer();

/** Before/after stacked on a dark canvas of W x H, images scaled to imgW, joined by a chevron. */
async function compose({ out, W, H, imgW, gap, chevW, chevSW }) {
  const imgH = Math.round((SRC_H / SRC_W) * imgW);
  const x = Math.round((W - imgW) / 2);
  const top = Math.round((H - (imgH * 2 + gap)) / 2);
  const beforeY = top;
  const afterY = top + imgH + gap;

  const cx = W / 2;
  const cy = beforeY + imgH + gap / 2; // chevron centered in the gap
  const chevH = chevW * 0.55;
  const chevron =
    `<path d="M ${cx - chevW / 2} ${cy - chevH / 2} L ${cx} ${cy + chevH / 2} L ${cx + chevW / 2} ${cy - chevH / 2}" ` +
    `fill="none" stroke="#cbd5e1" stroke-width="${chevSW}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const border = (y) =>
    `<rect x="${x - 0.5}" y="${y - 0.5}" width="${imgW + 1}" height="${imgH + 1}" fill="none" stroke="#3b4654" stroke-width="1"/>`;
  const overlay = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${chevron}${border(beforeY)}${border(afterY)}</svg>`
  );

  await sharp({ create: { width: W, height: H, channels: 4, background: bg } })
    .composite([
      { input: await strip(BEFORE, imgW, imgH), top: beforeY, left: x },
      { input: await strip(AFTER, imgW, imgH), top: afterY, left: x },
      { input: overlay, top: 0, left: 0 },
    ])
    .png()
    .toFile(out);
  console.log(`Wrote ${out} (${W}x${H})`);
}

// Compact image for the README / GitHub (images at native size).
await compose({
  out: 'before-after.png',
  W: SRC_W + 64,
  H: SRC_H * 2 + 72 + 64,
  imgW: SRC_W,
  gap: 72,
  chevW: 46,
  chevSW: 6,
});

// Chrome Web Store listing screenshot (must be 1280x800 or 640x400).
await compose({
  out: 'store-screenshot.png',
  W: 1280,
  H: 800,
  imgW: 1040,
  gap: 150,
  chevW: 84,
  chevSW: 10,
});
