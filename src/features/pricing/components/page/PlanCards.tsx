import { useTranslation } from 'react-i18next';
import { Check, Star } from 'lucide-react';
import { asset } from '@/lib/asset';
import { cn } from '@/lib/cn';
import { Eyebrow, PLAN_KINDS, type PlanKind } from './shared';

const PLANS: Record<PlanKind, { title: string; pill: string; points: string[]; image: string; imgClass: string }> = {
  individual: {
    title: 'Individual Learning',
    pill: 'One Student',
    points: ['Personalized one-to-one lessons', 'Flexible weekly schedules', 'Individual progress tracking', 'Suitable for all ages'],
    image: 'siblings',
    imgClass: 'bottom-0 -start-[12%] h-[122%] max-w-none',
  },
  sibling: {
    title: 'Sibling Learning',
    pill: '2–5+ Children',
    points: ['Family savings', 'Individual progress', 'Flexible schedules', 'Quality education'],
    image: 'siblings',
    imgClass: 'bottom-0 -start-[32%] w-[168%] max-w-none',
  },
  family: {
    title: 'Family Learning',
    pill: 'Multiple Members',
    points: ['Children and adults', 'Custom arrangements', 'Flexible schedules', 'Personalized plan'],
    image: 'family',
    imgClass: 'bottom-0 -start-[24%] w-[152%] max-w-none',
  },
};

interface Props {
  selected: PlanKind;
  onSelect: (plan: PlanKind) => void;
}

export function PlanCards({ selected, onSelect }: Props) {
  const { t } = useTranslation();
  return (
    <section id="plans" aria-labelledby="plans-title" className="scroll-mt-24 bg-[#FAF8F1] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Eyebrow>{t('pricingPage.plans.eyebrow', 'Our learning plans')}</Eyebrow>
          <h2 id="plans-title" className="mt-3 font-display text-3xl font-bold text-[#234C3A] sm:text-4xl">
            {t('pricingPage.plans.title', 'Flexible Options for Every Learner')}
          </h2>
          <p className="mt-2 text-[#2F5E48]">{t('pricingPage.plans.subtitle', "Select a plan that fits your family's unique needs.")}</p>
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-3 md:gap-5 lg:gap-7">
          {PLAN_KINDS.map((kind) => {
            const plan = PLANS[kind];
            // "Most Popular" is only allowed once real enrolment data supports it.
            const popular = false as boolean;
            const active = selected === kind;
            return (
              <li
                key={kind}
                className={cn(
                  'group relative flex gap-4 rounded-3xl bg-gradient-to-br from-white to-[#F5F0E4] p-4 shadow-[0_24px_50px_-28px_rgba(58,93,77,0.45)] ring-1 ring-[#C59B38]/35 transition duration-300 hover:-translate-y-1',
                  (popular || active) && 'ring-2 ring-[#2F5E48]',
                )}
              >
                {popular && (
                  <span className="absolute -top-3.5 start-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-[#D9B04D] to-[#E8C766] px-4 py-1 text-xs font-bold text-[#1B3A2E] shadow-md rtl:translate-x-1/2">
                    {t('pricingPage.plans.popular', 'Most Popular')} <Star aria-hidden="true" className="size-3 fill-current" />
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onSelect(kind)}
                  aria-pressed={active}
                  aria-label={t('pricingPage.plans.choose', 'Choose {{plan}}', { plan: t(`pricingPage.plans.${kind}.title`, plan.title) })}
                  className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5E48]"
                />
                <div className="relative aspect-[4/5] w-[42%] shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#FAF8F1] to-[#F5F0E4]">
                  <img src={asset(`images/pricing/${plan.image}.webp`)} alt="" loading="lazy" className={cn('absolute', plan.imgClass)} />
                </div>
                <div className="min-w-0 flex-1 py-1">
                  <h3 className="font-display text-xl font-bold leading-tight text-[#234C3A] sm:text-2xl">
                    {t(`pricingPage.plans.${kind}.title`, plan.title)}
                  </h3>
                  <span className="mt-2 inline-block rounded-full bg-[#2F5E48] px-3 py-0.5 text-xs font-semibold text-white">
                    {t(`pricingPage.plans.${kind}.pill`, plan.pill)}
                  </span>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#2F5E48] sm:text-[0.8rem]">
                    {plan.points.map((point, i) => (
                      <li key={point} className="flex items-start gap-1.5">
                        <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-[#2F5E48]" strokeWidth={3} />
                        {t(`pricingPage.plans.${kind}.p${i + 1}`, point)}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
