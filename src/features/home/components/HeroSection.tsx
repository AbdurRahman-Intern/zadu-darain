import { asset } from "@/lib/asset";
import React, { useRef } from "react";
import { ArrowRight, Sparkles, Video, Gift } from 'lucide-react';
import TrustStrip from "./TrustStrip";
import TrustCard from "./TrustCard";
import { WhatsAppIcon } from '@/components/ui/BrandIcons';


/** Image behind the title on phones and tablets. Swap in /images/quran-family.png if you prefer. */
const MOBILE_BANNER_IMAGE = asset("images/masque-imagery-bg.png");

const SPARKLES = [
  "start-[8%] top-[22%]",
  "start-[46%] top-[14%]",
  "end-[10%] top-[30%]",
  "start-[30%] bottom-[34%]",
  "end-[34%] bottom-[28%]",
];

/* Soft geometric Islamic pattern, used as a very faint texture */
const patternSvg = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'>
    <g fill='none' stroke='#234C3A' stroke-opacity='0.06' stroke-width='1'>
      <path d='M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z'/>
      <circle cx='32' cy='32' r='6'/>
    </g>
  </svg>`,
);

/* Fine paper grain: gives the flat colours a tactile, printed feel */
const grainSvg = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
    <filter id='n'>
      <feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/>
      <feColorMatrix values='0 0 0 0 0.1  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 .5 0'/>
    </filter>
    <rect width='100%' height='100%' filter='url(#n)'/>
  </svg>`,
);

/** Depth layer: moves slightly with the mouse (desktop only; touch devices never set the variables). */
const par = (x: number, y: number): React.CSSProperties => ({
  transform: `translate3d(calc(var(--px, 0) * ${x}px), calc(var(--py, 0) * ${y}px), 0)`,
  transition: "transform .35s ease-out",
});

/** Four-point gold star used as an ornament */
const Diamond: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    className={className}
    fill="currentColor"
  >
    <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2L10 0z" />
  </svg>
);

/** Hanging lantern with a softly glowing flame */
const Lantern: React.FC<{ className?: string; delay?: string }> = ({
  className,
  delay = "0s",
}) => (
  <div
    aria-hidden="true"
    className={`zd-swing pointer-events-none ${className ?? ""}`}
    style={{ animationDelay: delay }}
  >
    <svg viewBox="0 0 40 120" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id="zdLanternBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B5442" />
          <stop offset="1" stopColor="#234C3A" />
        </linearGradient>
        <radialGradient id="zdLanternFlame" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#DCE8DB" />
          <stop offset="1" stopColor="#E8C766" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M20 0V26" stroke="#C59B38" strokeWidth="1.5" />
      <circle cx="20" cy="27" r="2.5" fill="#C59B38" />
      <path d="M12 38 Q20 24 28 38 Z" fill="#C59B38" />
      <path
        d="M12 38 H28 L33 78 Q33 90 20 96 Q7 90 7 78 Z"
        fill="url(#zdLanternBody)"
        stroke="#E8C766"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <ellipse
        cx="20"
        cy="66"
        rx="12"
        ry="16"
        fill="url(#zdLanternFlame)"
        className="zd-glow"
      />
      <ellipse
        cx="20"
        cy="66"
        rx="3.2"
        ry="6.5"
        fill="#DCE8DB"
        className="zd-glow"
      />
      <path
        d="M20 38 V94 M13 40 L11 82 M27 40 L29 82"
        stroke="#E8C766"
        strokeOpacity=".55"
        strokeWidth="1"
      />
      <path d="M16 96 H24 L20 108 Z" fill="#C59B38" />
    </svg>
  </div>
);

