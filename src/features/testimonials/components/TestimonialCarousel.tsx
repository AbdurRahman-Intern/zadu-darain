// import { useEffect, useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Quote,
//   Play,
//   Pause,
//   UserRound,
// } from "lucide-react";

// import { Badge } from "@/components/ui/Badge";
// import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
// import { useLocalized } from "@/hooks/useLocalized";
// import { cn } from "@/lib/cn";
// import { useTestimonials } from "../hooks/useTestimonials";

// const AUTOPLAY_DELAY = 7000;

// export function TestimonialCarousel() {
//   const { t, i18n } = useTranslation();
//   const { text } = useLocalized();

//   const query = useTestimonials();

//   const [index, setIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);
//   const [isVideoPlaying, setIsVideoPlaying] = useState(false);

//   const items = query.data ?? [];

//   const activeIndex = Math.min(index, Math.max(items.length - 1, 0));

//   const current = items[activeIndex];

//   const isRTL = ["ar", "ps", "fa"].includes(
//     i18n.resolvedLanguage?.split("-")[0] ?? "",
//   );

//   const go = (delta: number) => {
//     if (items.length <= 1) return;

//     setIndex((activeIndex + delta + items.length) % items.length);

//     setIsVideoPlaying(false);
//   };

//   // Automatic navigation with cleanup.
//   useEffect(() => {
//     if (isPaused || isVideoPlaying || items.length <= 1) {
//       return;
//     }

//     const timer = window.setInterval(() => {
//       setIndex((previous) => (previous + 1) % items.length);
//     }, AUTOPLAY_DELAY);

//     return () => window.clearInterval(timer);
//   }, [isPaused, isVideoPlaying, items.length]);

//   const changeSlide = (nextIndex: number) => {
//     setIndex(nextIndex);
//     setIsVideoPlaying(false);
//   };

//   return (
//     <QueryState
//       isLoading={query.isLoading}
//       isError={query.isError}
//       isEmpty={items.length === 0}
//       onRetry={() => void query.refetch()}
//       loadingFallback={
//         <CardSkeletons count={1} className="mx-auto max-w-5xl" />
//       }
//     >
//       {current && (
//         <div
//           className="mx-auto max-w-6xl"
//           onMouseEnter={() => setIsPaused(true)}
//           onMouseLeave={() => setIsPaused(false)}
//           onFocusCapture={() => setIsPaused(true)}
//           onBlurCapture={(event) => {
//             if (
//               !event.currentTarget.contains(event.relatedTarget as Node | null)
//             ) {
//               setIsPaused(false);
//             }
//           }}
//         >
//           {/* Main editorial layout */}
//           <div
//             key={current.id}
//             aria-live="polite"
//             aria-atomic="true"
//             className="
//               group grid overflow-hidden
//               rounded-[2rem]
//               border border-[#DCE8DB]
//               bg-[#FAF8F1]
//               shadow-[0_25px_70px_rgba(44,67,56,0.10)]
//               lg:grid-cols-[0.95fr_1.05fr]
//               animate-[testimonialFade_0.65s_ease]
//             "
//           >
//             {/* LEFT: Large photograph */}
//             <div
//               className="
//               relative isolate min-h-[360px]
//               overflow-hidden bg-[#234C3A]
//               sm:min-h-[470px] lg:min-h-[570px]
//             "
//             >
//               {current.authorPhoto ? (
//                 <img
//                   src={current.authorPhoto}
//                   alt={text(current.authorName)}
//                   loading="lazy"
//                   decoding="async"
//                   className="
//                     absolute inset-0 size-full
//                     object-cover object-center
//                     transition-transform duration-1000
//                     group-hover:scale-[1.035]
//                   "
//                 />
//               ) : (
//                 <div
//                   className="
//                   absolute inset-0 flex
//                   flex-col items-center
//                   justify-center gap-4
//                   bg-gradient-to-br
//                   from-[#315B48] to-[#253F33]
//                 "
//                 >
//                   <div
//                     className="
//                     flex size-24 items-center
//                     justify-center rounded-full
//                     border border-white/20
//                     bg-white/10 text-white
//                   "
//                   >
//                     <UserRound size={42} strokeWidth={1.2} />
//                   </div>

