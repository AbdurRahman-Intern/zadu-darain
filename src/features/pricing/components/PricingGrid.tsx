import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarClock,
  Check,
  Clock,
  GraduationCap,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

import { usePricingPlans } from "../hooks/usePricingPlans";
import { useLocalized } from "@/hooks/useLocalized";

/* ═══════════════════════════════════════════════════════════════════
 *  BUSINESS SETTINGS: everything you will want to edit lives up here
 * ═══════════════════════════════════════════════════════════════════ */

type PlanType = "individual" | "sibling" | "family";
type BillingId = "monthly" | "quarterly" | "semiannual" | "annual";

const BASE_HOURLY_RATE_USD = 8;
const WEEKS_PER_MONTH = 4;
const FAMILY_MEMBER_DISCOUNT = 12;
const MAX_TOTAL_DISCOUNT = 35;
const MAX_STUDENTS = 8;
const WHATSAPP_NUMBER = "93700000000";
const CONTACT_PATH = "/contact";
const PRICING_PATH = "/pricing";

const VALID_PLANS: PlanType[] = ["individual", "sibling", "family"];

const EXCHANGE_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.36,
  AUD: 1.52,
  AED: 3.67,
  SAR: 3.75,
  QAR: 3.64,
  KWD: 0.31,
  TRY: 32,
  INR: 83,
  AFN: 70,
  PKR: 278,
};

const FALLBACK_CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "AED", name: "UAE Dirham", symbol: "AED" },
  { code: "SAR", name: "Saudi Riyal", symbol: "SAR" },
];

const FALLBACK_SIBLING_TIERS = [
  { children: 2, percentage: 10 },
  { children: 3, percentage: 15 },
  { children: 4, percentage: 20 },
  { children: 5, percentage: 25 },
];

const BILLING_OPTIONS: {
  id: BillingId;
  label: string;
  months: number;
  discount: number;
  badge?: string;
}[] = [
  { id: "monthly", label: "Monthly", months: 1, discount: 0 },
  { id: "quarterly", label: "3 months", months: 3, discount: 5 },
  {
    id: "semiannual",
    label: "6 months",
    months: 6,
    discount: 10,
    badge: "Popular",
  },
  {
    id: "annual",
    label: "12 months",
    months: 12,
    discount: 15,
    badge: "Best value",
  },
];

const PLAN_OPTIONS = [
  {
    id: "individual" as const,
    title: "Individual Learning",
    description:
      "Personal attention and a schedule designed around one student.",
    icon: GraduationCap,
    label: "1 student",
    perk: "One-to-one focus",
  },
  {
    id: "sibling" as const,
    title: "Sibling Learning",
    description:
      "Children learn together and the family saves on every extra child.",
    icon: Users,
    label: "2–8 children",
    perk: "Up to {max}% off",
    popular: true,
  },
  {
    id: "family" as const,
    title: "Family Learning",
    description:
      "A flexible arrangement for children and adults in one family.",
    icon: Heart,
    label: "Family package",
    perk: "{pct}% off extra members",
  },
];

const PERKS = [
  { icon: Sparkles, text: "Free trial class" },
  { icon: ShieldCheck, text: "No registration fee" },
  { icon: CalendarClock, text: "Reschedule with notice" },
  { icon: Wallet, text: "Pay monthly or save more by paying ahead" },
];

const COPY = {
  eyebrow: "LEARNING FOR EVERY FAMILY",
  titleLine1: "Simple, honest pricing",
  titleLine2: "for every family.",
  subtitle:
    "Choose a plan, build your schedule and see your monthly fee instantly, in your own currency. The more you learn together, the more you save.",
  plansTitle: "1. Choose a plan",
  builderEyebrow: "PERSONALISE YOUR PLAN",
  builderTitle: "Build your learning schedule",
  builderText: "Every change updates your price on the right straight away.",
  stepStudents: "Number of students",
  stepStudentsSibling: "Children learning together",
  stepStudentsFamily: "Children and adults",
  stepWeekly: "Classes per week",
  stepDuration: "Lesson duration",
  stepBilling: "Billing plan",
  stepCurrency: "Currency",
  siblingLadderTitle: "Sibling savings",
  perMonth: "/ month",
  summaryTitle: "YOUR LEARNING PLAN",
  summaryText: "Your price updates as you change the options.",
  fromLabel: "From",
  youSave: "You save",
  billedMonthly: "Billed monthly",
  billedEvery: "Billed every {months} months: {total}",
  rowStudents: "Students",
  rowWeekly: "Classes per week",
  rowDuration: "Lesson duration",
  rowMonthlyClasses: "Classes per month",
  rowPerClass: "Average price per class",
  rowPerStudent: "Average per student",
  discountsTitle: "Your discounts",
  discountSibling: "Sibling discount ({pct}%) on extra children",
  discountFamily: "Family discount ({pct}%) on extra members",
  discountBilling: "{label} plan ({pct}% off)",
  noDiscounts:
    "Add a sibling or choose a longer billing plan to unlock discounts.",
  meterLabel: "Total savings",
  quoteButton: "Request this quote",
  trialButton: "Book a free trial",
  whatsappButton: "Send this plan on WhatsApp",
  finePrint:
    "Prices are estimates based on four weeks per month and current exchange rates. The academy confirms final tuition before you pay.",
  featuresTitle: "Included in every plan",
  loadError: "We couldn't load the pricing options.",
  retry: "Try again",
  stickyCta: "Request quote",
};

