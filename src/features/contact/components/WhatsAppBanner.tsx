import { useTranslation } from 'react-i18next';

import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

export function WhatsAppBanner() {
  const { t } = useTranslation();

  const href = buildWhatsAppUrl(
    t(
      'contact.whatsappBanner.prefill',
      'Assalamu Alaikum! I would like guidance choosing the right learning program.'
    )
  );

  // No real number configured: hide the whole banner rather than link to a fake one.
  if (!href) return null;

  return (
    <section
      aria-labelledby="whatsapp-cta-heading"
      className="relative isolate overflow-hidden border-y border-[#C59B38]/25 bg-gradient-to-r from-[#FAF8F1] via-[#F5F0E4] to-[#F5F0E4] py-8 text-[#1B3A2E] sm:py-10"
    >
      {/* Subtle geometric lattice accents on left & right */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-full w-36 text-[#C59B38]/35 sm:w-52"
        viewBox="0 0 180 120"
        fill="none"
      >
        <path
          d="M0 15L35 50L0 85M35 10L75 50L35 90M75 20L105 50L75 80"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="35" cy="50" r="14" stroke="currentColor" strokeWidth="1" />
      </svg>

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-36 text-[#C59B38]/35 sm:w-52"
        viewBox="0 0 180 120"
        fill="none"
      >
        <path
          d="M180 15L145 50L180 85M145 10L105 50L145 90M105 20L75 50L105 80"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="145" cy="50" r="14" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="flex items-start gap-4 sm:items-center">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md">
            <WhatsAppIcon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="whatsapp-cta-heading"
              className="font-serif text-xl font-semibold text-[#234C3A] sm:text-2xl"
            >
              {t('contact.whatsappBanner.title', 'Prefer WhatsApp?')}
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[#2F5E48]">
              {t(
                'contact.whatsappBanner.description',
                "Connect with our team directly. We're happy to guide you in choosing the right learning program."
              )}
            </p>
          </div>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#234C3A] px-6 py-3 text-sm font-semibold text-white shadow-md ring-1 ring-[#E8C766]/60 transition hover:bg-[#2F5E48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234C3A]"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#E8C766]" aria-hidden="true" />
          <span>{t('contact.whatsappBanner.cta', 'Chat with Us on WhatsApp')}</span>
          <span aria-hidden="true" className="rtl:rotate-180">→</span>
        </a>
      </div>
    </section>
  );
}
