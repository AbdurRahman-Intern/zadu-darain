// // import { useState } from 'react';
// // import { useTranslation } from 'react-i18next';
// // import { ChevronLeft, ChevronRight, Play, Quote } from 'lucide-react';
// // import { Badge } from '@/components/ui/Badge';
// // import { CardSkeletons, QueryState } from '@/components/ui/QueryState';
// // import { useLocalized } from '@/hooks/useLocalized';
// // import { cn } from '@/lib/cn';
// // import { useTestimonials } from '../hooks/useTestimonials';

// // /**
// //  * One testimonial at a time with previous/next buttons and dots.
// //  * No auto-rotation: moving content is hard to read and bad for accessibility.
// //  */
// // export function TestimonialCarousel() {
// //   const { t } = useTranslation();
// //   const { text } = useLocalized();
// //   const query = useTestimonials();
// //   const [index, setIndex] = useState(0);
// //   const items = query.data ?? [];
// //   const current = items[Math.min(index, Math.max(items.length - 1, 0))];

// //   const go = (delta: number) => setIndex((value) => (value + delta + items.length) % items.length);

// //   return (
// //     <QueryState
// //       isLoading={query.isLoading}
// //       isError={query.isError}
// //       isEmpty={items.length === 0}
// //       onRetry={() => void query.refetch()}
// //       loadingFallback={<CardSkeletons count={1} className="mx-auto max-w-3xl" />}
// //     >
// //       {current && (
// //         <div className="mx-auto max-w-3xl">
// //           <figure
// //             aria-live="polite"
// //             className="relative rounded-3xl border border-brand-900/5 bg-white p-8 shadow-card sm:p-10"
// //           >
// //             <Quote aria-hidden="true" className="mb-4 size-9 text-gold-500 rtl:-scale-x-100" />
// //             {current.type === 'video' && (
// //               <div className="mb-5 flex aspect-video items-center justify-center rounded-2xl bg-sage text-brand-900">
// //                 {current.videoUrl ? (
// //                   <video className="size-full rounded-2xl" controls preload="none" src={current.videoUrl} />
// //                 ) : (
// //                   <span className="flex items-center gap-2 font-medium">
// //                     <Play aria-hidden="true" className="size-6" />
// //                     {t('testimonials.videoSoon')}
// //                   </span>
// //                 )}
// //               </div>
// //             )}
// //             <blockquote className="text-lg text-ink sm:text-xl">{text(current.quote)}</blockquote>
// //             <figcaption className="mt-6 flex flex-wrap items-center gap-3">
// //               <span className="font-semibold text-brand-900">{text(current.authorName)}</span>
// //               <Badge>{t(`testimonials.types.${current.type}`)}</Badge>
// //               {current.isPlaceholder && <Badge tone="gold">{t('common.sampleBadge')}</Badge>}
// //             </figcaption>
// //           </figure>

// //           {current.isPlaceholder && <p className="mt-3 text-center text-sm text-ink-soft">{t('testimonials.sampleNotice')}</p>}

// //           {items.length > 1 && (
// //             <div className="mt-6 flex items-center justify-center gap-4">
// //               <button
// //                 type="button"
// //                 onClick={() => go(-1)}
// //                 aria-label={t('testimonials.previous')}
// //                 className="inline-flex size-10 items-center justify-center rounded-full border border-brand-900/20 bg-white text-brand-900 hover:bg-sage"
// //               >
// //                 <ChevronLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
// //               </button>
// //               <div className="flex gap-2">
// //                 {items.map((item, dotIndex) => (
// //                   <button
// //                     key={item.id}
// //                     type="button"
// //                     onClick={() => setIndex(dotIndex)}
// //                     aria-label={t('testimonials.goTo', { number: dotIndex + 1 })}
// //                     aria-current={dotIndex === index}
// //                     className={cn('h-2.5 rounded-full transition-all', dotIndex === index ? 'w-7 bg-brand-900' : 'w-2.5 bg-brand-900/25')}
// //                   />
// //                 ))}
// //               </div>
// //               <button
// //                 type="button"
// //                 onClick={() => go(1)}
// //                 aria-label={t('testimonials.next')}
// //                 className="inline-flex size-10 items-center justify-center rounded-full border border-brand-900/20 bg-white text-brand-900 hover:bg-sage"
// //               >
// //                 <ChevronRight aria-hidden="true" className="size-5 rtl:rotate-180" />
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       )}
// //     </QueryState>
// //   );
// // }

