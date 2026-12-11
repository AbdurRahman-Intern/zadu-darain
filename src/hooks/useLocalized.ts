import { useTranslation } from 'react-i18next';
import { toLanguage } from '@/lib/i18n';
import { pickList, pickText } from '@/lib/localized';
import type { LocalizedList, LocalizedString } from '@/types';

/**
 * Picks the right language from API data (courses, FAQs, ...).
 * Static interface text uses t() instead; this hook is for content that
 * comes from services.
 */
export function useLocalized() {
  const { i18n } = useTranslation();
  const language = toLanguage(i18n.resolvedLanguage);
  return {
    language,
    text: (value: LocalizedString) => pickText(value, language),
    list: (value: LocalizedList) => pickList(value, language),
  };
}
