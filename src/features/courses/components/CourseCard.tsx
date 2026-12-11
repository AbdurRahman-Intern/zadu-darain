import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { useLocalized } from "@/hooks/useLocalized";
import { cn } from "@/lib/cn";
import type { Course } from "@/types";
import { CourseImage } from "./CourseImage";

interface CourseCardProps {
  course: Course;
  /** Position in the grid: drives the 01, 02 medallion and the staggered reveal. */
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const { t } = useTranslation();
  const { text } = useLocalized();

  // Works whether or not your Course type has an `image` field yet.
  const imageSrc = (course as Course & { image?: string }).image;

  /* Reveal the card once, when it scrolls into view */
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
    // Outer wrapper handles the reveal; the shell handles hover, so the two transforms never fight.
    <div
      ref={ref}
      className={cn(
        "h-full transition duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
      style={{ transitionDelay: shown ? `${(index % 4) * 90}ms` : "0ms" }}
    >
      {/* Gradient gold border: a 1px shell around the white card */}
      <div
        onMouseMove={onMove}
        className="group relative h-full rounded-[26px] bg-gradient-to-br from-[#E8C766]/55 via-[#C59B38]/15 to-[#E8C766]/45 p-px shadow-[0_10px_30px_-12px_rgba(27,67,50,0.25)] transition duration-500 hover:-translate-y-2 hover:from-[#E8C766] hover:via-[#C59B38]/60 hover:to-[#E8C766] hover:shadow-[0_30px_60px_-15px_rgba(27,67,50,0.35)] motion-reduce:hover:translate-y-0"
      >
        <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-b from-white to-[#FEFCF5] p-2.5 text-center sm:p-3">
          {/* Spotlight (desktop pointers only) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at var(--mx, 50%) var(--my, 0%), rgba(232,199,102,0.2), transparent 70%)",
            }}
          />

          {/* Photo */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F1E8C9]">
            <CourseImage
              iconKey={course.iconKey}
              src={imageSrc}
              className="h-full w-full transition duration-[900ms] ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100"
            />

            {/* vignette for depth */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10291E]/55 via-transparent to-[#10291E]/10"
            />

            {/* light sweep across the photo on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 start-0 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[400%] motion-reduce:hidden"
            />

            {/* thin inner gold frame */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-[14px] border border-white/40 transition-colors duration-300 group-hover:border-[#E8C766]/80"
            />
          </div>

          {/* Medallion overlapping the photo edge */}
          <div className="relative z-10 -mt-6 flex justify-center sm:-mt-7">
            <span
              aria-hidden="true"
              className="relative grid h-12 w-12 place-items-center sm:h-14 sm:w-14"
            >
              <svg
                viewBox="0 0 48 48"
                className="absolute inset-0 h-full w-full drop-shadow-[0_6px_10px_rgba(27,67,50,0.35)] transition-transform duration-700 group-hover:rotate-[22.5deg] motion-reduce:group-hover:rotate-0"
                fill="none"
              >
                <g
                  fill="#1B4332"
                  stroke="#E8C766"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                >
                  <rect x="7" y="7" width="34" height="34" rx="3" />
                  <rect
                    x="7"
                    y="7"
                    width="34"
                    height="34"
                    rx="3"
                    transform="rotate(45 24 24)"
                  />
                </g>
                <circle
                  cx="24"
                  cy="24"
                  r="12.5"
                  stroke="#E8C766"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
              </svg>
              <span className="relative font-serif text-[13px] font-bold text-[#E8C766] sm:text-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
            </span>
          </div>

          {/* Text */}
          <h3 className="mt-2 px-1 font-display text-[15px] font-bold leading-snug text-[#1A2E22] sm:text-lg">
            {/* The stretched link makes the whole card clickable while keeping one real link for screen readers. */}
            <Link
              to={`/courses/${course.slug}`}
              className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-[#C59B38]"
            >
              {text(course.title)}
            </Link>
          </h3>

          {/* ornament that widens on hover */}
          <span
            aria-hidden="true"
            className="mx-auto mt-2.5 block h-[2px] w-8 rounded-full bg-gradient-to-r from-transparent via-[#C59B38] to-transparent transition-all duration-500 group-hover:w-16"
          />

          <p className="mt-2.5 line-clamp-3 flex-1 px-1 text-[12.5px] leading-relaxed text-ink-soft sm:text-sm">
            {text(course.summary)}
          </p>

          {/* Action pill: soft cream at rest, deep green on hover */}
          <div className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#C59B38]/30 bg-[#FBF6E6] px-4 py-2.5 text-xs font-semibold text-[#1B4332] transition duration-300 group-hover:border-[#1B4332] group-hover:bg-[#1B4332] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#1B4332]/25 sm:text-sm">
            {t("common.learnMore")}
            <ArrowIcon className="h-3.5 w-3.5 text-[#C59B38] transition duration-300 group-hover:translate-x-1 group-hover:text-[#E8C766] rtl:group-hover:-translate-x-1" />
          </div>
        </article>
      </div>
    </div>
  );
}
