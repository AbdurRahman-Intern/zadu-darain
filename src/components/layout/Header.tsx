import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronDown, Menu, X, Check, Sparkles, ArrowRight } from 'lucide-react';
import { navItems } from "@/components/navigation/navItems";
import { cn } from "@/lib/cn";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

/**
 * The `code` values must match the language keys in your i18n resources.
 * Dari is "prs" here; change it to "fa" (or "fa-AF") if that is what your
 * i18n setup uses.
 */
const LANGS = [
  { code: "en", short: "EN", label: "English", rtl: false },
  { code: "ar", short: "AR", label: "العربية", rtl: true },
  { code: "ps", short: "PS", label: "پښتو", rtl: true },
  { code: "prs", short: "DR", label: "دری", rtl: true },
];

const baseLink =
  "relative rounded-full px-3.5 py-2 text-[13px] font-medium transition";

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    baseLink,
    isActive
      ? "bg-[#234C3A] text-white shadow-md shadow-[#234C3A]/20"
      : "text-[#2B4F3F] hover:bg-[#234C3A]/5 hover:text-[#234C3A]",
  );

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "block rounded-xl px-4 py-3 text-sm font-medium transition",
    isActive
      ? "bg-[#234C3A] text-white"
      : "bg-[#234C3A]/5 text-[#2B4F3F] hover:bg-[#234C3A]/10",
  );

