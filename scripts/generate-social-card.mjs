import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

// Render the site's social card from the same artwork and mark as the homepage.
const assets = new URL('../public/assets/', import.meta.url);
const hero = await sharp(await readFile(new URL('hero-surf.webp', assets))).png().toBuffer();
const mark = await readFile(new URL('velko-wave.png', assets));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><clipPath id="photo"><rect x="730" width="470" height="630"/></clipPath></defs>
  <rect width="1200" height="630" fill="#06161c"/>
  <image href="data:image/png;base64,${hero.toString('base64')}" x="730" y="-50" width="470" height="705" clip-path="url(#photo)"/>
  <image href="data:image/png;base64,${mark.toString('base64')}" x="70" y="74" width="68" height="34"/>
  <g fill="#f5faf0" font-family="Avenir Next, sans-serif">
    <text x="151" y="110" font-size="44" font-weight="700">Velko</text>
    <text x="70" y="295" font-size="78" font-weight="600" letter-spacing="-4">Less owning.</text>
    <text x="70" y="395" font-family="Georgia, serif" font-style="italic" font-size="88" fill="#d6f76b" letter-spacing="-4">More riding.</text>
    <text x="74" y="464" font-size="21">Rent gear from local riders, schools &amp; shops.</text>
    <text x="74" y="559" font-size="15" font-weight="600" fill="#d6f76b" letter-spacing="1">SURF · KITESURF · WING FOIL · SUP</text>
  </g>
</svg>`;
await sharp(Buffer.from(svg)).jpeg({ quality: 85, mozjpeg: true }).toFile(new URL('og-share.jpg', assets).pathname);
console.log('Generated 1200 × 630 social card.');
