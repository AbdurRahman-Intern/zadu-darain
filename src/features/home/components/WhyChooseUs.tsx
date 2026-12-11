import { useTranslation } from 'react-i18next';
import { BookMarked, Heart, Languages, Route } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';

const reasons = [
  { key: 'personalized', icon: Route },
  { key: 'dedicated', icon: Heart },
  { key: 'structured', icon: BookMarked },
  { key: 'multilingual', icon: Languages },
] as const;

export function WhyChooseUs() {
  const { t } = useTranslation();
  return (
    <Section tone="dark" labelledBy="why-title">
      <div className="pattern-star pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative">
        <SectionHeading id="why-title" tone="dark" eyebrow={t('why.eyebrow')} title={t('why.title')} subtitle={t('why.text')} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ key, icon: Icon }) => (
            <li key={key} className="rounded-2xl border border-white/10 bg-brand-700/60 p-6">
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-gold-500 text-brand-900">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="font-sans text-lg font-semibold text-ivory">{t(`why.${key}.title`)}</h3>
              <p className="mt-1.5 text-sm text-ivory/75">{t(`why.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