// import { useState } from "react";
// import { useTranslation } from "react-i18next";
// import { ChevronLeft, ChevronRight, Play, Quote, Sparkles } from "lucide-react";

// import { Badge } from "@/components/ui/Badge";
// import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
// import { useLocalized } from "@/hooks/useLocalized";
// import { cn } from "@/lib/cn";
// import { useTestimonials } from "../hooks/useTestimonials";

// /**
//  * Premium editorial testimonial experience.
//  *
//  * Features:
//  * - Manual carousel navigation
//  * - Video testimonial support
//  * - Localized content
//  * - RTL-aware controls
//  * - Accessible navigation
//  * - Loading, error and empty states
//  *
//  * No automatic rotation.
//  */

// export function TestimonialCarousel() {
//   const { t, i18n } = useTranslation();
//   const { text } = useLocalized();

//   const query = useTestimonials();

//   const [index, setIndex] = useState(0);

//   const items = query.data ?? [];

//   // Keep the active index valid if the data changes.
//   const activeIndex = Math.min(index, Math.max(items.length - 1, 0));

//   const current = items[activeIndex];

//   const isRTL = ["ar", "ps", "fa"].includes(
//     i18n.resolvedLanguage?.split("-")[0] ?? "",
//   );

//   const go = (delta: number) => {
//     if (items.length <= 1) return;

//     setIndex((activeIndex + delta + items.length) % items.length);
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
//         <div className="relative mx-auto max-w-5xl">
//           {/* Decorative background */}
//           <div
//             className="
//               pointer-events-none absolute
//               -left-12 top-10 h-40 w-40
//               rounded-full bg-[#E8DCC2]/30 blur-3xl
//             "
//             aria-hidden="true"
//           />

//           <div
//             className="
//               pointer-events-none absolute
//               -right-12 bottom-10 h-48 w-48
//               rounded-full bg-[#DCE8DB]/50 blur-3xl
//             "
//             aria-hidden="true"
//           />

//           {/* Main testimonial card */}
//           <figure
//             key={current.id}
//             aria-live="polite"
//             aria-atomic="true"
//             className="
//               relative isolate overflow-hidden
//               rounded-[2rem]
//               border border-[#EAE4D8]
//               bg-[#FFFEFA]
//               shadow-[0_20px_60px_rgba(35,76,58,0.07)]
//             "
//           >
//             {/* Top decorative accent */}
//             <div
//               className="
//                 absolute inset-x-0 top-0 h-1
//                 bg-gradient-to-r
//                 from-[#315B48] via-[#C69A53]
//                 to-[#315B48]
//               "
//               aria-hidden="true"
//             />

//             {/* Decorative corner */}
//             <div
//               className="
//                 pointer-events-none absolute
//                 -right-16 -top-16 h-48 w-48
//                 rounded-full border border-[#C69A53]/15
//               "
//               aria-hidden="true"
//             />

//             <div className="relative p-6 sm:p-10 lg:p-12">
//               {/* Header */}
//               <div
//                 className="
//                 flex items-center justify-between gap-3
//                 border-b border-[#EAE4D8] pb-6
//               "
//               >
//                 <div className="flex items-center gap-3">
//                   <div
//                     className="
//                     flex size-11 shrink-0 items-center
//                     justify-center rounded-full
//                     bg-[#EAF0E8] text-[#315B48]
//                   "
//                   >
//                     <Quote size={21} fill="currentColor" strokeWidth={1.5} />
//                   </div>

//                   <div>
//                     <p
//                       className="
//                       text-xs font-bold uppercase
//                       tracking-[0.16em]
//                       text-[#A77C35]
//                     "
//                     >
//                       {t("testimonials.types." + current.type)}
//                     </p>

//                     <p
//                       className="
//                       mt-1 text-xs text-[#7C857B]
//                     "
//                     >
//                       {t("testimonials.subtitle", {
//                         defaultValue: "Stories from our academy community",
//                       })}
//                     </p>
//                   </div>
//                 </div>

//                 <Sparkles
//                   size={21}
//                   className="shrink-0 text-[#C69A53]"
//                   aria-hidden="true"
//                 />
//               </div>

