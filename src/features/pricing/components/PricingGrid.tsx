// // import { useTranslation } from "react-i18next";
// // import { Check, Sparkles, User, Users } from "lucide-react";
// // import { ButtonLink } from "@/components/ui/Button";
// // import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
// // import { useLocalized } from "@/hooks/useLocalized";
// // import { cn } from "@/lib/cn";
// // import type { PricingPlan, PricingPlanKind } from "@/types";
// // import { usePricingPlans } from "../hooks/usePricingPlans";

// // const planIcons: Record<PricingPlanKind, typeof User> = {
// //   individual: User,
// //   family: Users,
// //   custom: Sparkles,
// // };
// // const ctaKeys: Record<PricingPlanKind, string> = {
// //   individual: "pricing.getStarted",
// //   family: "pricing.choosePlan",
// //   custom: "pricing.contactUs",
// // };

// // function PriceLine({ plan }: { plan: PricingPlan }) {
// //   const { t } = useTranslation();
// //   if (!plan.price)
// //     return (
// //       <p className="text-sm font-medium text-gold-700">
// //         {t("pricing.contactForPricing")}
// //       </p>
// //     );
// //   const key =
// //     plan.price.period === "month" ? "pricing.perMonth" : "pricing.perClass";
// //   return (
// //     <p className="text-lg font-semibold text-brand-900">
// //       {t(key, { amount: plan.price.amount, currency: plan.price.currency })}
// //     </p>
// //   );
// // }

// // function PricingCard({ plan }: { plan: PricingPlan }) {
// //   const { t } = useTranslation();
// //   const { text, list } = useLocalized();
// //   const Icon = planIcons[plan.kind];
// //   return (
// //     <div
// //       className={cn(
// //         "relative flex h-full flex-col rounded-3xl border bg-white p-7 text-center shadow-card",
// //         plan.highlighted
// //           ? "border-gold-500 shadow-lift lg:-my-4 lg:py-11"
// //           : "border-brand-900/10",
// //       )}
// //     >
// //       {plan.highlighted && (
// //         <span className="absolute inset-x-0 top-0 mx-auto w-fit -translate-y-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold text-brand-900">
// //           {t("pricing.mostPopular")}
// //         </span>
// //       )}
// //       <span className="mx-auto mb-3 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-sage text-brand-900">
// //         <Icon aria-hidden="true" className="size-6" />
// //       </span>
// //       <h3 className="text-2xl">{text(plan.name)}</h3>
// //       <p className="mt-1 text-sm text-ink-soft">{text(plan.tagline)}</p>
// //       <div className="my-4">
// //         <PriceLine plan={plan} />
// //       </div>
// //       <ul className="mx-auto mb-7 space-y-2.5 text-start text-sm">
// //         {list(plan.features).map((feature) => (
// //           <li key={feature} className="flex items-start gap-2.5">
// //             <Check
// //               aria-hidden="true"
// //               className="mt-0.5 size-4 shrink-0 text-brand-500"
// //             />
// //             <span>{feature}</span>
// //           </li>
// //         ))}
// //       </ul>
// //       <ButtonLink
// //         to={`/contact?plan=${plan.kind}`}
// //         variant={plan.highlighted ? "primary" : "outline"}
// //         className="mt-auto w-full"
// //       >
// //         {t(ctaKeys[plan.kind])}
// //       </ButtonLink>
// //     </div>
// //   );
// // }

// // export function PricingGrid() {
// //   const { t } = useTranslation();
// // const query = usePricingPlans();
// //   const plans = query.data ?? [];
// //   return (
// //     <QueryState
// //       isLoading={query.isLoading}
// //       isError={query.isError}
// //       isEmpty={plans.length === 0}
// //       onRetry={() => void query.refetch()}
// //       loadingFallback={<CardSkeletons count={3} className="grid gap-6 lg:grid-cols-3" />}
// //     >
// //       <ul className="mx-auto grid max-w-5xl gap-8 pt-4 lg:grid-cols-3 lg:items-center">
// //         {plans.map((plan) => (
// //           <li key={plan.id} className="h-full">
// //             <PricingCard plan={plan} />
// //           </li>
// //         ))}
// //       </ul>
// //       <p className="mt-8 text-center text-sm text-ink-soft">{t('pricing.note')}</p>
// //     </QueryState>
// //   );
// // }

// import { useMemo, useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   ArrowRight,
//   CalendarDays,
//   Check,
//   Clock3,
//   Gift,
//   GraduationCap,
//   MessageCircle,
//   Sparkles,
// } from "lucide-react";

