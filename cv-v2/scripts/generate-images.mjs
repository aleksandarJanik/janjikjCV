// Regenerates social/SEO images in public/:
//   og-image.png (1200x630 link preview), aleksandar-janjikj.jpg (portrait for structured data),
//   favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
// Run: node scripts/generate-images.mjs   (needs Playwright + Chromium available)
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = new URL('..', import.meta.url);
const pub = (f) => new URL(`public/${f}`, root).pathname;

// Portrait
await sharp(new URL('src/assets/portrait.webp', root).pathname)
  .resize(800, 800).jpeg({ quality: 82, mozjpeg: true }).toFile(pub('aleksandar-janjikj.jpg'));

// Icons from the SVG favicon
const svg = await readFile(pub('favicon.svg'));
for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(svg, { density: 600 }).resize(size, size).png().toFile(pub(name));
}

// Open Graph image
const photo = (await sharp(pub('aleksandar-janjikj.jpg')).resize(460, 460).jpeg({ quality: 85 }).toBuffer()).toString('base64');
const html = `<!doctype html><html><head><style>
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;font-family:Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
    background:radial-gradient(circle at 85% 20%,#134e4a 0,transparent 45%),#0f1b2d;color:#e8edf4;
    display:flex;align-items:center;gap:64px;padding:0 80px}
  .t{flex:1}
  .bar{width:56px;height:6px;border-radius:3px;background:#2dd4bf;margin-bottom:28px}
  h1{font-size:72px;line-height:1.02;font-weight:800;letter-spacing:-2px}
  .r{margin-top:18px;font-size:30px;font-weight:700;color:#2dd4bf;letter-spacing:1.5px;text-transform:uppercase}
  .s{margin-top:28px;font-size:26px;line-height:1.45;color:#a9b5c6;max-width:600px}
  .tags{margin-top:34px;display:flex;flex-wrap:wrap;gap:10px}
  .tags span{font-size:20px;font-weight:600;padding:8px 16px;border-radius:999px;background:rgba(45,212,191,.12);color:#5eead4}
  img{width:400px;height:400px;border-radius:32px;object-fit:cover;box-shadow:0 20px 60px rgba(0,0,0,.45)}
</style></head><body>
  <div class="t"><div class="bar"></div><h1>Aleksandar<br>Janjikj</h1>
  <div class="r">Full-Stack Software Engineer</div>
  <p class="s">6+ years shipping marketplace &amp; e&#8209;commerce products for web and mobile.</p>
  <div class="tags"><span>TypeScript</span><span>Angular</span><span>NestJS</span><span>MongoDB</span></div></div>
  <img src="data:image/jpeg;base64,${photo}" alt="">
</body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await sharp(await page.screenshot()).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(pub('og-image.png'));
await browser.close();
console.log('Images generated in public/');
