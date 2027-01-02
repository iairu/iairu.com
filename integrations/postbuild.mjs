// Runs after the static build (and after @astrojs/sitemap):
//  1. writes a .webp next to every JPEG/PNG under dist/img (kept only when it is smaller),
//  2. points <img>, srcset, inline background URLs and embedded JSON at the .webp files,
//     and gives <img> tags their intrinsic width/height plus lazy loading (first image of <main> excepted),
//  3. tidies the XML sitemap: drops the language-redirect root, adds <lastmod> and <image:image>.
// Originals stay in place, so old links and social-card images (og:image) keep working.
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RASTER = /\.(jpe?g|png)$/i;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p); else yield p;
  }
}

async function makeWebp(dist, log) {
  const dims = new Map(), webp = new Set();
  let before = 0, after = 0;
  const files = [];
  for await (const f of walk(join(dist, 'img'))) if (RASTER.test(f)) files.push(f);
  await Promise.all(files.map(async (f) => {
    const url = '/' + f.slice(dist.length + 1).split('\\').join('/');
    const img = sharp(f, { failOn: 'none' });
    const meta = await img.metadata();
    dims.set(url, [meta.width, meta.height]);
    const out = f.replace(RASTER, '.webp');
    const buf = await img.webp({ quality: 78, effort: 5, alphaQuality: 90 }).toBuffer();
    const size = (await stat(f)).size;
    before += size;
    if (buf.length < size * 0.92) { await writeFile(out, buf); webp.add(url); dims.set(url.replace(RASTER, '.webp'), [meta.width, meta.height]); after += buf.length; } else after += size;
  }));
  log(`images: ${files.length} rasters, ${webp.size} WebP written, ${Math.round(before / 1024)} kB → ${Math.round(after / 1024)} kB served`);
  return { dims, webp };
}

const toWebp = (webp) => (u) => (webp.has(decodeURI(u)) ? u.replace(RASTER, '.webp') : u);

function rewriteHtml(html, { dims, webp }) {
  const conv = toWebp(webp);
  // keep social cards, icons and structured data on the original formats
  const keep = [];
  html = html.replace(/<meta\b[^>]*>|<link\b[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (m) => `\u0000${keep.push(m) - 1}\u0000`);
  html = html.replace(/(["'(\s,])(\/img\/[^"'()\s,]+?\.(?:jpe?g|png))(?=["')\s,])/gi, (_, pre, u) => pre + conv(u));
  html = html.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[+i]);

  // horizontally scrolling code blocks and tables must be reachable by keyboard (WCAG 2.1.1)
  html = html.replace(/<(pre|table)(?![^>]*\stabindex=)(\s[^>]*)?>/g, (m, t, rest = '') => `<${t} tabindex="0"${rest}>`);
  // README tables sometimes have blank header cells; a blank <th> is announced as an unnamed header
  html = html.replace(/<th(\s[^>]*)?>\s*<\/th>/g, (m, a = '') => `<td${a}></td>`);
  let seenMain = false, firstDone = false;
  const mainAt = html.indexOf('<main');
  return html.replace(/<img\b[^>]*>/g, (tag, offset) => {
    const inMain = mainAt >= 0 && offset > mainAt;
    if (inMain && !seenMain) seenMain = true;
    const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1];
    if (src && !/\swidth=/.test(tag) && !/\sheight=/.test(tag)) {
      const d = dims.get(decodeURI(src));
      if (d) tag = tag.replace(/^<img/, `<img width="${d[0]}" height="${d[1]}"`);
    }
    if (!/\sloading=/.test(tag)) {
      if (inMain && !firstDone) firstDone = true; // likely the largest visible image: leave it eager
      else tag = tag.replace(/^<img/, '<img loading="lazy"');
    }
    if (!/\sdecoding=/.test(tag)) tag = tag.replace(/^<img/, '<img decoding="async"');
    return tag;
  });
}

function pageMeta(html) {
  const get = (re) => (html.match(re) || [])[1];
  return {
    modified: get(/<meta property="article:modified_time" content="([^"]+)"/),
    image: get(/<meta property="og:image" content="([^"]+)"/),
    noindex: /<meta name="robots" content="noindex/.test(html),
  };
}

async function fixSitemap(dist, metas, log) {
  for (const f of await readdir(dist)) {
    if (!/^sitemap-\d+\.xml$/.test(f)) continue;
    const p = join(dist, f);
    let xml = await readFile(p, 'utf8');
    let dropped = 0, lm = 0, im = 0;
    xml = xml.replace(/<url>([\s\S]*?)<\/url>/g, (whole, inner) => {
      const loc = inner.match(/<loc>([^<]+)<\/loc>/)[1];
      const path = new URL(loc).pathname;
      const m = metas.get(path);
      if (path === '/' || !m || m.noindex) { dropped++; return ''; }
      // hreflang alternates must point at real language pages, never the redirecting root
      inner = inner.replace(/<xhtml:link rel="alternate" hreflang="[^"]+" href="[^"]+\/\/[^/]+\/"\/>/g, '');
      let extra = '';
      if (m.modified) { extra += `<lastmod>${m.modified}</lastmod>`; lm++; }
      if (m.image && !/\/img\/brand\/og-/.test(m.image)) { extra += `<image:image><image:loc>${m.image}</image:loc></image:image>`; im++; }
      return `<url>${inner.replace('</loc>', `</loc>${extra}`)}</url>`;
    });
    xml = xml.replace(/ xmlns:news="[^"]+"| xmlns:video="[^"]+"/g, '');
    await writeFile(p, xml);
    // the conventional, most-guessed location: a single-file site, so sitemap.xml is a plain copy of sitemap-0.xml
    if (f === 'sitemap-0.xml') await writeFile(join(dist, 'sitemap.xml'), xml);
    log(`sitemap: ${dropped} non-indexable URLs dropped, ${lm} lastmod, ${im} images`);
  }
}

export default function postbuild() {
  return {
    name: 'iairu-postbuild',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir).replace(/\/$/, '');
        const log = (m) => logger.info(m);
        const imgs = await makeWebp(dist, log);
        const metas = new Map();
        let pages = 0;
        for await (const f of walk(dist)) {
          const rel = f.slice(dist.length);
          if (/^\/(en|sk)\/search\.json$/.test(rel)) { // site search results show thumbnails too
            const json = await readFile(f, 'utf8');
            await writeFile(f, json.replace(/"(\/img\/[^"]+?\.(?:jpe?g|png))"/gi, (m, u) => (imgs.webp.has(u) ? `"${u.replace(RASTER, '.webp')}"` : m)));
            continue;
          }
          if (extname(f) !== '.html') continue;
          if (/^\/(_dev|dbs|strukshow-docs|dl|gfx)\//.test(rel)) continue; // legacy static content, left untouched
          const html = await readFile(f, 'utf8');
          const out = rewriteHtml(html, imgs);
          if (out !== html) await writeFile(f, out);
          metas.set(rel.replace(/index\.html$/, ''), pageMeta(out));
          pages++;
        }
        log(`html: ${pages} pages processed`);
        await fixSitemap(dist, metas, log);
      },
    },
  };
}
