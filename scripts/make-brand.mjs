// Builds the brand assets. Primary logo: C4 (Yuji Syuku outlines, scripts/logo-src, see LICENSE-NOTE.txt) at 28 px and up;
// the い mark for favicons and app icons; the Latin S1 "speed lines" logo (generated below) for the very smallest uses.
//   public/img/brand/*.svg, public/favicon.svg, favicon.ico, apple-touch-icon, android-chrome, maskable, OG images.
// Run: node scripts/make-brand.mjs   (needs `npm ci` for the IBM Plex fonts, and Playwright's Chromium)
import { writeFileSync, readFileSync, mkdirSync, existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const brand = join(pub, 'img/brand');
mkdirSync(brand, { recursive: true });

const RED = '#f2282c';

// ---- geometry (iairu logo, 212.43 x 55.24) ----------------------------------------------------------------
const A = 'M68.931 54.387 C64.124 54.387 59.765 53.368 55.854 51.332 C51.943 49.295 48.847 46.3 46.566 42.348 C44.284 38.397 43.144 33.488 43.144 27.621 C43.144 21.918 44.345 17.009 46.749 12.894 C49.153 8.779 52.33 5.602 56.282 3.361 C60.234 1.12 64.532 0 69.176 0 C74.065 0 78.098 1.018 81.276 3.055 C84.453 5.092 86.898 7.537 88.609 10.389 L87.875 12.344 L89.097 2.078 L100.464 2.078 L100.464 53.165 L88.12 53.165 L88.12 40.21 L89.342 43.265 C89.016 43.917 88.323 44.854 87.264 46.076 C86.205 47.298 84.82 48.541 83.109 49.804 C81.398 51.067 79.34 52.146 76.937 53.043 C74.533 53.939 71.865 54.387 68.931 54.387 Z M72.231 44.243 C76.305 44.243 79.748 43.163 82.559 41.004 C85.37 38.845 87.223 35.891 88.12 32.143 L88.12 21.633 C87.142 18.292 85.166 15.522 82.192 13.322 C79.218 11.122 75.776 10.022 71.865 10.022 C68.931 10.022 66.243 10.735 63.798 12.161 C61.354 13.587 59.399 15.583 57.932 18.149 C56.465 20.716 55.732 23.67 55.732 27.01 C55.732 30.269 56.486 33.203 57.993 35.81 C59.5 38.417 61.517 40.474 64.043 41.982 C66.569 43.489 69.298 44.243 72.231 44.243 Z';
const R = 'M164.909 2.078 L166.131 16.744 L165.642 14.788 C167.027 11.692 168.962 9.044 171.447 6.844 C173.933 4.644 176.54 2.954 179.269 1.772 C181.999 0.591 184.301 0 186.175 0 L185.564 12.222 C181.734 11.977 178.373 12.711 175.481 14.422 C172.588 16.133 170.327 18.414 168.698 21.266 C167.068 24.118 166.253 27.173 166.253 30.432 L166.253 53.165 L153.909 53.165 L153.909 2.078 Z';
const U = 'M216.851 55.242 C212.126 55.242 208.255 53.817 205.241 50.965 C202.226 48.113 200.637 44.447 200.474 39.965 L200.474 2.078 L212.818 2.078 L212.818 35.565 C212.981 38.254 213.755 40.413 215.14 42.043 C216.526 43.673 218.725 44.569 221.74 44.732 C224.51 44.732 226.996 43.897 229.195 42.226 C231.395 40.556 233.127 38.254 234.39 35.321 C235.653 32.388 236.284 29.088 236.284 25.421 L236.284 2.078 L248.628 2.078 L248.628 53.165 L237.506 53.165 L236.529 41.187 L237.017 43.143 C235.469 46.646 232.882 49.539 229.257 51.82 C225.631 54.102 221.496 55.242 216.851 55.242 Z';
// "cut stem" i: red rounded cap, a 6-unit gap, then the stem.
const I = (cap, ink) => `<path d="M0 17V8.17A6.17 6.17 0 0 1 12.34 8.17V17Z" fill="${cap}"/><rect y="23" width="12.34" height="30.17" fill="${ink}"/>`;
const W = 244.43, H = 55.24;
// speed lines: three rounded streaks trailing off the first i (x 0-26). `t` thickens them for tiny sizes.
const streaks = (ink, t = 3.4) => [[0, 26, 24.3], [8, 18, 33.3], [16, 10, 42.3]].map(([x, w, y]) => `<rect x="${x}" y="${(y + 1.7 - t / 2).toFixed(2)}" width="${w}" height="${t}" rx="${t / 2}" fill="${ink}"/>`).join('');
const wordS1 = (ink, cap = RED) => `${streaks(ink)}<g transform="translate(32 0)">${I(cap, ink)}</g><path transform="translate(11.2 0)" d="${A}" fill="${ink}"/><g transform="translate(124.66 0)">${I(cap, ink)}</g><path transform="translate(-3.91 0)" d="${R}" fill="${ink}"/><path transform="translate(-4.2 0)" d="${U}" fill="${ink}"/>`;
const MW = 63.68, MY = 2, MH = 51.17; // mark: speed lines + two i's, 7 units apart
const markG = (ink, cap = RED, t = 3.4) => `${streaks(ink, t)}<g transform="translate(32 0)">${I(cap, ink)}</g><g transform="translate(51.34 0)">${I(cap, ink)}</g>`;
const svg = (vb, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${extra}>${body}</svg>\n`;
const lockup = (ink, cap) => svg(`0 0 ${W} ${H}`, wordS1(ink, cap), ` width="${W * 4}" height="${H * 4}"`);
const markSvg = (ink, cap) => svg(`0 ${MY} ${MW} ${MH}`, markG(ink, cap));
// app icon: mark centred on a square; `scale` = mark height as a share of the canvas
const iconSvg = (size, scale, bg = '#000', ink = '#fff', rx = 0, t = 3.4) => {
  const k = (size * scale) / MW;
  const tx = (size - MW * k) / 2, ty = (size - MH * k) / 2 - MY * k;
  return svg(`0 0 ${size} ${size}`, `<rect width="${size}" height="${size}" rx="${rx}" fill="${bg}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">${markG(ink, RED, t)}</g>`, ` width="${size}" height="${size}"`);
};

// ---- C4 sources ---------------------------------------------------------------------------------------------
const src = (n) => readFileSync(join(root, 'scripts/logo-src', `${n}.svg`), 'utf8');
const parse = (t) => ({ vb: t.match(/viewBox="([^"]+)"/)[1], inner: t.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '') });
const word = parse(src('wordmark-jp-c4-black')), mark = parse(src('mark-i-c4-black')), tile = src('favicon-i-c4-on-black');
const ink = (inner, c, cap = RED) => inner.replaceAll('#f2282c', '@CAP@').replaceAll('#000', c).replaceAll('@CAP@', cap);
const [, , ww, wh] = word.vb.split(' ').map(Number), [, , mw, mh] = mark.vb.split(' ').map(Number);
const c4 = (p, v, inner, c, cap) => out(p, svg(v.vb, ink(inner, c, cap), ` width="${Math.round(v.vb.split(' ')[2] * 4)}" height="${Math.round(v.vb.split(' ')[3] * 4)}"`));
function out(p, s) { writeFileSync(join(pub, p), s); }
c4('img/brand/logo.svg', word, word.inner, '#000');          // colour, for light backgrounds
c4('img/brand/logo-w.svg', word, word.inner, '#fff');        // colour, for dark backgrounds
c4('img/brand/logo-black.svg', word, word.inner, '#000', '#000');
c4('img/brand/logo-white.svg', word, word.inner, '#fff', '#fff');
c4('img/brand/mark.svg', mark, mark.inner, '#000');
c4('img/brand/mark-w.svg', mark, mark.inner, '#fff');
// square tile: the い mark centred on black (the supplied favicon tile overflows its canvas, so it is rebuilt here)
const [mx, my] = mark.vb.split(' ').map(Number);
const tileSvg = (size, rx = 0, fit = 0.8) => { const k = (64 * fit) / mw; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}"><rect width="64" height="64" rx="${rx}" fill="#000"/><g transform="translate(${((64 - mw * k) / 2 - mx * k).toFixed(2)} ${((64 - mh * k) / 2 - my * k).toFixed(2)}) scale(${k.toFixed(4)})">${ink(mark.inner, '#fff')}</g></svg>`; };
out('img/brand/app-icon.svg', tileSvg(64, 0, 0.8));
// Latin S1 (very smallest uses)
out('img/brand/logo-s1.svg', lockup('#000')); out('img/brand/logo-s1-w.svg', lockup('#fff'));
out('img/brand/mark-s1.svg', markSvg('#000')); out('img/brand/mark-s1-w.svg', markSvg('#fff'));
// favicon: adaptive ink, no background
out('favicon.svg', svg(mark.vb, `<style>.i{fill:#000;stroke:#000}@media (prefers-color-scheme:dark){.i{fill:#fff;stroke:#fff}}</style>${mark.inner.replace(/(<path d="[^"]*" )fill="#000" stroke="#000"/g, '$1class="i"')}`));
// data module for Logo.astro
writeFileSync(join(root, 'src/data/logo-c4.js'), `// Generated by scripts/make-brand.mjs from scripts/logo-src (C4, Yuji Syuku outlines, SIL OFL 1.1). Do not edit.\nexport const c4Word = ${JSON.stringify({ vb: word.vb, inner: ink(word.inner, 'currentColor') })};\nexport const c4Mark = ${JSON.stringify({ vb: mark.vb, inner: ink(mark.inner, 'currentColor') })};\n`);

// ---- rasters ----------------------------------------------------------------------------------------------
const browser = await chromium.launch();
const tmp = mkdtempSync(join(tmpdir(), 'brand-'));
const shot = async (html, w, h, path, opts = {}) => {
  const file = join(tmp, `${Math.random().toString(36).slice(2)}.html`);
  writeFileSync(file, html);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: opts.type || 'png', quality: opts.quality, omitBackground: !!opts.transparent });
  await page.close();
  if (path) writeFileSync(path, buf);
  return buf;
};
// icons: the い tile on black. Full-bleed for apple/android, a rounded tile for the .ico, more padding for maskable.
const icon = (size, rx = 0, fit = 0.8) => shot(`<body style="margin:0">${tileSvg(size, rx * 64 / size, fit)}</body>`, size, size);
writeFileSync(join(pub, 'apple-touch-icon.png'), await icon(180));
writeFileSync(join(pub, 'android-chrome-192x192.png'), await icon(192));
writeFileSync(join(pub, 'android-chrome-512x512.png'), await icon(512));
writeFileSync(join(brand, 'maskable-512.png'), await icon(512, 0, 0.56)); // inside the 80% safe circle
// favicon.ico: 16, 32, 48 as PNG entries; rounded tile so it reads on any tab colour
const ico = [];
for (const s of [16, 32, 48]) ico.push({ s, png: await icon(s, s * 0.22, 0.86) });
const dir = Buffer.alloc(6 + 16 * ico.length);
dir.writeUInt16LE(1, 2); dir.writeUInt16LE(ico.length, 4);
let off = dir.length;
ico.forEach(({ s, png }, i) => {
  const o = 6 + i * 16;
  dir[o] = s; dir[o + 1] = s; dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
  dir.writeUInt32LE(png.length, o + 8); dir.writeUInt32LE(off, o + 12); off += png.length;
});
writeFileSync(join(pub, 'favicon.ico'), Buffer.concat([dir, ...ico.map((x) => x.png)]));

