import { useTranslation } from 'react-i18next';
import { Seo } from '@/components/shared/Seo';
import { ContactChannelsAndForm } from '@/features/contact/components/ContactChannelsAndForm';
import { ContactFaqSection } from '@/features/contact/components/ContactFaqSection';
import { ContactHero } from '@/features/contact/components/ContactHero';
import { FinalContactCta } from '@/features/contact/components/FinalContactCta';
import { WhatsAppBanner } from '@/features/contact/components/WhatsAppBanner';

export default function ContactPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.contact.title')} description={t('seo.contact.description')} />
      <ContactHero />
      <ContactChannelsAndForm />
      <WhatsAppBanner />
      <ContactFaqSection />
      <FinalContactCta />
    </>
  );
}
