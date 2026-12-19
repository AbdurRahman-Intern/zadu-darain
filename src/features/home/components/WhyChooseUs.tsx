import { useTranslation } from "react-i18next";
import { BookMarked, Heart, Languages, Route } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";

const reasons = [
  { key: "personalized", icon: Route },
  { key: "dedicated", icon: Heart },
  { key: "structured", icon: BookMarked },
  { key: "multilingual", icon: Languages },
] as const;

export function WhyChooseUs() {
  const { t } = useTranslation();
  return (
    <Section tone="dark" labelledBy="why-title">
      <div
        className="pattern-star pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      />
      <div className="relative">
        <SectionHeading
          id="why-title"
          tone="dark"
          eyebrow={t("why.eyebrow")}
          title={t("why.title")}
          subtitle={t("why.text")}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ key, icon: Icon }) => (
            <li
              key={key}
              className="rounded-2xl border border-[#C59B38]/30 bg-white/80 shadow-card p-6"
            >
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-gold-500 text-brand-900">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="font-sans text-lg font-semibold text-brand-900">
                {t(`why.${key}.title`)}
              </h3>
              <p className="mt-1.5 text-sm text-ink-soft">
                {t(`why.${key}.text`)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

// // import { useEffect, useRef, useState } from "react";
// // import type { ReactNode } from "react";
// // import { Link } from "react-router-dom";
// // import { useTranslation } from "react-i18next";
// // import { BookMarked, Heart, Languages, Route } from "lucide-react";
// // import { ArrowIcon } from "@/components/ui/ArrowIcon";
// // import { Section, SectionHeading } from "@/components/ui/Section";
// // import { cn } from "@/lib/cn";

// // /* ───────────────────────── Illustrations ─────────────────────────
// //  * Four hand-built SVG scenes in one style: emerald night, cream shapes, gold accents.
// //  * They all reference the shared gradients defined once in <SharedDefs />.
// //  */

// // const ARABIC_FONT = "'Noto Naskh Arabic Variable', serif";

// // /** 1. Personalized: a winding path through hills toward a glowing goal */
// // function RouteScene() {
// //   return (
// //     // The route runs left to right; mirror it for right-to-left languages.
// //     <svg
// //       viewBox="0 0 240 180"
// //       className="h-full w-full rtl:-scale-x-100"
// //       aria-hidden="true"
// //     >
// //       <circle cx="176" cy="48" r="46" fill="url(#zdWhyGlow)" />
// //       <path
// //         d="M0 150 Q50 108 100 138 T200 124 T240 138 V180 H0Z"
// //         fill="#2A4538"
// //       />
// //       <path d="M0 166 Q60 134 120 158 T240 150 V180 H0Z" fill="#1E4333" />
// //       <path
// //         d="M28 150 C66 150 62 112 104 112 S150 84 176 48"
// //         stroke="url(#zdWhyGold)"
// //         strokeWidth="3.2"
// //         strokeLinecap="round"
// //         strokeDasharray="1 9"
// //         className="zd-why-dash"
// //       />
// //       {[
// //         [28, 150],
// //         [104, 112],
// //       ].map(([cx, cy]) => (
// //         <g key={cx}>
// //           <circle cx={cx} cy={cy} r="9" fill="#163026" fillOpacity=".5" />
// //           <circle
// //             cx={cx}
// //             cy={cy}
// //             r="6.5"
// //             fill="#F5F0E4"
// //             stroke="#C59B38"
// //             strokeWidth="2.5"
// //           />
// //         </g>
// //       ))}
// //       <circle
// //         cx="176"
// //         cy="48"
// //         r="15"
// //         fill="url(#zdWhyGold)"
// //         stroke="#F5F0E4"
// //         strokeWidth="2"
// //       />
// //       <path
// //         d="M176 37l2.6 8.4L187 48l-8.4 2.6L176 59l-2.6-8.4L165 48l8.4-2.6L176 37z"
// //         fill="#1E4333"
// //       />
// //       {[
// //         [58, 52, 3],
// //         [210, 92, 2.4],
// //         [132, 30, 2.4],
// //       ].map(([x, y, r]) => (
// //         <circle
// //           key={x}
// //           cx={x}
// //           cy={y}
// //           r={r}
// //           fill="#E8C766"
// //           className="zd-why-twinkle"
// //         />
// //       ))}
// //     </svg>
// //   );
// // }

// // /** 2. Dedicated: a pulsing golden heart rising from an open book */
// // function HeartScene() {
// //   return (
// //     <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
// //       <circle cx="120" cy="80" r="78" fill="url(#zdWhyGlow)" />
// //       {/* rays */}
// //       <g
// //         stroke="#E8C766"
// //         strokeOpacity=".35"
// //         strokeWidth="1.5"
// //         strokeLinecap="round"
// //       >
// //         <path d="M120 8v14M60 28l9 11M180 28l-9 11M30 70h14M210 70h-14" />
// //       </g>
// //       {/* heart */}
// //       <g className="zd-why-pulse">
// //         <path
// //           d="M120 108C80 82 80 46 102 44c11-1 18 6 18 12 0-6 7-13 18-12 22 2 22 38-18 64z"
// //           fill="url(#zdWhyGold)"
// //           stroke="#F5F0E4"
// //           strokeWidth="2"
// //           strokeLinejoin="round"
// //         />
// //         <path
// //           d="M100 56c-5 3-7 9-5 15"
// //           stroke="#DCE8DB"
// //           strokeWidth="3"
// //           strokeLinecap="round"
// //           opacity=".8"
// //         />
// //       </g>
// //       {/* open book */}
// //       <path
// //         d="M52 146Q86 132 120 144Q154 132 188 146V164Q154 152 120 164Q86 152 52 164Z"
// //         fill="#F5F0E4"
// //       />
// //       <path d="M120 144V164" stroke="#C59B38" strokeWidth="2" />
// //       <path
// //         d="M64 150Q86 143 108 150M64 157Q86 150 108 157M132 150Q154 143 176 150M132 157Q154 150 176 157"
// //         stroke="#315B48"
// //         strokeWidth="1.6"
// //         strokeLinecap="round"
// //         fill="none"
// //       />
// //       <path d="M52 164Q120 176 188 164V168Q120 182 52 168Z" fill="#C59B38" />
// //       {[
// //         [48, 40, 3],
// //         [196, 36, 2.4],
// //         [170, 110, 2.4],
// //         [70, 106, 2.4],
// //       ].map(([x, y, r]) => (
// //         <circle
// //           key={x}
// //           cx={x}
// //           cy={y}
// //           r={r}
// //           fill="#E8C766"
// //           className="zd-why-twinkle"
// //         />
// //       ))}
// //     </svg>
// //   );
// // }

// // /** 3. Structured: three steps of learning rising to a star */
// // function StepsScene() {
// //   const steps = [
// //     { x: 30, y: 122, h: 40, n: "1" },
// //     { x: 90, y: 96, h: 66, n: "2" },
// //     { x: 150, y: 66, h: 96, n: "3" },
// //   ];
// //   return (
// //     <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
// //       <circle cx="178" cy="40" r="44" fill="url(#zdWhyGlow)" />
// //       <path d="M0 168H240" stroke="#E8C766" strokeOpacity=".25" />
// //       {steps.map((s) => (
// //         <g key={s.n}>
// //           <rect
// //             x={s.x}
// //             y={s.y}
// //             width="56"
// //             height={s.h}
// //             rx="7"
// //             fill="#315B48"
// //             stroke="#E8C766"
// //             strokeOpacity=".7"
// //             strokeWidth="1.5"
// //           />
// //           <rect
// //             x={s.x}
// //             y={s.y}
// //             width="56"
// //             height="8"
// //             rx="4"
// //             fill="url(#zdWhyGold)"
// //           />
// //           <rect
// //             x={s.x + 10}
// //             y={s.y + 20}
// //             width="36"
// //             height="4"
// //             rx="2"
// //             fill="#F5F0E4"
// //             fillOpacity=".55"
// //           />
// //           <rect
// //             x={s.x + 10}
// //             y={s.y + 29}
// //             width="24"
// //             height="4"
// //             rx="2"
// //             fill="#F5F0E4"
// //             fillOpacity=".35"
// //           />
// //           <circle
// //             cx={s.x + 28}
// //             cy={s.y - 12}
// //             r="11"
// //             fill="#F5F0E4"
// //             stroke="#C59B38"
// //             strokeWidth="2"
// //           />
// //           <text
// //             x={s.x + 28}
// //             y={s.y - 7.5}
// //             textAnchor="middle"
// //             fontSize="13"
// //             fontWeight="700"
// //             fill="#1E4333"
// //             fontFamily="Georgia, serif"
// //           >
// //             {s.n}
// //           </text>
// //         </g>
// //       ))}
// //       <path
// //         d="M62 104L118 78L178 40"
// //         stroke="#E8C766"
// //         strokeOpacity=".7"
// //         strokeWidth="2"
// //         strokeLinecap="round"
// //         strokeDasharray="1 7"
// //         fill="none"
// //         className="zd-why-dash"
// //       />
// //       <g className="zd-why-pulse">
// //         <path
// //           d="M178 14l4 12.6L194.6 31 182 35l-4 12.6L174 35l-12.6-4L174 26.6z"
// //           fill="url(#zdWhyGold)"
// //           stroke="#F5F0E4"
// //           strokeWidth="1.5"
// //           strokeLinejoin="round"
// //         />
// //       </g>
// //     </svg>
// //   );
// // }

// // /** 4. Multilingual: Arabic, English, Pashto and Dari speech bubbles around a globe */
// // function LanguagesScene() {
// //   const bubbles = [
// //     { x: 24, y: 20, letter: "ع", tail: "M70 54l10 9-2-13z", delay: "0s" },
// //     {
// //       x: 150,
// //       y: 14,
// //       letter: "A",
// //       tail: "M160 48l-10 10 14-3z",
// //       delay: "-1.4s",
// //       latin: true,
// //     },
// //     { x: 20, y: 112, letter: "ښ", tail: "M72 112l8-9 2 12z", delay: "-2.6s" },
// //     {
// //       x: 152,
// //       y: 112,
// //       letter: "د",
// //       tail: "M162 112l-8-9-2 12z",
// //       delay: "-0.8s",
// //     },
// //   ];
// //   return (
// //     <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
// //       <circle cx="120" cy="90" r="74" fill="url(#zdWhyGlow)" />
// //       {/* globe */}
// //       <g stroke="#E8C766" strokeWidth="1.6" fill="none">
// //         <circle cx="120" cy="90" r="30" fill="#2A4538" strokeOpacity=".9" />
// //         <ellipse cx="120" cy="90" rx="13" ry="30" strokeOpacity=".7" />
// //         <path d="M90 90h60M95 74h50M95 106h50" strokeOpacity=".55" />
// //       </g>
// //       <circle
// //         cx="120"
// //         cy="90"
// //         r="30"
// //         fill="none"
// //         stroke="url(#zdWhyGold)"
// //         strokeWidth="2"
// //       />
// //       {bubbles.map((b) => (
// //         <g
// //           key={b.letter}
// //           className="zd-why-bob"
// //           style={{ animationDelay: b.delay }}
// //         >
// //           <rect x={b.x} y={b.y} width="64" height="46" rx="16" fill="#F5F0E4" />
// //           <path d={b.tail} fill="#F5F0E4" />
// //           <rect
// //             x={b.x + 4}
// //             y={b.y + 4}
// //             width="56"
// //             height="38"
// //             rx="12"
// //             fill="none"
// //             stroke="#C59B38"
// //             strokeOpacity=".5"
// //           />
// //           <text
// //             x={b.x + 32}
// //             y={b.y + (b.latin ? 33 : 35)}
// //             textAnchor="middle"
// //             fontSize={b.latin ? 28 : 30}
// //             fontWeight="700"
// //             fill="#1E4333"
// //             fontFamily={b.latin ? "Georgia, serif" : ARABIC_FONT}
// //           >
// //             {b.letter}
// //           </text>
// //         </g>
// //       ))}
// //     </svg>
// //   );
// // }

// // /** Gradients shared by every scene; rendered once so the ids exist in the document. */
// // function SharedDefs() {
// //   return (
// //     <svg aria-hidden="true" className="absolute h-0 w-0" focusable="false">
// //       <defs>
// //         <linearGradient id="zdWhyGold" x1="0" y1="0" x2="1" y2="1">
// //           <stop offset="0" stopColor="#F6DD8E" />
// //           <stop offset="1" stopColor="#C59B38" />
// //         </linearGradient>
// //         <radialGradient id="zdWhyGlow" cx="0.5" cy="0.5" r="0.5">
// //           <stop offset="0" stopColor="#E8C766" stopOpacity=".5" />
// //           <stop offset="1" stopColor="#E8C766" stopOpacity="0" />
// //         </radialGradient>
// //       </defs>
// //     </svg>
// //   );
// // }

// // /* ───────────────────────── Data ───────────────────────── */

// // const reasons = [
// //   { key: "personalized", icon: Route, scene: <RouteScene /> },
// //   { key: "dedicated", icon: Heart, scene: <HeartScene /> },
// //   { key: "structured", icon: BookMarked, scene: <StepsScene /> },
// //   { key: "multilingual", icon: Languages, scene: <LanguagesScene /> },
// // ] as const;

// // /* Faint star pattern used inside each illustration panel */
// // const panelPattern = encodeURIComponent(
// //   `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 64 64'>
// //     <g fill='none' stroke='#E8C766' stroke-opacity='0.12' stroke-width='1'>
// //       <path d='M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z'/>
// //     </g>
// //   </svg>`,
// // );

// // /* ───────────────────────── Card ───────────────────────── */

// // interface ReasonCardProps {
// //   index: number;
// //   icon: (typeof reasons)[number]["icon"];
// //   scene: ReactNode;
// //   title: string;
// //   text: string;
// // }

// // function ReasonCard({
// //   index,
// //   icon: Icon,
// //   scene,
// //   title,
// //   text,
// // }: ReasonCardProps) {
// //   /* Reveal once when scrolled into view */
// //   const ref = useRef<HTMLLIElement>(null);
// //   const [shown, setShown] = useState(false);
// //   useEffect(() => {
// //     const el = ref.current;
// //     if (!el) return;
// //     if (typeof IntersectionObserver === "undefined") {
// //       setShown(true);
// //       return;
// //     }
// //     const io = new IntersectionObserver(
// //       ([entry]) => {
// //         if (entry.isIntersecting) {
// //           setShown(true);
// //           io.disconnect();
// //         }
// //       },
// //       { threshold: 0.15 },
// //     );
// //     io.observe(el);
// //     return () => io.disconnect();
// //   }, []);

// //   return (
// //     <li
// //       ref={ref}
// //       className={cn(
// //         "transition duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none",
// //         shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
// //       )}
// //       style={{ transitionDelay: shown ? `${index * 110}ms` : "0ms" }}
// //     >
// //       {/* Gold gradient border shell */}
// //       <div className="group h-full rounded-[28px] bg-gradient-to-br from-[#E8C766]/55 via-[#C59B38]/10 to-[#E8C766]/40 p-px transition duration-500 hover:-translate-y-2 hover:from-[#F6DD8E] hover:via-[#C59B38]/50 hover:to-[#F6DD8E] hover:shadow-[0_30px_70px_-20px_rgba(232,199,102,0.35)] motion-reduce:hover:translate-y-0">
// //         <article className="relative flex h-full flex-col overflow-hidden rounded-[27px] bg-gradient-to-b from-[#2A4538] to-[#1E3128] p-3 text-center sm:p-4">
// //           {/* Illustration panel */}
// //           <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-[#2B5442] via-[#274034] to-[#21362C] ring-1 ring-white/10">
// //             <span
// //               aria-hidden="true"
// //               className="absolute inset-0 opacity-80"
// //               style={{
// //                 backgroundImage: `url("data:image/svg+xml,${panelPattern}")`,
// //               }}
// //             />
// //             {/* light sweep on hover */}
// //             <span
// //               aria-hidden="true"
// //               className="pointer-events-none absolute inset-y-0 start-0 z-10 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-[1100ms] ease-out group-hover:translate-x-[420%] motion-reduce:hidden"
// //             />
// //             <div className="relative h-full w-full p-2 transition duration-700 ease-out group-hover:scale-[1.05] motion-reduce:group-hover:scale-100">
// //               {scene}
// //             </div>
// //             {/* number badge */}
// //             <span
// //               aria-hidden="true"
// //               className="absolute start-2.5 top-2.5 z-10 font-serif text-xs font-bold tracking-widest text-[#E8C766]/80"
// //             >
// //               {String(index + 1).padStart(2, "0")}
// //             </span>
// //           </div>

// //           {/* Gold icon medallion overlapping the panel edge */}
// //           <div className="relative z-10 -mt-7 flex justify-center">
// //             <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[#163026] shadow-[0_12px_24px_-8px_rgba(0,0,0,0.6)] ring-4 ring-[#1E4333] transition duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 motion-reduce:group-hover:rotate-0">
// //               <Icon aria-hidden="true" className="size-6" />
// //             </span>
// //           </div>

// //           <h3 className="mt-3 px-2 font-display text-lg font-bold leading-snug text-ivory sm:text-xl">
// //             {title}
// //           </h3>
// //           <span
// //             aria-hidden="true"
// //             className="mx-auto mt-3 block h-[2px] w-8 rounded-full bg-gradient-to-r from-transparent via-[#E8C766] to-transparent transition-all duration-500 group-hover:w-16"
// //           />
// //           <p className="mt-3 flex-1 px-2 pb-2 text-sm leading-relaxed text-ivory/75">
// //             {text}
// //           </p>
// //         </article>
// //       </div>
// //     </li>
// //   );
// // }

// // /* ───────────────────────── Section ───────────────────────── */

// // export function WhyChooseUs() {
// //   const { t } = useTranslation();
// //   return (
// //     <Section tone="dark" labelledBy="why-title">
// //       <style>{`
// //         @keyframes zdWhyDash { to { stroke-dashoffset: -40; } }
// //         @keyframes zdWhyPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.07); } }
// //         @keyframes zdWhyBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
// //         @keyframes zdWhyTwinkle { 0%,100% { opacity: .25; } 50% { opacity: 1; } }
// //         @keyframes zdWhySpin { to { transform: rotate(360deg); } }
// //         .zd-why-dash { animation: zdWhyDash 3s linear infinite; }
// //         .zd-why-pulse { transform-box: fill-box; transform-origin: center; animation: zdWhyPulse 2.6s ease-in-out infinite; }
// //         .zd-why-bob { animation: zdWhyBob 4.5s ease-in-out infinite; }
// //         .zd-why-twinkle { animation: zdWhyTwinkle 3s ease-in-out infinite; }
// //         .zd-why-spin { animation: zdWhySpin 120s linear infinite; }
// //         @media (prefers-reduced-motion: reduce) {
// //           .zd-why-dash, .zd-why-pulse, .zd-why-bob, .zd-why-twinkle, .zd-why-spin { animation: none; }
// //         }
// //       `}</style>
// //       <SharedDefs />

// //       {/* Decorative layer */}
// //       <div
// //         className="pattern-star pointer-events-none absolute inset-0 opacity-30"
// //         aria-hidden="true"
// //       />
// //       <div className="pointer-events-none absolute inset-0" aria-hidden="true">
// //         <svg
// //           viewBox="0 0 200 200"
// //           className="zd-why-spin absolute -end-48 -top-48 h-[560px] w-[560px] opacity-[0.16]"
// //           fill="none"
// //         >
// //           <g stroke="#E8C766" strokeWidth="0.5">
// //             <circle cx="100" cy="100" r="96" strokeDasharray="2 4" />
// //             <path d="M100 6 L112 40 L146 28 L134 62 L168 74 L140 96 L168 118 L134 130 L146 164 L112 152 L100 186 L88 152 L54 164 L66 130 L32 118 L60 96 L32 74 L66 62 L54 28 L88 40 Z" />
// //           </g>
// //         </svg>
// //         <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C766]/50 to-transparent" />
// //       </div>

// //       <div className="relative">
// //         <SectionHeading
// //           id="why-title"
// //           tone="dark"
// //           eyebrow={t("why.eyebrow")}
// //           title={t("why.title")}
// //           subtitle={t("why.text")}
// //         />

// //         <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
// //           {reasons.map(({ key, icon, scene }, index) => (
// //             <ReasonCard
// //               key={key}
// //               index={index}
// //               icon={icon}
// //               scene={scene}
// //               title={t(`why.${key}.title`)}
// //               text={t(`why.${key}.text`)}
// //             />
// //           ))}
// //         </ul>

// //         {/* Invitation */}
// //         <div className="mt-12 flex justify-center sm:mt-14">
// //           <Link
// //             to="/contact"
// //             className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#F6DD8E] to-[#C59B38] px-8 py-4 text-sm font-semibold text-[#163026] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_16px_36px_-12px_rgba(232,199,102,0.6)] ring-1 ring-white/30 transition hover:-translate-y-0.5"
// //           >
// //             {t("common.bookTrial")}
// //             <ArrowIcon className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
// //           </Link>
// //         </div>
// //       </div>
// //     </Section>
// //   );
// // }

// import { useEffect, useRef, useState } from "react";
// import type { ReactNode } from "react";
// import { Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { BookMarked, Heart, Languages, Route } from "lucide-react";
// import { ArrowIcon } from "@/components/ui/ArrowIcon";
// import { Section, SectionHeading } from "@/components/ui/Section";
// import { cn } from "@/lib/cn";

// /* ───────────────────────── Illustrations ─────────────────────────
//  * Four small scenes in one palette: light green, cream and white shapes with gold accents.
//  * They reference the shared gradients defined once in <SharedDefs />.
//  * The viewBox is cropped to 240x156 so the scenes sit in a short, wide panel.
//  */

// const ARABIC_FONT = "'Noto Naskh Arabic Variable', serif";
// const VIEW = "0 12 240 156";

// /** 1. Personalized: a winding path through green hills toward a golden goal */
// function RouteScene() {
//   return (
//     // The route runs left to right; mirror it for right-to-left languages.
//     <svg
//       viewBox={VIEW}
//       className="h-full w-full rtl:-scale-x-100"
//       aria-hidden="true"
//     >
//       <circle cx="176" cy="48" r="46" fill="url(#zdWhyGlow)" />
//       <path d="M0 150Q50 108 100 138T200 124T240 138V180H0Z" fill="#B7D8C9" />
//       <path d="M0 166Q60 134 120 158T240 150V180H0Z" fill="#A9CDB8" />
//       <path
//         d="M28 150C66 150 62 112 104 112S150 84 176 48"
//         stroke="url(#zdWhyGold)"
//         strokeWidth="3.4"
//         strokeLinecap="round"
//         strokeDasharray="1 9"
//         className="zd-why-dash"
//       />
//       {[
//         [28, 150],
//         [104, 112],
//       ].map(([cx, cy]) => (
//         <g key={cx}>
//           <circle cx={cx} cy={cy} r="10" fill="#FFFFFF" fillOpacity=".8" />
//           <circle
//             cx={cx}
//             cy={cy}
//             r="6.5"
//             fill="#FFFFFF"
//             stroke="#C59B38"
//             strokeWidth="2.5"
//           />
//         </g>
//       ))}
//       <circle
//         cx="176"
//         cy="48"
//         r="15"
//         fill="url(#zdWhyGold)"
//         stroke="#FFFFFF"
//         strokeWidth="2.5"
//       />
//       <path
//         d="M176 37l2.6 8.4L187 48l-8.4 2.6L176 59l-2.6-8.4L165 48l8.4-2.6L176 37z"
//         fill="#FFFFFF"
//       />
//       {[
//         [58, 52, 3],
//         [210, 92, 2.4],
//         [132, 30, 2.4],
//       ].map(([x, y, r]) => (
//         <circle
//           key={x}
//           cx={x}
//           cy={y}
//           r={r}
//           fill="#C59B38"
//           className="zd-why-twinkle"
//         />
//       ))}
//     </svg>
//   );
// }

// /** 2. Dedicated: a pulsing golden heart rising from an open book */
// function HeartScene() {
//   return (
//     <svg viewBox={VIEW} className="h-full w-full" aria-hidden="true">
//       <circle cx="120" cy="80" r="78" fill="url(#zdWhyGlow)" />
//       <g
//         stroke="#C59B38"
//         strokeOpacity=".5"
//         strokeWidth="1.6"
//         strokeLinecap="round"
//       >
//         <path d="M120 14v12M62 32l8 10M178 32l-8 10M34 72h12M206 72h-12" />
//       </g>
//       <g className="zd-why-pulse">
//         <path
//           d="M120 108C80 82 80 46 102 44c11-1 18 6 18 12 0-6 7-13 18-12 22 2 22 38-18 64z"
//           fill="url(#zdWhyGold)"
//           stroke="#FFFFFF"
//           strokeWidth="2.5"
//           strokeLinejoin="round"
//         />
//         <path
//           d="M100 56c-5 3-7 9-5 15"
//           stroke="#FFFFFF"
//           strokeWidth="3"
//           strokeLinecap="round"
//           opacity=".85"
//         />
//       </g>
//       {/* open book */}
//       <path
//         d="M52 146Q86 132 120 144Q154 132 188 146V164Q154 152 120 164Q86 152 52 164Z"
//         fill="#FFFFFF"
//         stroke="#C59B38"
//         strokeOpacity=".5"
//       />
//       <path d="M120 144V164" stroke="#C59B38" strokeWidth="2" />
//       <path
//         d="M64 150Q86 143 108 150M64 157Q86 150 108 157M132 150Q154 143 176 150M132 157Q154 150 176 157"
//         stroke="#A9CDB8"
//         strokeWidth="1.8"
//         strokeLinecap="round"
//         fill="none"
//       />
//       {[
//         [48, 40, 3],
//         [196, 36, 2.4],
//         [170, 110, 2.4],
//         [70, 106, 2.4],
//       ].map(([x, y, r]) => (
//         <circle
//           key={x}
//           cx={x}
//           cy={y}
//           r={r}
//           fill="#C59B38"
//           className="zd-why-twinkle"
//         />
//       ))}
//     </svg>
//   );
// }

// /** 3. Structured: three steps of learning rising to a star */
// function StepsScene() {
//   const steps = [
//     { x: 30, y: 122, h: 40, n: "1" },
//     { x: 90, y: 96, h: 66, n: "2" },
//     { x: 150, y: 66, h: 96, n: "3" },
//   ];
//   return (
//     <svg viewBox={VIEW} className="h-full w-full" aria-hidden="true">
//       <circle cx="178" cy="40" r="44" fill="url(#zdWhyGlow)" />
//       <path d="M0 164H240" stroke="#A9CDB8" strokeWidth="2" />
//       {steps.map((s) => (
//         <g key={s.n}>
//           <rect
//             x={s.x}
//             y={s.y}
//             width="56"
//             height={s.h}
//             rx="7"
//             fill="#FFFFFF"
//             stroke="#C59B38"
//             strokeOpacity=".6"
//             strokeWidth="1.5"
//           />
//           <rect
//             x={s.x}
//             y={s.y}
//             width="56"
//             height="8"
//             rx="4"
//             fill="url(#zdWhyGold)"
//           />
//           <rect
//             x={s.x + 10}
//             y={s.y + 20}
//             width="36"
//             height="4"
//             rx="2"
//             fill="#B7D8C9"
//           />
//           <rect
//             x={s.x + 10}
//             y={s.y + 29}
//             width="24"
//             height="4"
//             rx="2"
//             fill="#CCE3D8"
//           />
//           <circle
//             cx={s.x + 28}
//             cy={s.y - 12}
//             r="11"
//             fill="#F5F0E4"
//             stroke="#C59B38"
//             strokeWidth="2"
//           />
//           <text
//             x={s.x + 28}
//             y={s.y - 7.5}
//             textAnchor="middle"
//             fontSize="13"
//             fontWeight="700"
//             fill="#234C3A"
//             fontFamily="Georgia, serif"
//           >
//             {s.n}
//           </text>
//         </g>
//       ))}
//       <path
//         d="M62 104L118 78L178 40"
//         stroke="#C59B38"
//         strokeOpacity=".8"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeDasharray="1 7"
//         fill="none"
//         className="zd-why-dash"
//       />
//       <g className="zd-why-pulse">
//         <path
//           d="M178 14l4 12.6L194.6 31 182 35l-4 12.6L174 35l-12.6-4L174 26.6z"
//           fill="url(#zdWhyGold)"
//           stroke="#FFFFFF"
//           strokeWidth="1.8"
//           strokeLinejoin="round"
//         />
//       </g>
//     </svg>
//   );
// }

// /** 4. Multilingual: Arabic, English, Pashto and Dari speech bubbles around a globe */
// function LanguagesScene() {
//   const bubbles = [
//     {
//       x: 24,
//       y: 20,
//       letter: "ع",
//       tail: "M70 54l10 9-2-13z",
//       delay: "0s",
//       fill: "#FFFFFF",
//     },
//     {
//       x: 150,
//       y: 14,
//       letter: "A",
//       tail: "M160 48l-10 10 14-3z",
//       delay: "-1.4s",
//       fill: "#F5F0E4",
//       latin: true,
//     },
//     {
//       x: 20,
//       y: 112,
//       letter: "ښ",
//       tail: "M72 112l8-9 2 12z",
//       delay: "-2.6s",
//       fill: "#F5F0E4",
//     },
//     {
//       x: 152,
//       y: 112,
//       letter: "د",
//       tail: "M162 112l-8-9-2 12z",
//       delay: "-0.8s",
//       fill: "#FFFFFF",
//     },
//   ];
//   return (
//     <svg viewBox={VIEW} className="h-full w-full" aria-hidden="true">
//       <circle cx="120" cy="90" r="74" fill="url(#zdWhyGlow)" />
//       <g stroke="#C59B38" strokeWidth="1.6" fill="none">
//         <circle cx="120" cy="90" r="30" fill="#FFFFFF" />
//         <ellipse cx="120" cy="90" rx="13" ry="30" strokeOpacity=".7" />
//         <path d="M90 90h60M95 74h50M95 106h50" strokeOpacity=".55" />
//       </g>
//       <circle
//         cx="120"
//         cy="90"
//         r="30"
//         fill="none"
//         stroke="url(#zdWhyGold)"
//         strokeWidth="2.4"
//       />
//       {bubbles.map((b) => (
//         <g
//           key={b.letter}
//           className="zd-why-bob"
//           style={{ animationDelay: b.delay }}
//         >
//           <rect
//             x={b.x}
//             y={b.y}
//             width="64"
//             height="46"
//             rx="16"
//             fill={b.fill}
//             stroke="#C59B38"
//             strokeOpacity=".4"
//           />
//           <path d={b.tail} fill={b.fill} />
//           <text
//             x={b.x + 32}
//             y={b.y + (b.latin ? 33 : 35)}
//             textAnchor="middle"
//             fontSize={b.latin ? 28 : 30}
//             fontWeight="700"
//             fill="#234C3A"
//             fontFamily={b.latin ? "Georgia, serif" : ARABIC_FONT}
//           >
//             {b.letter}
//           </text>
//         </g>
//       ))}
//     </svg>
//   );
// }

// /** Gradients shared by every scene; rendered once so the ids exist in the document. */
// function SharedDefs() {
//   return (
//     <svg aria-hidden="true" className="absolute h-0 w-0" focusable="false">
//       <defs>
//         <linearGradient id="zdWhyGold" x1="0" y1="0" x2="1" y2="1">
//           <stop offset="0" stopColor="#F6DD8E" />
//           <stop offset="1" stopColor="#C59B38" />
//         </linearGradient>
//         <radialGradient id="zdWhyGlow" cx="0.5" cy="0.5" r="0.5">
//           <stop offset="0" stopColor="#F2D57A" stopOpacity=".55" />
//           <stop offset="1" stopColor="#F2D57A" stopOpacity="0" />
//         </radialGradient>
//       </defs>
//     </svg>
//   );
// }

// /* ───────────────────────── Data ───────────────────────── */

// const reasons = [
//   {
//     key: "personalized",
//     icon: Route,
//     scene: <RouteScene />,
//     tag: "Tailored plan",
//   },
//   {
//     key: "dedicated",
//     icon: Heart,
//     scene: <HeartScene />,
//     tag: "Caring teachers",
//   },
//   {
//     key: "structured",
//     icon: BookMarked,
//     scene: <StepsScene />,
//     tag: "Step by step",
//   },
//   {
//     key: "multilingual",
//     icon: Languages,
//     scene: <LanguagesScene />,
//     tag: "4 languages",
//   },
// ] as const;

// /* Faint star pattern used inside each illustration panel */
// const panelPattern = encodeURIComponent(
//   `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 64 64'>
//     <g fill='none' stroke='#C59B38' stroke-opacity='0.2' stroke-width='1'>
//       <path d='M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z'/>
//     </g>
//   </svg>`,
// );

// /* ───────────────────────── Card ───────────────────────── */

// interface ReasonCardProps {
//   index: number;
//   icon: (typeof reasons)[number]["icon"];
//   scene: ReactNode;
//   tag: string;
//   title: string;
//   text: string;
// }

// function ReasonCard({
//   index,
//   icon: Icon,
//   scene,
//   tag,
//   title,
//   text,
// }: ReasonCardProps) {
//   /* Reveal once when scrolled into view */
//   const ref = useRef<HTMLLIElement>(null);
//   const [shown, setShown] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     if (typeof IntersectionObserver === "undefined") {
//       setShown(true);
//       return;
//     }
//     const io = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setShown(true);
//           io.disconnect();
//         }
//       },
//       { threshold: 0.15 },
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   return (
//     <li
//       ref={ref}
//       className={cn(
//         "transition duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none",
//         shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
//       )}
//       style={{ transitionDelay: shown ? `${index * 100}ms` : "0ms" }}
//     >
//       {/* Gold gradient border shell */}
//       <div className="group h-full rounded-3xl bg-gradient-to-br from-[#E8C766]/75 via-[#C59B38]/20 to-[#E8C766]/60 p-px shadow-[0_14px_30px_-18px_rgba(42,68,56,0.35)] transition duration-500 hover:-translate-y-1.5 hover:from-[#F6DD8E] hover:via-[#C59B38]/60 hover:to-[#F6DD8E] hover:shadow-[0_26px_50px_-20px_rgba(42,68,56,0.4)] motion-reduce:hover:translate-y-0">
//         <article className="relative flex h-full flex-col overflow-hidden rounded-[23px] bg-gradient-to-b from-white to-[#FAF8F1] p-2 text-center sm:p-2.5">
//           {/* Illustration panel: short and wide, light green */}
//           <div className="relative h-[104px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#F5F0E4] via-[#F5F0E4] to-[#C5E0D3] ring-1 ring-[#A9CDB8]/40 sm:h-[124px]">
//             <span
//               aria-hidden="true"
//               className="absolute inset-0"
//               style={{
//                 backgroundImage: `url("data:image/svg+xml,${panelPattern}")`,
//               }}
//             />
//             {/* light sweep on hover */}
//             <span
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-y-0 start-0 z-10 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-[1000ms] ease-out group-hover:translate-x-[420%] motion-reduce:hidden"
//             />
//             <div className="relative h-full w-full transition duration-700 ease-out group-hover:scale-[1.06] motion-reduce:group-hover:scale-100">
//               {scene}
//             </div>
//             {/* meaning tag */}
//             <span className="absolute bottom-1.5 start-1.5 z-10 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold text-[#234C3A] shadow-sm ring-1 ring-[#C59B38]/30 backdrop-blur sm:bottom-2 sm:start-2 sm:px-2.5 sm:py-1 sm:text-[10px]">
//               <svg
//                 aria-hidden="true"
//                 viewBox="0 0 20 20"
//                 className="size-2 text-[#C59B38]"
//                 fill="currentColor"
//               >
//                 <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2L10 0z" />
//               </svg>
//               {tag}
//             </span>
//           </div>

//           {/* Gold icon medallion overlapping the panel edge */}
//           <div className="relative z-10 -mt-5 flex justify-center">
//             <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[#234C3A] shadow-[0_8px_18px_-6px_rgba(197,155,56,0.8)] ring-4 ring-white transition duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 motion-reduce:group-hover:rotate-0 sm:size-11">
//               <Icon aria-hidden="true" className="size-5" />
//             </span>
//           </div>

//           <h3 className="mt-2 px-1 font-display text-[15px] font-bold leading-snug text-[#1B3A2E] sm:px-2 sm:text-lg">
//             {title}
//           </h3>
//           <span
//             aria-hidden="true"
//             className="mx-auto mt-2 block h-[2px] w-7 rounded-full bg-gradient-to-r from-transparent via-[#C59B38] to-transparent transition-all duration-500 group-hover:w-14"
//           />
//           <p className="mt-2 line-clamp-4 flex-1 px-1 pb-1.5 text-[12px] leading-relaxed text-[#3A6450] sm:px-2 sm:text-[13px]">
//             {text}
//           </p>
//         </article>
//       </div>
//     </li>
//   );
// }

// /* ───────────────────────── Section ───────────────────────── */

// export function WhyChooseUs() {
//   const { t } = useTranslation();
//   return (
//     <Section tone="cream" labelledBy="why-title">
//       <style>{`
//         @keyframes zdWhyDash { to { stroke-dashoffset: -40; } }
//         @keyframes zdWhyPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.07); } }
//         @keyframes zdWhyBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
//         @keyframes zdWhyTwinkle { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
//         @keyframes zdWhySpin { to { transform: rotate(360deg); } }
//         .zd-why-dash { animation: zdWhyDash 3s linear infinite; }
//         .zd-why-pulse { transform-box: fill-box; transform-origin: center; animation: zdWhyPulse 2.6s ease-in-out infinite; }
//         .zd-why-bob { animation: zdWhyBob 4.5s ease-in-out infinite; }
//         .zd-why-twinkle { animation: zdWhyTwinkle 3s ease-in-out infinite; }
//         .zd-why-spin { animation: zdWhySpin 120s linear infinite; }
//         @media (prefers-reduced-motion: reduce) {
//           .zd-why-dash, .zd-why-pulse, .zd-why-bob, .zd-why-twinkle, .zd-why-spin { animation: none; }
//         }
//       `}</style>
//       <SharedDefs />

//       {/* Decorative layer: light-green and gold glows, a faint star ring, a gold hairline */}
//       <div className="pointer-events-none absolute inset-0" aria-hidden="true">
//         <div className="absolute -start-24 top-1/3 h-72 w-72 rounded-full bg-[#C9E2D6]/70 blur-3xl" />
//         <div className="absolute -bottom-10 -end-20 h-72 w-72 rounded-full bg-[#E8C766]/25 blur-3xl" />
//         <svg
//           viewBox="0 0 200 200"
//           className="zd-why-spin absolute -end-44 -top-44 h-[480px] w-[480px] opacity-[0.14]"
//           fill="none"
//         >
//           <g stroke="#C59B38" strokeWidth="0.5">
//             <circle cx="100" cy="100" r="96" strokeDasharray="2 4" />
//             <path d="M100 6 L112 40 L146 28 L134 62 L168 74 L140 96 L168 118 L134 130 L146 164 L112 152 L100 186 L88 152 L54 164 L66 130 L32 118 L60 96 L32 74 L66 62 L54 28 L88 40 Z" />
//           </g>
//         </svg>
//         <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#C59B38]/50 to-transparent" />
//       </div>

//       <div className="relative">
//         <SectionHeading
//           id="why-title"
//           eyebrow={t("why.eyebrow")}
//           title={t("why.title")}
//           subtitle={t("why.text")}
//         />

//         {/* Two columns on phones and tablets keeps the section short; four on desktop */}
//         <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
//           {reasons.map(({ key, icon, scene, tag }, index) => (
//             <ReasonCard
//               key={key}
//               index={index}
//               icon={icon}
//               scene={scene}
//               tag={t(`why.${key}.tag`, { defaultValue: tag })}
//               title={t(`why.${key}.title`)}
//               text={t(`why.${key}.text`)}
//             />
//           ))}
//         </ul>

//         {/* Invitation */}
//         <div className="mt-9 flex justify-center sm:mt-11">
//           <Link
//             to="/contact"
//             className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#2B5442] to-[#234C3A] px-7 py-3.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_14px_30px_-10px_rgba(42,68,56,0.65)] ring-1 ring-[#E8C766]/60 transition hover:-translate-y-0.5"
//           >
//             {t("common.bookTrial")}
//             <ArrowIcon className="text-[#E8C766] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
//           </Link>
//         </div>
//       </div>
//     </Section>
//   );
// }
