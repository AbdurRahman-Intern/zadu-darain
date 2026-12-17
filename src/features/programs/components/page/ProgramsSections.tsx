import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Languages, Landmark, PlayCircle, Scale, Trophy, UserRound } from 'lucide-react';
import { asset } from '@/lib/asset';
import { Eyebrow, GreenCta } from '@/components/page/FeatureHero';

const PROGRAMS = [
  { key: 'quran', icon: BookOpen, img: 'images/courses/quran-reading.jpg', title: 'Quran Learning', text: 'Learn to read and understand the Holy Quran with proper tajweed.' },
  { key: 'arabic', icon: Languages, img: 'images/courses/arabic-sarf.jpg', title: 'Arabic Language', text: 'Build a strong foundation in Arabic language.' },
  { key: 'studies', icon: Landmark, img: 'images/courses/islamic-studies.jpg', title: 'Islamic Studies', text: 'Explore the teachings of Islam with deep understanding.' },
  { key: 'fiqh', icon: Scale, img: 'images/courses/aqeedah.jpg', title: 'Fiqh & Daily Life', text: 'Learn Islamic rulings for modern life.' },
] as const;

const WHY = [
  ['teachers', 'Qualified & Experienced Teachers'],
  ['interactive', 'Interactive & Engaging Lessons'],
  ['schedule', 'Flexible Schedule'],
  ['progress', 'Progress Tracking'],
  ['ages', 'Support for All Ages'],
] as const;

const STEPS = [
  { key: 'choose', icon: UserRound, title: '1. Choose a Program', text: 'Select the course that fits your needs.' },
  { key: 'schedule', icon: CalendarDays, title: '2. Set Your Schedule', text: 'Pick your preferred time and frequency.' },
  { key: 'start', icon: PlayCircle, title: '3. Start Learning', text: 'Join your classes with expert teachers.' },
  { key: 'track', icon: Trophy, title: '4. Track Progress', text: 'See your improvement and achieve your goals.' },
] as const;

export function ProgramCards() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="programs-title" className="bg-ivory px-4 pb-6 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <Eyebrow>{t('programsPage.eyebrow', 'Our Programs')}</Eyebrow>
          <h2 id="programs-title" className="mt-2 font-display text-3xl font-bold text-[#234C3A] sm:text-4xl">
            {t('programsPage.title', 'Learning Programs Tailored for You')}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ink-soft sm:text-base">
            {t('programsPage.subtitle', 'Choose from our specialized programs designed for different age groups and learning goals.')}
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map(({ key, icon: Icon, img, title, text }) => (
            <li key={key}>
              <Link
                to="/courses"
                className="group relative flex h-full flex-col rounded-3xl border border-[#C59B38]/30 bg-white p-3 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img src={asset(img)} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 sm:aspect-[4/3] group-hover:scale-105" />
                  <span className="absolute end-3 top-3 grid size-11 place-items-center rounded-full border border-[#C59B38]/50 bg-white/95 text-[#234C3A] shadow">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                </div>
                <div className="mt-3 flex flex-1 flex-col items-center rounded-2xl bg-[#F5F0E4] px-4 pb-4 pt-4 text-center">
                  <h3 className="font-display text-xl text-[#234C3A]">{t(`programsPage.cards.${key}.title`, title)}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-snug text-ink-soft">{t(`programsPage.cards.${key}.text`, text)}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#234C3A]">
                    {t('programsPage.learnMore', 'Learn More')}
                    <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhyPrograms() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="why-programs" className="bg-ivory px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-[#C59B38]/40 shadow-card lg:grid-cols-[0.9fr_1.4fr]">
        <div className="bg-gradient-to-br from-[#F5F0E4] to-[#DCE8DB] p-6 sm:p-9">
          <h2 id="why-programs" className="font-display text-2xl font-bold text-[#234C3A] sm:text-3xl">
            {t('programsPage.why.title', 'Why Choose Our Programs?')}
          </h2>
          <ul className="mt-6 space-y-3.5">
            {WHY.map(([k, label]) => (
              <li key={k} className="flex items-center gap-3 text-[15px] font-medium text-[#234C3A]">
                <CheckCircle2 aria-hidden="true" className="size-6 shrink-0 fill-[#2F5E48] text-white" />
                {t(`programsPage.why.${k}`, label)}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-64 overflow-hidden bg-[#234C3A] lg:min-h-80">
          <img src={asset('images/banners/lesson.jpg')} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-90" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#163026]/90 via-[#234C3A]/55 to-[#234C3A]/30 lg:bg-gradient-to-r lg:from-transparent lg:via-[#234C3A]/60 lg:to-[#234C3A] rtl:lg:bg-gradient-to-l" />
          <blockquote className="relative flex h-full min-h-64 items-end p-6 lg:min-h-80 lg:items-center lg:justify-end lg:p-10">
            <p className="max-w-xs font-display text-2xl italic leading-snug text-white sm:text-3xl lg:text-end">
              “{t('programsPage.why.quote', 'Knowledge today… A brighter tomorrow.')}”
              <span aria-hidden="true" className="mt-3 block h-0.5 w-24 rounded bg-gradient-to-r from-[#E8C766] to-transparent lg:ms-auto rtl:bg-gradient-to-l" />
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export function LearningPath() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="path-title" className="bg-ivory px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl text-center">
        <Eyebrow>{t('programsPage.path.eyebrow', 'Our Learning Path')}</Eyebrow>
        <h2 id="path-title" className="mt-2 font-display text-3xl font-bold text-[#234C3A] sm:text-4xl">
          {t('programsPage.path.title', 'A Step-by-Step Journey')}
        </h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {STEPS.map(({ key, icon: Icon, title, text }, i) => (
            <li key={key} className="relative flex flex-col items-center">
              <span className="grid size-16 place-items-center rounded-full bg-gradient-to-b from-[#2F5E48] to-[#234C3A] text-white shadow-lg ring-4 ring-[#E8C766]/50">
                <Icon aria-hidden="true" className="size-7" strokeWidth={1.6} />
              </span>
              <h3 className="mt-4 font-display text-lg text-[#234C3A]">{t(`programsPage.path.${key}.title`, title)}</h3>
              <p className="mt-1 max-w-[14rem] text-sm text-ink-soft">{t(`programsPage.path.${key}.text`, text)}</p>
              {i < STEPS.length - 1 && (
                <ArrowRight aria-hidden="true" className="absolute -end-3 top-5 hidden size-5 text-[#C59B38] lg:block rtl:rotate-180" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ProgramsCta() {
  const { t } = useTranslation();
  return (
    <GreenCta
      id="programs-cta"
      title={t('programsPage.cta.title', 'Ready to Start Your Learning Journey?')}
      text={t('programsPage.cta.text', 'Join our Islamic Academy today and discover the beauty of knowledge.')}
      button={t('programsPage.cta.button', 'Explore Courses')}
      to="/courses"
    />
  );
}
