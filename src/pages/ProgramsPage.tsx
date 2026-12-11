import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { Section } from '@/components/ui/Section';
import { ProgramGrid } from '@/features/programs/components/ProgramGrid';

export default function ProgramsPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.programs.title')} description={t('seo.programs.description')} />
      <PageHero title={t('programs.title')} subtitle={t('programs.subtitle')} crumbs={[{ label: t('nav.programs') }]} />
      <Section tone="ivory">
        <ProgramGrid />
      </Section>
    </>
  );
}
