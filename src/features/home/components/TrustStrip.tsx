import { CalendarDays, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ITEMS = [
  { key: 'qualified', icon: GraduationCap },
  { key: 'safe', icon: ShieldCheck },
  { key: 'personalized', icon: Users },
  { key: 'flexible', icon: CalendarDays },
] as const;

/**
 * Qualitative trust points under the hero.
 * No statistics, ratings or review counts: those must come from verified academy records.
 */
export function TrustStrip() {
  const { t } = useTranslation();
  return (
    <div className="relative z-20 -mt-8 px-4 sm:-mt-12 sm:px-6 lg:px-10">
      <section
        aria-label={t('trust.title', 'Why families trust us')}
        className="mx-auto max-w-6xl rounded-3xl border border-[#C59B38]/30 bg-white p-5 shadow-card sm:p-7"
      >
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-x-8">
          {ITEMS.map(({ key, icon: Icon }) => (
            <li key={key} className="flex flex-col items-start gap-3 sm:flex-row">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#234C3A] text-[#E8C766]">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-semibold leading-snug text-[#1B3A2E] sm:text-base">{t(`trust.${key}.title`)}</h3>
                <p className="mt-0.5 text-sm leading-snug text-ink-soft">{t(`trust.${key}.text`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default TrustStrip;
