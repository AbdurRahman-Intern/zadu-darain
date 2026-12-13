import { useTranslation } from "react-i18next";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { MosqueSkyline } from "@/components/illustrations/Decor";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** Closing call to action, used at the bottom of the homepage and some inner pages. */
export function CtaBand() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-gradient-to-b from-brand-900 via-[#3D1325] to-[#2A0C19] pb-36 pt-20 text-center text-ivory sm:pb-44 sm:pt-24"
    >
      {/* Subtle gold top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
      />

      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/10 blur-3xl"
      />

      {/* Mosque skyline silhouette */}
      <MosqueSkyline
        fill="#662742"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2A0C19] via-[#2A0C19]/40 to-transparent"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 backdrop-blur-sm">
          <Sparkles aria-hidden="true" className="size-3.5 text-gold-400" />
          <span>
            {t("cta.eyebrow", { defaultValue: "Begin Your Journey" })}
          </span>
        </div>

        <h2
          id="cta-title"
          className="mt-5 text-3xl font-bold tracking-tight text-ivory sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
        >
          {t("cta.title")}
        </h2>

        {/* Ornamental divider */}
        <div
          aria-hidden="true"
          className="my-5 flex items-center justify-center gap-3"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400/60" />
          <span className="size-2 rotate-45 bg-gold-400/80" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400/60" />
        </div>

        <p className="mx-auto max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          {t("cta.text")}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <ButtonLink
            to="/contact"
            variant="gold"
            size="lg"
            className="w-full justify-center shadow-lg shadow-gold-500/20 transition duration-200 hover:-translate-y-0.5 sm:w-auto"
          >
            <span>{t("cta.trial")}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180"
            />
          </ButtonLink>

          <ButtonAnchor
            href={buildWhatsAppUrl(t("inquiry.whatsappGreeting"))}
            target="_blank"
            rel="noopener noreferrer"
            variant="light"
            size="lg"
            className="w-full justify-center border border-white/15 bg-white/10 !text-ivory backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:bg-white/15 sm:w-auto"
          >
            <MessageCircle
              aria-hidden="true"
              className="size-5 text-gold-300"
            />
            <span>{t("common.chatWhatsApp")}</span>
          </ButtonAnchor>
        </div>
      </div>
    </section>
  );
}
