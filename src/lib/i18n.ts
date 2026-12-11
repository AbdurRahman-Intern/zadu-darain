import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import type { Language } from '@/types';
import en from '@/locales/en/translation.json';
import ar from '@/locales/ar/translation.json';
import ps from '@/locales/ps/translation.json';
import fa from '@/locales/fa/translation.json';

export const supportedLanguages: Language[] = ['en', 'ar', 'ps', 'fa'];

/** Native names are shown in the switcher so people can find their language. */
export const languageMeta: Record<Language, { label: string; dir: 'ltr' | 'rtl' }> = {
  en: { label: 'English', dir: 'ltr' },
  ar: { label: 'العربية', dir: 'rtl' },
  ps: { label: 'پښتو', dir: 'rtl' },
  fa: { label: 'دری', dir: 'rtl' },
};

export function toLanguage(code: string | undefined): Language {
  return supportedLanguages.find((lang) => lang === code) ?? 'en';
}

/**
 * Keeps <html lang> and <html dir> in sync with the active language.
 * Layout direction is handled by CSS logical properties; this single
 * attribute is what flips the whole page to RTL.
 */
function applyDocumentLanguage(code: string | undefined) {
  const language = toLanguage(code);
  document.documentElement.lang = language;
  document.documentElement.dir = languageMeta[language].dir;
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
      ps: { translation: ps },
      fa: { translation: fa },
    },
    fallbackLng: 'en',
    supportedLngs: supportedLanguages,
    interpolation: { escapeValue: false }, // React already escapes output
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'noor.language', // persisted preference
      caches: ['localStorage'],
    },
    react: { useSuspense: false },
  });

i18n.on('languageChanged', applyDocumentLanguage);
applyDocumentLanguage(i18n.resolvedLanguage);

export default i18n;
