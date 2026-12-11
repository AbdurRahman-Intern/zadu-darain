import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { Section } from '@/components/ui/Section';
import { FaqList } from '@/features/faq/components/FaqList';
import { PricingGrid } from '@/features/pricing/components/PricingGrid';

export default function PricingPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.pricing.title')} description={t('seo.pricing.description')} />
      <PageHero title={t('pricing.title')} subtitle={t('pricing.subtitle')} crumbs={[{ label: t('nav.pricing') }]} />
      <Section tone="ivory">
        <PricingGrid />
      </Section>
      <Section tone="cream" labelledBy="pricing-faq">
        <h2 id="pricing-faq" className="mb-8 text-center text-3xl">{t('faq.title')}</h2>
        <div className="mx-auto max-w-3xl">
          <FaqList limit={3} />
        </div>
      </Section>
    </>
  );
}
