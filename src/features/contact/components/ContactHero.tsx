import { useTranslation } from 'react-i18next';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import heroImage from '@/assets/contact-hero.jpg';

const RTL_LANGUAGES = new Set(['ar', 'fa', 'prs', 'ps']);

export function ContactHero() {
  const { t, i18n } = useTranslation();
  const isRtl =
    RTL_LANGUAGES.has((i18n.resolvedLanguage || i18n.language || '').toLowerCase().split('-')[0]) ||
    i18n.dir() === 'rtl';

  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative isolate overflow-hidden bg-[#FDEBF1] text-[#3F1829]"
    >
      {/* Background image preserving teacher & children */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-no-repeat transition-transform duration-700 bg-[position:22%_65%] sm:bg-[position:28%_55%] lg:bg-[position:20%_50%]"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Soft blush gradient overlay so text on the open side stays crisp */}
      <div
        aria-hidden="true"
        className={
          isRtl
            ? 'absolute inset-0 bg-gradient-to-l from-[#FFF5F8]/95 via-[#FFF5F8]/80 to-[#F6CBDC]/35'
            : 'absolute inset-0 bg-gradient-to-r from-[#FFF5F8]/25 via-[#FFF5F8]/82 to-[#FFF5F8]/96'
        }
      />

      {/* Subtle corner geometric accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 text-[#C59B38]/30"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
        <polygon
          points="100,24 154,46 176,100 154,154 100,176 46,154 24,100 46,46"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex justify-end">
          <div className="w-full max-w-xl rounded-3xl bg-[#FFF5F8]/80 p-6 backdrop-blur-[2px] sm:p-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E4B867]/70 bg-[#FBDCE7]/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-[#7A5B24] uppercase">
              {t('contact.hero.eyebrow', 'CONTACT US')}
            </span>

            <h1
              id="contact-hero-heading"
              className="mt-4 font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-[#541A33] sm:text-4xl lg:text-[2.75rem]"
            >
              {t('contact.hero.title', "We're Here to Help You Begin Your Learning Journey")}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#6B2545] sm:text-lg">
              {t(
                'contact.hero.subtitle',
                "Have questions about our courses, teachers, or learning programs? We'd love to hear from you."
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#F0C7D6] pt-5 text-sm font-medium text-[#541A33]">
              <div className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#B8924A]" aria-hidden="true" />
                <span>{t('contact.hero.trustSecure', 'Trusted & Secure')}</span>
              </div>
              <span className="h-4 w-px bg-[#E8B4C8]" aria-hidden="true" />
              <div className="inline-flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 shrink-0 text-[#B8924A]" aria-hidden="true" />
                <span>{t('contact.hero.trustSupport', 'Always Here for You')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gentle curved transition into the next section */}
      <div
        aria-hidden="true"
        className="h-6 w-full rounded-t-[2rem] border-t border-[#F0C7D6] bg-[#FDF1F5]"
      />
    </section>
  );
}
