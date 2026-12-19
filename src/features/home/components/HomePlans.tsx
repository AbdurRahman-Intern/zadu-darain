import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check } from 'lucide-react';
import { Eyebrow } from '@/components/page/FeatureHero';

const KINDS = ['individual', 'sibling', 'family'] as const;
const FALLBACK = {
  individual: { title: 'Individual Learning', pill: 'One Student', p1: 'Personalized one-to-one lessons', p2: 'Flexible weekly schedules' },
  sibling: { title: 'Sibling Learning', pill: '2–5+ Children', p1: 'Family savings', p2: 'Individual progress' },
  family: { title: 'Family Learning', pill: 'Multiple Members', p1: 'Children and adults', p2: 'Custom arrangements' },
} as const;

/** Simple home-page pricing teaser. No prices: the academy quotes fees on request. */
export function HomePlans() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="home-plans" className="bg-[#FAF8F1] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <Eyebrow>{t('pricingPage.plans.eyebrow', 'Our learning plans')}</Eyebrow>
          <h2 id="home-plans" className="mt-3 font-display text-3xl font-bold text-[#234C3A] sm:text-4xl">
            {t('pricingPage.plans.title', 'Flexible Options for Every Learner')}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-soft">{t('pricingPage.plans.subtitle', "Select a plan that fits your family's unique needs.")}</p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {KINDS.map((k) => (
            <li key={k} className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-[#C59B38]/30">
              <span className="inline-block rounded-full bg-[#DCE8DB] px-3 py-1 text-xs font-semibold text-[#234C3A]">
                {t(`pricingPage.plans.${k}.pill`, FALLBACK[k].pill)}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-[#234C3A]">{t(`pricingPage.plans.${k}.title`, FALLBACK[k].title)}</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {(['p1', 'p2'] as const).map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check aria-hidden="true" className="size-4 shrink-0 text-[#2F5E48]" />
                    {t(`pricingPage.plans.${k}.${p}`, FALLBACK[k][p])}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link
            to="/pricing"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-b from-[#E4BE6A] to-[#C59B38] px-7 py-3.5 text-sm font-semibold text-[#1B3A2E] shadow-lg transition hover:-translate-y-0.5"
          >
            {t('pricingPage.hero.cta', 'Explore Learning Plans')}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