export const HeroSection: React.FC = () => {
  /* Pointer position (-0.5..0.5) feeds the depth layers on the family image side */
  const stageRef = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty(
      "--px",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
    );
    el.style.setProperty(
      "--py",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
    );
  };
  const onLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  return (
    <section
      id="home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative w-full overflow-hidden bg-[#F5F0E4] font-sans text-[#1B3A2E]"
    >
      {/* Local keyframes */}
      <style>{`
        @keyframes zdFadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes zdLine { to { transform: translateY(0); } }
        @keyframes zdFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes zdFloatB { 0%,100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
        @keyframes zdShine { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes zdSpin { to { transform: rotate(360deg); } }
        @keyframes zdTwinkle { 0%,100% { opacity: .15; transform: scale(.7); } 50% { opacity: .9; transform: scale(1.15); } }
        @keyframes zdPing { 0% { box-shadow: 0 0 0 0 rgba(16,185,129,.55); } 70%,100% { box-shadow: 0 0 0 8px rgba(16,185,129,0); } }
        @keyframes zdSweep { 0% { transform: translateX(-130%) skewX(-20deg); } 55%,100% { transform: translateX(300%) skewX(-20deg); } }
        @keyframes zdDraw { from { stroke-dashoffset: 120; } to { stroke-dashoffset: 0; } }
        @keyframes zdSwing { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
        @keyframes zdGlow { 0%,100% { opacity: .65; } 50% { opacity: 1; } }
        @keyframes zdScroll { 0% { transform: translateY(0); opacity: 0; } 30% { opacity: 1; } 100% { transform: translateY(10px); opacity: 0; } }
        .zd-fade-up { opacity: 0; animation: zdFadeUp .8s cubic-bezier(.22,1,.36,1) forwards; }
        .zd-line { transform: translateY(115%); animation: zdLine .95s cubic-bezier(.22,1,.36,1) forwards; }
        .zd-float { animation: zdFloat 7s ease-in-out infinite; }
        .zd-float-a { animation: zdFloat 6s ease-in-out infinite; }
        .zd-float-b { animation: zdFloatB 7.5s ease-in-out infinite; }
        .zd-spin { animation: zdSpin 90s linear infinite; }
        .zd-spin-slow { animation: zdSpin 160s linear infinite; }
        .zd-twinkle { animation: zdTwinkle 4s ease-in-out infinite; }
        .zd-live { animation: zdPing 2s infinite; }
        .zd-swing { transform-origin: 50% 0; animation: zdSwing 6s ease-in-out infinite; }
        .zd-glow { animation: zdGlow 3s ease-in-out infinite; }
        .zd-scroll-dot { animation: zdScroll 1.8s ease-in-out infinite; }
        .zd-draw { stroke-dasharray: 120; stroke-dashoffset: 120; animation: zdDraw 1.4s 1.1s ease-out forwards; }
        .zd-btn-shine { position: relative; overflow: hidden; }
        .zd-btn-shine::after {
          content: ""; position: absolute; inset: 0; width: 35%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent);
          animation: zdSweep 5s ease-in-out infinite;
        }
        .zd-border-shine {
          background: linear-gradient(110deg,#E8C766 0%,rgba(197,155,56,.25) 40%,#E8C766 70%);
          background-size: 200% auto; animation: zdShine 5s linear infinite;
        }
        .zd-shine-text {
          background: linear-gradient(110deg,#B8892B 20%,#F0D27A 45%,#B8892B 70%);
          background-size: 200% auto;
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
          animation: zdShine 6s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .zd-fade-up { opacity: 1; animation: none; }
          .zd-line { transform: none; animation: none; }
          .zd-draw { animation: none; stroke-dashoffset: 0; }
          .zd-par { transform: none !important; }
          .zd-float, .zd-float-a, .zd-float-b, .zd-spin, .zd-spin-slow, .zd-twinkle, .zd-live, .zd-swing, .zd-glow,
          .zd-scroll-dot, .zd-shine-text, .zd-border-shine, .zd-btn-shine::after { animation: none; }
        }
      `}</style>

      {/* ───────── 1. Section background (desktop scenery + ornaments) ───────── */}
      <div className="pointer-events-none absolute inset-0">
        {/* DESKTOP: full-bleed mosque scenery with a side fade for the text */}
        <img
          src={asset("images/masque-imagery-bg.png")}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 hidden h-full w-full object-cover ltr:object-right rtl:-scale-x-100 rtl:object-right lg:block"
        />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(245,240,228,0.98)_0%,rgba(245,240,228,0.92)_42%,rgba(245,240,228,0.25)_75%,rgba(245,240,228,0)_100%)] rtl:bg-[linear-gradient(270deg,rgba(245,240,228,0.98)_0%,rgba(245,240,228,0.92)_42%,rgba(245,240,228,0.25)_75%,rgba(245,240,228,0)_100%)] lg:block" />

        {/* Islamic geometric pattern (fades out downward) */}
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `url("data:image/svg+xml,${patternSvg}")`,
            maskImage: "linear-gradient(180deg, black 0%, transparent 80%)",
            WebkitMaskImage:
              "linear-gradient(180deg, black 0%, transparent 80%)",
          }}
        />
        {/* Golden glows */}
        <div className="absolute -top-24 end-[8%] h-[320px] w-[320px] rounded-full bg-[#E8C766]/25 blur-3xl lg:h-[420px] lg:w-[420px]" />
        <div className="absolute bottom-10 -start-20 h-[300px] w-[300px] rounded-full bg-[#234C3A]/10 blur-3xl" />
        {/* Twinkling gold sparks */}
        {SPARKLES.map((pos, i) => (
          <span
            key={pos}
            className={`zd-twinkle absolute ${pos} hidden h-1.5 w-1.5 rounded-full bg-[#E8C766] shadow-[0_0_10px_3px_rgba(232,199,102,0.6)] sm:block`}
            style={{ animationDelay: `${i * 0.8}s` }}
          />
        ))}
        {/* Paper grain */}
        <div
          className="absolute inset-0 opacity-[0.28] mix-blend-multiply"
          style={{ backgroundImage: `url("data:image/svg+xml,${grainSvg}")` }}
        />
        {/* Bottom mist fade */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F5F0E4] via-[#F5F0E4]/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-0 pb-24 lg:px-10 lg:pb-32">
        {/* ───────── 2. FIRST SCREEN ─────────
            The headline (A) and the family image (B) together fill the whole
            viewport height. If your header is taller or shorter than ~96px
            (phones) / ~136px (desktop), adjust the two `100svh-…` offsets. */}
        <div className="relative grid min-h-[calc(100svh-6rem)] grid-cols-1 grid-rows-[auto_1fr] gap-y-8 pt-3 sm:min-h-[calc(100svh-8.5rem)] lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-x-8 lg:pt-6">
          {/* ── A: headline. On mobile it is a banner: the image is its background
                 and every line of text stays inside it. ── */}
          <div className="relative mx-3 sm:mx-6 lg:col-span-6 lg:col-start-1 lg:mx-0 lg:self-center">
            {/* Mobile / tablet banner background, exactly the size of the content */}
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden rounded-[30px] border border-[#C59B38]/50 shadow-[0_28px_60px_-28px_rgba(42,68,56,0.55)] lg:hidden"
            >
              <img
                src={MOBILE_BANNER_IMAGE}
                alt=""
                className="h-full w-full object-cover object-[72%_center] rtl:-scale-x-100"
              />
              {/* Cream wash for readability. Raise the alpha values if text is hard to read. */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,240,228,0.78)_0%,rgba(245,240,228,0.58)_45%,rgba(245,240,228,0.86)_100%)]" />
              {/* Inner hairline frame */}
              <div className="absolute inset-1.5 rounded-[24px] border border-white/70" />
              <div className="absolute inset-3 rounded-[20px] border border-[#C59B38]/25" />
              {/* Gold top edge */}
              <span className="absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#C59B38] to-transparent" />
              {/* Corner ornaments */}
              {[
                "top-4 start-4",
                "top-4 end-4",
                "bottom-4 start-4",
                "bottom-4 end-4",
              ].map((p) => (
                <Diamond
                  key={p}
                  className={`absolute ${p} h-2.5 w-2.5 text-[#C59B38]`}
                />
              ))}
            </div>

            <div className="relative space-y-5 px-5 pb-9 pt-9 text-center sm:space-y-6 sm:px-9 sm:pb-11 sm:pt-11 lg:space-y-8 lg:p-0 lg:text-start">
              {/* Eyebrow with a travelling gold border */}
              <span
                className="zd-fade-up zd-border-shine inline-flex rounded-full p-px shadow-sm"
                style={{ animationDelay: "0.05s" }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A6A1E] backdrop-blur sm:px-4 sm:text-[11px] sm:tracking-[0.18em] rtl:tracking-normal">
                  <Sparkles className="h-3.5 w-3.5 text-[#C59B38]" />
                  Trusted Online Quran Academy
                </span>
              </span>

              {/* Headline: scales with the screen, each line rises in from behind a mask */}
              <h1 className="font-serif text-[2.2rem] font-bold leading-[1.08] tracking-tight text-[#1B3A2E] min-[400px]:text-[2.5rem] sm:text-6xl lg:text-[clamp(2.9rem,4.5vw,4.7rem)]">
                <span className="block overflow-hidden pb-2">
                  <span
                    className="zd-line block"
                    style={{ animationDelay: "0.15s" }}
                  >
                    Growing Together
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span
                    className="zd-line block"
                    style={{ animationDelay: "0.3s" }}
                  >
                    Through the{" "}
                    <span className="relative inline-block">
                      <span className="zd-shine-text">Light</span>
                      {/* hand-drawn gold underline */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 8"
                        preserveAspectRatio="none"
                        className="absolute -bottom-0.5 start-0 h-2 w-full"
                        fill="none"
                      >
                        <path
                          d="M2 5 Q 25 1 50 4 T 98 3"
                          stroke="#C59B38"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          className="zd-draw"
                        />
                      </svg>
                    </span>
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span
                    className="zd-line block"
                    style={{ animationDelay: "0.45s" }}
                  >
                    of the Quran
                  </span>
                </span>
              </h1>

              <div
                className="zd-fade-up mx-auto flex items-center justify-center gap-3 lg:mx-0 lg:justify-start"
                style={{ animationDelay: "0.6s" }}
                aria-hidden="true"
              >
                <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#C59B38] to-[#C59B38]/0 rtl:bg-gradient-to-l" />
                <Diamond className="h-4 w-4 text-[#C59B38]" />
              </div>

              <p
                className="zd-fade-up mx-auto max-w-md text-[15px] leading-relaxed text-[#2C4238] sm:text-lg lg:mx-0 lg:max-w-lg lg:text-xl lg:text-[#3B5A4C]"
                style={{ animationDelay: "0.65s" }}
              >
                Online Islamic education for children and adults, with qualified
                teachers and a supportive environment.
              </p>

              {/* Buttons: always on ONE line, equal width on phones */}
              <div
                className="zd-fade-up flex flex-nowrap items-stretch justify-center gap-2 pt-1 sm:gap-4 lg:justify-start"
                style={{ animationDelay: "0.8s" }}
              >
                <a
                  href="#courses"
                  className="zd-btn-shine group inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-[#2B5442] to-[#234C3A] px-3 py-3.5 text-[12px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_14px_30px_-10px_rgba(42,68,56,0.65)] ring-1 ring-[#E8C766]/60 transition hover:-translate-y-0.5 hover:from-[#234C3A] hover:to-[#21362C] min-[400px]:text-[13px] sm:flex-none sm:gap-2.5 sm:px-8 sm:py-4 sm:text-sm"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="hidden h-4 w-4 transition-transform group-hover:translate-x-1 min-[400px]:block rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </a>

                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#234C3A]/20 bg-white/95 px-3 py-3.5 text-[12px] font-semibold text-[#1B3A2E] shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-[#25D366]/50 hover:bg-white hover:shadow-md min-[400px]:text-[13px] sm:flex-none sm:gap-2.5 sm:px-8 sm:py-4 sm:text-sm"
                >
                  <WhatsAppIcon className="hidden h-4 w-4 text-[#25D366] min-[360px]:block" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* ── B: family image inside a mosque-arch frame, with depth layers.
                 On desktop its height follows the screen height. ── */}
          <div
            className="zd-fade-up relative flex items-center justify-center px-5 sm:px-6 lg:col-span-6 lg:col-start-7 lg:justify-end lg:px-0"
            style={{ animationDelay: "0.3s" }}
          >
            <div
              ref={stageRef}
              className="relative w-full max-w-[340px] pt-10 sm:max-w-[460px] lg:w-auto lg:max-w-none"
            >
              {/* Layer 0: slow rotating light rays from the arch apex */}
              <div className="zd-par absolute inset-0" style={par(-4, -3)}>
                <div className="absolute left-1/2 top-[22%] h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2">
                  <div
                    className="zd-spin-slow h-full w-full rounded-full"
                    style={{
                      background:
                        "repeating-conic-gradient(from 0deg, rgba(232,199,102,0.26) 0deg 5deg, transparent 5deg 16deg)",
                      maskImage:
                        "radial-gradient(circle, black 0%, transparent 62%)",
                      WebkitMaskImage:
                        "radial-gradient(circle, black 0%, transparent 62%)",
                    }}
                  />
                </div>
              </div>

              {/* Layer 1: glow + rotating ornamental star ring */}
              <div className="zd-par absolute inset-0" style={par(-10, -8)}>
                <div className="absolute inset-x-4 bottom-4 top-12 rounded-full bg-gradient-to-tr from-[#E8C766]/50 via-white/40 to-[#2F5E48]/20 blur-3xl" />
                <div className="absolute left-1/2 top-[45%] h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2 opacity-60">
                  <svg
                    viewBox="0 0 200 200"
                    aria-hidden="true"
                    className="zd-spin h-full w-full"
                    fill="none"
                  >
                    <g stroke="#C59B38" strokeOpacity="0.45" strokeWidth="0.5">
                      <circle cx="100" cy="100" r="96" strokeDasharray="2 4" />
                      <path d="M100 6 L112 40 L146 28 L134 62 L168 74 L140 96 L168 118 L134 130 L146 164 L112 152 L100 186 L88 152 L54 164 L66 130 L32 118 L60 96 L32 74 L66 62 L54 28 L88 40 Z" />
                    </g>
                  </svg>
                </div>
              </div>

              {/* Layer 2: mosque-arch frame, calligraphy and crown medallion */}
              <div className="zd-par absolute inset-0" style={par(8, 6)}>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-[3%] bottom-0 top-3 rounded-t-[999px] border border-dashed border-[#C59B38]/55"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-[8%] bottom-0 top-8 rounded-t-[999px] bg-gradient-to-b from-white/85 via-[#F5F0E4]/85 to-[#E8C766]/40 shadow-[inset_0_0_0_1px_rgba(197,155,56,0.45),0_30px_60px_-20px_rgba(42,68,56,0.35)] backdrop-blur-sm"
                />
                <span
                  aria-hidden="true"
                  lang="ar"
                  dir="rtl"
                  className="pointer-events-none absolute left-1/2 top-[12%] -translate-x-1/2 select-none whitespace-nowrap font-serif text-[88px] leading-none text-[#C59B38]/[0.16] sm:text-[120px] lg:text-[clamp(120px,11vw,170px)]"
                >
                  القرآن
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-0 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-[#2B5442] to-[#234C3A] shadow-lg ring-2 ring-[#E8C766]"
                >
                  <Diamond className="h-4 w-4 text-[#E8C766]" />
                </span>
              </div>

              {/* Hanging lanterns (desktop only) */}
              <div
                className="zd-par absolute inset-0 hidden lg:block"
                style={par(14, 4)}
              >
                <Lantern className="absolute -start-[7%] top-0 h-24 w-8" />
                <Lantern
                  className="absolute -end-[7%] top-0 h-32 w-10"
                  delay="-3s"
                />
              </div>

              {/* Layer 3: the family, closest to the viewer.
                  Desktop: height = screen height minus header and breathing room. */}
              <div className="zd-par relative" style={par(22, 14)}>
                <img
                  src={asset("images/family-image.png")}
                  alt="Father reading the Quran with his children"
                  className="zd-float relative mx-auto w-[96%] object-contain drop-shadow-[0_30px_40px_rgba(42,68,56,0.3)] lg:h-[min(calc(100svh-15rem),780px)] lg:w-auto lg:max-w-[600px]"
                />
              </div>

              {/* Layer 4: floating badges move against the image for depth */}
              <div className="zd-float-a absolute start-0 top-20 sm:-start-4 sm:top-24">
                <div className="zd-par" style={par(-18, -10)}>
                  <div className="flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 px-3 py-2 shadow-xl shadow-[#234C3A]/15 ring-1 ring-[#C59B38]/15 backdrop-blur-xl sm:px-3.5 sm:py-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#234C3A] to-[#2F5E48] text-[#E8C766] ring-1 ring-[#E8C766]/40">
                      <Video className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-[#1B3A2E] sm:text-[13px]">
                        Live 1-on-1 Classes
                      </p>
                      <p className="flex items-center gap-1.5 text-[10px] text-[#3A6450] sm:text-[11px]">
                        <span className="zd-live h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Teachers online now
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="zd-float-b absolute bottom-6 end-0 sm:-end-4 sm:bottom-12">
                <div className="zd-par" style={par(-30, -14)}>
                  <div className="flex items-center gap-2.5 rounded-2xl border border-[#C59B38]/35 bg-gradient-to-br from-[#F5F0E4] to-[#F5F0E4] px-3 py-2 shadow-xl shadow-[#C59B38]/25 sm:px-3.5 sm:py-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-[#C59B38] ring-1 ring-[#C59B38]/30">
                      <Gift className="h-4 w-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-[#1B3A2E] sm:text-[13px]">
                        Free Trial Class
                      </p>
                      <p className="text-[10px] text-[#6B5A22] sm:text-[11px]">
                        No payment needed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll cue at the bottom of the first screen (desktop) */}
          <a
            href="#courses"
            aria-label="Scroll down"
            className="absolute bottom-1 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 lg:flex"
          >
            <span className="flex h-9 w-5 justify-center rounded-full border border-[#C59B38]/60 bg-white/60 pt-1.5 backdrop-blur">
              <span className="zd-scroll-dot h-1.5 w-1 rounded-full bg-[#C59B38]" />
            </span>
          </a>
        </div>

        {/* ── C: trust card sits just below the first screen ── */}
        <div className="mt-10 px-5 sm:px-6 lg:mt-14 lg:flex lg:justify-center lg:px-0">
          <TrustCard />
        </div>
      </div>

      <TrustStrip />
    </section>
  );
};

export default HeroSection;