// ---- OG share images --------------------------------------------------------------------------------------
const fonts = ['@fontsource-variable/ibm-plex-sans/index.css', '@fontsource-variable/ibm-plex-sans/wght.css', '@fontsource/ibm-plex-mono/400.css', '@fontsource/ibm-plex-mono/500.css']
  .map((f) => join(root, 'node_modules', f)).filter(existsSync).map((f) => `<link rel="stylesheet" href="${pathToFileURL(f).href}">`).join('');
const OG = {
  en: { head: 'Prompt engineer<br>&amp; maker.', tag: 'One challenge at a time', fields: 'AI · Software · Security · Electronics · 3D · Design' },
  sk: { head: 'Prompt inžinier<br>a maker.', tag: 'Jedna výzva naraz', fields: 'AI · Softvér · Bezpečnosť · Elektronika · 3D · Dizajn' },
};
const og = (t) => `<!doctype html><meta charset="utf-8">${fonts}<style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;position:relative;overflow:hidden;background:linear-gradient(180deg,#232323,#1a1c22);font-family:'IBM Plex Sans Variable','IBM Plex Sans',sans-serif;color:#f4f4f4}
.frame{position:absolute;inset:16px;border:4px double #393939}
.mark{position:absolute;right:40px;top:150px;width:340px}
.logo{position:absolute;left:100px;top:70px;width:420px}
.bar{position:absolute;left:48px;top:216px;width:12px;height:186px;background:linear-gradient(180deg,#a6c8ff,#4589ff)}
h1{position:absolute;left:100px;top:216px;font-weight:700;font-size:92px;line-height:93px;letter-spacing:-.035em;background:linear-gradient(180deg,#c6c6c6,#f4f6fc);-webkit-background-clip:text;color:transparent}
.tag{position:absolute;left:96px;top:513px;font:500 23px 'IBM Plex Mono';letter-spacing:.2em;text-transform:uppercase;color:#78a9ff}
.fields{position:absolute;left:96px;top:558px;font:400 18px 'IBM Plex Mono';letter-spacing:.16em;text-transform:uppercase;color:#c6c6c6}
.url{position:absolute;right:96px;top:555px;font:400 22px 'IBM Plex Mono';letter-spacing:.06em;color:#c6c6c6}
</style><body><div class="frame"></div>
<svg class="mark" viewBox="${mark.vb}" xmlns="http://www.w3.org/2000/svg">${ink(mark.inner, '#262b36', '#3a1c20')}</svg>
<svg class="logo" viewBox="${word.vb}" xmlns="http://www.w3.org/2000/svg">${ink(word.inner, '#f4f4f4')}</svg>
<div class="bar"></div><h1>${t.head}</h1><div class="tag">${t.tag}</div><div class="fields">${t.fields}</div><div class="url">iairu.com</div></body>`;
for (const [lang, t] of Object.entries(OG)) await shot(og(t), 1200, 630, join(brand, `og-${lang}.jpg`), { type: 'jpeg', quality: 88 });

await browser.close();
console.log('brand assets written');
