import { asset } from "@/lib/asset";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Play } from "lucide-react";
import { MosqueSkyline } from "@/components/illustrations/Decor";
import { env } from "@/services/config/env";

/** Returns a privacy-friendly YouTube embed URL for watch / short / embed links, or null for any other URL. */
function toYouTubeEmbed(url: string | null): string | null {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0&playsinline=1` : null;
}

/** Poster photo shown behind the play button. Put your image here (landscape, e.g. 1280x900). */
const POSTER_IMAGE = asset("images/method-video-poster.jpg");

/** Shown until the poster photo exists: a teacher and a child at a laptop. */
function PosterFallback() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-br from-[#FAF8F1] via-[#F5F0E4] to-[#C5E0D3]"
    >
      <MosqueSkyline
        fill="#B7D8C9"
        className="absolute inset-x-0 bottom-0 w-full opacity-80"
      />
      <svg
        viewBox="0 0 160 90"
        className="absolute inset-x-0 bottom-0 h-[78%] w-full"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* teacher */}
        <path d="M28 90c0-22 9-34 24-34s24 12 24 34z" fill="#315B48" />
        <path
          d="M38 42c0-14 6-22 14-22s14 8 14 22c0 6-3 11-5 14H43c-2-3-5-8-5-14z"
          fill="#315B48"
        />
        <circle cx="52" cy="42" r="8.5" fill="#CCE6DA" />
        {/* child */}
        <path d="M100 90c0-16 7-24 18-24s18 8 18 24z" fill="#8AB9A3" />
        <circle cx="118" cy="52" r="9" fill="#CCE6DA" />
        <path d="M109 50a9 9 0 0 1 18 0c-4-3-14-3-18 0z" fill="#4A3728" />
        {/* laptop */}
        <rect
          x="72"
          y="62"
          width="26"
          height="17"
          rx="2"
          fill="#FFFFFF"
          stroke="#C59B38"
        />
        <path d="M68 80h34l-2 3H70z" fill="#C59B38" />
      </svg>
    </div>
  );
}

/**
 * Intro video: a photo with a calm green play button.
 * On large screens it stretches to the full height of the steps next to it;
 * on phones it is a normal 16:9 panel.
 * Set VITE_INTRO_VIDEO_URL to an .mp4 and the button starts the video in place;
 * until then the button is decorative and a "coming soon" note says so.
 */
export function VideoPanel() {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const hasVideo = Boolean(env.introVideoUrl);
  // A YouTube link must be shown in an iframe: a <video> element cannot play it and shows a black box.
  const youtubeEmbed = toYouTubeEmbed(env.introVideoUrl);

  return (
    <div className="relative h-full">
      <style>{`
        @keyframes zdVpPulse { 0% { transform: scale(1); opacity: .5; } 100% { transform: scale(1.9); opacity: 0; } }
        .zd-vp-ring { animation: zdVpPulse 2.6s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .zd-vp-ring { animation: none; } }
      `}</style>

      {/* soft glow behind the frame */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -inset-y-3 rounded-[36px] bg-gradient-to-tr from-[#E8C766]/30 via-transparent to-[#A9CDB8]/30 blur-3xl"
      />

      {/* thin gold frame */}
      <div className="relative h-full rounded-[28px] bg-gradient-to-br from-[#F6DD8E] via-[#C59B38]/40 to-[#F6DD8E]/70 p-[2px] shadow-[0_30px_60px_-28px_rgba(42,68,56,0.45)]">
        <div className="relative isolate aspect-video w-full overflow-hidden rounded-[26px] bg-[#DCE8DB] lg:aspect-auto lg:h-full lg:min-h-[22rem]">
          {hasVideo && playing && youtubeEmbed ? (
            <iframe
              className="absolute inset-0 size-full border-0"
              src={youtubeEmbed}
              title={t("method.videoTitle")}
              loading="lazy"
              allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : hasVideo && playing ? (
            <video
              className="absolute inset-0 size-full bg-[#163026] object-cover"
              controls
              autoPlay
              playsInline
              aria-label={t("method.videoTitle")}
            >
              <source src={env.introVideoUrl ?? undefined} type="video/mp4" />
              {t("method.videoFallback")}
            </video>
          ) : (
            <>
              {posterFailed ? (
                <PosterFallback />
              ) : (
                <img
                  src={POSTER_IMAGE}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={() => setPosterFailed(true)}
                  className="absolute inset-0 size-full object-cover"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#163026]/35 via-transparent to-transparent"
              />

              {/* Play button */}
              <button
                type="button"
                onClick={() => hasVideo && setPlaying(true)}
                disabled={!hasVideo}
                aria-label={t("method.videoTitle")}
                className="group/play absolute inset-0 grid place-items-center focus-visible:outline-none disabled:cursor-default"
              >
                <span className="relative grid size-16 place-items-center sm:size-20">
                  <span
                    aria-hidden="true"
                    className="zd-vp-ring absolute inset-0 rounded-full border-2 border-white/80"
                  />
                  <span
                    aria-hidden="true"
                    className="zd-vp-ring absolute inset-0 rounded-full border-2 border-white/80"
                    style={{ animationDelay: "1.3s" }}
                  />
                  <span className="relative grid size-full place-items-center rounded-full bg-[#1E4333]/90 text-white shadow-[0_16px_34px_-8px_rgba(27,45,37,0.7)] ring-4 ring-white/70 backdrop-blur transition duration-300 group-hover/play:scale-110 group-focus-visible/play:ring-[#E8C766]">
                    <Play
                      aria-hidden="true"
                      fill="currentColor"
                      className="size-6 translate-x-0.5 sm:size-7 rtl:-translate-x-0.5 rtl:-scale-x-100"
                    />
                  </span>
                </span>
              </button>

              {!hasVideo && (
                <p className="absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full border border-white/40 bg-[#163026]/60 px-3 py-1 text-[11px] text-white backdrop-blur sm:text-xs">
                  {t("method.videoSoon")}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
