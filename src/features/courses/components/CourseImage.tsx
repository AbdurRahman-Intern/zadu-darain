import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import { CourseIllustration } from "@/components/illustrations/CourseIllustration";
import { cn } from "@/lib/cn";
import type { CourseIconKey } from "@/types";

/**
 * One photo per course, keyed by the course's iconKey.
 * Put the files in  public/images/courses/  (800x600 or 4:3, WebP or JPG, ideally under 120 KB).
 * Change the extensions here if you use .webp or .png.
 */
export const COURSE_IMAGES: Record<CourseIconKey, string> = {
  "quran-reading": asset("images/courses/quran-reading.jpg"),
  "noorani-qaida": asset("images/courses/noorani-qaida.jpg"),
  tajweed: asset("images/courses/tajweed.jpg"),

  hifz: asset("images/courses/hifz.jpg"),
  aqeedah: asset("images/courses/aqeedah.jpg"),
  "islamic-studies": asset("images/courses/islamic-studies.jpg"),
  akhlaq: asset("images/courses/akhlaq.jpg"),
  "arabic-sarf": asset("images/courses/arabic-sarf.jpg"),
  tafseer: asset("images/courses/tafseer.jpg"),
};

interface CourseImageProps {
  iconKey: CourseIconKey;
  /** Optional per-course override, e.g. an image URL that comes from your API. */
  src?: string;
  className?: string;
}

/**
 * Course photo with a soft loading placeholder. If the file is missing or fails to load,
 * it falls back to the original SVG illustration, so a card never shows a broken image.
 */
export function CourseImage({ iconKey, src, className }: CourseImageProps) {
  const url = src ?? COURSE_IMAGES[iconKey];
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  useEffect(() => {
    setStatus("loading");
    // The image may already be cached and finished before React attached onLoad.
    const el = imgRef.current;
    if (el?.complete && el.naturalWidth > 0) setStatus("loaded");
  }, [url]);

  if (status === "error") {
    return (
      <CourseIllustration
        iconKey={iconKey}
        className={cn("h-full w-full", className)}
      />
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {status === "loading" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#F5F0E4] to-[#DCE8DB]"
        />
      )}
      <img
        ref={imgRef}
        src={url}
        // Decorative: the course title next to it is the accessible name.
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-700",
          status === "loaded" ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