//               {/* Video testimonial */}
//               {current.type === "video" && (
//                 <div className="mt-8">
//                   {current.videoUrl ? (
//                     <div
//                       className="
//                       overflow-hidden rounded-2xl
//                       border border-[#EAE4D8]
//                       bg-[#173D2E]
//                       shadow-lg
//                     "
//                     >
//                       <video
//                         key={current.videoUrl}
//                         className="
//                           aspect-video w-full
//                           object-contain
//                         "
//                         controls
//                         playsInline
//                         preload="none"
//                         src={current.videoUrl}
//                       >
//                         Your browser does not support video.
//                       </video>
//                     </div>
//                   ) : (
//                     <div
//                       className="
//                       flex aspect-video flex-col
//                       items-center justify-center
//                       gap-4 rounded-2xl
//                       bg-gradient-to-br
//                       from-[#234C3A] to-[#173D2E]
//                       text-white
//                     "
//                     >
//                       <div
//                         className="
//                         flex size-16 items-center
//                         justify-center rounded-full
//                         border border-white/30
//                         bg-white/10 backdrop-blur-md
//                       "
//                       >
//                         <Play size={27} fill="currentColor" />
//                       </div>

//                       <p className="text-sm font-medium">
//                         {t("testimonials.videoSoon")}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Testimonial quote */}
//               <div className="relative py-9 sm:py-12">
//                 <span
//                   className="
//                     pointer-events-none absolute
//                     -left-1 -top-3 select-none
//                     font-serif text-7xl leading-none
//                     text-[#C69A53]/20
//                     rtl:-scale-x-100
//                   "
//                   aria-hidden="true"
//                 >
//                   “
//                 </span>

//                 <blockquote
//                   className="
//                   relative z-10
//                   max-w-4xl
//                   font-serif text-xl font-medium
//                   leading-[1.8] text-[#234C3A]
//                   sm:text-2xl lg:text-[1.75rem]
//                 "
//                 >
//                   {text(current.quote)}
//                 </blockquote>

//                 <span
//                   className="
//                     pointer-events-none absolute
//                     -bottom-5 right-0
//                     select-none font-serif
//                     text-7xl leading-none
//                     text-[#C69A53]/20
//                     rtl:-scale-x-100
//                   "
//                   aria-hidden="true"
//                 >
//                   ”
//                 </span>
//               </div>

//               {/* Author information */}
//               <figcaption
//                 className="
//                 flex flex-wrap items-center
//                 justify-between gap-4
//                 border-t border-[#EAE4D8] pt-6
//               "
//               >
//                 <div className="flex min-w-0 items-center gap-3">
//                   <div
//                     className="
//                     flex size-12 shrink-0
//                     items-center justify-center
//                     rounded-full border
//                     border-[#C69A53]/30
//                     bg-[#F5F0E4]
//                     font-serif text-lg font-bold
//                     text-[#315B48]
//                   "
//                   >
//                     {text(current.authorName).trim().charAt(0).toUpperCase()}
//                   </div>

//                   <div className="min-w-0">
//                     <p
//                       className="
//                       truncate font-semibold
//                       text-[#234C3A]
//                     "
//                     >
//                       {text(current.authorName)}
//                     </p>

//                     <p
//                       className="
//                       mt-1 text-xs text-[#7C857B]
//                     "
//                     >
//                       {t("testimonials.types." + current.type)}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex flex-wrap items-center gap-2">
//                   {current.isPlaceholder && (
//                     <Badge tone="gold">{t("common.sampleBadge")}</Badge>
//                   )}

//                   <Badge>{t("testimonials.types." + current.type)}</Badge>
//                 </div>
//               </figcaption>
//             </div>
//           </figure>

//           {/* Placeholder notice */}
//           {current.isPlaceholder && (
//             <p
//               className="
//               mt-4 text-center text-xs
//               text-[#7C857B]
//             "
//             >
//               {t("testimonials.sampleNotice")}
//             </p>
//           )}

//           {/* Carousel navigation */}
//           {items.length > 1 && (
//             <div
//               className="
//               relative mt-8 flex items-center
//               justify-center gap-6
//             "
//             >
//               {/* Previous */}
//               <button
//                 type="button"
//                 onClick={() => go(-1)}
//                 aria-label={t("testimonials.previous")}
//                 className="
//                   flex size-12 items-center
//                   justify-center rounded-full
//                   border border-[#E5DCCB]
//                   bg-white text-[#315B48]
//                   shadow-sm transition-all
//                   duration-300
//                   hover:-translate-y-0.5
//                   hover:border-[#C69A53]
//                   hover:bg-[#315B48]
//                   hover:text-white
//                   focus-visible:outline-none
//                   focus-visible:ring-2
//                   focus-visible:ring-[#C69A53]
//                 "
//               >
//                 <ChevronLeft size={21} className={cn(isRTL && "rotate-180")} />
//               </button>

