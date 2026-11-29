// Norwegian is the main language and lives at the plain URLs (/, /contact ...).
// English is the same page under /en (/en/, /en/contact ...).
export type Lang = 'no' | 'en';

// Pages whose English URL is not just the Norwegian one under /en
const enSlugs: Record<string, string> = { '/ressurser': '/resources' };
const noSlugs: Record<string, string> = Object.fromEntries(Object.entries(enSlugs).map(([no, en]) => [en, no]));

// '/contact' -> '/en/contact' for English; also works with hashes, '/#events' -> '/en/#events'
export const localePath = (lang: Lang, path: string) => (lang === 'en' ? `/en${enSlugs[path] ?? path}` : path);

export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'no');

// The same page in the other language
export const otherLangPath = (pathname: string) => {
  if (langFromPath(pathname) === 'en') {
    const path = pathname.replace(/^\/en/, '') || '/';
    return noSlugs[path.replace(/\/$/, '')] ?? path;
  }
  return `/en${enSlugs[pathname.replace(/\/$/, '')] ?? pathname}`;
};
