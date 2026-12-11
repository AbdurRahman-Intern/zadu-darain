// // import { useTranslation } from 'react-i18next';
// // import { BarChart3, ClipboardCheck, MessageSquareHeart, UserCheck, Video } from 'lucide-react';
// // import { cn } from '@/lib/cn';

// // const steps = [
// //   { key: 'assess', icon: ClipboardCheck },
// //   { key: 'select', icon: UserCheck },
// //   { key: 'lessons', icon: Video },
// //   { key: 'monitor', icon: BarChart3 },
// //   { key: 'feedback', icon: MessageSquareHeart },
// // ] as const;

// // /** Numbered vertical journey. `tone="dark"` is used on emerald backgrounds. */
// // export function MethodSteps({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
// //   const { t } = useTranslation();
// //   const dark = tone === 'dark';
// //   return (
// //     <ol className="space-y-5">
// //       {steps.map(({ key, icon: Icon }, index) => (
// //         <li key={key} className="flex items-start gap-4">
// //           <span
// //             className={cn(
// //               'relative inline-flex size-12 shrink-0 items-center justify-center rounded-full border-2 font-display text-lg font-semibold',
// //               dark ? 'border-gold-500 bg-brand-700 text-gold-500' : 'border-gold-500 bg-white text-brand-900',
// //             )}
// //           >
// //             {index + 1}
// //           </span>
// //           <div>
// //             <h3 className={cn('flex items-center gap-2 font-sans text-base font-semibold', dark && 'text-ivory')}>
// //               <Icon aria-hidden="true" className={cn('size-4', dark ? 'text-gold-500' : 'text-brand-500')} />
// //               {t(`method.steps.${key}.title`)}
// //             </h3>
// //             <p className={cn('mt-0.5 text-sm', dark ? 'text-ivory/75' : 'text-ink-soft')}>{t(`method.steps.${key}.text`)}</p>
// //           </div>
// //         </li>
// //       ))}
// //     </ol>
// //   );
// // }

// import { useEffect, useRef, useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   BarChart3,
//   ClipboardCheck,
//   MessageSquareHeart,
//   UserCheck,
//   Video,
// } from "lucide-react";
// import { cn } from "@/lib/cn";

// const steps = [
//   { key: "assess", icon: ClipboardCheck },
//   { key: "select", icon: UserCheck },
//   { key: "lessons", icon: Video },
//   { key: "monitor", icon: BarChart3 },
//   { key: "feedback", icon: MessageSquareHeart },
// ] as const;

// /**
//  * Numbered vertical journey with a gold timeline that draws itself in.
//  * `tone="dark"` is used on emerald backgrounds.
//  */
// export function MethodSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
//   const { t } = useTranslation();
//   const dark = tone === "dark";

//   /* Start the timeline and the staggered reveal when the list scrolls into view */
//   const ref = useRef<HTMLOListElement>(null);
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
//     <ol ref={ref} className="relative space-y-4">
//       {/* Timeline: runs through the centre of the numbered medallions */}
//       <span
//         aria-hidden="true"
//         className={cn(
//           "absolute bottom-6 start-[1.4375rem] top-6 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#F6DD8E] via-[#C59B38]/60 to-[#C59B38]/10 transition-transform duration-[1600ms] ease-out motion-reduce:transition-none",
//           shown ? "scale-y-100" : "scale-y-0",
//         )}
//       />

//       {steps.map(({ key, icon: Icon }, index) => (
//         <li
//           key={key}
//           className={cn(
//             "group relative flex items-start gap-4 transition duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none",
//             shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
//           )}
//           style={{ transitionDelay: shown ? `${150 + index * 120}ms` : "0ms" }}
//         >
//           {/* Octagram medallion with the step number */}
//           <span
//             aria-hidden="true"
//             className="relative z-10 grid size-12 shrink-0 place-items-center"
//           >
//             <svg
//               viewBox="0 0 48 48"
//               className="absolute inset-0 h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)] transition-transform duration-700 group-hover:rotate-[22.5deg] motion-reduce:group-hover:rotate-0"
//               fill="none"
//             >
//               <g
//                 fill={dark ? "#173A2B" : "#FFFFFF"}
//                 stroke="#E8C766"
//                 strokeWidth="1.5"
//                 strokeLinejoin="round"
//               >
//                 <rect x="7" y="7" width="34" height="34" rx="3" />
//                 <rect
//                   x="7"
//                   y="7"
//                   width="34"
//                   height="34"
//                   rx="3"
//                   transform="rotate(45 24 24)"
//                 />
//               </g>
//             </svg>
//             <span
//               className={cn(
//                 "relative font-display text-base font-bold",
//                 dark ? "text-[#F0D27A]" : "text-[#1B4332]",
//               )}
//             >
//               {index + 1}
//             </span>
//           </span>

