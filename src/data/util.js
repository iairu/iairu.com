import { tr } from './i18n.js';
export const lhref = (lang, path = '') => `/${lang}/${path}`;
/** Resolve link hrefs from project data: "doc:slug" becomes the docs page in the current language. */
export const resolveHref = (href, lang) => (href.startsWith('doc:') ? lhref(lang, `docs/${href.slice(4)}/`) : href);
export const isExternal = (href) => /^https?:/.test(href);
export const fmtStars = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));
export { tr };

/**
 * Meta descriptions: search engines show roughly 150–160 characters. Long text is cut at the last
 * sentence (or word) that fits; short text gets `suffix` appended when it still fits.
 */
export function seoDesc(text = '', suffix = '', max = 158) {
  let s = String(text).replace(/\s+/g, ' ').trim();
  if (s.length > max) {
    const cut = s.slice(0, max);
    const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
    s = end >= 90 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–—-]$/, '') + '…';
  }
  if (suffix && s.length < 110 && s.length + 1 + suffix.length <= max) s = `${s}${/[.!?…]$/.test(s) ? '' : '.'} ${suffix}`;
  return s;
}