// import { ButtonLink } from "@/components/ui/Button";
// import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
// import { useLocalized } from "@/hooks/useLocalized";
// import { cn } from "@/lib/cn";
// import { usePricingConfiguration } from "../hooks/usePricingPlans";

// const DEFAULT_WEEKLY_CLASSES = 3;
// const DEFAULT_DURATION = 30;
// const WEEKS_PER_ESTIMATED_MONTH = 4;

// function getContactUrl(params: {
//   weeklyClasses: number;
//   duration: number;
//   intent: "pricing" | "free-trial";
// }) {
//   const search = new URLSearchParams({
//     intent: params.intent,
//     weeklyClasses: String(params.weeklyClasses),
//     duration: String(params.duration),
//   });

//   return `/contact?${search.toString()}`;
// }

// function ScheduleOption({
//   value,
//   selected,
//   label,
//   description,
//   onClick,
// }: {
//   value: number;
//   selected: boolean;
//   label: string;
//   description: string;
//   onClick: () => void;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       aria-pressed={selected}
//       className={cn(
//         "flex min-h-24 flex-col items-center justify-center rounded-2xl border p-4 text-center transition",
//         "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
//         selected
//           ? "border-brand-700 bg-sage text-brand-900 shadow-sm"
//           : "border-brand-900/10 bg-white hover:border-brand-500/50 hover:bg-sage/30",
//       )}
//     >
//       <span className="text-2xl font-bold">{value}</span>
//       <span className="mt-1 text-sm font-medium">{label}</span>
//       <span className="mt-0.5 text-xs text-ink-soft">{description}</span>
//     </button>
//   );
// }

// function PricingBuilder() {
//   const { t } = useTranslation();
//   const { list } = useLocalized();

//   const query = usePricingConfiguration();
//   const configuration = query.data;

//   const [weeklyClasses, setWeeklyClasses] = useState(DEFAULT_WEEKLY_CLASSES);
//   const [duration, setDuration] = useState(DEFAULT_DURATION);

//   const monthlyClasses = useMemo(
//     () => weeklyClasses * WEEKS_PER_ESTIMATED_MONTH,
//     [weeklyClasses],
//   );

//   const pricingUrl = getContactUrl({
//     weeklyClasses,
//     duration,
//     intent: "pricing",
//   });

//   const trialUrl = getContactUrl({
//     weeklyClasses,
//     duration,
//     intent: "free-trial",
//   });

//   const features = configuration ? list(configuration.features) : [];

//   return (
//     <QueryState
//       isLoading={query.isLoading}
//       isError={query.isError}
//       isEmpty={!configuration}
//       onRetry={() => void query.refetch()}
//       loadingFallback={
//         <CardSkeletons count={1} className="mx-auto max-w-4xl" />
//       }
//     >
//       {configuration && (
//         <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
//           {/* Schedule builder */}
//           <div className="rounded-3xl border border-brand-900/10 bg-white p-6 shadow-card sm:p-8">
//             <div className="mb-8">
//               <span className="inline-flex items-center gap-2 rounded-full bg-sage px-3 py-1 text-xs font-semibold text-brand-900">
//                 <Sparkles aria-hidden="true" className="size-3.5" />
//                 {t("pricing.flexibleLearning")}
//               </span>

//               <h3 className="mt-4 text-2xl font-bold text-brand-900 sm:text-3xl">
//                 {t("pricing.builderTitle")}
//               </h3>

//               <p className="mt-2 text-sm leading-7 text-ink-soft">
//                 {t("pricing.builderDescription")}
//               </p>
//             </div>

//             {/* Weekly frequency */}
//             <fieldset>
//               <legend className="mb-4 flex items-center gap-2 font-semibold text-brand-900">
//                 <CalendarDays
//                   aria-hidden="true"
//                   className="size-5 text-gold-600"
//                 />
//                 {t("pricing.weeklyFrequency")}
//               </legend>

//               <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//                 {configuration.weeklyFrequencies.map((frequency) => (
//                   <ScheduleOption
//                     key={frequency}
//                     value={frequency}
//                     selected={weeklyClasses === frequency}
//                     label={t("pricing.classesPerWeek")}
//                     description={t("pricing.weeklySchedule")}
//                     onClick={() => setWeeklyClasses(frequency)}
//                   />
//                 ))}
//               </div>
//             </fieldset>