//               {/* Pagination */}
//               <div
//                 className="
//                 flex items-center gap-2.5
//               "
//               >
//                 {items.map((item, dotIndex) => {
//                   const active = dotIndex === activeIndex;

//                   return (
//                     <button
//                       key={item.id}
//                       type="button"
//                       onClick={() => setIndex(dotIndex)}
//                       aria-label={t("testimonials.goTo", {
//                         number: dotIndex + 1,
//                       })}
//                       aria-current={active ? "true" : undefined}
//                       className={cn(
//                         "h-2.5 rounded-full transition-all duration-300",
//                         "focus-visible:outline-none focus-visible:ring-2",
//                         "focus-visible:ring-[#C69A53] focus-visible:ring-offset-2",
//                         active
//                           ? "w-9 bg-[#315B48]"
//                           : "w-2.5 bg-[#315B48]/20 hover:bg-[#C69A53]",
//                       )}
//                     />
//                   );
//                 })}
//               </div>

//               {/* Next */}
//               <button
//                 type="button"
//                 onClick={() => go(1)}
//                 aria-label={t("testimonials.next")}
//                 className="
//                   flex size-12 items-center
//                   justify-center rounded-full
//                   border border-[#E5DCCB]
//                   bg-white text-[#315B48]
//                   shadow-sm transition-all
//                   duration-300
//                   hover:-translate-y-0.5
//                   hover:border-[#C69A53]
//                   hover:bg-[#315B48]
//                   hover:text-white
//                   focus-visible:outline-none
//                   focus-visible:ring-2
//                   focus-visible:ring-[#C69A53]
//                 "
//               >
//                 <ChevronRight size={21} className={cn(isRTL && "rotate-180")} />
//               </button>
//             </div>
//           )}

//           {/* Slide counter */}
//           {items.length > 1 && (
//             <p
//               className="
//               mt-4 text-center text-xs
//               font-medium tracking-widest
//               text-[#92998F]
//             "
//             >
//               {String(activeIndex + 1).padStart(2, "0")}
//               {" / "}
//               {String(items.length).padStart(2, "0")}
//             </p>
//           )}
//         </div>
//       )}
//     </QueryState>
//   );
// }

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Play,
  Pause,
  UserRound,
} from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
import { useLocalized } from "@/hooks/useLocalized";
import { cn } from "@/lib/cn";
import { useTestimonials } from "../hooks/useTestimonials";

const AUTOPLAY_DELAY = 7000;

