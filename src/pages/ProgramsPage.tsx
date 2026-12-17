import { useTranslation } from 'react-i18next';
import { BookOpen, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Seo } from '@/components/shared/Seo';
import { FeatureHero } from '@/components/page/FeatureHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { ProgramGrid } from '@/features/programs/components/ProgramGrid';
import { LearningPath, ProgramCards, ProgramsCta, WhyPrograms } from '@/features/programs/components/page/ProgramsSections';

export default function ProgramsPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.programs.title')} description={t('seo.programs.description')} />
      <FeatureHero
        id="programs-hero"
        eyebrow={t('programsPage.hero.eyebrow', 'Our Programs')}
        lead={t('programsPage.hero.lead', 'Comprehensive Islamic Education')}
        accent={t('programsPage.hero.accent', 'for Every Learner')}
        subtitle={t('programsPage.hero.subtitle', 'From Quran to Islamic studies, our programs are designed to nurture faith, knowledge and character.')}
        features={[
          { icon: BookOpen, label: t('programsPage.hero.f1', 'Expert Teachers') },
          { icon: ShieldCheck, label: t('programsPage.hero.f2', 'Flexible Learning') },
          { icon: HeartHandshake, label: t('programsPage.hero.f3', 'For All Ages') },
        ]}
        cta={{ label: t('programsPage.hero.cta', 'Explore Our Programs'), to: '#programs-title' }}
      />
      <ProgramCards />
      <WhyPrograms />
      <LearningPath />
      <ProgramsCta />
      {/* Existing data-backed programs are kept below the new design. */}
      <Section tone="cream" labelledBy="more-programs">
        <SectionHeading id="more-programs" title={t('programs.title')} subtitle={t('programs.subtitle')} />
        <ProgramGrid />
      </Section>
    </>
  );
}
