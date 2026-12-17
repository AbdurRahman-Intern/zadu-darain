import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, CalendarCheck, Headset, Minus, Plus } from 'lucide-react';
import { asset } from '@/lib/asset';
import { Eyebrow } from './shared';

const FAQS = [
  ['fees', 'How are monthly fees calculated?', 'Fees depend on the plan, the number of students, classes per week and class duration. The academy confirms the final fee with you before you pay.'],
  ['children', 'Can I enroll multiple children?', 'Yes. The Sibling and Family plans are designed for two or more learners, each with their own progress.'],
  ['discount', 'Do you offer sibling discounts?', 'The Sibling and Family plans include family savings. The exact amount is confirmed when you request a quote.'],
  ['schedule', 'Can I change my weekly schedule?', 'Tell us what works for your family and we will arrange class times with you. Ask about changes when you request your quote.'],
  ['currency', 'Which currencies can I use?', 'You can choose your preferred currency in the plan builder. The academy confirms accepted payment currencies and methods when you enquire.'],
] as const;

function TrialBanner() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="trial-title" className="bg-[#FDF1F5] py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate flex flex-col items-center gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-[#FBDCE7] via-[#FDEBF1] to-[#FBDCE7] p-5 shadow-[0_24px_50px_-30px_rgba(114,37,70,0.5)] ring-1 ring-[#C59B38]/45 sm:p-6 md:flex-row md:gap-8">
          <img src={asset('images/banners/sunrise.jpg')} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden h-full w-3/5 object-cover opacity-50 [mask-image:linear-gradient(to_right,transparent,black_60%)] rtl:[mask-image:linear-gradient(to_left,transparent,black_60%)] md:block" />
          <div aria-hidden="true" className="relative h-36 w-44 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#F9D6E3] to-[#F6CBDC] md:h-32">
            <img src={asset('images/pricing/siblings.webp')} alt="" loading="lazy" className="absolute bottom-0 -end-[8%] h-[110%] max-w-none" />
          </div>
          <div className="flex-1 text-center md:text-start">
            <span className="inline-block rounded-full bg-[#E8C766]/70 px-3 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-[#5B3A0E]">
              {t('pricingPage.trial.eyebrow', 'Experience the learning')}
            </span>
            <h2 id="trial-title" className="mt-2 font-display text-2xl font-bold text-[#541A33] sm:text-3xl">
              {t('pricingPage.trial.title', 'Book Your Free Trial Today')}
            </h2>
            <p className="mt-1 text-sm text-[#6B2545]">
              {t('pricingPage.trial.text', 'Meet our teachers, explore our teaching approach, and discover the right program.')}
            </p>
          </div>
          <Link to="/contact#inquiry-section" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#D9B04D] to-[#E8C766] px-6 py-3 text-sm font-bold text-[#3F1829] shadow-lg transition hover:-translate-y-0.5">
            <CalendarCheck aria-hidden="true" className="size-4" />
            {t('pricingPage.trial.cta', 'Start Free Trial')}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PricingFaq() {
  const { t } = useTranslation();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section aria-labelledby="pfaq-title" className="bg-[#FDF1F5] py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
        <div className="text-center lg:pt-6 lg:text-start">
          <Eyebrow>{t('pricingPage.faq.eyebrow', 'Frequently asked questions')}</Eyebrow>
          <h2 id="pfaq-title" className="mt-3 font-display text-3xl font-bold text-[#541A33] sm:text-4xl">
            {t('pricingPage.faq.title', 'Find Quick Answers')}
          </h2>
          <p className="mt-2 text-[#6B2545]">{t('pricingPage.faq.subtitle', 'Get answers to common questions about our courses and services.')}</p>
        </div>
        <div className="space-y-2.5">
          {FAQS.map(([id, q, a]) => {
            const on = open === id;
            return (
              <div key={id} className="overflow-hidden rounded-xl border border-[#F0CFDB] bg-white shadow-sm">
                <button
                  type="button"
                  id={`pf-${id}`}
                  aria-expanded={on}
                  aria-controls={`pf-panel-${id}`}
                  onClick={() => setOpen(on ? null : id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-start text-sm font-semibold text-[#3F1829] transition hover:bg-[#FFF5F8] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#722546]"
                >
                  {t(`pricingPage.faq.${id}.q`, q)}
                  {on ? <Minus aria-hidden="true" className="size-4 shrink-0" /> : <Plus aria-hidden="true" className="size-4 shrink-0" />}
                </button>
                {on && (
                  <div id={`pf-panel-${id}`} role="region" aria-labelledby={`pf-${id}`} className="border-t border-[#F6DCE5] bg-[#FFF8FA] px-5 py-3.5 text-sm leading-relaxed text-[#6B2545]">
                    {t(`pricingPage.faq.${id}.a`, a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PricingCta() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="pcta-title" className="relative isolate overflow-hidden bg-gradient-to-r from-[#F9D6E3] via-[#FDEBF1] to-[#FBDCE7] py-14 sm:py-16">
      <img src={asset('images/banners/sunrise.jpg')} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden h-full w-3/5 object-cover [mask-image:linear-gradient(to_right,transparent,black_55%)] rtl:[mask-image:linear-gradient(to_left,transparent,black_55%)] md:block" />
      <svg aria-hidden="true" viewBox="0 0 200 160" fill="none" className="pointer-events-none absolute inset-y-0 start-0 -z-10 h-full w-40 text-[#C59B38]/40 sm:w-56">
        <path d="M0 20L45 65L0 110M45 10L95 65L45 120M95 25L135 65L95 105" stroke="currentColor" strokeWidth="1.2" />
        <polygon points="45,42 68,65 45,88 22,65" stroke="currentColor" strokeWidth="1" />
      </svg>
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 md:text-start lg:px-8">
        <h2 id="pcta-title" className="max-w-xl font-display text-2xl font-bold text-[#541A33] sm:text-4xl">
          {t('pricingPage.cta.title', 'Every Learning Journey Begins with a Question.')}
        </h2>
        <p className="mt-2 text-[#6B2545]">{t('pricingPage.cta.text', "We're here to help you take the first step.")}</p>
        <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D9B04D] to-[#E8C766] px-7 py-3.5 text-sm font-bold text-[#3F1829] shadow-lg transition hover:-translate-y-0.5">
          <Headset aria-hidden="true" className="size-4" />
          {t('pricingPage.cta.button', 'Contact Us Today')}
          <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </section>
  );
}

/** Free-trial banner, FAQ and closing call-to-action. */
export function PricingBottom() {
  return (
    <>
      <TrialBanner />
      <PricingFaq />
      <PricingCta />
    </>
  );
}
