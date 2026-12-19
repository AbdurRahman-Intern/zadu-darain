import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { Seo } from '@/components/shared/Seo';
import { Section } from '@/components/ui/Section';
import { CourseCard } from '@/features/courses/components/CourseCard';
import { courses } from '@/data';
import { useLocalized } from '@/hooks/useLocalized';
import { cn } from '@/lib/cn';
import type { CourseCategory } from '@/types';

const categories: Array<CourseCategory | 'all'> = ['all', 'quran', 'arabic', 'islamic-studies', 'character'];

export default function CoursesPage() {
  const { t } = useTranslation();
  const { text } = useLocalized();
  const [category, setCategory] = useState<CourseCategory | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return courses.filter(
      (course) =>
        (category === 'all' || course.category === category) &&
        (!needle || text(course.title).toLowerCase().includes(needle) || text(course.summary).toLowerCase().includes(needle)),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, search, text]);

  return (
    <>
      <Seo title={t('seo.courses.title')} description={t('seo.courses.description')} />
      <PageHero title={t('coursesPage.title')} subtitle={t('coursesPage.subtitle')} crumbs={[{ label: t('nav.courses') }]} />
      <Section tone="ivory">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label={t('coursesPage.filterLabel')} className="flex flex-wrap gap-2">
            {categories.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={category === key}
                onClick={() => setCategory(key)}
                className={cn(
                  'min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  category === key ? 'border-brand-900 bg-brand-900 text-white' : 'border-brand-900/20 bg-white text-brand-900 hover:bg-sage/60',
                )}
              >
                {t(`coursesPage.categories.${key}`)}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="course-search" className="sr-only">
              {t('coursesPage.searchLabel')}
            </label>
            <Search aria-hidden="true" className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
            <input
              id="course-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('coursesPage.searchPlaceholder')}
              className="w-full rounded-full border border-brand-900/20 bg-white py-2.5 pe-4 ps-10 text-sm"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-ink-soft">{t('coursesPage.noResults')}</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {filtered.map((course) => (
              <li key={course.id}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
