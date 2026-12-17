import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "ivory" | "cream" | "white" | "dark";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory",
  cream: "bg-cream",
  white: "bg-white",
  dark: "bg-gradient-to-b from-[#DCE8DB] to-[#DCE8DB] text-ink",
};

/* Faint Islamic geometric texture, one version for light bands and one for the dark band */
const makePattern = (stroke: string, opacity: number) =>
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'>
      <g fill='none' stroke='${stroke}' stroke-opacity='${opacity}' stroke-width='1'>
        <path d='M32 4 L40 24 L60 32 L40 40 L32 60 L24 40 L4 32 L24 24 Z'/>
        <circle cx='32' cy='32' r='6'/>
      </g>
    </svg>`,
  );
const PATTERN_LIGHT = makePattern("#234C3A", 0.06);
const PATTERN_DARK = makePattern("#E8C766", 0.1);

interface SectionProps {
  tone?: Tone;
  id?: string;
  className?: string;
  /** Accessible name for the landmark, usually the id of the section heading. */
  labelledBy?: string;
  /** Generous vertical spacing, used on the homepage. */
  spacious?: boolean;
  children: ReactNode;
}

/** Page band with consistent vertical rhythm, soft ornament and a centred content column. */
export function Section({
  tone = "ivory",
  id,
  className,
  labelledBy,
  spacious,
  children,
}: SectionProps) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative overflow-hidden",
        spacious ? "py-14 sm:py-20 lg:py-28" : "py-4 sm:py-6 lg:py-8",
        tones[tone],
        className,
      )}
    >
      {/* Decorative layer: pattern + glows. Purely visual, so hidden from assistive tech. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,${dark ? PATTERN_DARK : PATTERN_LIGHT}")`,
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)",
          }}
        />
        <div
          className={cn(
            "absolute -top-24 -start-24 h-72 w-72 rounded-full blur-3xl",
            dark ? "bg-[#E8C766]/25" : "bg-[#E8C766]/25",
          )}
        />
        <div
          className={cn(
            "absolute -bottom-24 -end-24 h-72 w-72 rounded-full blur-3xl",
            dark ? "bg-[#2F5E48]/10" : "bg-[#2F5E48]/10",
          )}
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  tone?: "light" | "dark";
  /** Use 1 only for the page's main heading. */
  as?: "h1" | "h2";
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const center = align === "center";
  return (
    <div
      className={cn(
        "mb-10 max-w-2xl sm:mb-14",
        center ? "mx-auto text-center" : "text-start",
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur sm:text-xs rtl:tracking-normal",
            dark
              ? "border-[#C59B38]/40 bg-white/70 text-[#8A5A16]"
              : "border-[#C59B38]/30 bg-white/70 text-[#8A6A1E]",
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#C59B38]" aria-hidden="true" />
          {eyebrow}
        </p>
      )}

      <Tag
        id={id}
        className={cn(
          "text-balance text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[44px]",
          dark ? "text-[#1B3A2E]" : "text-[#1B3A2E]",
        )}
      >
        {title}
      </Tag>

      {/* Ornamental divider */}
      <div
        aria-hidden="true"
        className={cn(
          "mt-5 flex items-center gap-3",
          center ? "justify-center" : "justify-start",
        )}
      >
        {center && (
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C59B38] sm:w-16" />
        )}
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4 text-[#C59B38]"
          fill="currentColor"
        >
          <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2L10 0z" />
        </svg>
        <span
          className={cn(
            "h-px bg-gradient-to-l from-transparent to-[#C59B38]",
            center
              ? "w-12 sm:w-16"
              : "w-20 sm:w-28 bg-gradient-to-r from-[#C59B38] to-transparent",
          )}
        />
      </div>

      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            dark ? "text-ink-soft" : "text-ink-soft",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
