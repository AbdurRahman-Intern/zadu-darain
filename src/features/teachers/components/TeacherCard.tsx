// import { Link } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import { TeacherAvatar } from '@/components/illustrations/TeacherAvatar';
// import { ArrowIcon } from '@/components/ui/ArrowIcon';
// import { Badge } from '@/components/ui/Badge';
// import { Card } from '@/components/ui/Card';
// import { useLocalized } from '@/hooks/useLocalized';
// import type { Teacher } from '@/types';

// export function TeacherPhoto({ teacher, index = 0, className }: { teacher: Teacher; index?: number; className?: string }) {
//   const { text } = useLocalized();
//   if (teacher.photoUrl) {
//     return <img src={teacher.photoUrl} alt={text(teacher.name)} loading="lazy" className={className} />;
//   }
//   return <TeacherAvatar gender={teacher.gender} variant={index} className={className} />;
// }

// export function TeacherCard({ teacher, index }: { teacher: Teacher; index: number }) {
//   const { t } = useTranslation();
//   const { text } = useLocalized();
//   return (
//     <Card interactive className="group relative flex h-full flex-col overflow-hidden text-center">
//       <TeacherPhoto teacher={teacher} index={index} className="aspect-[5/4] w-full object-cover" />
//       <div className="flex flex-1 flex-col items-center p-5">
//         <h3 className="text-lg">
//           <Link to={`/teachers/${teacher.slug}`} className="after:absolute after:inset-0">
//             {text(teacher.name)}
//           </Link>
//         </h3>
//         <p className="mt-1 text-sm text-gold-700">{text(teacher.specialities)}</p>
//         {teacher.experienceYears !== null && (
//           <p className="mt-1 text-xs text-ink-soft">{t('common.yearsExperience', { years: teacher.experienceYears })}</p>
//         )}
//         {teacher.isPlaceholder && <Badge tone="gold" className="mt-3">{t('common.sampleBadge')}</Badge>}
//         <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-900 group-hover:text-gold-700">
//           {t('common.viewProfile')}
//           <ArrowIcon />
//         </span>
//       </div>
//     </Card>
//   );
// }

import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Award, BadgeCheck } from "lucide-react";
import { TeacherAvatar } from "@/components/illustrations/TeacherAvatar";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Badge } from "@/components/ui/Badge";
import { useLocalized } from "@/hooks/useLocalized";
import { cn } from "@/lib/cn";
import type { Teacher } from "@/types";

/** Photo (or the illustrated avatar when there is no photo). Also used on the teacher detail page. */
export function TeacherPhoto({
  teacher,
  index = 0,
  className,
}: {
  teacher: Teacher;
  index?: number;
  className?: string;
}) {
  const { text } = useLocalized();
  if (teacher.photoUrl) {
    return (
      <img
        src={teacher.photoUrl}
        alt={text(teacher.name)}
        loading="lazy"
        decoding="async"
        className={className}
      />
    );
  }
  return (
    <TeacherAvatar
      gender={teacher.gender}
      variant={index}
      className={className}
    />
  );
}