//                   <span
//                     className="
//                     text-sm font-medium
//                     tracking-wide text-white/80
//                   "
//                   >
//                     {t("testimonials.photoComingSoon", {
//                       defaultValue: "Community Stories",
//                     })}
//                   </span>
//                 </div>
//               )}

//               {/* Photo overlay */}
//               <div
//                 className="
//                 pointer-events-none absolute inset-0
//                 bg-gradient-to-t
//                 from-[#20322A]/80
//                 via-transparent to-black/5
//               "
//               />

//               {/* Photo label */}
//               <div
//                 className="
//                 absolute left-6 top-6
//                 flex items-center gap-2
//                 rounded-full border border-white/30
//                 bg-white/15 px-4 py-2
//                 text-xs font-medium text-white
//                 backdrop-blur-md
//               "
//               >
//                 <span
//                   className="
//                   size-1.5 rounded-full bg-[#E4C58C]
//                 "
//                 />
//                 {t("testimonials.eyebrow", {
//                   defaultValue: "Our Academy Community",
//                 })}
//               </div>

//               {/* Author name on image */}
//               <div
//                 className="
//                 absolute inset-x-0 bottom-0
//                 p-7 sm:p-9
//               "
//               >
//                 <p
//                   className="
//                   text-xs font-semibold uppercase
//                   tracking-[0.18em] text-[#E6C98F]
//                 "
//                 >
//                   {t(`testimonials.types.${current.type}`)}
//                 </p>

//                 <h3
//                   className="
//                   mt-2 font-serif text-2xl
//                   font-semibold text-white
//                   sm:text-3xl
//                 "
//                 >
//                   {text(current.authorName)}
//                 </h3>

//                 <p
//                   className="
//                   mt-2 text-sm text-white/75
//                 "
//                 >
//                   {t("testimonials.communityMember", {
//                     defaultValue: "A member of our academy family",
//                   })}
//                 </p>
//               </div>

//               {/* Decorative quotation mark */}
//               <div
//                 className="
//                 absolute bottom-28 right-7
//                 text-white/20
//               "
//               >
//                 <Quote size={65} fill="currentColor" />
//               </div>
//             </div>

//             {/* RIGHT: Testimonial content */}
//             <div
//               className="
//               relative flex flex-col justify-center
//               px-7 py-9 sm:px-10 sm:py-12
//               lg:px-14 lg:py-16
//             "
//             >
//               {/* Decorative background detail */}
//               <div
//                 className="
//                 pointer-events-none absolute
//                 -right-10 -top-10 size-44
//                 rounded-full border
//                 border-[#C69A53]/10
//               "
//               />

//               <div className="relative">
//                 {/* Section label */}
//                 <div
//                   className="
//                   flex items-center gap-3
//                 "
//                 >
//                   <span
//                     className="
//                     h-px w-9 bg-[#C69A53]
//                   "
//                   />

//                   <span
//                     className="
//                     text-xs font-bold uppercase
//                     tracking-[0.19em]
//                     text-[#A77C35]
//                   "
//                   >
//                     {t("testimonials.storyLabel", {
//                       defaultValue: "A Story Worth Sharing",
//                     })}
//                   </span>
//                 </div>

//                 {/* Quote icon */}
//                 <div
//                   className="
//                   mt-8 flex size-14 items-center
//                   justify-center rounded-2xl
//                   bg-[#F5F0E4] text-[#315B48]
//                 "
//                 >
//                   <Quote size={27} fill="currentColor" strokeWidth={1.2} />
//                 </div>

//                 {/* Testimonial text */}
//                 <blockquote
//                   className="
//                   mt-7 font-serif
//                   text-2xl font-medium
//                   leading-[1.65]
//                   text-[#234C3A]
//                   sm:text-3xl
//                   lg:text-[2rem]
//                 "
//                 >
//                   {text(current.quote)}
//                 </blockquote>

