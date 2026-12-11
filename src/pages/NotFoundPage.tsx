import { useTranslation } from 'react-i18next';
import { Seo } from '@/components/shared/Seo';
import { ButtonLink } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <Section tone="cream">
      <Seo title={t('seo.notFound.title')} description={t('seo.notFound.description')} />
      <div className="mx-auto max-w-md py-16 text-center">
        <p className="font-display text-7xl text-gold-500" aria-hidden="true">404</p>
        <h1 className="mt-2 text-3xl">{t('common.notFoundTitle')}</h1>
        <p className="mt-3 text-ink-soft">{t('common.notFoundText')}</p>
        <ButtonLink to="/" className="mt-6" size="lg">
          {t('common.goHome')}
        </ButtonLink>
      </div>
    </Section>
  );
}
