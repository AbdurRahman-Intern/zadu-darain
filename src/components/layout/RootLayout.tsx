import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageCircle } from 'lucide-react';
import { Footer } from './Footer';
import { Header } from './Header';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

/** Scroll to the top on route change, but let in-page #anchors work normally. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export function RootLayout() {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-screen flex-col">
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
      <a
        href={buildWhatsAppUrl(t('inquiry.whatsappGreeting'))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('common.chatWhatsApp')}
        className="fixed bottom-5 end-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-brand-900 text-white shadow-lift ring-2 ring-gold-500 transition hover:scale-105 hover:bg-brand-700"
      >
        <MessageCircle aria-hidden="true" className="size-7" />
      </a>
    </div>
  );
}