//                 {/* Video */}
//                 {current.type === "video" && (
//                   <div
//                     className="
//                     mt-7 overflow-hidden
//                     rounded-2xl bg-[#253F33]
//                   "
//                   >
//                     {current.videoUrl ? (
//                       <video
//                         key={current.videoUrl}
//                         controls
//                         playsInline
//                         preload="none"
//                         className="
//                           aspect-video w-full
//                           object-contain
//                         "
//                         src={current.videoUrl}
//                         onPlay={() => setIsVideoPlaying(true)}
//                         onPause={() => setIsVideoPlaying(false)}
//                         onEnded={() => setIsVideoPlaying(false)}
//                       />
//                     ) : (
//                       <div
//                         className="
//                         flex aspect-video
//                         flex-col items-center
//                         justify-center gap-3
//                         text-white
//                       "
//                       >
//                         <Play size={30} />
//                         <span className="text-sm">
//                           {t("testimonials.videoSoon")}
//                         </span>
//                       </div>
//                     )}
//                   </div>
//                 )}

//                 {/* Author and testimonial type */}
//                 <div
//                   className="
//                   mt-9 flex flex-wrap
//                   items-center justify-between
//                   gap-4 border-t
//                   border-[#DCE8DB] pt-6
//                 "
//                 >
//                   <div>
//                     <p
//                       className="
//                       font-semibold text-[#234C3A]
//                     "
//                     >
//                       {text(current.authorName)}
//                     </p>

//                     <p
//                       className="
//                       mt-1 text-xs text-[#65A286]
//                     "
//                     >
//                       {t("testimonials.communityMember", {
//                         defaultValue: "Academy Community",
//                       })}
//                     </p>
//                   </div>

//                   <div
//                     className="
//                     flex flex-wrap gap-2
//                   "
//                   >
//                     <Badge>{t(`testimonials.types.${current.type}`)}</Badge>

//                     {current.isPlaceholder && (
//                       <Badge tone="gold">{t("common.sampleBadge")}</Badge>
//                     )}
//                   </div>
//                 </div>

//                 {current.isPlaceholder && (
//                   <p
//                     className="
//                     mt-4 text-xs leading-5
//                     text-[#6DA78C]
//                   "
//                   >
//                     {t("testimonials.sampleNotice")}
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Bottom controls */}
//           {items.length > 1 && (
//             <div
//               className="
//               mt-8 flex flex-wrap
//               items-center justify-between gap-5
//             "
//             >
//               {/* Slide number */}
//               <div
//                 className="
//                 flex items-center gap-3
//                 text-sm font-medium text-[#234C3A]
//               "
//               >
//                 <span className="font-serif text-xl">
//                   {String(activeIndex + 1).padStart(2, "0")}
//                 </span>

//                 <span
//                   className="
//                   h-px w-10 bg-[#C69A53]
//                 "
//                 />

//                 <span className="text-[#79AF96]">
//                   {String(items.length).padStart(2, "0")}
//                 </span>
//               </div>

//               {/* Pagination */}
//               <div
//                 className="
//                 flex items-center gap-2
//               "
//               >
//                 {items.map((item, dotIndex) => (
//                   <button
//                     key={item.id}
//                     type="button"
//                     onClick={() => changeSlide(dotIndex)}
//                     aria-label={t("testimonials.goTo", {
//                       number: dotIndex + 1,
//                     })}
//                     aria-current={dotIndex === activeIndex ? "true" : undefined}
//                     className={cn(
//                       "h-1.5 rounded-full transition-all duration-500",
//                       "focus-visible:outline-none focus-visible:ring-2",
//                       "focus-visible:ring-[#C69A53]",
//                       dotIndex === activeIndex
//                         ? "w-10 bg-[#315B48]"
//                         : "w-3 bg-[#315B48]/20 hover:bg-[#C69A53]",
//                     )}
//                   />
//                 ))}
//               </div>

