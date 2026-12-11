import { useTranslation } from 'react-i18next';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { InquiryForm } from '@/features/inquiries/components/InquiryForm';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { brand } from '@/services/config/brand';

export default function ContactPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.contact.title')} description={t('seo.contact.description')} />
      <PageHero title={t('contact.title')} subtitle={t('contact.subtitle')} crumbs={[{ label: t('nav.contact') }]} />
      <Section tone="ivory">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <Card className="flex items-start gap-4 p-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sage text-brand-900">
                <MessageCircle aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-sans text-base font-semibold">{t('contact.whatsappTitle')}</h2>
                <a className="text-sm text-ink-soft underline hover:text-brand-900" href={buildWhatsAppUrl(t('inquiry.whatsappGreeting'))} target="_blank" rel="noopener noreferrer">
                  {t('contact.whatsappText')}
                </a>
              </div>
            </Card>
            <Card className="flex items-start gap-4 p-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sage text-brand-900">
                <Mail aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-sans text-base font-semibold">{t('contact.emailTitle')}</h2>
                <a className="text-sm text-ink-soft underline hover:text-brand-900" href={`mailto:${brand.email}`}>
                  {brand.email}
                </a>
              </div>
            </Card>
            <Card className="flex items-start gap-4 p-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sage text-brand-900">
                <MapPin aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-sans text-base font-semibold">{t('contact.locationTitle')}</h2>
                <p className="text-sm text-ink-soft">{t('contact.locationText')}</p>
              </div>
            </Card>
            <p className="px-1 text-xs text-ink-soft">{t('footer.placeholderNote')}</p>
          </div>
          <InquiryForm />
        </div>
      </Section>
    </>
  );
}
