import { useTranslation } from "react-i18next";
import { Section, SectionHeading } from "@/components/ui/Section";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

/* Decorative photography; the section heading carries the meaning. */
const TILES = [
  { img: "sunrise", cls: "col-span-2 row-span-2 aspect-[4/3] lg:aspect-auto" },
  { img: "garden", cls: "aspect-square" },
  { img: "lesson", cls: "aspect-square" },
  { img: "hands", cls: "aspect-square" },
  { img: "arcade", cls: "aspect-square" },
] as const;

/** Editorial photo mosaic that gives the homepage a calm, premium rhythm. */
export function Gallery() {
  const { t } = useTranslation();
  return (
    <Section spacious tone="ivory" labelledBy="gallery-title">
      <SectionHeading
        id="gallery-title"
        eyebrow={t("gallery.eyebrow")}
        title={t("gallery.title")}
        subtitle={t("gallery.subtitle")}
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
        {TILES.map(({ img, cls }) => (
          <figure
            key={img}
            className={cn(
              "group relative overflow-hidden rounded-[1.75rem] bg-[#F9D6E3] p-1.5 shadow-[0_24px_50px_-26px_rgba(114,37,70,0.45)] ring-1 ring-[#C59B38]/40",
              cls,
            )}
          >
            <img
              src={asset(`images/banners/${img}.jpg`)}
              alt=""
              loading="lazy"
              decoding="async"
              className="size-full rounded-[1.35rem] object-cover transition duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[1.2rem] border border-white/50"
            />
          </figure>
        ))}
      </div>
    </Section>
  );
}
