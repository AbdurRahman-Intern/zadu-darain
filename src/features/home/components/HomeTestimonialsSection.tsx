import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MosqueSkyline } from "@/components/illustrations/Decor";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TestimonialCarousel } from "@/features/testimonials/components/TestimonialCarousel";

/* Faint star pattern for the community band */
const bandPattern = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 64 64'>
    <g fill='none' stroke='#E8C766' stroke-opacity='0.1' stroke-width='1'>
      <path d='M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z'/>
    </g>
  </svg>`,
);

/** A pair of leaves, used as a corner decoration */
function Leaves({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 90" className={className} fill="none">
      <path d="M4 88C6 50 30 18 78 6c2 38-18 72-74 82z" fill="#9F3C67" />
      <path d="M4 88C22 62 42 38 78 6" stroke="#722848" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 90C42 64 62 40 106 34c-2 30-24 52-66 56z" fill="#C75788" />
      <path d="M40 90C56 70 76 50 106 34" stroke="#893459" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Small hanging lantern */
function Lantern({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 110" className={className} fill="none">
      <path d="M20 0V24" stroke="#C59B38" strokeWidth="1.5" />
      <path d="M12 36Q20 22 28 36Z" fill="#C59B38" />
      <path d="M12 36H28L33 76Q33 88 20 94Q7 88 7 76Z" fill="#F6B4C4" stroke="#C59B38" strokeWidth="1.4" strokeLinejoin="round" />
      <ellipse cx="20" cy="64" rx="5" ry="11" fill="#E8C766" opacity=".75" />
      <path d="M20 36V92M13 38L11 80M27 38L29 80" stroke="#C59B38" strokeOpacity=".5" />
      <path d="M16 94H24L20 104Z" fill="#C59B38" />
    </svg>
  );
}

/** "Join our growing community" band under the testimonial card */
function CommunityBand() {
  const { t } = useTranslation();
  return (
    <div className="relative mt-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#FDEBF1] via-[#FADCE7] to-[#F6CBDC] px-5 py-6 text-[#3F1829] shadow-[0_30px_60px_-28px_rgba(114,37,70,0.35)] ring-1 ring-[#C59B38]/40 sm:mt-10 sm:px-10 sm:py-8">
      <span aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: `url("data:image/svg+xml,${bandPattern}")` }} />
      <span aria-hidden="true" className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C766]/70 to-transparent" />
      <Leaves className="pointer-events-none absolute -bottom-2 -start-3 w-24 opacity-90 sm:w-32" />

      <div className="relative flex items-center justify-between gap-3 ps-14 sm:gap-6 sm:ps-24">
        <div className="min-w-0">
          <h3 className="font-display text-base font-bold leading-snug text-[#3F1829] sm:text-2xl">
            {t("testimonials.joinTitle", { defaultValue: "Join Our Growing Community" })}
          </h3>
          <p className="mt-1 text-[11px] leading-snug text-[#6B2545] sm:text-base">
            {t("testimonials.joinText", { defaultValue: "Be part of a trusted Islamic learning family." })}
          </p>
        </div>

        <Link
          to="/contact"
          className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FBE6EB] px-3.5 py-2.5 text-[11px] font-bold text-[#541A33] shadow-lg shadow-black/20 ring-1 ring-[#E8C766]/70 transition hover:-translate-y-0.5 hover:bg-white sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
        >
          {t("common.bookTrial")}
          <ArrowIcon className="size-3.5 text-[#C59B38] transition-transform group-hover:translate-x-1 sm:size-4 rtl:group-hover:-translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

/** Homepage testimonials band: heading, the carousel card, and the community invitation. */
export function HomeTestimonialsSection() {
  const { t } = useTranslation();
  return (
    <Section tone="cream" id="testimonials" labelledBy="testimonials-title">
      {/* Decor: faded mosque and lantern top corner, leaves bottom corner */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <MosqueSkyline fill="#F1C8DA" className="absolute -top-2 end-0 w-52 opacity-70 sm:w-80" />
        <Lantern className="absolute end-[42%] top-0 hidden h-20 sm:block sm:end-[34%]" />
        <Lantern className="absolute end-6 top-0 h-14 sm:end-[6%] sm:h-20" />
        <Leaves className="absolute -start-3 bottom-24 w-20 opacity-70 sm:w-28" />
      </div>

      <div className="relative">
        <SectionHeading
          id="testimonials-title"
          eyebrow={t("testimonials.eyebrow")}
          title={t("testimonials.title")}
          subtitle={t("testimonials.subtitle")}
        />
        <TestimonialCarousel />
        <CommunityBand />
      </div>
    </Section>
  );
}

export default HomeTestimonialsSection;