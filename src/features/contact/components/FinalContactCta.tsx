import { useTranslation } from 'react-i18next';

export function FinalContactCta() {
  const { t } = useTranslation();

  function scrollToInquiry() {
    const el = document.getElementById('inquiry-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <section
      aria-labelledby="final-contact-cta-heading"
      className="relative isolate overflow-hidden bg-gradient-to-r from-[#F9D6E3] via-[#FDEBF1] to-[#F9D6E3] py-12 text-[#3F1829] sm:py-14"
    >
      {/* Left geometric lattice decoration */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-full w-40 text-[#C59B38]/35 sm:w-56"
        viewBox="0 0 200 160"
        fill="none"
      >
        <path
          d="M0 20L45 65L0 110M45 10L95 65L45 120M95 25L135 65L95 105"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <polygon points="45,42 68,65 45,88 22,65" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Right mosque silhouette decoration */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-28 w-64 text-[#F2B8CE]/70 sm:h-36 sm:w-80"
        viewBox="0 0 320 120"
        fill="currentColor"
      >
        <path d="M40,120 L40,86 Q56,64 72,86 L72,120 Z M86,120 L86,68 Q115,28 144,68 L144,120 Z M156,120 L156,82 Q172,62 188,82 L188,120 Z M205,120 L205,74 Q228,44 251,74 L251,120 Z M265,120 L265,90 Q282,72 300,90 L300,120 Z" />
      </svg>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-start lg:px-8">
        <div>
          <h2
            id="final-contact-cta-heading"
            className="font-serif text-2xl font-semibold text-[#541A33] sm:text-3xl"
          >
            {t('contact.finalCta.heading', 'Every Learning Journey Begins with a Question.')}
          </h2>
          <p className="mt-1.5 text-sm text-[#6B2545] sm:text-base">
            {t('contact.finalCta.description', "We're here to help you take the first step.")}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToInquiry}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E6C27A] px-6 py-3 text-sm font-semibold text-[#3F1829] shadow-md transition hover:bg-[#D8B164] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541A33]"
        >
          <span>{t('contact.finalCta.button', 'Contact Us Today')}</span>
          <span aria-hidden="true" className="rtl:rotate-180">→</span>
        </button>
      </div>
    </section>
  );
}
