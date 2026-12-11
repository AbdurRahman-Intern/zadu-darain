// import { useTranslation } from 'react-i18next';
// import { Play } from 'lucide-react';
// import { MosqueSkyline } from '@/components/illustrations/Decor';
// import { env } from '@/services/config/env';

// /**
//  * Intro video area. Set VITE_INTRO_VIDEO_URL to an .mp4 to show a real player;
//  * until then it shows an honest "coming soon" panel rather than a fake video.
//  */
// export function VideoPanel() {
//   const { t } = useTranslation();
//   if (env.introVideoUrl) {
//     return (
//       <video className="aspect-video w-full rounded-3xl bg-brand-900 shadow-lift" controls preload="none" aria-label={t('method.videoTitle')}>
//         <source src={env.introVideoUrl} type="video/mp4" />
//         {t('method.videoFallback')}
//       </video>
//     );
//   }
//   return (
//     <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-3xl bg-brand-900 shadow-lift">
//       <MosqueSkyline fill="#315B48" className="absolute inset-x-0 bottom-0 w-full" />
//       <div className="relative flex flex-col items-center gap-3 text-ivory">
//         <span className="inline-flex size-16 items-center justify-center rounded-full bg-gold-500 text-brand-900">
//           <Play aria-hidden="true" className="size-7 translate-x-0.5 rtl:-translate-x-0.5 rtl:-scale-x-100" />
//         </span>
//         <p className="font-medium">{t('method.videoTitle')}</p>
//         <p className="text-sm text-ivory/70">{t('method.videoSoon')}</p>
//       </div>
//     </div>
//   );
// }

import { useTranslation } from "react-i18next";
import { Play, Sparkles } from "lucide-react";
import { MosqueSkyline } from "@/components/illustrations/Decor";
import { env } from "@/services/config/env";

/* Faint star pattern inside the screen */
const screenPattern = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 64 64'>
    <g fill='none' stroke='#E8C766' stroke-opacity='0.1' stroke-width='1'>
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

/**
 * Intro video area inside a gold "cinema" frame.
 * Set VITE_INTRO_VIDEO_URL to an .mp4 to show a real player;
 * until then it shows an honest "coming soon" screen rather than a fake video.
 */
export function VideoPanel() {
  const { t } = useTranslation();

  return (
    <div className="relative pb-5">
      <style>{`
        @keyframes zdVpPulse { 0% { transform: scale(1); opacity: .55; } 100% { transform: scale(2.1); opacity: 0; } }
        @keyframes zdVpSpin { to { transform: rotate(360deg); } }
        @keyframes zdVpFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        .zd-vp-ring { animation: zdVpPulse 2.8s ease-out infinite; }
        .zd-vp-spin { animation: zdVpSpin 120s linear infinite; }
        .zd-vp-float { animation: zdVpFloat 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .zd-vp-ring, .zd-vp-spin, .zd-vp-float { animation: none; } }
      `}</style>

      {/* golden glow behind the frame */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -inset-y-4 rounded-[40px] bg-gradient-to-tr from-[#E8C766]/30 via-transparent to-[#E8C766]/20 blur-3xl"
      />

      {/* Gold gradient frame */}
      <div className="relative rounded-[32px] bg-gradient-to-br from-[#F6DD8E] via-[#C59B38]/50 to-[#F6DD8E]/80 p-[2px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.65)]">
        <div className="relative isolate aspect-video w-full overflow-hidden rounded-[30px] bg-gradient-to-br from-[#2A6148] via-[#1B4332] to-[#10291E]">
          {env.introVideoUrl ? (
            <video
              className="h-full w-full bg-[#10291E] object-cover"
              controls
              preload="none"
              aria-label={t("method.videoTitle")}
            >
              <source src={env.introVideoUrl} type="video/mp4" />
              {t("method.videoFallback")}
            </video>
          ) : (
            <>
              <span
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage: `url("data:image/svg+xml,${screenPattern}")`,
                }}
              />
              {/* slow rotating light rays behind the play button */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[190%] w-[190%] -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  className="zd-vp-spin h-full w-full rounded-full"
                  style={{
                    background:
                      "repeating-conic-gradient(from 0deg, rgba(232,199,102,0.2) 0deg 4deg, transparent 4deg 14deg)",
                    maskImage:
                      "radial-gradient(circle, black 0%, transparent 48%)",
                    WebkitMaskImage:
                      "radial-gradient(circle, black 0%, transparent 48%)",
                  }}
                />
              </div>
              <MosqueSkyline
                fill="#245A42"
                className="absolute inset-x-0 bottom-0 w-full opacity-90"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#10291E]/80 to-transparent" />

              <div className="relative flex h-full flex-col items-center justify-center gap-2.5 px-4 text-center text-ivory sm:gap-3">
                {/* play button with pulsing rings (decorative: there is no video yet) */}
                <span className="relative grid size-16 place-items-center sm:size-20">
                  <span
                    aria-hidden="true"
                    className="zd-vp-ring absolute inset-0 rounded-full border border-[#E8C766]"
                  />
                  <span
                    aria-hidden="true"
                    className="zd-vp-ring absolute inset-0 rounded-full border border-[#E8C766]"
                    style={{ animationDelay: "1.4s" }}
                  />
                  <span className="relative grid size-full place-items-center rounded-full bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[#10291E] shadow-[0_14px_34px_-8px_rgba(232,199,102,0.7)] ring-4 ring-white/10">
                    <Play
                      aria-hidden="true"
                      className="size-7 translate-x-0.5 sm:size-8 rtl:-translate-x-0.5 rtl:-scale-x-100"
                    />
                  </span>
                </span>
                <p className="font-display text-base font-semibold sm:text-xl">
                  {t("method.videoTitle")}
                </p>
                <p className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] text-ivory/80 backdrop-blur sm:text-xs">
                  {t("method.videoSoon")}
                </p>
              </div>
            </>
          )}

          {/* thin inner gold hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-[22px] border border-[#E8C766]/20"
          />
        </div>
      </div>

      {/* corner ornaments */}
      {[
        "-top-2 -start-2",
        "-top-2 -end-2",
        "bottom-3 -start-2",
        "bottom-3 -end-2",
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`absolute ${pos} grid size-6 place-items-center rounded-full bg-[#10291E] ring-1 ring-[#E8C766]/70`}
        >
          <Diamond className="size-2.5 text-[#E8C766]" />
        </span>
      ))}

      {/* floating chip */}
      <div className="zd-vp-float absolute bottom-0 start-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B38]/40 bg-gradient-to-br from-[#FFF9E6] to-[#F7EBC4] px-3.5 py-1.5 text-xs font-bold text-[#1B4332] shadow-xl shadow-black/30">
          <Sparkles aria-hidden="true" className="size-3.5 text-[#C59B38]" />
          {t("method.badge", { defaultValue: "How it works" })}
        </span>
      </div>
    </div>
  );
}
