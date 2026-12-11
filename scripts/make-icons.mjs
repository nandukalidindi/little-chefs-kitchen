import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const iconDir = path.join(publicDir, "icons");
await mkdir(iconDir, { recursive: true });

const graphic = `
  <circle cx="96" cy="78" r="140" fill="#fff" opacity="0.16"/>
  <circle cx="430" cy="460" r="120" fill="#2a0618" opacity="0.14"/>
  <g fill="#fffaf6">
    <rect x="108" y="262" width="36" height="26" rx="12"/>
    <rect x="368" y="262" width="36" height="26" rx="12"/>
    <path d="M156 268h200v96c0 46-44 78-100 78s-100-32-100-78v-96z"/>
    <rect x="132" y="228" width="248" height="52" rx="20"/>
  </g>
  <path fill="#fff" d="M256 78c3.4 24 14 35 38 38-24 3.4-34.6 14.2-38 38-3.4-23.8-14-34.6-38-38 24-3 34.6-14 38-38z"/>
`;

function svg(inner, { pad = 0 } = {}) {
  const scale = pad ? 0.66 : 1;
  const shift = (512 * (1 - scale)) / 2;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="36" y1="12" x2="490" y2="512" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FFE7C2"/>
      <stop offset="0.42" stop-color="#FFB089"/>
      <stop offset="1" stop-color="#E6D8F6"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <g transform="translate(${shift} ${shift}) scale(${scale})">
    ${inner}
  </g>
</svg>`;
}

const full = svg(graphic);
const maskable = svg(graphic, { pad: true });

await writeFile(path.join(publicDir, "favicon.svg"), full);

async function png(source, size, dest) {
  await sharp(Buffer.from(source)).resize(size, size).png().toFile(dest);
}

await png(full, 192, path.join(iconDir, "icon-192.png"));
await png(full, 512, path.join(iconDir, "icon-512.png"));
await png(maskable, 512, path.join(iconDir, "icon-maskable-512.png"));
await png(full, 180, path.join(publicDir, "apple-touch-icon.png"));
console.log("Wrote app icons");
