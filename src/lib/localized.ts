import type { Language, LocalizedList, LocalizedString } from '@/types';

/** Shorthand used by mock data: ls('English', 'Arabic', 'Pashto', 'Dari'). */
export function ls(en: string, ar: string, ps: string, fa: string): LocalizedString {
  return { en, ar, ps, fa };
}

export function ll(en: string[], ar: string[], ps: string[], fa: string[]): LocalizedList {
  return { en, ar, ps, fa };
}

/** Returns the text for a language, falling back to English when missing. */
export function pickText(value: LocalizedString, language: Language): string {
  return value[language] ?? value.en;
}

export function pickList(value: LocalizedList, language: Language): string[] {
  return value[language] ?? value.en;
}
