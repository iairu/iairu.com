// Fails when the black, white and red theme or the cut-stem logo goes missing.
// Runs before every build (`prebuild`) and in CI, so a deploy with a wiped identity cannot go out.
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const errors = [];
const need = (ok, msg) => { if (!ok) errors.push(msg); };

const css = read('src/styles/global.css');
need(/--red:\s*#f2282c/i.test(css), 'global.css: --red must be #f2282c');
need(/--bg:\s*#000000/i.test(css), 'global.css: dark --bg must be #000000');
need(/--ink:\s*#ffffff/i.test(css), 'global.css: dark --ink must be #ffffff');
need(/data-theme='light'\][^}]*--bg:\s*#ffffff/.test(css), 'global.css: light theme --bg must be #ffffff');
need(!/#(78a9ff|4589ff|0f62fe|33b1ff|ff7eb6)/i.test(css), 'global.css: the old IBM blue palette is back');

const logo = read('src/data/logo.js');
need(/export const logoWord/.test(logo) && /export const logoMark/.test(logo), 'src/data/logo.js: logoWord / logoMark missing');
need((logo.match(/#f2282c/gi) || []).length >= 2, 'src/data/logo.js: the red cut-stem is missing from the logo');

need(/logo/i.test(read('src/components/Logo.astro')), 'src/components/Logo.astro is not the logo component');
need(/Logo/.test(read('src/components/Header.astro')), 'Header.astro no longer renders <Logo>');
need(/Logo/.test(read('src/components/Footer.astro')), 'Footer.astro no longer renders <Logo>');
need(/#f2282c/i.test(read('public/favicon.svg')), 'public/favicon.svg lost the red mark');

for (const f of ['scripts/make-brand.mjs', 'scripts/logo-src/mark-black.svg', 'scripts/logo-src/wordmark-black.svg', 'public/apple-touch-icon.png', 'public/favicon.ico'])
  need(existsSync(new URL(f, root)), `${f} is missing`);

const hasDist = existsSync(new URL('dist/en/index.html', root));
if (hasDist) {
  const html = read('dist/en/index.html');
  need(/#f2282c/i.test(html) || /<svg[^>]*>[\s\S]*#f2282c/i.test(html), 'built home page has no red logo');
}

if (errors.length) {
  console.error('\nBrand check FAILED. The black, white and red theme / cut-stem logo is missing or changed:\n');
  for (const e of errors) console.error('  - ' + e);
  console.error('\nSee "Brand and theme" in README.md. If the change is intentional, update scripts/check-brand.mjs in the same PR.\n');
  process.exit(1);
}
console.log('brand check ok: black/white/red theme and cut-stem logo present');
