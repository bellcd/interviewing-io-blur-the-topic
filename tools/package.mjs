import AdmZip from 'adm-zip';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function readManifest() {
  return JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'));
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function buildExtensionZip() {
  const zip = new AdmZip();
  zip.addLocalFile(join(root, 'manifest.json'));
  zip.addLocalFolder(join(root, 'src'), 'src');
  zip.addLocalFolder(join(root, 'icons'), 'icons', /\.png$/);
  return zip;
}

function writeExtensionZipToDist() {
  const { name, version } = readManifest();
  const distDir = join(root, 'dist');
  mkdirSync(distDir, { recursive: true });
  const destPath = join(distDir, `${slugify(name)}-v${version}.zip`);
  buildExtensionZip().writeZip(destPath);
  console.log(`wrote ${destPath}`);
}

writeExtensionZipToDist();
