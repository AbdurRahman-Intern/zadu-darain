import { useTranslation } from 'react-i18next';
import { CheckCircle2, HeartHandshake, MessagesSquare, UserRound } from 'lucide-react';
import { Seo } from '@/components/shared/Seo';
import { Eyebrow, FeatureHero, GreenCta } from '@/components/page/FeatureHero';
import { TeacherGrid } from '@/features/teachers/components/TeacherGrid';

const STANDARDS = ['s1', 's2', 's3', 's4'] as const;

export default function TeachersPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.teachers.title')} description={t('seo.teachers.description')} />
      <FeatureHero
        id="teachers-hero"
        eyebrow={t('teachersPage.hero.eyebrow', 'Meet our teachers')}
        lead={t('teachersPage.hero.lead', 'Learn from Caring,')}
        accent={t('teachersPage.hero.accent', 'Dedicated Teachers')}
        subtitle={t('teachersPage.hero.subtitle', 'Patient, supportive guidance for children and adults, in a safe and welcoming online classroom.')}
        features={[
          { icon: UserRound, label: t('teachersPage.hero.f1', 'Personal Attention') },
          { icon: MessagesSquare, label: t('teachersPage.hero.f2', 'Clear Feedback') },
          { icon: HeartHandshake, label: t('teachersPage.hero.f3', 'Caring Approach') },
        ]}
        cta={{ label: t('teachersPage.hero.cta', 'Meet the Teachers'), to: '#teachers-title' }}
      />

      <section aria-labelledby="teachers-title" className="bg-ivory px-4 pb-10 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <Eyebrow>{t('teachers.eyebrow')}</Eyebrow>
            <h2 id="teachers-title" className="mt-2 font-display text-3xl font-bold text-[#234C3A] sm:text-4xl">{t('teachers.title')}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-ink-soft sm:text-base">{t('teachers.subtitle')}</p>
          </div>
          <TeacherGrid />
        </div>
      </section>

      <section aria-labelledby="standards-title" className="bg-ivory px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#C59B38]/40 bg-gradient-to-br from-[#F5F0E4] to-[#DCE8DB] p-6 shadow-card sm:p-10">
          <h2 id="standards-title" className="text-center font-display text-2xl font-bold text-[#234C3A] sm:text-3xl">{t('about.standardsTitle')}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {STANDARDS.map((k) => (
              <li key={k} className="flex items-start gap-3 text-[15px] font-medium text-[#234C3A]">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-6 shrink-0 fill-[#2F5E48] text-white" />
                {t(`about.standards.${k}`)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-6">
        <GreenCta
          id="teachers-cta"
          title={t('teachersPage.cta.title', 'Ready to Meet Your Teacher?')}
          text={t('teachersPage.cta.text', 'Book a free trial class and see how we teach.')}
          button={t('common.bookTrial', 'Book a Free Trial')}
          to="/contact"
        />
      </div>
    </>
  );
}
