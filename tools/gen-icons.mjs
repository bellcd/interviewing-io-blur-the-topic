import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const iconsDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'icons');
const manifestIconSizes = [16, 48, 128];

function rasterizeSvgToPng(svg, size, destPath) {
  return sharp(svg).resize(size, size).png().toFile(destPath);
}

async function generateManifestIcons() {
  const svg = readFileSync(join(iconsDir, 'icon.svg'));
  mkdirSync(iconsDir, { recursive: true });
  for (const size of manifestIconSizes) {
    const destPath = join(iconsDir, `icon${size}.png`);
    await rasterizeSvgToPng(svg, size, destPath);
    console.log(`wrote ${destPath}`);
  }
}

await generateManifestIcons();
