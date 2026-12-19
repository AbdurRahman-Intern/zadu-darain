import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

/** Scroll to the top on route change, but let in-page #anchors work normally. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

/**
 * Phones only: the two main actions stay pinned to the bottom of the screen.
 * Hidden on the contact page, where the form is already the main action.
 */
function StickyMobileCta() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const whatsappUrl = buildWhatsAppUrl(t('inquiry.whatsappGreeting'));
  if (pathname.endsWith('/contact')) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C59B38]/40 bg-white/95 px-3 pt-2.5 shadow-[0_-10px_30px_-12px_rgba(35,76,58,0.35)] backdrop-blur md:hidden pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-md gap-2.5">
        <Link
          to="/contact"
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#2F5E48] to-[#234C3A] px-4 text-sm font-semibold text-white shadow-md ring-1 ring-[#E8C766]/60 active:translate-y-px"
        >
          <CalendarCheck aria-hidden="true" className="size-4 shrink-0" />
          {t('common.bookTrial')}
        </Link>
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-bold text-[#06361A] shadow-md active:translate-y-px"
          >
            <WhatsAppIcon aria-hidden="true" className="size-5 shrink-0" />
            WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

export function RootLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const hasBar = !pathname.endsWith('/contact');
  const whatsappUrl = buildWhatsAppUrl(t('inquiry.whatsappGreeting'));
  return (
    <div className={`flex min-h-screen flex-col ${hasBar ? 'max-md:pb-[calc(4.75rem+env(safe-area-inset-bottom))]' : ''}`}>
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-brand-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t('common.skipToContent')}
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <StickyMobileCta />
      {whatsappUrl && (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('common.chatWhatsApp')}
        className="fixed bottom-5 end-5 z-40 hidden size-14 md:inline-flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift ring-2 ring-white transition hover:scale-105"
      >
        <WhatsAppIcon aria-hidden="true" className="size-8" />
      </a>
      )}
    </div>
  );
}
