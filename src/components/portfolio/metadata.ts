import { content, type Language } from './content';
export function pageHead(lang: Language, index: number, path: string) {
 const t = content[lang]; const title = index === 0 ? t.metaTitle : `${t.nav[index]} — Carlos Daniel Pimentel`;
 const descriptions = [t.metaDescription, t.projectsIntro, t.services[0], t.about, t.contactIntro];
 const description = descriptions[index] ?? t.metaDescription;
 return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: `${path}?lang=${lang}` }, { property: 'og:locale', content: lang === 'pt' ? 'pt_BR' : 'en_US' }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: `${path}?lang=${lang}` }] };
}