/* ═══════════════════════════════════════════════════════════════════
 *  Pricing engine
 * ═══════════════════════════════════════════════════════════════════ */

interface Tier {
  children: number;
  percentage: number;
}

function rateOf(code: string) {
  return EXCHANGE_RATES[code] ?? 1;
}

function toCurrency(usd: number, code: string, perClass = false) {
  const rate = rateOf(code);
  const raw = usd * rate;
  if (rate >= 50) return perClass ? Math.round(raw) : Math.round(raw / 10) * 10;
  return Math.round(raw * 100) / 100;
}

function fmt(value: number, code: string, symbol?: string) {
  const decimals = rateOf(code) >= 50 ? 0 : 2;
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: code,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
  } catch {
    return `${symbol ?? code} ${value.toLocaleString("en", { maximumFractionDigits: decimals })}`;
  }
}

function tierPercent(students: number, tiers: Tier[]) {
  const match = [...tiers]
    .sort((a, b) => b.children - a.children)
    .find((tier) => tier.children <= students);
  return match?.percentage ?? 0;
}

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}

interface CalcInput {
  plan: PlanType;
  students: number;
  weekly: number;
  duration: number;
  billing: BillingId;
  tiers: Tier[];
}

function calculate({
  plan,
  students,
  weekly,
  duration,
  billing,
  tiers,
}: CalcInput) {
  const option =
    BILLING_OPTIONS.find((b) => b.id === billing) ?? BILLING_OPTIONS[0];
  const count = plan === "individual" ? 1 : Math.max(2, students);

  const perClassUsd = (BASE_HOURLY_RATE_USD * duration) / 60;
  const perStudentUsd = perClassUsd * weekly * WEEKS_PER_MONTH;

  const memberPct =
    plan === "sibling"
      ? tierPercent(count, tiers)
      : plan === "family"
        ? FAMILY_MEMBER_DISCOUNT
        : 0;

  const listUsd = perStudentUsd * count;
  const afterMembersUsd =
    perStudentUsd + perStudentUsd * (count - 1) * (1 - memberPct / 100);

  let effectiveUsd = afterMembersUsd * (1 - option.discount / 100);
  const floorUsd = listUsd * (1 - MAX_TOTAL_DISCOUNT / 100);
  if (effectiveUsd < floorUsd) effectiveUsd = floorUsd;

  const savingsUsd = listUsd - effectiveUsd;
  const classesPerMonth = weekly * WEEKS_PER_MONTH * count;

  return {
    count,
    memberPct,
    billingPct: option.discount,
    months: option.months,
    billingLabel: option.label,
    listUsd,
    effectiveUsd,
    savingsUsd,
    savingsPct: listUsd > 0 ? (savingsUsd / listUsd) * 100 : 0,
    cycleUsd: effectiveUsd * option.months,
    classesPerMonth,
    perClassEffectiveUsd:
      classesPerMonth > 0 ? effectiveUsd / classesPerMonth : 0,
    perStudentEffectiveUsd: effectiveUsd / count,
  };
}

function parsePlan(value: string | null): PlanType | null {
  if (value && VALID_PLANS.includes(value as PlanType)) {
    return value as PlanType;
  }
  return null;
}

/* ═══════════════════════════════════════════════════════════════════
 *  Small building blocks
 * ═══════════════════════════════════════════════════════════════════ */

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

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition duration-700 ease-out motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function AnimatedAmount({
  value,
  code,
  symbol,
}: {
  value: number;
  code: string;
  symbol?: string;
}) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  useEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      fromRef.current = value;
      setDisplay(value);
      return;
    }
    const startValue = fromRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 450, 1);
      const v = startValue + (value - startValue) * (1 - Math.pow(1 - p, 3));
      fromRef.current = v;
      setDisplay(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className="tabular-nums">{fmt(display, code, symbol)}</span>;
}

