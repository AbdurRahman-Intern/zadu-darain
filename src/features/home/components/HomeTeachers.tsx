import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Eyebrow } from '@/components/page/FeatureHero';
import { teachers } from '@/data';
import { useLocalized } from '@/hooks/useLocalized';
import { cn } from '@/lib/cn';
import { TeacherPhoto } from '@/features/teachers/components/TeacherCard';

/*
 * Home teachers carousel. Structure follows Meezan Quran Online's teachers row
 * (eyebrow, big heading, photo cards with a large name and one line), with
 * previous / next arrows and swipe on phones.
 */
export function HomeTeachers() {
  const { t, i18n } = useTranslation();
  const { text } = useLocalized();
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const rtl = i18n.dir() === 'rtl';

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft);
    setEdge({ start: pos < 4, end: pos + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const go = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li')?.getBoundingClientRect().width ?? el.clientWidth;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * (rtl ? -1 : 1) * (card + 16), behavior: reduce ? 'auto' : 'smooth' });
  };

  const arrow =
    'grid size-12 place-items-center rounded-full border border-[#C59B38]/50 bg-white text-[#234C3A] shadow-md transition hover:bg-[#234C3A] hover:text-white disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234C3A]';

  return (
    <section id="teachers" aria-labelledby="teachers-title" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Eyebrow>{t('teachers.eyebrow')}</Eyebrow>
          <h2 id="teachers-title" className="mt-3 font-display text-3xl font-bold text-[#234C3A] sm:text-4xl lg:text-5xl">
            {t('homeTeachers.title', 'Our Dedicated Instructors')}
          </h2>
        </div>

        <div className="relative mt-10 sm:mt-14" role="region" aria-roledescription="carousel" aria-label={t('teachers.title')}>
          <ul
            ref={track}
            onScroll={update}
            tabIndex={0}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {teachers.map((teacher, i) => (
              <li
                key={teacher.id}
                className="w-[72%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
              >
                <Link to={`/teachers/${teacher.slug}`} className="group block text-center">
                  <div className="relative overflow-hidden rounded-2xl bg-[#F5F0E4] shadow-card ring-1 ring-[#C59B38]/25">
                    <TeacherPhoto
                      teacher={teacher}
                      index={i}
                      className="aspect-[4/5] w-full object-cover object-top transition duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                    />
                    {teacher.isPlaceholder && (
                      <span className="absolute start-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#8A5A16]">
                        {t('common.sampleBadge')}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#1B3A2E] transition group-hover:text-[#8A5A16] sm:text-2xl">
                    {text(teacher.name)}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{text(teacher.specialities)}</p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label={t('homeTeachers.prev', 'Previous teacher')} className={cn(arrow)}>
              <ChevronLeft aria-hidden="true" className="size-6 rtl:rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label={t('homeTeachers.next', 'Next teacher')} className={cn(arrow)}>
              <ChevronRight aria-hidden="true" className="size-6 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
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