export function Header() {
  const { t, i18n } = useTranslation();
  const whatsappUrl = buildWhatsAppUrl(t("inquiry.whatsappGreeting"));
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const currentCode = (i18n.resolvedLanguage || i18n.language || "en").split(
    "-",
  )[0];
  const current = LANGS.find((l) => l.code === currentCode) ?? LANGS[0];

  /* Keep <html dir> and <html lang> in sync with the chosen language */
  useEffect(() => {
    document.documentElement.dir = current.rtl ? "rtl" : "ltr";
    document.documentElement.lang = current.code;
  }, [current.code, current.rtl]);

  /* Close the mobile menu after navigating */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Glass gets stronger once the page is scrolled */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close dropdown on outside click; Escape closes everything */
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node))
        setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const changeLang = (code: string) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      <style>{`
        @keyframes zdSweep { 0% { transform: translateX(-120%) skewX(-20deg); } 60%,100% { transform: translateX(260%) skewX(-20deg); } }
        @keyframes zdPulseDot { 0%,100% { box-shadow: 0 0 0 0 rgba(52,211,153,.6); } 70% { box-shadow: 0 0 0 7px rgba(52,211,153,0); } }
        .zd-cta::after {
          content: ""; position: absolute; inset: 0; width: 40%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent);
          animation: zdSweep 4.5s ease-in-out infinite;
        }
        [dir="rtl"] .zd-cta::after { animation-direction: reverse; }
        .zd-dot { animation: zdPulseDot 2s infinite; }
        @media (prefers-reduced-motion: reduce) { .zd-cta::after, .zd-dot { animation: none; } }
      `}</style>

      {/* Announcement bar (collapses on scroll, hidden on small phones) */}
      <div
        className={cn(
          "hidden overflow-hidden bg-gradient-to-r from-[#FAF8F1] via-[#F5F0E4] to-[#F5F0E4] text-[#234C3A] border-b border-[#C59B38]/25 transition-all duration-300 sm:block",
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
        )}
      >
        <p className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-2 px-4 text-[12px] font-medium">
          <Sparkles className="h-3.5 w-3.5 text-[#8A5A16]" />
          <span>
            {t("header.announcement", {
              defaultValue: "New batches open now —",
            })}{" "}
            <span className="font-semibold text-[#8A5A16]">
              {t("header.announcementHighlight", {
                defaultValue: "your first trial class is free",
              })}
            </span>
          </span>
          <Link
            to="/contact"
            className="ms-1 hidden items-center gap-1 underline-offset-4 hover:underline md:inline-flex"
          >
            {t("header.reserve", { defaultValue: "Reserve a seat" })}
            <ArrowRight className="h-3 w-3 rtl:rotate-180" />
          </Link>
        </p>
      </div>

      <div
        className={cn(
          "mx-auto max-w-7xl px-3 transition-all duration-300 sm:px-6 lg:px-10",
          scrolled ? "pt-2" : "pt-4",
        )}
      >
        <nav
          aria-label={t("nav.main", { defaultValue: "Main" })}
          className={cn(
            "relative flex items-center justify-between gap-2 rounded-2xl border px-3 backdrop-blur-xl transition-all duration-300 sm:px-5",
            scrolled
              ? "border-white bg-white/85 py-2 shadow-[0_12px_40px_rgba(42,68,56,0.14)]"
              : "border-white/70 bg-white/60 py-3 shadow-[0_8px_30px_rgba(42,68,56,0.08)]",
          )}
        >
          {/* gold hairline along the top edge */}
          <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C59B38]/60 to-transparent" />

          {/* Logo */}
          <Link
            to="/"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          >
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#234C3A] to-[#2F5E48] shadow-md shadow-[#234C3A]/25 ring-1 ring-[#E8C766]/40 transition group-hover:scale-105 group-hover:rotate-[-4deg] sm:h-11 sm:w-11">
              <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
                <path
                  d="M4 9c4-1.6 8-1.2 12 1.4 4-2.6 8-3 12-1.4v15c-4-1.6-8-1.2-12 1.4-4-2.6-8-3-12-1.4V9Z"
                  stroke="#E8C766"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path d="M16 10.4V26" stroke="#E8C766" strokeWidth="1.6" />
                <path
                  d="M16 3l1.2 2.4 2.6.4-1.9 1.8.5 2.6L16 9l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4L16 3Z"
                  fill="#E8C766"
                />
              </svg>
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-serif text-[15px] font-bold tracking-[0.08em] text-[#1B3A2E] sm:text-[17px] rtl:tracking-normal">
                {t("brand.name", { defaultValue: "ZADUD DARAIN" })}
              </span>
              <span className="block truncate text-[8px] font-semibold uppercase tracking-[0.2em] text-[#C59B38] sm:text-[9px] sm:tracking-[0.22em] rtl:tracking-normal">
                {t("brand.tagline", { defaultValue: "Online Quran Academy" })}
              </span>
            </span>
          </Link>

          {/* Desktop links (real routes, so the active state works) */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={desktopLinkClass}
                >
                  {({ isActive }) => (
                    <>
                      {t(`nav.${item.key}`)}
                      {isActive && (
                        <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#E8C766]" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language dropdown: English, Arabic, Pashto, Dari */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label={t("common.language", { defaultValue: "Language" })}
                onClick={() => setLangOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-[#234C3A]/15 bg-white/80 px-3 py-2 text-xs font-semibold text-[#234C3A] transition hover:bg-white"
              >
                {current.short}
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    langOpen && "rotate-180",
                  )}
                />
              </button>
              {langOpen && (
                <ul
                  role="listbox"
                  className="absolute end-0 top-full z-10 mt-2 w-40 overflow-hidden rounded-xl border border-white bg-white/95 p-1 shadow-xl backdrop-blur-xl"
                >
                  {LANGS.map((l) => (
                    <li key={l.code}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={current.code === l.code}
                        onClick={() => changeLang(l.code)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-sm transition",
                          current.code === l.code
                            ? "bg-[#234C3A]/5 font-semibold text-[#234C3A]"
                            : "text-[#2B4F3F] hover:bg-[#234C3A]/5",
                        )}
                      >
                        <span>{l.label}</span>
                        {current.code === l.code && (
                          <Check className="h-4 w-4 text-[#234C3A]" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* CTA */}
            <Link
              to="/contact"
              className="zd-cta relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-[#2F4C3E] to-[#234C3A] px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-[#234C3A]/25 ring-1 ring-[#E8C766]/40 transition hover:-translate-y-0.5 hover:shadow-xl sm:inline-flex"
            >
              <span className="zd-dot h-2 w-2 rounded-full bg-emerald-400" />
              {t("common.bookTrial")}
            </Link>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-label={open ? t("common.closeMenu") : t("common.openMenu")}
              aria-expanded={open}
              aria-controls="zd-mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-[#234C3A] to-[#2F5E48] text-white shadow-md xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu: animated height */}
        <div
          id="zd-mobile-menu"
          aria-hidden={!open}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 xl:hidden",
            open
              ? "mt-3 grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div className="rounded-2xl border border-white bg-white/90 p-4 shadow-2xl backdrop-blur-xl">
              <ul className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      tabIndex={open ? 0 : -1}
                      className={mobileLinkClass}
                    >
                      {t(`nav.${item.key}`)}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <Link
                  to="/contact"
                  tabIndex={open ? 0 : -1}
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#2F4C3E] to-[#234C3A] px-5 py-3 text-sm font-semibold text-white ring-1 ring-[#E8C766]/40"
                >
                  {t("common.bookTrial")}
                </Link>
                {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#234C3A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1B3A2E]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  WhatsApp
                </a>
                )}
              </div>

              {/* Language picker, always reachable on phones */}
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#C59B38]/20 pt-3">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    tabIndex={open ? 0 : -1}
                    onClick={() => changeLang(l.code)}
                    className={cn(
                      "min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition",
                      current.code === l.code
                        ? "bg-[#234C3A] text-white"
                        : "border border-[#234C3A]/15 bg-white text-[#2B4F3F]",
                    )}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
