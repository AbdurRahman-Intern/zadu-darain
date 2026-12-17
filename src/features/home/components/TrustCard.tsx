import React, { useEffect, useRef, useState } from "react";
import { BadgeCheck, Globe, GraduationCap, Star, Users } from "lucide-react";

/* ───────── Editable content (replace with your real numbers) ───────── */
const RATING = 4.9;
const REVIEWS = "300+";

const STATS = [
  { icon: Users, value: "300+", label: "Happy Students" },
  { icon: Globe, value: "40+", label: "Countries" },
  { icon: GraduationCap, value: "6+", label: "Certified Teachers" },
];

const AVATARS = [
  { initial: "A", tone: "from-[#2F5E48] to-[#234C3A]" },
  { initial: "S", tone: "from-[#D9B04C] to-[#B8892B]" },
  { initial: "M", tone: "from-[#527F6A] to-[#2F5E48]" },
  { initial: "F", tone: "from-[#E8C766] to-[#C59B38]" },
];

/** Four-point gold star used as an ornament */
const Diamond: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className={className} fill="currentColor">
    <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2L10 0z" />
  </svg>
);

/** Five stars filled to the exact rating (4.9 shows 98% of the row, not five full stars). */
const Stars: React.FC<{ rating: number }> = ({ rating }) => {
  const row = (cls: string) =>
    [0, 1, 2, 3, 4].map((i) => <Star key={i} className={`h-3.5 w-3.5 shrink-0 ${cls}`} />);
  return (
    <span
      role="img"
      aria-label={`Rated ${rating} out of 5`}
      className="relative inline-flex"
    >
      <span className="flex" aria-hidden="true">
        {row("fill-[#E8B93C]/25 text-[#E8B93C]/40")}
      </span>
      <span
        className="absolute inset-y-0 start-0 flex overflow-hidden"
        style={{ width: `${(rating / 5) * 100}%` }}
        aria-hidden="true"
      >
        {row("fill-[#E8B93C] text-[#E8B93C]")}
      </span>
    </span>
  );
};

/** Counts "300+" up from 0 when `run` turns true. Non-numeric values render as-is. */
const CountUp: React.FC<{ value: string; run: boolean }> = ({ value, run }) => {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  // `match` is a brand-new array on every render, so it must never go in the effect's dependency list.
  const isNumeric = match !== null;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!isNumeric || !run) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, isNumeric]);

  if (!isNumeric) return <span>{value}</span>;
  return (
    <span>
      {n}
      {suffix}
    </span>
  );
};

export const TrustCard: React.FC<{ className?: string }> = ({ className = "" }) => {
  /* Reveal once when scrolled into view; the count-up and light sweep start at the same moment */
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
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`mx-auto w-full max-w-xl transition duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none lg:mx-0 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      <style>{`
        @keyframes zdTcSweep { from { transform: translateX(-150%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        @media (prefers-reduced-motion: reduce) { .zd-tc-sweep { display: none; } }
      `}</style>

      {/* Gold gradient border shell */}
      <section
        aria-label="Why parents trust us"
        className="group rounded-[28px] bg-gradient-to-br from-[#E8C766]/85 via-[#C59B38]/25 to-[#E8C766]/75 p-px shadow-[0_28px_60px_-24px_rgba(42,68,56,0.42)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_36px_70px_-24px_rgba(42,68,56,0.5)] motion-reduce:hover:translate-y-0"
      >
        <div className="relative overflow-hidden rounded-[27px] bg-gradient-to-b from-white to-[#FAF8F1] p-4 text-start sm:p-5">
          {/* decorative glows */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full bg-[#E8C766]/30 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -start-10 h-28 w-28 rounded-full bg-[#2F5E48]/10 blur-2xl"
          />
          {/* light sweep across the card, once, when it appears */}
          <span
            aria-hidden="true"
            className="zd-tc-sweep pointer-events-none absolute inset-y-0 start-0 w-1/4 bg-gradient-to-r from-transparent via-white/70 to-transparent"
            style={{ animation: shown ? "zdTcSweep 1.8s ease-out .5s 1 both" : "none", opacity: shown ? 1 : 0 }}
          />

          {/* Label */}
          <p className="relative mb-4 flex items-center justify-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#8A6A1E] sm:justify-start sm:text-[11px] rtl:tracking-normal">
            <Diamond className="h-2.5 w-2.5 text-[#C59B38]" />
            Trusted by families worldwide
            <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-[#C59B38]/40 to-transparent rtl:bg-gradient-to-l sm:block" />
          </p>

          {/* Row 1: social proof + verified seal */}
          <div className="relative flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-center gap-3 sm:justify-start">
              {/* Avatar stack; the last circle shows the real student count so numbers always agree */}
              <div className="flex -space-x-2.5 rtl:space-x-reverse" aria-hidden="true">
                {AVATARS.map((a) => (
                  <span
                    key={a.initial}
                    className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br ${a.tone} text-sm font-bold text-white shadow-sm ring-2 ring-white`}
                  >
                    {a.initial}
                  </span>
                ))}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F5F0E4] text-[10px] font-bold text-[#8A6A1E] shadow-sm ring-2 ring-white">
                  {STATS[0].value}
                </span>
              </div>

              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <Stars rating={RATING} />
                  <span className="text-sm font-bold text-[#1B3A2E]">{RATING}</span>
                </div>
                <p className="mt-1 text-xs text-[#3A6450]">
                  from <span className="font-semibold text-[#1B3A2E]">{REVIEWS}</span> parent reviews
                </p>
              </div>
            </div>

            {/* Verified seal */}
            <div className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-[#C59B38]/30 bg-gradient-to-br from-[#F5F0E4] to-[#DCE8DB] px-3.5 py-2 shadow-sm">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2B5442] to-[#234C3A] text-[#E8C766] ring-1 ring-[#E8C766]/50">
                <BadgeCheck className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-bold text-[#1B3A2E]">Verified tutors</span>
                <span className="block text-[11px] text-[#6B5A22]">Ijazah-certified</span>
              </span>
            </div>
          </div>

          {/* Row 2: stats with icons and count-up */}
          <dl className="relative mt-4 grid grid-cols-3 divide-x divide-[#C59B38]/25 border-t border-[#C59B38]/20 pt-4 text-center rtl:divide-x-reverse">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center px-1 sm:px-2">
                <span className="mb-2 grid h-8 w-8 place-items-center rounded-full bg-[#234C3A]/5 text-[#234C3A] ring-1 ring-[#C59B38]/25 transition duration-300 group-hover:bg-[#234C3A] group-hover:text-[#E8C766]">
                  <Icon className="h-4 w-4" />
                </span>
                <dd className="order-1 font-serif text-xl font-bold leading-none tabular-nums text-[#1B3A2E] sm:text-[28px]">
                  <CountUp value={value} run={shown} />
                </dd>
                <dt className="order-2 mt-1.5 text-[10px] font-medium uppercase leading-tight tracking-wide text-[#4F8A6B] sm:text-[11px] rtl:tracking-normal">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
};

export default TrustCard;