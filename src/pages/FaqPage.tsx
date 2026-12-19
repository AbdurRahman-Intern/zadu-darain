import { useTranslation } from 'react-i18next';

import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { FaqList } from '@/features/faq/components/FaqList';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

export default function FaqPage() {
  const { t } = useTranslation();
  const whatsappUrl = buildWhatsAppUrl();
  return (
    <>
      <Seo title={t('seo.faq.title')} description={t('seo.faq.description')} />
      <PageHero title={t('faq.title')} subtitle={t('faq.subtitle')} crumbs={[{ label: t('nav.faq') }]} />
      <Section tone="ivory">
        <div className="mx-auto max-w-3xl">
          <FaqList withCategories />
          <div className="mt-12 rounded-3xl bg-sage/60 p-8 text-center">
            <h2 className="text-2xl">{t('faq.stillTitle')}</h2>
            <p className="mt-2 text-ink-soft">{t('faq.stillText')}</p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink to="/contact">{t('nav.contact')}</ButtonLink>
              {whatsappUrl && (
                <ButtonAnchor href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="outline">
                  <WhatsAppIcon aria-hidden="true" className="size-4" />
                  {t('common.chatWhatsApp')}
                </ButtonAnchor>
              )}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
