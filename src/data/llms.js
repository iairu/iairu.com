// Plain-text (Markdown) renderings of the site for language models: /llms.txt (index) and /llms-full.txt (content).
// Generated from the same data as the pages, so it never drifts.
import { person, links, SITE_DESCRIPTION, fields, nav } from './site.js';
import { ui, LANGS } from './i18n.js';
import { projects } from './projects.js';
import { docsFor, staticDocsFor, CATEGORIES } from './docs.js';
import { tr, lhref } from './util.js';
import { faq } from './faq.js';

export const ORIGIN = (process.env.SITE_URL || 'https://iairu.com').replace(/\/$/, '');
const abs = (p) => (/^https?:/.test(p) ? p : ORIGIN + p);
const one = (s = '') => String(s).replace(/\s+/g, ' ').trim();

const intro = () => [
  `# iairu.com: ${person.full}`,
  '',
  `> ${SITE_DESCRIPTION.en}`,
  '',
  `${person.name} (online as "iairu", pronounced "Andrei") is a prompt engineer and maker based in ${person.location.en}. He studies computer science at FIIT STU, trained in graphic design at SUPTN Trenčín, and worked as a junior system and service delivery engineer at Innovatrics. His portfolio covers prompt engineering and AI, software and web, electronics and making, 3D and animation, graphic design, and Linux, network and security work. The site is bilingual (English and Slovak), has no tracking, and every project is linked to its source.`,
  '',
  `- Contact: ${person.email}`,
  `- GitHub: ${links.github}`,
  `- LinkedIn: ${links.linkedin}`,
  `- Instagram: ${links.instagram}`,
  '',
];

export function llmsIndex() {
  const out = intro();
  out.push('## Main pages', '');
  for (const n of nav) out.push(`- [${ui.en.nav[n.key]}](${abs(lhref('en', n.path))}): Slovak version at ${abs(lhref('sk', n.path))}`);
  out.push(`- [Full text of this site for LLMs](${ORIGIN}/llms-full.txt): every project and write-up in one file`, '');
  out.push('## Fields of expertise', '');
  for (const f of Object.values(fields)) out.push(`- ${tr(f.label, 'en')}: ${tr(f.hint, 'en')}`);
  out.push('', '## Latest work', '');
  for (const id of ['notepadex', 'dolisty', 'open-mincho-font']) { const p = projects.find((x) => x.id === id); out.push(`- [${tr(p.title, 'en')}](${abs(lhref('en', `projects/${p.id}/`))}): ${one(tr(p.desc, 'en'))}`); }
  out.push('', '## All projects', '');
  for (const p of projects) out.push(`- [${tr(p.title, 'en')}](${abs(lhref('en', `projects/${p.id}/`))}): ${one(tr(p.tag, 'en'))}. ${one(tr(p.desc, 'en'))}`);
  out.push('', '## Write-ups and documentation', '');
  for (const d of docsFor('en')) out.push(`- [${d.title}](${abs(lhref('en', `docs/${d.slug}/`))}): ${one(d.desc || tr(CATEGORIES[d.category], 'en'))}`);
  for (const d of staticDocsFor('en')) out.push(`- [${d.title}](${abs(d.href)}): ${one(d.desc)}`);
  out.push('', '## Optional', '', `- [Slovak site](${ORIGIN}/sk/): the same portfolio in Slovak`, `- [Sitemap](${ORIGIN}/sitemap-index.xml)`, '');
  return out.join('\n');
}

const stripHtml = (html = '') => html
  .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<\/(p|h[1-6]|li|blockquote|pre|tr|div)>/gi, '\n')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim();

export function llmsFull() {
  const out = intro();
  out.push('## Projects (English; Slovak pages live under /sk/)', '');
  for (const p of projects) {
    out.push(`### ${tr(p.title, 'en')}`, '', `URL: ${abs(lhref('en', `projects/${p.id}/`))}`);
    out.push(`Fields: ${p.fields.map((f) => tr(fields[f].label, 'en')).join(', ')}`);
    if (p.language) out.push(`Main language: ${p.language}`);
    if (p.tools?.length) out.push(`Tools: ${p.tools.join(', ')}`);
    out.push(`Year: ${p.year}${p.updated ? ` (last push ${p.updated})` : ''}`);
    if (p.repoUrl) out.push(`Source: ${p.repoUrl}`);
    out.push('', `${one(tr(p.tag, 'en'))}. ${one(tr(p.desc, 'en'))}`);
    if (p.long) out.push('', one(tr(p.long, 'en')));
    for (const i of faq[p.id]?.items ?? []) out.push('', `Q: ${tr(i.q, 'en')}`, `A: ${tr(i.a, 'en')}`);
    for (const s of p.story ?? []) out.push('', `**${one(tr(s.h, 'en'))}.** ${one(tr(s.p, 'en'))}`);
    out.push('');
  }
  out.push('## Write-ups', '');
  for (const d of docsFor('en')) {
    out.push(`### ${d.title}`, '', `URL: ${abs(lhref('en', `docs/${d.slug}/`))}${d.date ? `\nDate: ${d.date}` : ''}`, '', stripHtml(d.html), '');
  }
  return out.join('\n');
}
