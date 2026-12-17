import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Eyebrow } from '@/components/page/FeatureHero';
import { CardSkeletons, QueryState } from '@/components/ui/QueryState';
import { useLocalized } from '@/hooks/useLocalized';
import { TeacherPhoto } from '@/features/teachers/components/TeacherCard';
import { useTeachers } from '@/features/teachers/hooks/useTeachers';

/*
 * Home teachers row, modelled on the structure of Meezan Quran Online's
 * "Meet Our Teachers / Our Expert Instructors" section: eyebrow, large heading,
 * a single row of four photo cards, each with a big name and one descriptive line.
 */
export function HomeTeachers() {
  const { t } = useTranslation();
  const { text } = useLocalized();
  const query = useTeachers();
  const teachers = (query.data ?? []).slice(0, 4);
  return (
    <section id="teachers" aria-labelledby="teachers-title" className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <Eyebrow>{t('teachers.eyebrow')}</Eyebrow>
          <h2 id="teachers-title" className="mt-3 font-display text-3xl font-bold text-[#234C3A] sm:text-4xl lg:text-5xl">
            {t('homeTeachers.title', 'Our Dedicated Instructors')}
          </h2>
        </div>

        <div className="mt-10 sm:mt-14">
          <QueryState
            isLoading={query.isLoading}
            isError={query.isError}
            isEmpty={teachers.length === 0}
            onRetry={() => void query.refetch()}
            loadingFallback={<CardSkeletons count={4} />}
          >
            <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {teachers.map((teacher, i) => (
                <li key={teacher.id} className="min-w-0">
                  <Link to={`/teachers/${teacher.slug}`} className="group block text-center">
                    <div className="relative overflow-hidden rounded-2xl bg-[#F5F0E4] shadow-card ring-1 ring-[#C59B38]/25">
                      <TeacherPhoto teacher={teacher} index={i} className="aspect-[4/5] w-full object-cover object-top transition duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100" />
                      {teacher.isPlaceholder && (
                        <span className="absolute start-2 top-2 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#8A5A16]">
                          {t('common.sampleBadge')}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#1B3A2E] transition group-hover:text-[#8A5A16] sm:text-2xl">{text(teacher.name)}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-ink-soft sm:text-sm">{text(teacher.specialities)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </QueryState>
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <Link
            to="/teachers"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#234C3A] px-7 py-3.5 text-sm font-semibold text-white shadow-lg ring-1 ring-[#E8C766]/50 transition hover:-translate-y-0.5 hover:bg-[#2F5E48]"
          >
            {t('common.viewAll')}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
