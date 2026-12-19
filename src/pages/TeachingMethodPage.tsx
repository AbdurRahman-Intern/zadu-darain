import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { Section } from '@/components/ui/Section';
import { GreenCta } from '@/components/page/FeatureHero';
import { MethodSteps } from '@/features/teaching-method/components/MethodSteps';
import { VideoPanel } from '@/features/teaching-method/components/VideoPanel';

export default function TeachingMethodPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.method.title')} description={t('seo.method.description')} />
      <PageHero title={t('method.title')} subtitle={t('method.subtitle')} crumbs={[{ label: t('nav.teachingMethod') }]} />
      <Section tone="ivory">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <VideoPanel />
          <MethodSteps />
        </div>
        <p className="mt-12 text-center font-display text-xl text-brand-700">{t('method.tagline')}</p>
      </Section>
      <div className="bg-ivory pt-14">
        <GreenCta id="method-cta" title={t('cta.title')} text={t('cta.text')} button={t('cta.trial')} to="/contact" />
      </div>
    </>
  );
}
