import es from './es.json';
import en from './en.json';

export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export const defaultLang = 'es' as const;

export type Language = keyof typeof languages;

export const ui = {
  es,
  en,
} as const;

export function useTranslations(lang: Language = defaultLang) {
  return ui[lang] || ui[defaultLang];
}

export function getRouteFromUrl(url: URL): { lang: Language; path: string } {
  const [, langCandidate, ...rest] = url.pathname.split('/');
  if (langCandidate === 'es' || langCandidate === 'en') {
    return {
      lang: langCandidate,
      path: '/' + rest.join('/'),
    };
  }
  return {
    lang: defaultLang,
    path: url.pathname,
  };
}