/* Faint star pattern behind the portrait */
const stagePattern = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 64 64'>
    <g fill='none' stroke='#C59B38' stroke-opacity='0.2' stroke-width='1'>
      <path d='M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z'/>
    </g>
  </svg>`,
);

function Diamond({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={className}
      fill="currentColor"
    >
      <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2L10 0z" />
    </svg>
  );
}

export function TeacherCard({
  teacher,
  index,
}: {
  teacher: Teacher;
  index: number;
}) {
  const { t } = useTranslation();
  const { text } = useLocalized();

  /* Reveal once when scrolled into view */
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Soft golden spotlight that follows the pointer */
  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    // The outer wrapper handles the reveal; the shell handles hover, so the two transforms never fight.
    <div
      ref={ref}
      className={cn(
        "h-full transition duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
      style={{ transitionDelay: shown ? `${(index % 4) * 90}ms` : "0ms" }}
    >
      {/* Gold gradient border shell */}
      <div
        onMouseMove={onMove}
        className="group relative h-full rounded-[28px] bg-gradient-to-br from-[#E8C766]/70 via-[#C59B38]/15 to-[#E8C766]/55 p-px shadow-[0_12px_30px_-14px_rgba(84,26,51,0.3)] transition duration-500 hover:-translate-y-2 hover:from-[#F6DD8E] hover:via-[#C59B38]/55 hover:to-[#F6DD8E] hover:shadow-[0_32px_60px_-18px_rgba(84,26,51,0.4)] motion-reduce:hover:translate-y-0"
      >
        <article className="relative flex h-full flex-col overflow-hidden rounded-[27px] bg-gradient-to-b from-white to-[#FEF3F5] p-2.5 text-center sm:p-3">
          {/* Spotlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at var(--mx, 50%) var(--my, 0%), rgba(232,199,102,0.18), transparent 70%)",
            }}
          />

          {/* Portrait stage: cream and light green, with the teacher inside a mosque arch */}
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#F9E7EF] via-[#FBE6EB] to-[#F6D2DB] px-5 pt-6 sm:px-7 sm:pt-7">
            <span
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,${stagePattern}")`,
              }}
            />
            {/* corner ornaments */}
            <Diamond className="absolute start-3 top-3 size-2 text-[#C59B38]" />
            <Diamond className="absolute end-3 top-3 size-2 text-[#C59B38]" />

            <div className="relative mx-auto aspect-[4/4.4] w-full max-w-[15rem]">
              {/* dashed outer arch */}
              <span
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-t-[999px] border border-dashed border-[#C59B38]/55 transition-colors duration-500 group-hover:border-[#C59B38]"
              />
              {/* the arch itself */}
              <div className="absolute inset-0 overflow-hidden rounded-t-[999px] bg-gradient-to-b from-white to-[#F2CCDC] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.8),0_12px_24px_-12px_rgba(84,26,51,0.4)] ring-1 ring-[#C59B38]/40">
                <TeacherPhoto
                  teacher={teacher}
                  index={index}
                  className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
                />
                {/* light sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 start-0 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-[1000ms] ease-out group-hover:translate-x-[420%] motion-reduce:hidden"
                />
              </div>
            </div>
          </div>

          {/* Verified seal overlapping the stage edge */}
          <div className="relative z-10 -mt-5 flex justify-center">
            <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[#541A33] shadow-[0_8px_18px_-6px_rgba(197,155,56,0.8)] ring-4 ring-white transition duration-500 group-hover:scale-110 group-hover:rotate-[-8deg] motion-reduce:group-hover:rotate-0">
              <BadgeCheck aria-hidden="true" className="size-5" />
            </span>
          </div>

          {/* Text */}
          <div className="flex flex-1 flex-col items-center px-2 pt-2 sm:px-3">
            <h3 className="font-display text-lg font-bold leading-snug text-[#3F1829] sm:text-xl">
              {/* The stretched link makes the whole card clickable while keeping one real link for screen readers. */}
              <Link
                to={`/teachers/${teacher.slug}`}
                className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-[27px] focus-visible:after:ring-2 focus-visible:after:ring-[#C59B38]"
              >
                {text(teacher.name)}
              </Link>
            </h3>

            {/* ornament that widens on hover */}
            <span
              aria-hidden="true"
              className="mt-2 block h-[2px] w-8 rounded-full bg-gradient-to-r from-transparent via-[#C59B38] to-transparent transition-all duration-500 group-hover:w-16"
            />

            <p className="mt-2.5 line-clamp-2 text-sm font-medium leading-snug text-[#8A6A1E]">
              {text(teacher.specialities)}
            </p>

            {teacher.experienceYears !== null && (
              <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#C59B38]/25 bg-[#FBE6EB] px-3 py-1 text-xs text-[#752D4C]">
                <Award aria-hidden="true" className="size-3.5 text-[#C59B38]" />
                {t("common.yearsExperience", {
                  years: teacher.experienceYears,
                })}
              </p>
            )}

            {teacher.isPlaceholder && (
              <Badge tone="gold" className="mt-3">
                {t("common.sampleBadge")}
              </Badge>
            )}

            {/* Action pill: soft cream at rest, deep green on hover */}
            <div className="mt-auto w-full pt-4">
              <div className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C59B38]/30 bg-[#FBE6EB] px-4 py-2.5 text-xs font-semibold text-[#541A33] transition duration-300 group-hover:border-[#541A33] group-hover:bg-[#541A33] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#541A33]/25 sm:text-sm">
                {t("common.viewProfile")}
                <ArrowIcon className="size-3.5 text-[#C59B38] transition duration-300 group-hover:translate-x-1 group-hover:text-[#E8C766] rtl:group-hover:-translate-x-1" />
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