//           {/* Step card */}
//           <div
//             className={cn(
//               "flex-1 rounded-2xl border p-4 transition duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 rtl:group-hover:-translate-x-1",
//               dark
//                 ? "border-white/10 bg-white/[0.05] backdrop-blur group-hover:border-[#E8C766]/50 group-hover:bg-white/[0.09]"
//                 : "border-[#C59B38]/25 bg-white/80 group-hover:border-[#C59B38]/60 group-hover:shadow-lg",
//             )}
//           >
//             <h3
//               className={cn(
//                 "flex items-center gap-2.5 font-display text-base font-bold sm:text-lg",
//                 dark ? "text-ivory" : "text-[#1A2E22]",
//               )}
//             >
//               <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[#10291E] shadow-[0_6px_14px_-6px_rgba(197,155,56,0.8)]">
//                 <Icon aria-hidden="true" className="size-4" />
//               </span>
//               {t(`method.steps.${key}.title`)}
//             </h3>
//             <p
//               className={cn(
//                 "mt-2 text-sm leading-relaxed",
//                 dark ? "text-ivory/75" : "text-ink-soft",
//               )}
//             >
//               {t(`method.steps.${key}.text`)}
//             </p>
//           </div>
//         </li>
//       ))}
//     </ol>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  BarChart3,
  ClipboardCheck,
  Flag,
  MessageSquareHeart,
  PhoneCall,
  UserCheck,
  Video,
} from "lucide-react";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { cn } from "@/lib/cn";

/* ───────────────────────── Illustrations ─────────────────────────
 * One small scene per step, drawn in cream, white and gold with green accents so they
 * read on both the emerald (dark) and the light version of the list.
 */

const GOLD = "url(#zdMsGold)";

/** Little four-point sparkle */
function Spark({ x, y, s = 3.2 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d={`M${x} ${y - s}l${s * 0.3} ${s * 0.7}l${s * 0.7} ${s * 0.3}l${-s * 0.7} ${s * 0.3}l${-s * 0.3} ${s * 0.7}l${-s * 0.3} ${-s * 0.7}l${-s * 0.7} ${-s * 0.3}l${s * 0.7} ${-s * 0.3}z`}
      fill={GOLD}
    />
  );
}

