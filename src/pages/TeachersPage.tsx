import { useTranslation } from 'react-i18next';
import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { Section } from '@/components/ui/Section';
import { TeacherGrid } from '@/features/teachers/components/TeacherGrid';

export default function TeachersPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.teachers.title')} description={t('seo.teachers.description')} />
      <PageHero title={t('teachers.title')} subtitle={t('teachers.subtitle')} crumbs={[{ label: t('nav.teachers') }]} />
      <Section tone="ivory">
        <TeacherGrid />
      </Section>
    </>
  );
}
