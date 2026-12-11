import { useTranslation } from 'react-i18next';
import { MessageCircle } from 'lucide-react';
import { MosqueSkyline } from '@/components/illustrations/Decor';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

/** Closing call to action, used at the bottom of the homepage and some inner pages. */
export function CtaBand() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-brand-900 pb-36 pt-16 text-center text-ivory sm:pb-44 sm:pt-20">
      <MosqueSkyline fill="#315B48" className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-70" />
      <div className="relative mx-auto max-w-2xl px-4">
        <h2 id="cta-title" className="text-3xl text-ivory sm:text-4xl">
          {t('cta.title')}
        </h2>
        <p className="mt-3 text-ivory/80">{t('cta.text')}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/contact" variant="gold" size="lg">
            {t('cta.trial')}
          </ButtonLink>
          <ButtonAnchor href={buildWhatsAppUrl(t('inquiry.whatsappGreeting'))} target="_blank" rel="noopener noreferrer" variant="light" size="lg">
            <MessageCircle aria-hidden="true" className="size-5" />
            {t('common.chatWhatsApp')}
          </ButtonAnchor>
        </div>
      </div>
    </section>
  );
}