//               {/* Navigation and autoplay */}
//               <div
//                 className="
//                 flex items-center gap-2
//               "
//               >
//                 <button
//                   type="button"
//                   onClick={() => setIsPaused(!isPaused)}
//                   aria-label={
//                     isPaused
//                       ? t("testimonials.resume", {
//                           defaultValue: "Resume slideshow",
//                         })
//                       : t("testimonials.pause", {
//                           defaultValue: "Pause slideshow",
//                         })
//                   }
//                   className="
//                     mr-2 flex size-10 items-center
//                     justify-center rounded-full
//                     text-[#315B48] transition-colors
//                     hover:bg-[#DCE8DB]
//                   "
//                 >
//                   {isPaused ? <Play size={17} /> : <Pause size={17} />}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => go(-1)}
//                   aria-label={t("testimonials.previous")}
//                   className="
//                     flex size-11 items-center
//                     justify-center rounded-full
//                     border border-[#CCE4D9]
//                     bg-white text-[#315B48]
//                     transition-all duration-300
//                     hover:border-[#315B48]
//                     hover:bg-[#315B48]
//                     hover:text-white
//                   "
//                 >
//                   <ChevronLeft
//                     size={20}
//                     className={cn(isRTL && "rotate-180")}
//                   />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => go(1)}
//                   aria-label={t("testimonials.next")}
//                   className="
//                     flex size-11 items-center
//                     justify-center rounded-full
//                     border border-[#CCE4D9]
//                     bg-white text-[#315B48]
//                     transition-all duration-300
//                     hover:border-[#315B48]
//                     hover:bg-[#315B48]
//                     hover:text-white
//                   "
//                 >
//                   <ChevronRight
//                     size={20}
//                     className={cn(isRTL && "rotate-180")}
//                   />
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </QueryState>
//   );
// }


import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
import { useLocalized } from "@/hooks/useLocalized";
import { cn } from "@/lib/cn";
import { useTestimonials } from "../hooks/useTestimonials";

const AUTOPLAY_DELAY = 7000;