//             {/* Class duration */}
//             <fieldset className="mt-8">
//               <legend className="mb-4 flex items-center gap-2 font-semibold text-brand-900">
//                 <Clock3 aria-hidden="true" className="size-5 text-gold-600" />
//                 {t("pricing.classDuration")}
//               </legend>

//               <div className="grid grid-cols-2 gap-3">
//                 {configuration.classDurations.map((minutes) => (
//                   <ScheduleOption
//                     key={minutes}
//                     value={minutes}
//                     selected={duration === minutes}
//                     label={t("pricing.minutes")}
//                     description={t("pricing.perClass")}
//                     onClick={() => setDuration(minutes)}
//                   />
//                 ))}
//               </div>
//             </fieldset>

//             {/* Included features */}
//             {features.length > 0 && (
//               <div className="mt-8 border-t border-brand-900/10 pt-6">
//                 <h4 className="mb-4 font-semibold text-brand-900">
//                   {t("pricing.included")}
//                 </h4>

//                 <ul className="grid gap-3 sm:grid-cols-2">
//                   {features.map((feature, index) => (
//                     <li
//                       key={`${index}-${feature}`}
//                       className="flex items-start gap-2.5 text-sm text-ink"
//                     >
//                       <Check
//                         aria-hidden="true"
//                         className="mt-0.5 size-4 shrink-0 text-brand-600"
//                       />
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )}
//           </div>

//           {/* Selected schedule summary */}
//           <aside className="flex flex-col rounded-3xl bg-brand-900 p-6 text-white shadow-lift sm:p-8">
//             <div className="flex items-center gap-2 text-gold-300">
//               <GraduationCap aria-hidden="true" className="size-6" />
//               <span className="text-sm font-semibold">
//                 {t("pricing.yourLearningPlan")}
//               </span>
//             </div>

//             <h3 className="mt-6 text-3xl font-bold">
//               {t("pricing.personalisedPlan")}
//             </h3>

//             <p className="mt-3 text-sm leading-7 text-white/75">
//               {t("pricing.summaryDescription")}
//             </p>

//             <div className="my-8 rounded-2xl border border-white/15 bg-white/5 p-5">
//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-sm text-white/70">
//                   {t("pricing.classesPerWeek")}
//                 </span>
//                 <span className="font-semibold">{weeklyClasses}</span>
//               </div>

//               <div className="mt-4 flex items-center justify-between gap-3">
//                 <span className="text-sm text-white/70">
//                   {t("pricing.classDuration")}
//                 </span>
//                 <span className="font-semibold">
//                   {duration} {t("pricing.minutes")}
//                 </span>
//               </div>

//               <div className="mt-4 flex items-center justify-between gap-3">
//                 <span className="text-sm text-white/70">
//                   {t("pricing.estimatedMonthlyClasses")}
//                 </span>
//                 <span className="font-semibold">{monthlyClasses}</span>
//               </div>

//               <p className="mt-3 text-xs leading-5 text-white/55">
//                 {t("pricing.monthlyEstimateNote")}
//               </p>
//             </div>

//             <div className="mb-6">
//               <p className="text-sm text-white/65">{t("pricing.tuition")}</p>
//               <p className="mt-1 text-2xl font-bold text-gold-300">
//                 {t("pricing.contactForPricing")}
//               </p>
//               <p className="mt-2 text-sm text-white/65">
//                 {t("pricing.quoteDescription")}
//               </p>
//             </div>

//             <ButtonLink
//               to={pricingUrl}
//               // variant="secondary"
//               className="mt-auto w-full justify-center"
//             >
//               <MessageCircle aria-hidden="true" className="size-4" />
//               {t("pricing.requestQuote")}
//               <ArrowRight
//                 aria-hidden="true"
//                 className="size-4 rtl:rotate-180"
//               />
//             </ButtonLink>

//             {configuration.trialAvailable && (
//               <div className="mt-6 border-t border-white/15 pt-6">
//                 <div className="flex items-start gap-3">
//                   <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
//                     <Gift aria-hidden="true" className="size-5" />
//                   </span>

//                   <div>
//                     <h4 className="font-semibold">
//                       {t("pricing.freeTrialTitle")}
//                     </h4>
//                     <p className="mt-1 text-sm leading-6 text-white/65">
//                       {t("pricing.freeTrialDescription")}
//                     </p>
//                   </div>
//                 </div>