export function TestimonialCarousel() {
  const { t, i18n } = useTranslation();
  const { text } = useLocalized();

  const query = useTestimonials();

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const items = query.data ?? [];

  const activeIndex = Math.min(index, Math.max(items.length - 1, 0));

  const current = items[activeIndex];

  const isRTL = ["ar", "ps", "fa"].includes(
    i18n.resolvedLanguage?.split("-")[0] ?? "",
  );

  const go = (delta: number) => {
    if (items.length <= 1) return;

    setIndex((activeIndex + delta + items.length) % items.length);

    setIsVideoPlaying(false);
  };

  // Automatic navigation with cleanup.
  useEffect(() => {
    if (isPaused || isVideoPlaying || items.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((previous) => (previous + 1) % items.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [isPaused, isVideoPlaying, items.length]);

  const changeSlide = (nextIndex: number) => {
    setIndex(nextIndex);
    setIsVideoPlaying(false);
  };

  return (
    <QueryState
      isLoading={query.isLoading}
      isError={query.isError}
      isEmpty={items.length === 0}
      onRetry={() => void query.refetch()}
      loadingFallback={
        <CardSkeletons count={1} className="mx-auto max-w-5xl" />
      }
    >
      {current && (
        <div
          className="mx-auto max-w-6xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget as Node | null)
            ) {
              setIsPaused(false);
            }
          }}
        >
          {/* Main editorial layout */}
          <div
            key={current.id}
            aria-live="polite"
            aria-atomic="true"
            className="
              group grid overflow-hidden
              rounded-[2rem]
              border border-[#E9E2D5]
              bg-[#FFFEFA]
              shadow-[0_25px_70px_rgba(35,76,58,0.10)]
              lg:grid-cols-[0.95fr_1.05fr]
              animate-[testimonialFade_0.65s_ease]
            "
          >
            {/* LEFT: Large photograph */}
            <div
              className="
              relative isolate min-h-[360px]
              overflow-hidden bg-[#234C3A]
              sm:min-h-[470px] lg:min-h-[570px]
            "
            >
              {current.authorPhoto ? (
                <img
                  src={current.authorPhoto}
                  alt={text(current.authorName)}
                  loading="lazy"
                  decoding="async"
                  className="
                    absolute inset-0 size-full
                    object-cover object-center
                    transition-transform duration-1000
                    group-hover:scale-[1.035]
                  "
                />
              ) : (
                <div
                  className="
                  absolute inset-0 flex
                  flex-col items-center
                  justify-center gap-4
                  bg-gradient-to-br
                  from-[#315B48] to-[#173D2E]
                "
                >
                  <div
                    className="
                    flex size-24 items-center
                    justify-center rounded-full
                    border border-white/20
                    bg-white/10 text-white
                  "
                  >
                    <UserRound size={42} strokeWidth={1.2} />
                  </div>

                  <span
                    className="
                    text-sm font-medium
                    tracking-wide text-white/80
                  "
                  >
                    {t("testimonials.photoComingSoon", {
                      defaultValue: "Community Stories",
                    })}
                  </span>
                </div>
              )}

              {/* Photo overlay */}
              <div
                className="
                pointer-events-none absolute inset-0
                bg-gradient-to-t
                from-[#142F24]/80
                via-transparent to-black/5
              "
              />

              {/* Photo label */}
              <div
                className="
                absolute left-6 top-6
                flex items-center gap-2
                rounded-full border border-white/30
                bg-white/15 px-4 py-2
                text-xs font-medium text-white
                backdrop-blur-md
              "
              >
                <span
                  className="
                  size-1.5 rounded-full bg-[#E4C58C]
                "
                />
                {t("testimonials.eyebrow", {
                  defaultValue: "Our Academy Community",
                })}
              </div>

              {/* Author name on image */}
              <div
                className="
                absolute inset-x-0 bottom-0
                p-7 sm:p-9
              "
              >
                <p
                  className="
                  text-xs font-semibold uppercase
                  tracking-[0.18em] text-[#E6C98F]
                "
                >
                  {t(`testimonials.types.${current.type}`)}
                </p>

                <h3
                  className="
                  mt-2 font-serif text-2xl
                  font-semibold text-white
                  sm:text-3xl
                "
                >
                  {text(current.authorName)}
                </h3>

                <p
                  className="
                  mt-2 text-sm text-white/75
                "
                >
                  {t("testimonials.communityMember", {
                    defaultValue: "A member of our academy family",
                  })}
                </p>
              </div>

              {/* Decorative quotation mark */}
              <div
                className="
                absolute bottom-28 right-7
                text-white/20
              "
              >
                <Quote size={65} fill="currentColor" />
              </div>
            </div>

            {/* RIGHT: Testimonial content */}
            <div
              className="
              relative flex flex-col justify-center
              px-7 py-9 sm:px-10 sm:py-12
              lg:px-14 lg:py-16
            "
            >
              {/* Decorative background detail */}
              <div
                className="
                pointer-events-none absolute
                -right-10 -top-10 size-44
                rounded-full border
                border-[#C69A53]/10
              "
              />

              <div className="relative">
                {/* Section label */}
                <div
                  className="
                  flex items-center gap-3
                "
                >
                  <span
                    className="
                    h-px w-9 bg-[#C69A53]
                  "
                  />

                  <span
                    className="
                    text-xs font-bold uppercase
                    tracking-[0.19em]
                    text-[#A77C35]
                  "
                  >
                    {t("testimonials.storyLabel", {
                      defaultValue: "A Story Worth Sharing",
                    })}
                  </span>
                </div>

                {/* Quote icon */}
                <div
                  className="
                  mt-8 flex size-14 items-center
                  justify-center rounded-2xl
                  bg-[#EEF2EA] text-[#315B48]
                "
                >
                  <Quote size={27} fill="currentColor" strokeWidth={1.2} />
                </div>

                {/* Testimonial text */}
                <blockquote
                  className="
                  mt-7 font-serif
                  text-2xl font-medium
                  leading-[1.65]
                  text-[#234C3A]
                  sm:text-3xl
                  lg:text-[2rem]
                "
                >
                  {text(current.quote)}
                </blockquote>

                {/* Video */}
                {current.type === "video" && (
                  <div
                    className="
                    mt-7 overflow-hidden
                    rounded-2xl bg-[#173D2E]
                  "
                  >
                    {current.videoUrl ? (
                      <video
                        key={current.videoUrl}
                        controls
                        playsInline
                        preload="none"
                        className="
                          aspect-video w-full
                          object-contain
                        "
                        src={current.videoUrl}
                        onPlay={() => setIsVideoPlaying(true)}
                        onPause={() => setIsVideoPlaying(false)}
                        onEnded={() => setIsVideoPlaying(false)}
                      />
                    ) : (
                      <div
                        className="
                        flex aspect-video
                        flex-col items-center
                        justify-center gap-3
                        text-white
                      "
                      >
                        <Play size={30} />
                        <span className="text-sm">
                          {t("testimonials.videoSoon")}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Author and testimonial type */}
                <div
                  className="
                  mt-9 flex flex-wrap
                  items-center justify-between
                  gap-4 border-t
                  border-[#EAE4D8] pt-6
                "
                >
                  <div>
                    <p
                      className="
                      font-semibold text-[#234C3A]
                    "
                    >
                      {text(current.authorName)}
                    </p>

                    <p
                      className="
                      mt-1 text-xs text-[#81897E]
                    "
                    >
                      {t("testimonials.communityMember", {
                        defaultValue: "Academy Community",
                      })}
                    </p>
                  </div>

                  <div
                    className="
                    flex flex-wrap gap-2
                  "
                  >
                    <Badge>{t(`testimonials.types.${current.type}`)}</Badge>

                    {current.isPlaceholder && (
                      <Badge tone="gold">{t("common.sampleBadge")}</Badge>
                    )}
                  </div>
                </div>

                {current.isPlaceholder && (
                  <p
                    className="
                    mt-4 text-xs leading-5
                    text-[#8A8F85]
                  "
                  >
                    {t("testimonials.sampleNotice")}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Bottom controls */}
          {items.length > 1 && (
            <div
              className="
              mt-8 flex flex-wrap
              items-center justify-between gap-5
            "
            >
              {/* Slide number */}
              <div
                className="
                flex items-center gap-3
                text-sm font-medium text-[#234C3A]
              "
              >
                <span className="font-serif text-xl">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>

                <span
                  className="
                  h-px w-10 bg-[#C69A53]
                "
                />

                <span className="text-[#92998F]">
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>

              {/* Pagination */}
              <div
                className="
                flex items-center gap-2
              "
              >
                {items.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => changeSlide(dotIndex)}
                    aria-label={t("testimonials.goTo", {
                      number: dotIndex + 1,
                    })}
                    aria-current={dotIndex === activeIndex ? "true" : undefined}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      "focus-visible:outline-none focus-visible:ring-2",
                      "focus-visible:ring-[#C69A53]",
                      dotIndex === activeIndex
                        ? "w-10 bg-[#315B48]"
                        : "w-3 bg-[#315B48]/20 hover:bg-[#C69A53]",
                    )}
                  />
                ))}
              </div>

              {/* Navigation and autoplay */}
              <div
                className="
                flex items-center gap-2
              "
              >
                <button
                  type="button"
                  onClick={() => setIsPaused(!isPaused)}
                  aria-label={
                    isPaused
                      ? t("testimonials.resume", {
                          defaultValue: "Resume slideshow",
                        })
                      : t("testimonials.pause", {
                          defaultValue: "Pause slideshow",
                        })
                  }
                  className="
                    mr-2 flex size-10 items-center
                    justify-center rounded-full
                    text-[#315B48] transition-colors
                    hover:bg-[#EAF0E8]
                  "
                >
                  {isPaused ? <Play size={17} /> : <Pause size={17} />}
                </button>

                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t("testimonials.previous")}
                  className="
                    flex size-11 items-center
                    justify-center rounded-full
                    border border-[#E5DCCB]
                    bg-white text-[#315B48]
                    transition-all duration-300
                    hover:border-[#315B48]
                    hover:bg-[#315B48]
                    hover:text-white
                  "
                >
                  <ChevronLeft
                    size={20}
                    className={cn(isRTL && "rotate-180")}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t("testimonials.next")}
                  className="
                    flex size-11 items-center
                    justify-center rounded-full
                    border border-[#E5DCCB]
                    bg-white text-[#315B48]
                    transition-all duration-300
                    hover:border-[#315B48]
                    hover:bg-[#315B48]
                    hover:text-white
                  "
                >
                  <ChevronRight
                    size={20}
                    className={cn(isRTL && "rotate-180")}
                  />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </QueryState>
  );
}
