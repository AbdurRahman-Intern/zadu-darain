import { useTranslation } from 'react-i18next';
import { ArrowRight, CalendarClock, GraduationCap, Gift, Sparkles } from 'lucide-react';
import { asset } from '@/lib/asset';

const FEATURES = [
  { icon: CalendarClock, key: 'flexible', text: 'Flexible Schedules' },
  { icon: GraduationCap, key: 'teachers', text: 'Qualified Teachers' },
  { icon: Sparkles, key: 'personal', text: 'Personalized Learning' },
  { icon: Gift, key: 'trial', text: 'Free Trial Available' },
] as const;

export function PricingHero() {
  const { t } = useTranslation();
  return (
    <section
      aria-labelledby="pricing-hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#FAF8F1] via-[#F5F0E4] to-[#F5F0E4]"
    >
      {/* Mosque scene fading in from the far side, family on top */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden w-[64%] lg:block">
        <img
          src={asset('images/masque-imagery-bg.png')}
          alt=""
          className="size-full object-cover [mask-image:linear-gradient(to_right,transparent,black_38%)] rtl:[mask-image:linear-gradient(to_left,transparent,black_38%)]"
        />
        <img
          src={asset('images/pricing/family.webp')}
          alt=""
          className="absolute bottom-6 end-[4%] w-[78%] max-w-[760px] drop-shadow-[0_30px_40px_rgba(42,68,56,0.25)]"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6 lg:px-8 lg:pb-36 lg:pt-16">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B38]/60 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A5A16]">
            <Sparkles aria-hidden="true" className="size-3.5" />
            {t('pricingPage.hero.eyebrow', 'Simple & transparent pricing')}
          </span>

          <h1 id="pricing-hero-title" className="mt-5 font-display text-4xl font-bold leading-[1.1] text-[#234C3A] sm:text-5xl lg:text-[3.4rem]">
            {t('pricingPage.hero.title', 'Choose the Right Learning Plan')}{' '}
            <em className="font-medium">{t('pricingPage.hero.for', 'for')}</em>{' '}
            <em className="block font-medium text-[#B8862E]">{t('pricingPage.hero.accent', 'Your Family')}</em>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-[#2F5E48] sm:text-lg">
            {t('pricingPage.hero.subtitle', "Quality Islamic education designed around your family's needs, schedule, and learning goals.")}
          </p>

          <ul className="mt-7 grid max-w-md grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
            {FEATURES.map(({ icon: Icon, key, text }) => (
              <li key={key} className="flex items-start gap-2 text-xs font-semibold leading-tight text-[#234C3A]">
                <Icon aria-hidden="true" className="size-6 shrink-0 text-[#B8862E]" strokeWidth={1.6} />
                <span>{t(`pricingPage.hero.features.${key}`, text)}</span>
              </li>
            ))}
          </ul>

          <a
            href="#plans"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#234C3A] px-7 py-3.5 text-sm font-semibold text-white shadow-lg ring-1 ring-[#E8C766]/50 transition hover:-translate-y-0.5 hover:bg-[#2F5E48]"
          >
            {t('pricingPage.hero.cta', 'Explore Learning Plans')}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </a>
        </div>

        {/* Phones and tablets: the scene sits under the text */}
        <div className="relative -mx-4 mt-10 h-72 overflow-hidden sm:-mx-6 sm:h-96 lg:hidden" aria-hidden="true">
          <img src={asset('images/masque-imagery-bg.png')} alt="" className="size-full object-cover" />
          <img src={asset('images/pricing/family.webp')} alt="" className="absolute bottom-2 start-1/2 w-[88%] max-w-md -translate-x-1/2 rtl:translate-x-1/2" />
        </div>
      </div>

      {/* Curved edge into the next section */}
      <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-14 w-full text-[#FAF8F1] sm:h-20">
        <path fill="currentColor" d="M0 90V50C240 10 480 0 720 22s520 52 720 8v60z" />
        <path fill="none" stroke="#C59B38" strokeOpacity=".55" strokeWidth="1.5" d="M0 50C240 10 480 0 720 22s520 52 720 8" />
      </svg>
    </section>
  );
}