/* Soft star pattern behind the photo */
const photoPattern = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 64 64'>
    <g fill='none' stroke='#C59B38' stroke-opacity='0.18' stroke-width='1'>
      <path d='M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z'/>
    </g>
  </svg>`,
);

/** Gold quotation mark */
function QuoteMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 24" className={className} fill="currentColor">
      <path d="M0 24V14.4C0 6.4 4.4 1.6 12 0l1.6 3.2C9.6 4.4 7.6 7.2 7.2 11H13v13H0zm18 0V14.4C18 6.4 22.4 1.6 30 0l1.6 3.2c-4 1.2-6 4-6.4 7.8H31v13H18z" />
    </svg>
  );
}

/** Shown until real photos are added: a calm arch with a silhouette. */
function PhotoPlaceholder() {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 250" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="zdTpSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DCE8DB" />
          <stop offset="1" stopColor="#DCE8DB" />
        </linearGradient>
      </defs>
      <rect width="200" height="250" fill="url(#zdTpSky)" />
      <path d="M30 250V120a70 70 0 0 1 140 0v130z" fill="#FFFFFF" fillOpacity=".55" stroke="#C59B38" strokeOpacity=".45" strokeDasharray="3 4" />
      {/* silhouette: head + shoulders */}
      <circle cx="100" cy="112" r="30" fill="#315B48" />
      <path d="M44 250c3-46 26-72 56-72s53 26 56 72z" fill="#315B48" />
      <path d="M100 76c-22 0-36 16-36 38 0 10 3 18 8 24 4-14 14-22 28-22s24 8 28 22c5-6 8-14 8-24 0-22-14-38-36-38z" fill="#234C3A" fillOpacity=".55" />
      <circle cx="100" cy="116" r="19" fill="#CCE6DA" />
    </svg>
  );
}

export function TestimonialCarousel() {
  const { t } = useTranslation();
  const { text } = useLocalized();

  const query = useTestimonials();

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const items = query.data ?? [];
  const activeIndex = Math.min(index, Math.max(items.length - 1, 0));
  const current = items[activeIndex];

  const go = (delta: number) => {
    if (items.length <= 1) return;
    setIndex((activeIndex + delta + items.length) % items.length);
    setIsVideoPlaying(false);
  };

  const changeSlide = (next: number) => {
    setIndex(next);
    setIsVideoPlaying(false);
  };

  /* Autoplay: one timer per slide, so any manual change restarts the countdown */
  const autoplayOn = !isPaused && !isVideoPlaying && items.length > 1;
  useEffect(() => {
    if (!autoplayOn) return;
    const timer = window.setTimeout(() => {
      setIndex((previous) => (previous + 1) % items.length);
    }, AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [autoplayOn, activeIndex, items.length]);

  /* Swipe on touch screens (direction follows the page direction) */
  const touchX = useRef<number | null>(null);
  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 50) return;
    const rtl = document.documentElement.dir === "rtl";
    go(dx < 0 ? (rtl ? -1 : 1) : rtl ? 1 : -1);
  };

  // Optional extra field: works whether or not your Testimonial type has a location yet.
  const location = current
    ? (current as typeof current & { authorLocation?: Parameters<typeof text>[0] }).authorLocation
    : undefined;

  const arrowClass =
    "absolute top-1/2 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-b from-[#2B5442] to-[#234C3A] text-white shadow-lg shadow-[#234C3A]/30 ring-1 ring-[#E8C766]/60 transition duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B38] sm:size-11";

  return (
    <QueryState
      isLoading={query.isLoading}
      isError={query.isError}
      isEmpty={items.length === 0}
      onRetry={() => void query.refetch()}
      loadingFallback={<CardSkeletons count={1} className="mx-auto max-w-5xl" />}
    >
      {current && (
        <div
          className="relative mx-auto max-w-5xl px-5 sm:px-7"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
          }}
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX;
          }}
          onTouchEnd={onTouchEnd}
        >
          <style>{`
            @keyframes zdTIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
            @keyframes zdTProg { from { transform: scaleX(0); } to { transform: scaleX(1); } }
            .zd-t-in { animation: zdTIn .6s cubic-bezier(.22,1,.36,1); }
            .zd-t-prog { transform-origin: left; animation: zdTProg ${AUTOPLAY_DELAY}ms linear forwards; }
            [dir="rtl"] .zd-t-prog { transform-origin: right; }
            @media (prefers-reduced-motion: reduce) { .zd-t-in { animation: none; } .zd-t-prog { animation: none; transform: scaleX(0); } }
          `}</style>

          {/* Arrows overlapping the card edges */}
          {items.length > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label={t("testimonials.previous")} className={cn(arrowClass, "start-0")}>
                <ChevronLeft size={20} className="rtl:rotate-180" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={t("testimonials.next")} className={cn(arrowClass, "end-0")}>
                <ChevronRight size={20} className="rtl:rotate-180" />
              </button>
            </>
          )}

          {/* The card */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#DCE8DB] bg-[#FAF8F1] shadow-[0_24px_60px_-24px_rgba(44,67,56,0.28)]">
            {/* gold hairline */}
            <span aria-hidden="true" className="absolute inset-x-10 top-0 z-10 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#C59B38] to-transparent" />

            <div
              key={current.id}
              aria-live="polite"
              aria-atomic="true"
              className="zd-t-in grid grid-cols-[36%_1fr] gap-3 p-3 sm:gap-6 sm:p-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:p-7"
            >
              {/* Photo (left) */}
              <div className="relative aspect-[4/5] self-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#DCE8DB] to-[#DCE8DB] ring-1 ring-[#C59B38]/25 lg:aspect-auto lg:min-h-[24rem] lg:self-stretch">
                {current.authorPhoto ? (
                  <img
                    src={current.authorPhoto}
                    alt={text(current.authorName)}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover object-top"
                  />
                ) : (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ backgroundImage: `url("data:image/svg+xml,${photoPattern}")` }}
                    />
                    <PhotoPlaceholder />
                  </>
                )}
                {/* soft inner frame */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 rounded-xl border border-white/60" />
              </div>

              {/* Words (right) */}
              <div className="flex min-w-0 flex-col justify-center py-1 sm:py-3">
                <QuoteMark className="h-4 w-5 text-[#C59B38] sm:h-7 sm:w-9" />

                <blockquote className="mt-2 text-[13px] font-medium leading-relaxed text-[#234C3A] sm:mt-3 sm:text-lg sm:leading-[1.65] lg:text-[1.65rem] lg:leading-[1.55]">
                  {text(current.quote)}
                </blockquote>

                {/* Video testimonial */}
                {current.type === "video" && (
                  <div className="mt-4 overflow-hidden rounded-xl bg-[#253F33]">
                    {current.videoUrl ? (
                      <video
                        key={current.videoUrl}
                        controls
                        playsInline
                        preload="none"
                        className="aspect-video w-full object-contain"
                        src={current.videoUrl}
                        onPlay={() => setIsVideoPlaying(true)}
                        onPause={() => setIsVideoPlaying(false)}
                        onEnded={() => setIsVideoPlaying(false)}
                      />
                    ) : (
                      <div className="flex aspect-video flex-col items-center justify-center gap-2 text-white">
                        <Play size={26} />
                        <span className="text-xs sm:text-sm">{t("testimonials.videoSoon")}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Author */}
                <div className="mt-4 sm:mt-6">
                  <p className="text-sm font-bold text-[#1B3A2E] sm:text-base lg:text-lg">— {text(current.authorName)}</p>
                  <p className="mt-0.5 text-[11px] text-[#65A286] sm:text-sm">
                    {location ? text(location) : t(`testimonials.types.${current.type}`)}
                  </p>
                  {current.isPlaceholder && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <Badge tone="gold">{t("common.sampleBadge")}</Badge>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {current.isPlaceholder && (
              <p className="px-4 pb-1 text-center text-[11px] leading-5 text-[#6DA78C] sm:px-8">
                {t("testimonials.sampleNotice")}
              </p>
            )}

            {/* Dots (+ pause) */}
            {items.length > 1 && (
              <div className="flex items-center justify-center gap-1 pb-4 pt-1 sm:pb-5">
                {items.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => changeSlide(dotIndex)}
                    aria-label={t("testimonials.goTo", { number: dotIndex + 1 })}
                    aria-current={dotIndex === activeIndex ? "true" : undefined}
                    className="group/dot p-1.5 focus-visible:outline-none"
                  >
                    <span
                      className={cn(
                        "block h-1.5 rounded-full transition-all duration-500 group-focus-visible/dot:ring-2 group-focus-visible/dot:ring-[#C59B38]",
                        dotIndex === activeIndex ? "w-7 bg-[#234C3A]" : "w-1.5 bg-[#234C3A]/25 group-hover/dot:bg-[#C59B38]",
                      )}
                    />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setIsPaused((value) => !value)}
                  aria-label={
                    isPaused
                      ? t("testimonials.resume", { defaultValue: "Resume slideshow" })
                      : t("testimonials.pause", { defaultValue: "Pause slideshow" })
                  }
                  className="ms-2 grid size-7 place-items-center rounded-full text-[#315B48] transition hover:bg-[#DCE8DB]"
                >
                  {isPaused ? <Play size={13} /> : <Pause size={13} />}
                </button>
              </div>
            )}

            {/* Autoplay progress */}
            {items.length > 1 && (
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-[#234C3A]/5">
                {autoplayOn && (
                  <span
                    key={`${activeIndex}-${autoplayOn}`}
                    className="zd-t-prog block h-full bg-gradient-to-r from-[#C59B38] to-[#F6DD8E]"
                  />
                )}
              </span>
            )}
          </div>
        </div>
      )}
    </QueryState>
  );
}