import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BarChart3, Check, MessageCircle, Users } from 'lucide-react';
import { CourseIllustration } from '@/components/illustrations/CourseIllustration';
import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { QueryState } from '@/components/ui/QueryState';
import { Section } from '@/components/ui/Section';
import { CourseCard } from '@/features/courses/components/CourseCard';
import { useCourse, useCourses } from '@/features/courses/hooks/useCourses';
import { useLocalized } from '@/hooks/useLocalized';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Course } from '@/types';

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CourseContent({ course }: { course: Course }) {
  const { t } = useTranslation();
  const { text, list } = useLocalized();
  const { data: allCourses } = useCourses();
  const related = (allCourses ?? []).filter((item) => course.relatedSlugs.includes(item.slug));
  const title = text(course.title);

  return (
    <>
      <Seo title={title} description={text(course.summary)} />
      <PageHero
        title={title}
        subtitle={text(course.summary)}
        crumbs={[{ label: t('nav.courses'), to: '/courses' }, { label: title }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={`/contact?course=${course.slug}`} size="lg">
            {t('common.bookTrial')}
          </ButtonLink>
          <ButtonAnchor
            href={buildWhatsAppUrl(`${t('inquiry.whatsappGreeting')} (${title})`)}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
          >
            <MessageCircle aria-hidden="true" className="size-5" />
            {t('common.chatWhatsApp')}
          </ButtonAnchor>
        </div>
      </PageHero>

      <Section tone="ivory">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-10">
            <section aria-labelledby="overview">
              <h2 id="overview" className="mb-3 text-2xl">{t('courseDetail.overview')}</h2>
              <p className="text-lg text-ink-soft">{text(course.overview)}</p>
            </section>
            <section aria-labelledby="objectives">
              <h2 id="objectives" className="mb-3 text-2xl">{t('courseDetail.objectives')}</h2>
              <CheckList items={list(course.objectives)} />
            </section>
            <section aria-labelledby="curriculum">
              <h2 id="curriculum" className="mb-3 text-2xl">{t('courseDetail.curriculum')}</h2>
              <ol className="space-y-3">
                {list(course.curriculum).map((item, index) => (
                  <li key={item} className="flex items-center gap-4 rounded-xl border border-brand-900/10 bg-white px-4 py-3">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-sage font-semibold text-brand-900">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="approach">
              <h2 id="approach" className="mb-3 text-2xl">{t('courseDetail.approach')}</h2>
              <p className="text-ink-soft">{text(course.teachingApproach)}</p>
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Card className="p-6">
              <CourseIllustration iconKey={course.iconKey} className="mb-5 h-36 w-full rounded-xl" />
              <h2 className="mb-4 text-xl">{t('courseDetail.info')}</h2>
              <dl className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Users aria-hidden="true" className="mt-0.5 size-4 text-brand-500" />
                  <div>
                    <dt className="font-semibold text-brand-900">{t('courseDetail.ageGroup')}</dt>
                    <dd className="text-ink-soft">{course.ageGroups.map((group) => t(`courseDetail.ageGroups.${group}`)).join(', ')}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BarChart3 aria-hidden="true" className="mt-0.5 size-4 text-brand-500" />
                  <div>
                    <dt className="font-semibold text-brand-900">{t('courseDetail.level')}</dt>
                    <dd className="text-ink-soft">{course.levels.map((level) => t(`courseDetail.levels.${level}`)).join(', ')}</dd>
                  </div>
                </div>
                <div>
                  <dt className="font-semibold text-brand-900">{t('courseDetail.audience')}</dt>
                  <dd className="text-ink-soft">{text(course.audience)}</dd>
                </div>
              </dl>
            </Card>
            <Card className="p-6">
              <h2 className="mb-3 text-xl">{t('courseDetail.features')}</h2>
              <CheckList items={list(course.features)} />
            </Card>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="cream" labelledBy="related">
          <h2 id="related" className="mb-8 text-center text-3xl">{t('courseDetail.related')}</h2>
          <ul className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <CourseCard course={item} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}

export default function CourseDetailPage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const query = useCourse(slug);

  return (
    <QueryState isLoading={query.isLoading} isError={query.isError} isEmpty={false} onRetry={() => void query.refetch()}>
      {query.data ? (
        <CourseContent course={query.data} />
      ) : (
        <Section>
          <Seo title={t('courseDetail.notFoundTitle')} description={t('courseDetail.notFoundText')} />
          <div className="mx-auto max-w-md py-8 text-center">
            <h1 className="text-3xl">{t('courseDetail.notFoundTitle')}</h1>
            <p className="mt-3 text-ink-soft">{t('courseDetail.notFoundText')}</p>
            <ButtonLink to="/courses" className="mt-6">
              {t('courseDetail.allCourses')}
            </ButtonLink>
            <p className="mt-4 text-sm">
              <Link to="/" className="underline">
                {t('common.goHome')}
              </Link>
            </p>
          </div>
        </Section>
      )}
    </QueryState>
  );
}
