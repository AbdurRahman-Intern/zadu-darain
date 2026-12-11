import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Award, Clock, Languages as LanguagesIcon } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { QueryState } from '@/components/ui/QueryState';
import { Section } from '@/components/ui/Section';
import { useCourses } from '@/features/courses/hooks/useCourses';
import { TeacherPhoto } from '@/features/teachers/components/TeacherCard';
import { useTeacher } from '@/features/teachers/hooks/useTeachers';
import { useLocalized } from '@/hooks/useLocalized';
import { languageMeta } from '@/lib/i18n';
import type { Teacher } from '@/types';

function ProfileContent({ teacher }: { teacher: Teacher }) {
  const { t } = useTranslation();
  const { text, list } = useLocalized();
  const { data: courses } = useCourses();
  const name = text(teacher.name);
  const taught = (courses ?? []).filter((course) => teacher.courseSlugs.includes(course.slug));

  return (
    <>
      <Seo title={name} description={text(teacher.specialities)} />
      <PageHero
        title={name}
        subtitle={text(teacher.specialities)}
        crumbs={[{ label: t('nav.teachers'), to: '/teachers' }, { label: name }]}
      />
      <Section tone="ivory">
        <div className="grid gap-10 md:grid-cols-[320px_1fr]">
          <div>
            <TeacherPhoto teacher={teacher} className="aspect-[4/5] w-full rounded-3xl object-cover shadow-card" />
            {teacher.isPlaceholder && (
              <p className="mt-3 rounded-xl bg-gold-500/15 px-4 py-3 text-sm text-gold-700">{t('teachers.sampleNotice')}</p>
            )}
          </div>
          <div className="space-y-8">
            <dl className="grid gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Clock aria-hidden="true" className="mt-1 size-5 text-brand-500" />
                <div>
                  <dt className="font-semibold text-brand-900">{t('teachers.experience')}</dt>
                  <dd className="text-ink-soft">
                    {teacher.experienceYears !== null ? t('common.yearsExperience', { years: teacher.experienceYears }) : '-'}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LanguagesIcon aria-hidden="true" className="mt-1 size-5 text-brand-500" />
                <div>
                  <dt className="font-semibold text-brand-900">{t('teachers.languages')}</dt>
                  <dd className="text-ink-soft">{teacher.languages.map((code) => languageMeta[code].label).join(', ')}</dd>
                </div>
              </div>
            </dl>

            <section aria-labelledby="quals">
              <h2 id="quals" className="mb-3 flex items-center gap-2 text-2xl">
                <Award aria-hidden="true" className="size-5 text-gold-700" />
                {t('teachers.qualifications')}
              </h2>
              <ul className="list-disc space-y-1 ps-5 text-ink-soft">
                {list(teacher.qualifications).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="bio">
              <h2 id="bio" className="mb-3 text-2xl">{t('teachers.biography')}</h2>
              <p className="text-ink-soft">{text(teacher.bio)}</p>
            </section>

            {taught.length > 0 && (
              <section aria-labelledby="specs">
                <h2 id="specs" className="mb-3 text-2xl">{t('teachers.specialities')}</h2>
                <ul className="flex flex-wrap gap-2">
                  {taught.map((course) => (
                    <li key={course.id}>
                      <Link to={`/courses/${course.slug}`}>
                        <Badge className="px-4 py-1.5 text-sm hover:bg-sage/70">{text(course.title)}</Badge>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <ButtonLink to="/contact" size="lg">
              {t('teachers.bookClass')}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}

export default function TeacherProfilePage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const query = useTeacher(slug);
  return (
    <QueryState isLoading={query.isLoading} isError={query.isError} isEmpty={false} onRetry={() => void query.refetch()}>
      {query.data ? (
        <ProfileContent teacher={query.data} />
      ) : (
        <Section>
          <Seo title={t('teachers.notFoundTitle')} description={t('teachers.notFoundText')} />
          <div className="mx-auto max-w-md py-8 text-center">
            <h1 className="text-3xl">{t('teachers.notFoundTitle')}</h1>
            <p className="mt-3 text-ink-soft">{t('teachers.notFoundText')}</p>
            <ButtonLink to="/teachers" className="mt-6">
              {t('teachers.back')}
            </ButtonLink>
          </div>
        </Section>
      )}
    </QueryState>
  );
}