/** 1. Assess: a checklist and a magnifier */
function AssessArt() {
  return (
    <svg viewBox="0 0 96 80" className="h-full w-full" aria-hidden="true">
      <circle cx="42" cy="38" r="32" fill="url(#zdMsGlow)" />
      <rect
        x="20"
        y="12"
        width="42"
        height="56"
        rx="7"
        fill="#FBF6E6"
        stroke="#C59B38"
        strokeWidth="1.6"
      />
      <rect x="32" y="7" width="18" height="9" rx="4" fill={GOLD} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * 13})`}>
          <circle cx="30" cy="28" r="4.2" fill="#FFFFFF" stroke="#9FCBA6" />
          <path
            d="M28 28l1.6 1.8L32.4 26"
            stroke="#2F8F5F"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <rect
            x="38"
            y="26"
            width={i === 1 ? 14 : 19}
            height="3.4"
            rx="1.7"
            fill="#BCDDBE"
          />
        </g>
      ))}
      <circle
        cx="68"
        cy="52"
        r="12"
        fill="#FFFFFF"
        fillOpacity=".18"
        stroke={GOLD}
        strokeWidth="3.2"
      />
      <path
        d="M76.5 60.5L87 71"
        stroke={GOLD}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M62.5 49a6.5 6.5 0 0 1 5-3.2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity=".8"
        fill="none"
      />
      <Spark x={84} y={14} />
    </svg>
  );
}

/** 2. Select: the matched teacher's profile card with a verified badge */
function SelectArt() {
  return (
    <svg viewBox="0 0 96 80" className="h-full w-full" aria-hidden="true">
      <circle cx="50" cy="40" r="34" fill="url(#zdMsGlow)" />
      <rect
        x="14"
        y="20"
        width="40"
        height="46"
        rx="7"
        fill="#FFFFFF"
        fillOpacity=".25"
        stroke="#C59B38"
        strokeOpacity=".5"
        transform="rotate(-8 34 43)"
      />
      <rect
        x="30"
        y="12"
        width="44"
        height="56"
        rx="8"
        fill="#FBF6E6"
        stroke="#C59B38"
        strokeWidth="1.6"
      />
      <circle cx="52" cy="36" r="8.5" fill="#2F6B50" />
      <path d="M36 64c1-10 7-15 16-15s15 5 16 15z" fill="#2F6B50" />
      <path
        d="M52 21l12 5.6-12 5.6-12-5.6z"
        fill={GOLD}
        stroke="#FFFFFF"
        strokeWidth=".8"
        strokeLinejoin="round"
      />
      <path
        d="M64 26.6v6"
        stroke="#C59B38"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="72"
        cy="17"
        r="9"
        fill={GOLD}
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path
        d="M67.8 17.2l3 3 5-6"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/** 3. Lessons: a live one-to-one video lesson on a laptop */
function LessonsArt() {
  return (
    <svg viewBox="0 0 96 80" className="h-full w-full" aria-hidden="true">
      <circle cx="48" cy="38" r="34" fill="url(#zdMsGlow)" />
      <rect
        x="14"
        y="14"
        width="68"
        height="42"
        rx="5"
        fill="#FBF6E6"
        stroke="#C59B38"
        strokeWidth="1.6"
      />
      <rect x="19" y="19" width="32" height="32" rx="3" fill="#DDEEDA" />
      <circle cx="35" cy="32" r="6" fill="#2F6B50" />
      <path d="M25 49c1-7 5-10 10-10s9 3 10 10z" fill="#2F6B50" />
      <rect x="55" y="19" width="22" height="32" rx="3" fill="#F5EDD3" />
      <circle cx="66" cy="33" r="5" fill="#C59B38" />
      <path d="M58 49c1-6 4-8 8-8s7 2 8 8z" fill="#C59B38" />
      <rect
        x="21"
        y="21"
        width="15"
        height="7"
        rx="3.5"
        fill="#10291E"
        fillOpacity=".75"
      />
      <circle cx="25" cy="24.5" r="2" fill="#34D399" className="zd-ms-live" />
      <path d="M8 58h80l-5 7H13z" fill={GOLD} />
      <Spark x={86} y={12} />
      <Spark x={9} y={30} s={2.6} />
    </svg>
  );
}

/** 4. Monitor: rising progress bars with a trend line and a progress ring */
function MonitorArt({ run }: { run: boolean }) {
  const bars = [
    { x: 16, h: 14 },
    { x: 32, h: 24 },
    { x: 48, h: 34 },
    { x: 64, h: 46 },
  ];
  return (
    <svg viewBox="0 0 96 80" className="h-full w-full" aria-hidden="true">
      <circle cx="48" cy="40" r="34" fill="url(#zdMsGlow)" />
      <path
        d="M10 66H86"
        stroke="#C59B38"
        strokeOpacity=".7"
        strokeWidth="1.2"
      />
      {bars.map((b, i) => (
        <rect
          key={b.x}
          x={b.x}
          y={66 - b.h}
          width="12"
          height={b.h}
          rx="3"
          fill={GOLD}
          className="zd-ms-bar"
          style={{
            transformBox: "fill-box",
            transformOrigin: "bottom",
            transform: `scaleY(${run ? 1 : 0})`,
            transition: "transform .9s cubic-bezier(.22,1,.36,1)",
            transitionDelay: run ? `${300 + i * 130}ms` : "0ms",
          }}
        />
      ))}
      <path
        d="M22 50L38 40L54 30L70 17"
        stroke="#FFFFFF"
        strokeOpacity=".9"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="1 5"
        fill="none"
      />
      <circle
        cx="70"
        cy="17"
        r="3.4"
        fill="#FFFFFF"
        stroke="#C59B38"
        strokeWidth="1.6"
      />
      <circle
        cx="79"
        cy="14"
        r="9"
        fill="none"
        stroke="#9FCBA6"
        strokeWidth="3"
        strokeOpacity=".7"
      />
      <circle
        cx="79"
        cy="14"
        r="9"
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="44 56.5"
        transform="rotate(-90 79 14)"
      />
    </svg>
  );
}

/** 5. Feedback: a speech bubble with a heart, five sparkles and a confirmed tick */
function FeedbackArt() {
  return (
    <svg viewBox="0 0 96 80" className="h-full w-full" aria-hidden="true">
      <circle cx="44" cy="36" r="32" fill="url(#zdMsGlow)" />
      <path
        d="M16 14H66a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10H34l-12 10V54h-6A10 10 0 0 1 6 44V24A10 10 0 0 1 16 14z"
        fill="#FBF6E6"
        stroke="#C59B38"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M41 46C30 39 30 26 36.5 25c2.6-.4 4.5 1.4 4.5 3 0-1.6 1.9-3.4 4.5-3C52 26 52 39 41 46z"
        fill={GOLD}
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {[46, 56, 66, 76, 86].map((x) => (
        <Spark key={x} x={x} y={68} s={3.6} />
      ))}
      <circle
        cx="80"
        cy="16"
        r="9"
        fill="#2F8F5F"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path
        d="M75.8 16.2l3 3 5-6"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/** Gradients shared by every scene; rendered once so the ids exist in the document. */
function SharedDefs() {
  return (
    <svg aria-hidden="true" className="absolute h-0 w-0" focusable="false">
      <defs>
        <linearGradient id="zdMsGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6DD8E" />
          <stop offset="1" stopColor="#C59B38" />
        </linearGradient>
        <radialGradient id="zdMsGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F2D57A" stopOpacity=".5" />
          <stop offset="1" stopColor="#F2D57A" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ───────────────────────── Data ───────────────────────── */

const steps = [
  { key: "assess", icon: ClipboardCheck },
  { key: "select", icon: UserCheck },
  { key: "lessons", icon: Video },
  { key: "monitor", icon: BarChart3 },
  { key: "feedback", icon: MessageSquareHeart },
] as const;

const patternSvg = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 64 64'>
    <g fill='none' stroke='#10291E' stroke-opacity='0.08' stroke-width='1'>
      <path d='M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z'/>
    </g>
  </svg>`,
);

