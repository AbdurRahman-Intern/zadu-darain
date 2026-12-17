import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { asset } from '@/lib/asset';

export interface HeroFeature {
  icon: LucideIcon;
  label: string;
}

interface FeatureHeroProps {
  id: string;
  eyebrow: string;
  /** Heading lines: `lead` in dark green, `accent` in gold italic. */
  lead: string;
  accent: string;
  subtitle: string;
  features?: HeroFeature[];
  cta: { label: string; to: string };
  /** Cut-out image on top of the mosque scene. */
  image?: string;
  imageAlt?: string;
}

/** Shared inner-page hero: mosque scene, cut-out photo, gold accent heading, curved edge. */
export function FeatureHero({ id, eyebrow, lead, accent, subtitle, features, cta, image = 'images/pricing/family.webp', imageAlt = '' }: FeatureHeroProps) {
  return (
    <section aria-labelledby={id} className="relative isolate overflow-hidden bg-gradient-to-b from-[#FAF8F1] via-[#F5F0E4] to-[#DCE8DB]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden w-[64%] lg:block">
        <img
          src={asset('images/masque-imagery-bg.png')}
          alt=""
          className="size-full object-cover [mask-image:linear-gradient(to_right,transparent,black_38%)] rtl:[mask-image:linear-gradient(to_left,transparent,black_38%)]"
        />
        <img src={asset(image)} alt={imageAlt} className="absolute bottom-6 end-[4%] w-[78%] max-w-[760px] drop-shadow-[0_30px_40px_rgba(35,76,58,0.25)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8 lg:pb-36 lg:pt-16">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B38]/60 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A5A16]">
            {eyebrow}
          </span>
          <h1 id={id} className="mt-5 font-display text-[2.15rem] font-bold leading-[1.1] text-[#234C3A] sm:text-5xl lg:text-[3.3rem]">
            {lead}
            <em className="block font-medium text-[#B8862E]">{accent}</em>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#2F5E48] sm:text-lg">{subtitle}</p>

          {features && (
            <ul className="mt-7 grid max-w-md grid-cols-3 gap-3">
              {features.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-xs font-semibold leading-tight text-[#234C3A] sm:text-sm">
                  <Icon aria-hidden="true" className="size-6 shrink-0 text-[#234C3A] sm:size-7" strokeWidth={1.5} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          )}

          {cta.to.startsWith('#') ? (
            <a href={cta.to} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-b from-[#E4BE6A] to-[#C59B38] px-7 py-3.5 text-sm font-semibold text-[#1B3A2E] shadow-lg ring-1 ring-white/40 transition hover:-translate-y-0.5">
            {cta.label}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
</a>
          ) : (
            <Link to={cta.to} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-b from-[#E4BE6A] to-[#C59B38] px-7 py-3.5 text-sm font-semibold text-[#1B3A2E] shadow-lg ring-1 ring-white/40 transition hover:-translate-y-0.5">
            {cta.label}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
</Link>
          )}
        </div>

        <div aria-hidden="true" className="relative -mx-4 mt-10 h-72 overflow-hidden sm:-mx-6 sm:h-96 lg:hidden">
          <img src={asset('images/masque-imagery-bg.png')} alt="" className="size-full object-cover" />
          <img src={asset(image)} alt="" className="absolute bottom-2 start-1/2 w-[88%] max-w-md -translate-x-1/2 rtl:translate-x-1/2" />
        </div>
      </div>

      <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-14 w-full text-[#FAF8F1] sm:h-20">
        <path fill="currentColor" d="M0 90V50C240 10 480 0 720 22s520 52 720 8v60z" />
        <path fill="none" stroke="#C59B38" strokeOpacity=".55" strokeWidth="1.5" d="M0 50C240 10 480 0 720 22s520 52 720 8" />
      </svg>
    </section>
  );
}

/** Gold label with a line on each side, centred above section titles. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#8A5A16]">
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-[#C59B38]" />
      {children}
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-[#C59B38]" />
    </p>
  );
}

/** Dark green call-to-action band with the sunrise mosque photo. */
export function GreenCta({ id, title, text, button, to }: { id: string; title: string; text: string; button: string; to: string }) {
  return (
    <section aria-labelledby={id} className="bg-ivory px-4 pb-14 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#1B3A2E] to-[#234C3A] ring-1 ring-[#C59B38]/60">
        <img src={asset('images/banners/sunrise.jpg')} alt="" loading="lazy" className="absolute inset-y-0 start-0 hidden h-full w-1/3 object-cover [mask-image:linear-gradient(to_right,black_55%,transparent)] md:block rtl:[mask-image:linear-gradient(to_left,black_55%,transparent)]" />
        <div className="relative grid items-center gap-6 px-6 py-10 text-center md:grid-cols-[1fr_auto] md:ps-[36%] md:pe-10 md:text-start">
          <div>
            <h2 id={id} className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mt-2 text-sm text-[#DCE8DB] sm:text-base">{text}</p>
          </div>
          <Link
            to={to}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#F0D27A] to-[#C59B38] px-7 py-3.5 text-sm font-semibold text-[#1B3A2E] shadow-lg transition hover:-translate-y-0.5"
          >
            {button}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
