import React from "react";
import {
  GraduationCap,
  ShieldCheck,
  Users,
  CalendarDays,
  ChevronDown,
  BookOpen,
  Mic2,
  Sparkles,
  MoonStar,
  ScrollText,
} from "lucide-react";

const FEATURES = [
  {
    icon: GraduationCap,
    title: "Qualified Teachers",
    desc: "Ijazah-certified tutors with years of teaching experience.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Learning Environment",
    desc: "Child-friendly, respectful and parent-monitored classes.",
  },
  {
    icon: Users,
    title: "Personalized Learning",
    desc: "One-on-one lessons built around each student's level and goals.",
  },
  {
    icon: CalendarDays,
    title: "Flexible Schedules",
    desc: "Choose class times that fit your family, in any time zone.",
  },
];

const COURSES = [
  { icon: BookOpen, label: "Noorani Qaida" },
  { icon: Mic2, label: "Quran Reading" },
  { icon: Sparkles, label: "Tajweed" },
  { icon: ScrollText, label: "Hifz Program" },
  { icon: MoonStar, label: "Islamic Studies" },
];

export const TrustStrip: React.FC = () => {
  return (
    <div className="relative z-20 -mt-10 px-3 sm:-mt-14 sm:px-6 lg:px-10">
      <style>{`
        @keyframes zdFsUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes zdMarquee { to { transform: translateX(-50%); } }
        @keyframes zdBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(5px); } }
        .zd-fs-up { opacity: 0; animation: zdFsUp .7s cubic-bezier(.22,1,.36,1) forwards; }
        .zd-marquee { animation: zdMarquee 28s linear infinite; }
        .zd-marquee-wrap:hover .zd-marquee { animation-play-state: paused; }
        .zd-bob { animation: zdBob 1.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .zd-fs-up { opacity: 1; animation: none; }
          .zd-marquee, .zd-bob { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-t-[28px] border border-b-0 border-[#C59B38]/30 bg-gradient-to-b from-[#F5F0E4] via-[#F5F0E4] to-[#F5F0E4] px-4 pb-6 pt-6 shadow-[0_-16px_50px_rgba(42,68,56,0.12)] sm:rounded-t-[40px] sm:px-8 sm:pt-8 lg:px-10">
          {/* decorative glows */}
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#E8C766]/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -top-10 h-48 w-48 rounded-full bg-[#2F5E48]/10 blur-3xl" />
          <span className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#C59B38] to-transparent" />

          {/* Heading */}
          <div className="relative mb-6 text-center sm:mb-8">
            <p className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#8A6A1E] sm:text-[11px]">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C59B38]" />
              Why families trust us
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C59B38]" />
            </p>
            <h2 className="mt-2 font-serif text-xl font-bold text-[#1B3A2E] sm:text-2xl lg:text-[28px]">
              Learning the Quran, the way it should feel
            </h2>
          </div>

          {/* Feature cards */}
          <div className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="zd-fs-up group relative overflow-hidden rounded-2xl border border-[#C59B38]/20 bg-white/80 p-3.5 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-[#C59B38]/50 hover:shadow-[0_18px_40px_rgba(42,68,56,0.15)] sm:p-5"
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}
              >
                {/* hover wash */}
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#234C3A] to-[#2F5E48] opacity-0 transition duration-300 group-hover:opacity-100" />
                {/* corner number */}
                <span className="absolute right-3 top-2 font-serif text-3xl font-bold text-[#C59B38]/15 transition group-hover:text-white/15 sm:text-4xl">
                  0{i + 1}
                </span>

                <div className="relative">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#234C3A] to-[#2F5E48] text-[#E8C766] shadow-md shadow-[#234C3A]/20 ring-1 ring-[#E8C766]/40 transition duration-300 group-hover:scale-110 group-hover:bg-none group-hover:bg-white group-hover:text-[#234C3A] sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <h3 className="mt-3 text-[13px] font-bold leading-snug text-[#1B3A2E] transition group-hover:text-white sm:text-[15px]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[#4E7764] transition group-hover:text-white/85 sm:text-[13px]">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Courses teaser */}
          <div className="relative mt-7 sm:mt-9">
            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C59B38]/50" />
              <a
                href="#courses"
                className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#8A6A1E] transition hover:text-[#234C3A]"
              >
                Our Courses
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#234C3A] text-[#E8C766] shadow-md transition group-hover:scale-110">
                  <ChevronDown className="zd-bob h-3.5 w-3.5" />
                </span>
              </a>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C59B38]/50" />
            </div>

            {/* Auto-scrolling course chips */}
            <div
              className="zd-marquee-wrap relative mt-4 overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
              }}
            >
              <div className="zd-marquee flex w-max gap-3">
                {[...COURSES, ...COURSES, ...COURSES, ...COURSES].map(
                  ({ icon: Icon, label }, i) => (
                    <a
                      key={`${label}-${i}`}
                      href="#courses"
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#C59B38]/30 bg-white/90 px-4 py-2 text-[13px] font-semibold text-[#1B3A2E] shadow-sm transition hover:-translate-y-0.5 hover:border-[#234C3A] hover:bg-[#234C3A] hover:text-white"
                    >
                      <Icon className="h-4 w-4 text-[#C59B38]" />
                      {label}
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustStrip;