//                 <ButtonLink
//                   to={trialUrl}
//                   variant="outline"
//                   className="mt-4 w-full justify-center border-white/30 text-white hover:bg-white/10"
//                 >
//                   {t("pricing.bookFreeTrial")}
//                   <ArrowRight
//                     aria-hidden="true"
//                     className="size-4 rtl:rotate-180"
//                   />
//                 </ButtonLink>
//               </div>
//             )}
//           </aside>
//         </div>
//       )}
//     </QueryState>
//   );
// }

// export function PricingGrid() {
//   const { t } = useTranslation();

//   return (
//     <section
//       aria-labelledby="pricing-title"
//       className="bg-cream py-20 sm:py-24"
//     >
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="mx-auto mb-12 max-w-2xl text-center">
//           <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-700">
//             {t("pricing.eyebrow")}
//           </span>

//           <h2
//             id="pricing-title"
//             className="mt-3 text-3xl font-bold text-brand-900 sm:text-4xl"
//           >
//             {t("pricing.title")}
//           </h2>

//           <p className="mt-4 text-base leading-7 text-ink-soft">
//             {t("pricing.subtitle")}
//           </p>
//         </div>

//         <PricingBuilder />

//         <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-ink-soft">
//           {t("pricing.note")}
//         </p>
//       </div>
//     </section>
//   );
// }

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  GraduationCap,
  Heart,
  Sparkles,
  Users,
} from "lucide-react";

import { usePricingPlans } from "../hooks/usePricingPlans";
import { useLocalized } from "@/hooks/useLocalized";

type PlanType = "individual" | "sibling" | "family";

const PLAN_OPTIONS = [
  {
    id: "individual" as const,
    title: "Individual Learning",
    description:
      "Personal attention and a learning schedule designed around one student.",
    icon: GraduationCap,
    label: "1 student",
  },
  {
    id: "sibling" as const,
    title: "Sibling Learning",
    description:
      "Give your children the opportunity to learn together and enjoy family savings.",
    icon: Users,
    label: "2–5+ children",
    popular: true,
  },
  {
    id: "family" as const,
    title: "Family Learning",
    description:
      "A flexible learning arrangement for children and adults in one family.",
    icon: Heart,
    label: "Family package",
  },
];

const CONTACT_PATH = "/contact";

function getContactUrl(params: {
  intent: string;
  plan: PlanType;
  children: number;
  weeklyClasses: number;
  duration: number;
  currency: string;
}) {
  const query = new URLSearchParams({
    intent: params.intent,
    plan: params.plan,
    children: String(params.children),
    weeklyClasses: String(params.weeklyClasses),
    duration: String(params.duration),
    currency: params.currency,
  });

  return `${CONTACT_PATH}?${query.toString()}`;
}