function StepLabel({
  n,
  children,
  hint,
}: {
  n: number;
  children: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[11px] font-bold text-[#381022]">
          {n}
        </span>
        <span className="font-semibold text-[#3F1829]">{children}</span>
      </div>
      {hint && <span className="text-xs text-[#A63F6C]">{hint}</span>}
    </div>
  );
}

function Segment({
  selected,
  onClick,
  children,
  className = "",
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-all duration-200 ${
        selected
          ? "border-[#541A33] bg-gradient-to-b from-[#682341] to-[#541A33] text-white shadow-md shadow-[#541A33]/20 ring-1 ring-[#E8C766]/60"
          : "border-[#C59B38]/25 bg-white text-[#562138] hover:border-[#C59B38] hover:bg-[#FBE6EB]"
      } ${className}`}
    >
      {children}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════════
 *  Main component
 * ═══════════════════════════════════════════════════════════════════ */

interface PricingGridProps {
  /** Show the interactive schedule builder form below the plan cards. Defaults to true only on `/pricing`. */
  showBuilder?: boolean;
}

export function PricingGrid({ showBuilder }: PricingGridProps) {
  const {
    data: configuration,
    isLoading,
    isError,
    refetch,
  } = usePricingPlans();
  const { list } = useLocalized();

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const builderRef = useRef<HTMLDivElement>(null);
  const queryPlan = parsePlan(searchParams.get("plan"));

  const [plan, setPlan] = useState<PlanType>(queryPlan ?? "sibling");
  const [students, setStudents] = useState(() =>
    queryPlan === "individual" ? 1 : 2,
  );
  const [weeklyChoice, setWeeklyChoice] = useState(3);
  const [durationChoice, setDurationChoice] = useState(30);
  const [billing, setBilling] = useState<BillingId>("quarterly");
  const [currencyChoice, setCurrencyChoice] = useState("USD");

  const isOnPricingPage =
    location.pathname.replace(/\/+$/, "") === PRICING_PATH;
  const shouldShowBuilder = showBuilder ?? isOnPricingPage;

  const scrollToBuilder = () => {
    builderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* Sync selected plan when URL ?plan=... changes */
  useEffect(() => {
    if (!queryPlan) return;
    setPlan(queryPlan);
    setStudents((prev) =>
      queryPlan === "individual" ? 1 : prev < 2 ? 2 : prev,
    );
  }, [queryPlan]);

  /* Scroll into builder form after navigating to /pricing or when #pricing-builder is present */
  useEffect(() => {
    if (isLoading || !configuration || !shouldShowBuilder) return;
    const state = location.state as { scrollToForm?: boolean } | null;
    if (
      state?.scrollToForm ||
      queryPlan ||
      location.hash === "#pricing-builder"
    ) {
      const timer = setTimeout(() => scrollToBuilder(), 120);
      return () => clearTimeout(timer);
    }
  }, [
    isLoading,
    configuration,
    shouldShowBuilder,
    location.state,
    location.hash,
    queryPlan,
  ]);

  /* Values from the API, with safe fallbacks */
  const weeklyOptions = configuration?.weeklyFrequencies?.length
    ? configuration.weeklyFrequencies
    : [2, 3, 4, 5];
  const durationOptions = configuration?.classDurations?.length
    ? configuration.classDurations
    : [30, 45, 60];
  const currencies = configuration?.currencies?.length
    ? configuration.currencies
    : FALLBACK_CURRENCIES;
  const tiers: Tier[] = configuration?.siblingDiscounts?.length
    ? configuration.siblingDiscounts
    : FALLBACK_SIBLING_TIERS;
  const features = configuration ? list(configuration.features) : [];

  const weekly = weeklyOptions.includes(weeklyChoice)
    ? weeklyChoice
    : weeklyOptions[0];
  const duration = durationOptions.includes(durationChoice)
    ? durationChoice
    : durationOptions[0];
  const currency =
    currencies.find((c) => c.code === currencyChoice) ?? currencies[0];
  const code = currency.code;
  const symbol = currency.symbol;

  const maxTierPercent = Math.max(...tiers.map((t) => t.percentage), 0);

  const result = useMemo(
    () => calculate({ plan, students, weekly, duration, billing, tiers }),
    [plan, students, weekly, duration, billing, tiers],
  );

  const planPrices = useMemo(() => {
    const out = {} as Record<PlanType, number>;
    (["individual", "sibling", "family"] as PlanType[]).forEach((id) => {
      out[id] = calculate({
        plan: id,
        students: Math.max(2, students),
        weekly,
        duration,
        billing,
        tiers,
      }).effectiveUsd;
    });
    return out;
  }, [students, weekly, duration, billing, tiers]);

  const billingPrices = useMemo(
    () =>
      BILLING_OPTIONS.map((option) => ({
        option,
        usd: calculate({
          plan,
          students,
          weekly,
          duration,
          billing: option.id,
          tiers,
        }).effectiveUsd,
      })),
    [plan, students, weekly, duration, tiers],
  );

  const money = (usd: number, perClass = false) =>
    fmt(toCurrency(usd, code, perClass), code, symbol);
  const amount = (usd: number) => toCurrency(usd, code);

  const handleSelectPlan = (id: PlanType) => {
    if (!isOnPricingPage) {
      navigate(`${PRICING_PATH}?plan=${id}`, { state: { scrollToForm: true } });
      return;
    }

    setPlan(id);
    if (id === "individual") setStudents(1);
    else if (students < 2) setStudents(2);

    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("plan", id);
    setSearchParams(nextParams, { replace: true });

    scrollToBuilder();
  };

  const changeStudents = (delta: number) =>
    setStudents((current) =>
      Math.min(MAX_STUDENTS, Math.max(2, current + delta)),
    );

  const planTitle = PLAN_OPTIONS.find((p) => p.id === plan)?.title ?? "";

  const buildUrl = (intent: string) => {
    const query = new URLSearchParams({
      intent,
      plan,
      students: String(result.count),
      weeklyClasses: String(weekly),
      duration: String(duration),
      billing,
      currency: code,
      monthly: String(amount(result.effectiveUsd)),
    });
    return `${CONTACT_PATH}?${query.toString()}`;
  };

  const whatsappUrl = (() => {
    const lines = [
      "Assalamu alaikum, I would like to start learning. Here is my plan:",
      `• Plan: ${planTitle}`,
      `• Students: ${result.count}`,
      `• Classes per week: ${weekly} (${duration} minutes each)`,
      `• Billing: ${result.billingLabel}`,
      `• Estimated fee: ${money(result.effectiveUsd)} per month`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  })();

  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto mb-10 h-10 w-72 animate-pulse rounded-lg bg-[#F5D0D9]" />
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-3xl bg-[#F7D8E0]"
            />
          ))}
        </div>
      </section>
    );
  }

  if (isError || !configuration) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <p className="font-semibold text-[#3F1829]">{COPY.loadError}</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 rounded-full bg-[#541A33] px-6 py-3 text-sm font-semibold text-white ring-1 ring-[#E8C766]/60"
        >
          {COPY.retry}
        </button>
      </div>
    );
  }

  const memberDiscountLine =
    plan === "sibling" && result.memberPct > 0
      ? fill(COPY.discountSibling, { pct: result.memberPct })
      : plan === "family"
        ? fill(COPY.discountFamily, { pct: result.memberPct })
        : null;
  const billingDiscountLine =
    result.billingPct > 0
      ? fill(COPY.discountBilling, {
          label: result.billingLabel,
          pct: result.billingPct,
        })
      : null;

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#F7EFF1] px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -end-40 -top-40 h-96 w-96 rounded-full bg-[#EEBCD2]/60 blur-3xl" />
        <div className="absolute -bottom-40 -start-40 h-96 w-96 rounded-full bg-[#E8C766]/25 blur-3xl" />
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#C59B38]/50 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* ───────── Header ───────── */}
        <Reveal className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C59B38]/35 bg-white/80 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-[#8A6A1E] backdrop-blur">
            <Sparkles size={14} className="text-[#C59B38]" />
            {COPY.eyebrow}
          </div>
          <h2 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#3F1829] sm:text-5xl lg:text-6xl">
            {COPY.titleLine1}
            <span className="block bg-gradient-to-r from-[#B8892B] via-[#E8C766] to-[#B8892B] bg-clip-text font-medium italic text-transparent">
              {COPY.titleLine2}
            </span>
          </h2>
          <div
            aria-hidden="true"
            className="mt-5 flex items-center justify-center gap-3"
          >
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C59B38]" />
            <Diamond className="size-4 text-[#C59B38]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C59B38]" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#752D4C] sm:text-lg">
            {COPY.subtitle}
          </p>
        </Reveal>

        {/* ───────── Step 1: plan cards with live prices ───────── */}
        <Reveal>
          {shouldShowBuilder && (
            <p className="mb-4 text-center text-xs font-bold tracking-[0.18em] text-[#8A6A1E] sm:text-start">
              {COPY.plansTitle}
            </p>
          )}
          <div className="grid gap-5 md:grid-cols-3">
            {PLAN_OPTIONS.map((option) => {
              const Icon = option.icon;
              const selected = shouldShowBuilder && plan === option.id;
              const perk = fill(option.perk, {
                max: maxTierPercent,
                pct: FAMILY_MEMBER_DISCOUNT,
              });
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectPlan(option.id)}
                  aria-pressed={selected}
                  className={`group relative flex h-full flex-col rounded-[26px] p-px text-start transition duration-300 hover:-translate-y-1 ${
                    selected
                      ? "bg-gradient-to-br from-[#F6DD8E] via-[#C59B38] to-[#F6DD8E] shadow-[0_24px_50px_-20px_rgba(197,155,56,0.6)]"
                      : "bg-gradient-to-br from-[#E8C766]/50 via-[#C59B38]/10 to-[#E8C766]/40 hover:from-[#F6DD8E] hover:to-[#F6DD8E]"
                  }`}
                >
                  {option.popular && (
                    <span className="absolute -top-3 start-6 z-10 rounded-full bg-gradient-to-r from-[#C59B38] to-[#E8C766] px-3.5 py-1 text-[10px] font-bold tracking-wider text-[#381022] shadow-md">
                      MOST POPULAR
                    </span>
                  )}
                  <span className="flex h-full w-full flex-col rounded-[25px] bg-gradient-to-b from-white to-[#FEF3F5] p-5 sm:p-6">
                    <span className="mb-4 flex items-start justify-between">
                      <span
                        className={`grid size-12 place-items-center rounded-2xl transition ${
                          selected
                            ? "bg-gradient-to-br from-[#682341] to-[#541A33] text-[#E8C766]"
                            : "bg-[#F9E7EF] text-[#541A33]"
                        }`}
                      >
                        <Icon size={24} strokeWidth={1.7} />
                      </span>
                      <span className="rounded-full bg-[#FBE6EB] px-3 py-1 text-xs font-medium text-[#6B5A22] ring-1 ring-[#C59B38]/25">
                        {option.label}
                      </span>
                    </span>

                    <span className="font-display text-xl font-bold text-[#3F1829]">
                      {option.title}
                    </span>
                    <span className="mt-1.5 min-h-[3.25rem] text-sm leading-6 text-[#752D4C]">
                      {option.description}
                    </span>

                    <span className="mt-4 flex items-end justify-between border-t border-dashed border-[#C59B38]/30 pt-4">
                      <span>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#A63F6C]">
                          {COPY.fromLabel}
                        </span>
                        <span className="font-display text-2xl font-bold text-[#541A33]">
                          <AnimatedAmount
                            key={code}
                            value={amount(planPrices[option.id])}
                            code={code}
                            symbol={symbol}
                          />
                          <span className="ms-1 text-xs font-medium text-[#A63F6C]">
                            {COPY.perMonth}
                          </span>
                        </span>
                      </span>
                      <span className="rounded-full bg-[#541A33]/5 px-2.5 py-1 text-[11px] font-semibold text-[#541A33] ring-1 ring-[#541A33]/10">
                        {perk}
                      </span>
                    </span>

                    <span className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#541A33]">
                        {selected ? "Selected plan" : "Choose this plan"}
                      </span>
                      <span
                        className={`grid size-8 place-items-center rounded-full transition ${
                          selected
                            ? "bg-[#541A33] text-[#E8C766]"
                            : "bg-[#F7D8E0] text-[#8A6A1E] group-hover:bg-[#541A33] group-hover:text-[#E8C766]"
                        }`}
                      >
                        {selected ? (
                          <Check size={16} />
                        ) : (
                          <ArrowRight size={16} className="rtl:rotate-180" />
                        )}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ───────── Builder + live summary (shown on Pricing page) ───────── */}
        {shouldShowBuilder && (
          <div id="pricing-builder" ref={builderRef} className="scroll-mt-24">
            <Reveal className="mt-10 sm:mt-12">
              <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
                {/* Builder */}
                <div className="relative rounded-[2rem] border border-[#C59B38]/25 bg-white p-5 shadow-xl shadow-[#541A33]/5 sm:p-9">
                  <div className="mb-8">
                    <span className="text-[11px] font-bold tracking-[0.18em] text-[#8A6A1E]">
                      {COPY.builderEyebrow}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#3F1829] sm:text-3xl">
                      {COPY.builderTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#A63F6C]">
                      {COPY.builderText}
                    </p>
                  </div>

                  {/* 1. Students */}
                  {plan !== "individual" && (
                    <div className="mb-8">
                      <StepLabel
                        n={1}
                        hint={
                          plan === "sibling"
                            ? COPY.stepStudentsSibling
                            : COPY.stepStudentsFamily
                        }
                      >
                        {COPY.stepStudents}
                      </StepLabel>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          aria-label="Fewer students"
                          onClick={() => changeStudents(-1)}
                          disabled={students <= 2}
                          className="grid size-11 place-items-center rounded-xl border border-[#C59B38]/30 bg-white text-[#541A33] transition hover:bg-[#FBE6EB] disabled:opacity-40"
                        >
                          <Minus size={18} />
                        </button>
                        <div className="grid h-11 min-w-[5.5rem] flex-1 place-items-center rounded-xl bg-[#FBE6EB] font-display text-xl font-bold text-[#541A33] ring-1 ring-[#C59B38]/25 tabular-nums">
                          {students}
                        </div>
                        <button
                          type="button"
                          aria-label="More students"
                          onClick={() => changeStudents(1)}
                          disabled={students >= MAX_STUDENTS}
                          className="grid size-11 place-items-center rounded-xl border border-[#C59B38]/30 bg-white text-[#541A33] transition hover:bg-[#FBE6EB] disabled:opacity-40"
                        >
                          <Plus size={18} />
                        </button>
                      </div>

                      {plan === "sibling" && (
                        <div className="mt-4">
                          <p className="mb-2 text-xs font-semibold text-[#A63F6C]">
                            {COPY.siblingLadderTitle}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {[...tiers]
                              .sort((a, b) => a.children - b.children)
                              .map((tier, i, all) => {
                                const active =
                                  result.memberPct === tier.percentage &&
                                  students >= tier.children;
                                const isLast = i === all.length - 1;
                                return (
                                  <span
                                    key={tier.children}
                                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition ${
                                      active
                                        ? "bg-gradient-to-r from-[#F6DD8E] to-[#E8C766] text-[#381022] ring-[#C59B38]"
                                        : "bg-[#FBE6EB] text-[#6B5A22] ring-[#C59B38]/25"
                                    }`}
                                  >
                                    {tier.children}
                                    {isLast ? "+" : ""} children
                                    <span aria-hidden="true">→</span>
                                    {tier.percentage}% off
                                  </span>
                                );
                              })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 2. Weekly classes */}
                  <div className="mb-8">
                    <StepLabel n={plan === "individual" ? 1 : 2}>
                      {COPY.stepWeekly}
                    </StepLabel>
                    <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                      {weeklyOptions.map((number) => (
                        <Segment
                          key={number}
                          selected={weekly === number}
                          onClick={() => setWeeklyChoice(number)}
                        >
                          {number}
                        </Segment>
                      ))}
                    </div>
                  </div>

                  {/* 3. Duration */}
                  <div className="mb-8">
                    <StepLabel n={plan === "individual" ? 2 : 3}>
                      {COPY.stepDuration}
                    </StepLabel>
                    <div
                      className={`grid gap-2.5 sm:gap-3 ${durationOptions.length > 2 ? "grid-cols-3" : "grid-cols-2"}`}
                    >
                      {durationOptions.map((minutes) => (
                        <Segment
                          key={minutes}
                          selected={duration === minutes}
                          onClick={() => setDurationChoice(minutes)}
                        >
                          <span className="inline-flex items-center justify-center gap-1.5">
                            <Clock size={15} />
                            {minutes} min
                          </span>
                        </Segment>
                      ))}
                    </div>
                  </div>

                  {/* 4. Billing plan with live prices and discounts */}
                  <div className="mb-8">
                    <StepLabel n={plan === "individual" ? 3 : 4}>
                      {COPY.stepBilling}
                    </StepLabel>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                      {billingPrices.map(({ option, usd }) => {
                        const selected = billing === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setBilling(option.id)}
                            aria-pressed={selected}
                            className={`relative flex flex-col items-center rounded-xl border px-2 pb-3 pt-4 text-center transition-all duration-200 ${
                              selected
                                ? "border-[#541A33] bg-gradient-to-b from-[#682341] to-[#541A33] text-white shadow-md shadow-[#541A33]/20 ring-1 ring-[#E8C766]/60"
                                : "border-[#C59B38]/25 bg-white text-[#562138] hover:border-[#C59B38] hover:bg-[#FBE6EB]"
                            }`}
                          >
                            {option.badge && (
                              <span className="absolute -top-2.5 rounded-full bg-gradient-to-r from-[#C59B38] to-[#E8C766] px-2 py-0.5 text-[9px] font-bold tracking-wide text-[#381022]">
                                {option.badge}
                              </span>
                            )}
                            <span className="text-sm font-bold">
                              {option.label}
                            </span>
                            <span
                              className={`mt-1 text-[11px] font-semibold ${selected ? "text-[#F0D27A]" : "text-[#8A6A1E]"}`}
                            >
                              {option.discount > 0
                                ? `Save ${option.discount}%`
                                : "No commitment"}
                            </span>
                            <span
                              className={`mt-1.5 text-xs tabular-nums ${selected ? "text-white/80" : "text-[#A63F6C]"}`}
                            >
                              {money(usd)}
                              {COPY.perMonth.replace(" ", "")}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 5. Currency */}
                  <div>
                    <StepLabel n={plan === "individual" ? 4 : 5}>
                      {COPY.stepCurrency}
                    </StepLabel>
                    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                      {currencies.map((item) => {
                        const selected = item.code === code;
                        return (
                          <button
                            key={item.code}
                            type="button"
                            onClick={() => setCurrencyChoice(item.code)}
                            aria-pressed={selected}
                            title={item.name}
                            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                              selected
                                ? "border-[#C59B38] bg-gradient-to-r from-[#F6DD8E] to-[#E8C766] text-[#381022] shadow-sm"
                                : "border-[#C59B38]/25 bg-white text-[#562138] hover:border-[#C59B38] hover:bg-[#FBE6EB]"
                            }`}
                          >
                            {item.code}
                            <span className="ms-1.5 text-xs font-medium opacity-70">
                              {item.symbol}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mobile: price bar that follows you while you build */}
                  <div className="sticky bottom-3 z-30 mt-8 lg:hidden">
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#FDEBF1] via-[#FADCE7] to-[#F6CBDC] p-3 ps-5 shadow-2xl shadow-[#722546]/20 ring-1 ring-[#C59B38]/50">
                      <div className="leading-tight">
                        <p className="font-display text-xl font-bold text-[#8A5A16]">
                          <AnimatedAmount
                            key={code}
                            value={amount(result.effectiveUsd)}
                            code={code}
                            symbol={symbol}
                          />
                          <span className="ms-1 text-xs font-medium text-[#6B2545]">
                            {COPY.perMonth}
                          </span>
                        </p>
                        {result.savingsPct >= 1 && (
                          <p className="text-[11px] text-[#9B3662]">
                            {COPY.youSave} {Math.round(result.savingsPct)}%
                          </p>
                        )}
                      </div>
                      <a
                        href={buildUrl("pricing")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#F6DD8E] to-[#C59B38] px-4 py-2.5 text-xs font-bold text-[#381022]"
                      >
                        {COPY.stickyCta}
                        <ArrowRight size={14} className="rtl:rotate-180" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Live summary */}
                <aside className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FDEBF1] via-[#FADCE7] to-[#F6CBDC] p-6 text-[#3F1829] shadow-[0_40px_80px_-30px_rgba(114,37,70,0.35)] ring-1 ring-[#C59B38]/40 sm:p-9 lg:sticky lg:top-24">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full border border-[#541A33]/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-12 -top-12 size-48 rounded-full border border-[#541A33]/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -start-16 size-56 rounded-full bg-[#E8C766]/10 blur-3xl"
                  />

                  <div className="relative">
                    <div className="mb-4 flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#8A5A16]">
                      <BookOpen size={15} />
                      {COPY.summaryTitle}
                    </div>
                    <h3 className="font-display text-2xl font-bold sm:text-3xl">
                      {planTitle}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#6B2545]/75">
                      {COPY.summaryText}
                    </p>

                    <div className="my-6 rounded-2xl border border-[#E8C766]/30 bg-white/5 p-5 backdrop-blur">
                      <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
                        <span className="font-display text-4xl font-bold text-[#8A5A16] sm:text-5xl">
                          <AnimatedAmount
                            key={code}
                            value={amount(result.effectiveUsd)}
                            code={code}
                            symbol={symbol}
                          />
                        </span>
                        <span className="pb-1.5 text-sm text-[#6B2545]/70">
                          {COPY.perMonth}
                        </span>
                      </div>

                      {result.savingsUsd > 0.005 && (
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span className="text-sm text-[#6B2545]/60 line-through tabular-nums">
                            {money(result.listUsd)}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F6DD8E] to-[#E8C766] px-2.5 py-1 text-xs font-bold text-[#381022]">
                            <Sparkles size={12} />
                            {COPY.youSave} {money(result.savingsUsd)} (
                            {Math.round(result.savingsPct)}%)
                          </span>
                        </div>
                      )}

                      <p className="mt-3 text-xs text-[#6B2545]/70">
                        {result.months > 1
                          ? fill(COPY.billedEvery, {
                              months: result.months,
                              total: money(result.cycleUsd),
                            })
                          : COPY.billedMonthly}
                      </p>
                    </div>

                    <dl className="space-y-3 border-y border-[#541A33]/15 py-5 text-sm">
                      {[
                        [COPY.rowStudents, String(result.count)],
                        [COPY.rowWeekly, `${weekly} per student`],
                        [COPY.rowDuration, `${duration} minutes`],
                        [
                          COPY.rowMonthlyClasses,
                          String(result.classesPerMonth),
                        ],
                        [
                          COPY.rowPerClass,
                          money(result.perClassEffectiveUsd, true),
                        ],
                        ...(result.count > 1
                          ? [
                              [
                                COPY.rowPerStudent,
                                money(result.perStudentEffectiveUsd),
                              ],
                            ]
                          : []),
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between gap-4"
                        >
                          <dt className="text-[#6B2545]/70">{label}</dt>
                          <dd className="font-semibold tabular-nums">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-5">
                      <p className="mb-2.5 text-[11px] font-bold tracking-wider text-[#8A5A16]">
                        {COPY.discountsTitle.toUpperCase()}
                      </p>
                      {memberDiscountLine || billingDiscountLine ? (
                        <ul className="space-y-2 text-sm">
                          {[memberDiscountLine, billingDiscountLine]
                            .filter(Boolean)
                            .map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2 text-[#6B2545]"
                              >
                                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#E8C766] text-[#381022]">
                                  <Check size={12} strokeWidth={3} />
                                </span>
                                {line}
                              </li>
                            ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-[#6B2545]/70">
                          {COPY.noDiscounts}
                        </p>
                      )}

                      <div className="mt-4">
                        <div className="mb-1.5 flex items-center justify-between text-xs text-[#6B2545]/70">
                          <span>{COPY.meterLabel}</span>
                          <span className="font-semibold tabular-nums text-[#8A5A16]">
                            {Math.round(result.savingsPct)}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#541A33]/5">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#C59B38] to-[#F6DD8E] transition-all duration-500"
                            style={{
                              width: `${Math.min(100, (result.savingsPct / MAX_TOTAL_DISCOUNT) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 space-y-3">
                      <a
                        href={buildUrl("pricing")}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#F6DD8E] to-[#C59B38] px-5 py-4 text-sm font-bold text-[#381022] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_16px_36px_-12px_rgba(232,199,102,0.6)] transition hover:-translate-y-0.5"
                      >
                        {COPY.quoteButton}
                        <ArrowRight size={17} className="rtl:rotate-180" />
                      </a>

                      {configuration.trialAvailable && (
                        <a
                          href={buildUrl("free-trial")}
                          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#541A33]/15 px-5 py-3.5 text-sm font-semibold text-[#3F1829] transition hover:bg-[#541A33]/5"
                        >
                          <BadgeCheck size={17} className="text-[#8A5A16]" />
                          {COPY.trialButton}
                        </a>
                      )}

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-3.5 text-sm font-semibold text-[#3F1829] transition hover:bg-[#25D366]/20"
                      >
                        <MessageCircle size={17} className="text-[#25D366]" />
                        {COPY.whatsappButton}
                      </a>
                    </div>
                  </div>
                </aside>
              </div>
            </Reveal>
          </div>
        )}

        {/* ───────── Perks and included features ───────── */}
        <Reveal className="mt-14 sm:mt-16">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 rounded-2xl border border-[#C59B38]/25 bg-white/80 p-4 shadow-sm backdrop-blur"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[#381022]">
                  <Icon size={19} />
                </span>
                <span className="text-sm font-semibold text-[#3F1829]">
                  {text}
                </span>
              </div>
            ))}
          </div>

          {features.length > 0 && (
            <div className="mt-12 text-center">
              <h3 className="font-display text-2xl font-bold text-[#3F1829]">
                {COPY.featuresTitle}
              </h3>
              <div className="mt-7 grid gap-3 text-start sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature, index) => (
                  <div
                    key={`${feature}-${index}`}
                    className="flex items-center gap-3 rounded-2xl border border-[#C59B38]/20 bg-white p-4"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F9E7EF] text-[#541A33]">
                      <Check size={17} />
                    </span>
                    <span className="text-sm font-medium text-[#562138]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-[#A63F6C]">
            {COPY.finePrint}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