/** Octagram medallion (two rotated squares) */
function Octagram({ fill, className }: { fill: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g fill={fill} stroke="#E8C766" strokeWidth="1.5" strokeLinejoin="round">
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
    </svg>
  );
}

/**
 * Illustrated vertical journey: five steps, each with its own scene, joined by a gold
 * timeline that draws itself in and ends at a "start now" call to action.
 * `tone="dark"` is used on emerald backgrounds.
 */
export function MethodSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { t } = useTranslation();
  const dark = tone === "dark";

  /* Start the timeline and the staggered reveal when the list scrolls into view */
  const ref = useRef<HTMLOListElement>(null);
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
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const arts = [
    <AssessArt key="assess" />,
    <SelectArt key="select" />,
    <LessonsArt key="lessons" />,
    <MonitorArt key="monitor" run={shown} />,
    <FeedbackArt key="feedback" />,
  ];

  const reveal = (i: number) => ({
    className: cn(
      "transition duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none",
      shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
    ),
    style: { transitionDelay: shown ? `${150 + i * 120}ms` : "0ms" },
  });

  return (
    <ol ref={ref} className="relative space-y-4">
      <style>{`
        @keyframes zdMsRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.9); opacity: 0; } }
        @keyframes zdMsWiggle { 0%,34%,100% { transform: rotate(0); } 6% { transform: rotate(-16deg); } 12% { transform: rotate(14deg); } 18% { transform: rotate(-12deg); } 24% { transform: rotate(10deg); } 30% { transform: rotate(-6deg); } }
        @keyframes zdMsLive { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
        @keyframes zdMsSweep { 0% { transform: translateX(-140%) skewX(-20deg); } 55%,100% { transform: translateX(420%) skewX(-20deg); } }
        .zd-ms-ring { animation: zdMsRing 2.2s ease-out infinite; }
        .zd-ms-wiggle { animation: zdMsWiggle 2.4s ease-in-out infinite; transform-origin: 50% 50%; }
        .zd-ms-live { animation: zdMsLive 1.6s ease-in-out infinite; }
        .zd-ms-sweep { animation: zdMsSweep 4.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .zd-ms-ring, .zd-ms-wiggle, .zd-ms-live, .zd-ms-sweep { animation: none; }
          .zd-ms-bar { transition: none !important; transform: none !important; }
        }
      `}</style>
      <SharedDefs />

      {/* ── Steps 1 to 5 ── */}
      {steps.map(({ key, icon: Icon }, index) => {
        const r = reveal(index);
        return (
          <li
            key={key}
            className={cn("group relative flex items-start gap-4", r.className)}
            style={r.style}
          >
            {/* Timeline segment down to the next medallion */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute -bottom-4 start-[1.4375rem] top-11 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#F6DD8E] via-[#C59B38]/60 to-[#C59B38]/30 transition-transform duration-700 ease-out motion-reduce:transition-none",
                shown ? "scale-y-100" : "scale-y-0",
              )}
              style={{
                transitionDelay: shown ? `${350 + index * 250}ms` : "0ms",
              }}
            />

            {/* Numbered medallion */}
            <span
              aria-hidden="true"
              className="relative z-10 grid size-12 shrink-0 place-items-center"
            >
              <Octagram
                fill={dark ? "#173A2B" : "#FFFFFF"}
                className="absolute inset-0 h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)] transition-transform duration-700 group-hover:rotate-[22.5deg] motion-reduce:group-hover:rotate-0"
              />
              <span
                className={cn(
                  "relative font-display text-base font-bold",
                  dark ? "text-[#F0D27A]" : "text-[#1B4332]",
                )}
              >
                {index + 1}
              </span>
            </span>

            {/* Step card: text + illustration */}
            <div
              className={cn(
                "flex min-w-0 flex-1 items-center gap-3 rounded-2xl border p-3 transition duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 rtl:group-hover:-translate-x-1 sm:gap-4 sm:p-4",
                dark
                  ? "border-white/10 bg-white/[0.05] backdrop-blur group-hover:border-[#E8C766]/50 group-hover:bg-white/[0.09]"
                  : "border-[#C59B38]/25 bg-white/80 group-hover:border-[#C59B38]/60 group-hover:shadow-lg",
              )}
            >
              <div className="min-w-0 flex-1">
                <h3
                  className={cn(
                    "flex items-center gap-2 font-display text-[15px] font-bold leading-snug sm:gap-2.5 sm:text-lg",
                    dark ? "text-ivory" : "text-[#1A2E22]",
                  )}
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[#10291E] shadow-[0_6px_14px_-6px_rgba(197,155,56,0.8)] sm:size-8">
                    <Icon aria-hidden="true" className="size-3.5 sm:size-4" />
                  </span>
                  <span className="min-w-0">
                    {t(`method.steps.${key}.title`)}
                  </span>
                </h3>
                <p
                  className={cn(
                    "mt-1.5 text-[12.5px] leading-relaxed sm:mt-2 sm:text-sm",
                    dark ? "text-ivory/75" : "text-ink-soft",
                  )}
                >
                  {t(`method.steps.${key}.text`)}
                </p>
              </div>

              {/* Illustration panel */}
              <div
                aria-hidden="true"
                className={cn(
                  "relative h-[4.25rem] w-[5.25rem] shrink-0 overflow-hidden rounded-xl ring-1 sm:h-[5.5rem] sm:w-28",
                  dark
                    ? "bg-gradient-to-br from-[#2A6148] to-[#173A2B] ring-white/10"
                    : "bg-gradient-to-br from-[#EEF6EA] to-[#CBE4CB] ring-[#9FCBA6]/40",
                )}
              >
                <div className="h-full w-full p-0.5 transition duration-700 ease-out group-hover:scale-110 motion-reduce:group-hover:scale-100">
                  {arts[index]}
                </div>
              </div>
            </div>
          </li>
        );
      })}

      {/* ── Finish: call to action ── */}
      {(() => {
        const r = reveal(steps.length);
        return (
          <li
            className={cn("relative flex items-start gap-4", r.className)}
            style={r.style}
          >
            {/* Finish medallion: solid gold with a flag */}
            <span
              aria-hidden="true"
              className="relative z-10 grid size-12 shrink-0 place-items-center"
            >
              <Octagram
                fill="url(#zdMsGold)"
                className="absolute inset-0 h-full w-full drop-shadow-[0_8px_16px_rgba(232,199,102,0.55)]"
              />
              <Flag className="relative size-5 text-[#10291E]" />
            </span>

            <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl bg-gradient-to-br from-[#F6DD8E] via-[#E8C766] to-[#C59B38] p-4 text-[#10291E] shadow-[0_26px_50px_-20px_rgba(232,199,102,0.55)] ring-1 ring-white/50 sm:p-5">
              <span
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage: `url("data:image/svg+xml,${patternSvg}")`,
                }}
              />
              {/* light sweep */}
              <span
                aria-hidden="true"
                className="zd-ms-sweep pointer-events-none absolute inset-y-0 start-0 w-1/4 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              />

              <div className="relative flex items-center gap-3.5 sm:gap-4">
                {/* Ringing phone */}
                <span className="relative grid size-14 shrink-0 place-items-center sm:size-16">
                  <span
                    aria-hidden="true"
                    className="zd-ms-ring absolute inset-0 rounded-full border-2 border-[#10291E]/40"
                  />
                  <span
                    aria-hidden="true"
                    className="zd-ms-ring absolute inset-0 rounded-full border-2 border-[#10291E]/40"
                    style={{ animationDelay: "1.1s" }}
                  />
                  <span className="relative grid size-full place-items-center rounded-full bg-gradient-to-br from-[#2A6148] to-[#10291E] text-[#F6DD8E] shadow-lg ring-4 ring-white/40">
                    <PhoneCall
                      aria-hidden="true"
                      className="zd-ms-wiggle size-6 sm:size-7"
                    />
                  </span>
                </span>

                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold leading-snug sm:text-xl">
                    {t("method.cta.title", {
                      defaultValue: "Ready to begin your journey?",
                    })}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#10291E]/80 sm:text-sm">
                    {t("method.cta.text", {
                      defaultValue:
                        "Book a free trial class and meet your teacher. No payment needed.",
                    })}
                  </p>
                </div>
              </div>

              {/* Both actions on ONE line */}
              <div className="relative mt-4 flex flex-nowrap gap-2 sm:gap-3">
                <Link
                  to="/contact"
                  className="group/btn inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-[#2A6148] to-[#10291E] px-3 py-3 text-[12px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_12px_26px_-10px_rgba(16,41,30,0.8)] ring-1 ring-[#10291E]/40 transition hover:-translate-y-0.5 sm:px-5 sm:text-sm"
                >
                  {t("common.bookTrial")}
                  <ArrowIcon className="hidden size-4 text-[#F6DD8E] transition-transform group-hover/btn:translate-x-1 min-[400px]:block rtl:group-hover/btn:-translate-x-1" />
                </Link>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#10291E]/25 bg-white/90 px-3 py-3 text-[12px] font-semibold text-[#10291E] shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white sm:px-5 sm:text-sm"
                >
                  <PhoneCall
                    aria-hidden="true"
                    className="hidden size-4 text-[#2F8F5F] min-[360px]:block"
                  />
                  {t("method.cta.call", { defaultValue: "Call on WhatsApp" })}
                </a>
              </div>
            </div>
          </li>
        );
      })()}
    </ol>
  );
}