function SelectionButton({
  selected,
  children,
  onClick,
}: {
  selected: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-200 ${
        selected
          ? "border-emerald-800 bg-emerald-900 text-white shadow-md shadow-emerald-950/10"
          : "border-stone-200 bg-white text-stone-700 hover:border-emerald-700 hover:bg-emerald-50"
      }`}
    >
      {children}
    </button>
  );
}

function PricingPlanCard({
  plan,
  selected,
  onSelect,
}: {
  plan: (typeof PLAN_OPTIONS)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = plan.icon;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`relative flex h-full flex-col rounded-3xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 ${
        selected
          ? "border-amber-500 bg-white shadow-xl shadow-emerald-950/10 ring-1 ring-amber-500"
          : "border-stone-200 bg-white/80 shadow-sm hover:border-emerald-800/40 hover:shadow-lg"
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-amber-600 px-4 py-1 text-xs font-bold tracking-wide text-white shadow-md">
          MOST POPULAR
        </span>
      )}

      <div className="mb-5 flex items-start justify-between">
        <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-900">
          <Icon size={25} strokeWidth={1.7} />
        </div>

        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
          {plan.label}
        </span>
      </div>

      <h3 className="text-xl font-bold tracking-tight text-emerald-950">
        {plan.title}
      </h3>

      <p className="mt-2 min-h-[72px] text-sm leading-6 text-stone-600">
        {plan.description}
      </p>

      <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-5">
        <span className="text-sm font-semibold text-emerald-900">
          {selected ? "Selected plan" : "Explore plan"}
        </span>

        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full ${
            selected
              ? "bg-emerald-900 text-white"
              : "bg-stone-100 text-stone-500"
          }`}
        >
          {selected ? <Check size={17} /> : <ArrowRight size={17} />}
        </span>
      </div>
    </button>
  );
}

export function PricingGrid() {
  const {
    data: configuration,
    isLoading,
    isError,
    refetch,
  } = usePricingPlans();

  const { list } = useLocalized();

  const [selectedPlan, setSelectedPlan] = useState<PlanType>("sibling");

  const [children, setChildren] = useState(2);
  const [weeklyClasses, setWeeklyClasses] = useState(3);
  const [duration, setDuration] = useState(30);
  const [currency, setCurrency] = useState("USD");

  const features = configuration ? list(configuration.features) : [];

  const currencies = configuration?.currencies ?? [];

  const selectedCurrency =
    currencies.find((item) => item.code === currency) ?? currencies[0];

  const siblingDiscounts = configuration?.siblingDiscounts ?? [];

  const discount = useMemo(() => {
    if (selectedPlan !== "sibling" || children < 2) return 0;

    const matchingTier = siblingDiscounts
      .filter((tier) => tier.children <= children)
      .sort((a, b) => b.children - a.children)[0];

    return matchingTier?.percentage ?? 0;
  }, [selectedPlan, children, siblingDiscounts]);

  const contactUrl = getContactUrl({
    intent: "pricing",
    plan: selectedPlan,
    children: selectedPlan === "individual" ? 1 : children,
    weeklyClasses,
    duration,
    currency: selectedCurrency?.code ?? currency,
  });

  const trialUrl = getContactUrl({
    intent: "free-trial",
    plan: selectedPlan,
    children: selectedPlan === "individual" ? 1 : children,
    weeklyClasses,
    duration,
    currency: selectedCurrency?.code ?? currency,
  });

  const selectPlan = (plan: PlanType) => {
    setSelectedPlan(plan);

    if (plan === "individual") setChildren(1);
    if (plan === "sibling" && children < 2) setChildren(2);
    if (plan === "family" && children < 2) setChildren(2);
  };

  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 h-10 w-64 animate-pulse rounded-lg bg-stone-200" />
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-3xl bg-stone-100"
            />
          ))}
        </div>
      </section>
    );
  }

  if (isError || !configuration) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <p className="font-semibold text-stone-800">
          We couldn't load the pricing options.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#F8F7F1] px-5 py-20 sm:py-28">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-emerald-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-white/70 px-4 py-2 text-xs font-bold tracking-[0.18em] text-amber-800">
            <Sparkles size={14} />
            LEARNING FOR EVERY FAMILY
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-emerald-950 sm:text-5xl lg:text-6xl">
            A beautiful learning journey
            <span className="block font-serif font-medium italic text-amber-700">
              for every family.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
            Choose a learning plan that fits your family, your schedule, and
            your goals. Enjoy flexible options and special savings when siblings
            learn together.
          </p>
        </div>

        {/* Plan cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {PLAN_OPTIONS.map((plan) => (
            <PricingPlanCard
              key={plan.id}
              plan={plan}
              selected={selectedPlan === plan.id}
              onSelect={() => selectPlan(plan.id)}
            />
          ))}
        </div>

        {/* Plan builder */}
        <div className="mt-12 grid overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-xl shadow-emerald-950/5 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="p-6 sm:p-10">
            <div className="mb-8">
              <span className="text-xs font-bold tracking-[0.18em] text-amber-700">
                PERSONALISE YOUR PLAN
              </span>
              <h3 className="mt-2 text-2xl font-bold text-emerald-950 sm:text-3xl">
                Build your learning schedule
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-500">
                Adjust the options below to find a suitable learning
                arrangement.
              </p>
            </div>

            {/* Children */}
            {selectedPlan !== "individual" && (
              <div className="mb-8">
                <div className="mb-3 flex items-center justify-between">
                  <label className="font-semibold text-stone-800">
                    Number of family members
                  </label>
                  <span className="text-xs text-stone-500">
                    {selectedPlan === "sibling"
                      ? "Children"
                      : "Children and adults"}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {[2, 3, 4, 5].map((number) => (
                    <SelectionButton
                      key={number}
                      selected={children === number}
                      onClick={() => setChildren(number)}
                    >
                      {number === 5 ? "5+" : number}
                    </SelectionButton>
                  ))}
                </div>
              </div>
            )}

            {/* Frequency */}
            <div className="mb-8">
              <label className="mb-3 block font-semibold text-stone-800">
                Classes per week
              </label>

              <div className="grid grid-cols-4 gap-3">
                {configuration.weeklyFrequencies.map((number) => (
                  <SelectionButton
                    key={number}
                    selected={weeklyClasses === number}
                    onClick={() => setWeeklyClasses(number)}
                  >
                    {number}
                  </SelectionButton>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div className="mb-8">
              <label className="mb-3 block font-semibold text-stone-800">
                Lesson duration
              </label>

              <div className="grid grid-cols-2 gap-3">
                {configuration.classDurations.map((minutes) => (
                  <SelectionButton
                    key={minutes}
                    selected={duration === minutes}
                    onClick={() => setDuration(minutes)}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Clock size={16} />
                      {minutes} minutes
                    </span>
                  </SelectionButton>
                ))}
              </div>
            </div>

            {/* Currency */}
            <div>
              <label
                htmlFor="pricing-currency"
                className="mb-3 block font-semibold text-stone-800"
              >
                Preferred currency
              </label>

              <select
                id="pricing-currency"
                value={selectedCurrency?.code ?? currency}
                onChange={(event) => setCurrency(event.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm font-medium text-stone-800 outline-none transition focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/10"
              >
                {currencies.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.name} ({item.code}) {item.symbol}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#174735] p-6 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

            <div className="relative">
              <div className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-amber-300">
                <BookOpen size={16} />
                YOUR LEARNING PLAN
              </div>

              <h3 className="text-3xl font-bold">
                {PLAN_OPTIONS.find((plan) => plan.id === selectedPlan)?.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-emerald-100/80">
                Your selected learning arrangement at a glance.
              </p>

              <div className="my-8 space-y-4 border-y border-white/15 py-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-emerald-100/75">Students</span>
                  <strong>
                    {selectedPlan === "individual" ? 1 : children}
                    {selectedPlan === "individual" ? " student" : " members"}
                  </strong>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-emerald-100/75">
                    Weekly classes
                  </span>
                  <strong>{weeklyClasses} per student</strong>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-emerald-100/75">
                    Lesson duration
                  </span>
                  <strong>{duration} minutes</strong>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-emerald-100/75">
                    Estimated monthly classes
                  </span>
                  <strong>{weeklyClasses * 4} per student</strong>
                </div>
              </div>

              {selectedPlan === "sibling" && (
                <div className="mb-6 rounded-2xl border border-amber-300/30 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-amber-300">
                    <Sparkles size={17} />
                    <span className="text-sm font-bold">Family savings</span>
                  </div>

                  {discount > 0 ? (
                    <p className="mt-2 text-2xl font-bold text-white">
                      {discount}% sibling discount
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-emerald-100">
                      Contact us for a family discount quotation.
                    </p>
                  )}

                  <p className="mt-1 text-xs leading-5 text-emerald-100/70">
                    Suggested discount applies to eligible additional children's
                    tuition, subject to academy confirmation.
                  </p>
                </div>
              )}

              {selectedPlan === "family" && (
                <div className="mb-6 rounded-2xl border border-amber-300/30 bg-white/5 p-4">
                  <p className="font-semibold text-amber-300">
                    Custom family package
                  </p>
                  <p className="mt-1 text-sm leading-5 text-emerald-100/75">
                    We will discuss your family's learning needs and prepare a
                    personalised quotation.
                  </p>
                </div>
              )}

              <div className="mb-8">
                <p className="text-xs font-semibold tracking-wider text-amber-300">
                  TUITION
                </p>
                <p className="mt-2 text-2xl font-bold">
                  Contact us for pricing
                </p>
                <p className="mt-2 text-xs leading-5 text-emerald-100/70">
                  Your preferred currency: {selectedCurrency?.code ?? currency}.
                  Final tuition will be confirmed by the academy.
                </p>
              </div>
            </div>

            <div className="relative space-y-3">
              <a
                href={contactUrl}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D9BF83] px-5 py-4 text-sm font-bold text-emerald-950 transition hover:bg-[#E8D5A5]"
              >
                Request a tuition quote
                <ArrowRight size={17} />
              </a>

              {configuration.trialAvailable && (
                <a
                  href={trialUrl}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Book a free trial
                  <ArrowRight size={17} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Features */}
        {features.length > 0 && (
          <div className="mt-14 text-center">
            <h3 className="text-2xl font-bold text-emerald-950">
              A meaningful learning experience
            </h3>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div
                  key={`${feature}-${index}`}
                  className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white/80 p-4 text-left"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                    <Check size={17} />
                  </span>
                  <span className="text-sm font-medium text-stone-700">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-5 text-stone-500">
          Monthly class estimates are based on four weeks. Actual schedules may
          vary. Discounts and tuition are subject to academy confirmation.
        </p>
      </div>
    </section>
  );
}
