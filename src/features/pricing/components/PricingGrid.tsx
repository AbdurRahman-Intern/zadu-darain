// // // import { useTranslation } from "react-i18next";
// // // import { Check, Sparkles, User, Users } from "lucide-react";
// // // import { ButtonLink } from "@/components/ui/Button";
// // // import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
// // // import { useLocalized } from "@/hooks/useLocalized";
// // // import { cn } from "@/lib/cn";
// // // import type { PricingPlan, PricingPlanKind } from "@/types";
// // // import { usePricingPlans } from "../hooks/usePricingPlans";

// // // const planIcons: Record<PricingPlanKind, typeof User> = {
// // //   individual: User,
// // //   family: Users,
// // //   custom: Sparkles,
// // // };
// // // const ctaKeys: Record<PricingPlanKind, string> = {
// // //   individual: "pricing.getStarted",
// // //   family: "pricing.choosePlan",
// // //   custom: "pricing.contactUs",
// // // };

// // // function PriceLine({ plan }: { plan: PricingPlan }) {
// // //   const { t } = useTranslation();
// // //   if (!plan.price)
// // //     return (
// // //       <p className="text-sm font-medium text-gold-700">
// // //         {t("pricing.contactForPricing")}
// // //       </p>
// // //     );
// // //   const key =
// // //     plan.price.period === "month" ? "pricing.perMonth" : "pricing.perClass";
// // //   return (
// // //     <p className="text-lg font-semibold text-brand-900">
// // //       {t(key, { amount: plan.price.amount, currency: plan.price.currency })}
// // //     </p>
// // //   );
// // // }

// // // function PricingCard({ plan }: { plan: PricingPlan }) {
// // //   const { t } = useTranslation();
// // //   const { text, list } = useLocalized();
// // //   const Icon = planIcons[plan.kind];
// // //   return (
// // //     <div
// // //       className={cn(
// // //         "relative flex h-full flex-col rounded-3xl border bg-white p-7 text-center shadow-card",
// // //         plan.highlighted
// // //           ? "border-gold-500 shadow-lift lg:-my-4 lg:py-11"
// // //           : "border-brand-900/10",
// // //       )}
// // //     >
// // //       {plan.highlighted && (
// // //         <span className="absolute inset-x-0 top-0 mx-auto w-fit -translate-y-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold text-brand-900">
// // //           {t("pricing.mostPopular")}
// // //         </span>
// // //       )}
// // //       <span className="mx-auto mb-3 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-sage text-brand-900">
// // //         <Icon aria-hidden="true" className="size-6" />
// // //       </span>
// // //       <h3 className="text-2xl">{text(plan.name)}</h3>
// // //       <p className="mt-1 text-sm text-ink-soft">{text(plan.tagline)}</p>
// // //       <div className="my-4">
// // //         <PriceLine plan={plan} />
// // //       </div>
// // //       <ul className="mx-auto mb-7 space-y-2.5 text-start text-sm">
// // //         {list(plan.features).map((feature) => (
// // //           <li key={feature} className="flex items-start gap-2.5">
// // //             <Check
// // //               aria-hidden="true"
// // //               className="mt-0.5 size-4 shrink-0 text-brand-500"
// // //             />
// // //             <span>{feature}</span>
// // //           </li>
// // //         ))}
// // //       </ul>
// // //       <ButtonLink
// // //         to={`/contact?plan=${plan.kind}`}
// // //         variant={plan.highlighted ? "primary" : "outline"}
// // //         className="mt-auto w-full"
// // //       >
// // //         {t(ctaKeys[plan.kind])}
// // //       </ButtonLink>
// // //     </div>
// // //   );
// // // }

// // // export function PricingGrid() {
// // //   const { t } = useTranslation();
// // // const query = usePricingPlans();
// // //   const plans = query.data ?? [];
// // //   return (
// // //     <QueryState
// // //       isLoading={query.isLoading}
// // //       isError={query.isError}
// // //       isEmpty={plans.length === 0}
// // //       onRetry={() => void query.refetch()}
// // //       loadingFallback={<CardSkeletons count={3} className="grid gap-6 lg:grid-cols-3" />}
// // //     >
// // //       <ul className="mx-auto grid max-w-5xl gap-8 pt-4 lg:grid-cols-3 lg:items-center">
// // //         {plans.map((plan) => (
// // //           <li key={plan.id} className="h-full">
// // //             <PricingCard plan={plan} />
// // //           </li>
// // //         ))}
// // //       </ul>
// // //       <p className="mt-8 text-center text-sm text-ink-soft">{t('pricing.note')}</p>
// // //     </QueryState>
// // //   );
// // // }

// // import { useMemo, useState } from "react";
// // import { useTranslation } from "react-i18next";
// // import {
// //   ArrowRight,
// //   CalendarDays,
// //   Check,
// //   Clock3,
// //   Gift,
// //   GraduationCap,
// //   MessageCircle,
// //   Sparkles,
// // } from "lucide-react";

// // import { ButtonLink } from "@/components/ui/Button";
// // import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
// // import { useLocalized } from "@/hooks/useLocalized";
// // import { cn } from "@/lib/cn";
// // import { usePricingConfiguration } from "../hooks/usePricingPlans";

// // const DEFAULT_WEEKLY_CLASSES = 3;
// // const DEFAULT_DURATION = 30;
// // const WEEKS_PER_ESTIMATED_MONTH = 4;

// // function getContactUrl(params: {
// //   weeklyClasses: number;
// //   duration: number;
// //   intent: "pricing" | "free-trial";
// // }) {
// //   const search = new URLSearchParams({
// //     intent: params.intent,
// //     weeklyClasses: String(params.weeklyClasses),
// //     duration: String(params.duration),
// //   });

// //   return `/contact?${search.toString()}`;
// // }

// // function ScheduleOption({
// //   value,
// //   selected,
// //   label,
// //   description,
// //   onClick,
// // }: {
// //   value: number;
// //   selected: boolean;
// //   label: string;
// //   description: string;
// //   onClick: () => void;
// // }) {
// //   return (
// //     <button
// //       type="button"
// //       onClick={onClick}
// //       aria-pressed={selected}
// //       className={cn(
// //         "flex min-h-24 flex-col items-center justify-center rounded-2xl border p-4 text-center transition",
// //         "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
// //         selected
// //           ? "border-brand-700 bg-sage text-brand-900 shadow-sm"
// //           : "border-brand-900/10 bg-white hover:border-brand-500/50 hover:bg-sage/30",
// //       )}
// //     >
// //       <span className="text-2xl font-bold">{value}</span>
// //       <span className="mt-1 text-sm font-medium">{label}</span>
// //       <span className="mt-0.5 text-xs text-ink-soft">{description}</span>
// //     </button>
// //   );
// // }

// // function PricingBuilder() {
// //   const { t } = useTranslation();
// //   const { list } = useLocalized();

// //   const query = usePricingConfiguration();
// //   const configuration = query.data;

// //   const [weeklyClasses, setWeeklyClasses] = useState(DEFAULT_WEEKLY_CLASSES);
// //   const [duration, setDuration] = useState(DEFAULT_DURATION);

// //   const monthlyClasses = useMemo(
// //     () => weeklyClasses * WEEKS_PER_ESTIMATED_MONTH,
// //     [weeklyClasses],
// //   );

// //   const pricingUrl = getContactUrl({
// //     weeklyClasses,
// //     duration,
// //     intent: "pricing",
// //   });

// //   const trialUrl = getContactUrl({
// //     weeklyClasses,
// //     duration,
// //     intent: "free-trial",
// //   });

// //   const features = configuration ? list(configuration.features) : [];

// //   return (
// //     <QueryState
// //       isLoading={query.isLoading}
// //       isError={query.isError}
// //       isEmpty={!configuration}
// //       onRetry={() => void query.refetch()}
// //       loadingFallback={
// //         <CardSkeletons count={1} className="mx-auto max-w-4xl" />
// //       }
// //     >
// //       {configuration && (
// //         <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
// //           {/* Schedule builder */}
// //           <div className="rounded-3xl border border-brand-900/10 bg-white p-6 shadow-card sm:p-8">
// //             <div className="mb-8">
// //               <span className="inline-flex items-center gap-2 rounded-full bg-sage px-3 py-1 text-xs font-semibold text-brand-900">
// //                 <Sparkles aria-hidden="true" className="size-3.5" />
// //                 {t("pricing.flexibleLearning")}
// //               </span>

// //               <h3 className="mt-4 text-2xl font-bold text-brand-900 sm:text-3xl">
// //                 {t("pricing.builderTitle")}
// //               </h3>

// //               <p className="mt-2 text-sm leading-7 text-ink-soft">
// //                 {t("pricing.builderDescription")}
// //               </p>
// //             </div>

// //             {/* Weekly frequency */}
// //             <fieldset>
// //               <legend className="mb-4 flex items-center gap-2 font-semibold text-brand-900">
// //                 <CalendarDays
// //                   aria-hidden="true"
// //                   className="size-5 text-gold-600"
// //                 />
// //                 {t("pricing.weeklyFrequency")}
// //               </legend>

// //               <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
// //                 {configuration.weeklyFrequencies.map((frequency) => (
// //                   <ScheduleOption
// //                     key={frequency}
// //                     value={frequency}
// //                     selected={weeklyClasses === frequency}
// //                     label={t("pricing.classesPerWeek")}
// //                     description={t("pricing.weeklySchedule")}
// //                     onClick={() => setWeeklyClasses(frequency)}
// //                   />
// //                 ))}
// //               </div>
// //             </fieldset>

// //             {/* Class duration */}
// //             <fieldset className="mt-8">
// //               <legend className="mb-4 flex items-center gap-2 font-semibold text-brand-900">
// //                 <Clock3 aria-hidden="true" className="size-5 text-gold-600" />
// //                 {t("pricing.classDuration")}
// //               </legend>

// //               <div className="grid grid-cols-2 gap-3">
// //                 {configuration.classDurations.map((minutes) => (
// //                   <ScheduleOption
// //                     key={minutes}
// //                     value={minutes}
// //                     selected={duration === minutes}
// //                     label={t("pricing.minutes")}
// //                     description={t("pricing.perClass")}
// //                     onClick={() => setDuration(minutes)}
// //                   />
// //                 ))}
// //               </div>
// //             </fieldset>

// //             {/* Included features */}
// //             {features.length > 0 && (
// //               <div className="mt-8 border-t border-brand-900/10 pt-6">
// //                 <h4 className="mb-4 font-semibold text-brand-900">
// //                   {t("pricing.included")}
// //                 </h4>

// //                 <ul className="grid gap-3 sm:grid-cols-2">
// //                   {features.map((feature, index) => (
// //                     <li
// //                       key={`${index}-${feature}`}
// //                       className="flex items-start gap-2.5 text-sm text-ink"
// //                     >
// //                       <Check
// //                         aria-hidden="true"
// //                         className="mt-0.5 size-4 shrink-0 text-brand-600"
// //                       />
// //                       <span>{feature}</span>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             )}
// //           </div>

// //           {/* Selected schedule summary */}
// //           <aside className="flex flex-col rounded-3xl bg-brand-900 p-6 text-white shadow-lift sm:p-8">
// //             <div className="flex items-center gap-2 text-gold-300">
// //               <GraduationCap aria-hidden="true" className="size-6" />
// //               <span className="text-sm font-semibold">
// //                 {t("pricing.yourLearningPlan")}
// //               </span>
// //             </div>

// //             <h3 className="mt-6 text-3xl font-bold">
// //               {t("pricing.personalisedPlan")}
// //             </h3>

// //             <p className="mt-3 text-sm leading-7 text-white/75">
// //               {t("pricing.summaryDescription")}
// //             </p>

// //             <div className="my-8 rounded-2xl border border-white/15 bg-white/5 p-5">
// //               <div className="flex items-center justify-between gap-3">
// //                 <span className="text-sm text-white/70">
// //                   {t("pricing.classesPerWeek")}
// //                 </span>
// //                 <span className="font-semibold">{weeklyClasses}</span>
// //               </div>

// //               <div className="mt-4 flex items-center justify-between gap-3">
// //                 <span className="text-sm text-white/70">
// //                   {t("pricing.classDuration")}
// //                 </span>
// //                 <span className="font-semibold">
// //                   {duration} {t("pricing.minutes")}
// //                 </span>
// //               </div>

// //               <div className="mt-4 flex items-center justify-between gap-3">
// //                 <span className="text-sm text-white/70">
// //                   {t("pricing.estimatedMonthlyClasses")}
// //                 </span>
// //                 <span className="font-semibold">{monthlyClasses}</span>
// //               </div>

// //               <p className="mt-3 text-xs leading-5 text-white/55">
// //                 {t("pricing.monthlyEstimateNote")}
// //               </p>
// //             </div>

// //             <div className="mb-6">
// //               <p className="text-sm text-white/65">{t("pricing.tuition")}</p>
// //               <p className="mt-1 text-2xl font-bold text-gold-300">
// //                 {t("pricing.contactForPricing")}
// //               </p>
// //               <p className="mt-2 text-sm text-white/65">
// //                 {t("pricing.quoteDescription")}
// //               </p>
// //             </div>

// //             <ButtonLink
// //               to={pricingUrl}
// //               // variant="secondary"
// //               className="mt-auto w-full justify-center"
// //             >
// //               <MessageCircle aria-hidden="true" className="size-4" />
// //               {t("pricing.requestQuote")}
// //               <ArrowRight
// //                 aria-hidden="true"
// //                 className="size-4 rtl:rotate-180"
// //               />
// //             </ButtonLink>

// //             {configuration.trialAvailable && (
// //               <div className="mt-6 border-t border-white/15 pt-6">
// //                 <div className="flex items-start gap-3">
// //                   <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
// //                     <Gift aria-hidden="true" className="size-5" />
// //                   </span>

// //                   <div>
// //                     <h4 className="font-semibold">
// //                       {t("pricing.freeTrialTitle")}
// //                     </h4>
// //                     <p className="mt-1 text-sm leading-6 text-white/65">
// //                       {t("pricing.freeTrialDescription")}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <ButtonLink
// //                   to={trialUrl}
// //                   variant="outline"
// //                   className="mt-4 w-full justify-center border-white/30 text-white hover:bg-white/10"
// //                 >
// //                   {t("pricing.bookFreeTrial")}
// //                   <ArrowRight
// //                     aria-hidden="true"
// //                     className="size-4 rtl:rotate-180"
// //                   />
// //                 </ButtonLink>
// //               </div>
// //             )}
// //           </aside>
// //         </div>
// //       )}
// //     </QueryState>
// //   );
// // }

// // export function PricingGrid() {
// //   const { t } = useTranslation();

// //   return (
// //     <section
// //       aria-labelledby="pricing-title"
// //       className="bg-cream py-20 sm:py-24"
// //     >
// //       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// //         <div className="mx-auto mb-12 max-w-2xl text-center">
// //           <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-700">
// //             {t("pricing.eyebrow")}
// //           </span>

// //           <h2
// //             id="pricing-title"
// //             className="mt-3 text-3xl font-bold text-brand-900 sm:text-4xl"
// //           >
// //             {t("pricing.title")}
// //           </h2>

// //           <p className="mt-4 text-base leading-7 text-ink-soft">
// //             {t("pricing.subtitle")}
// //           </p>
// //         </div>

// //         <PricingBuilder />

// //         <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-ink-soft">
// //           {t("pricing.note")}
// //         </p>
// //       </div>
// //     </section>
// //   );
// // }

// import { useMemo, useState } from "react";
// import {
//   ArrowRight,
//   BookOpen,
//   Check,
//   Clock,
//   GraduationCap,
//   Heart,
//   Sparkles,
//   Users,
// } from "lucide-react";

// import { usePricingPlans } from "../hooks/usePricingPlans";
// import { useLocalized } from "@/hooks/useLocalized";

// type PlanType = "individual" | "sibling" | "family";

// const PLAN_OPTIONS = [
//   {
//     id: "individual" as const,
//     title: "Individual Learning",
//     description:
//       "Personal attention and a learning schedule designed around one student.",
//     icon: GraduationCap,
//     label: "1 student",
//   },
//   {
//     id: "sibling" as const,
//     title: "Sibling Learning",
//     description:
//       "Give your children the opportunity to learn together and enjoy family savings.",
//     icon: Users,
//     label: "2–5+ children",
//     popular: true,
//   },
//   {
//     id: "family" as const,
//     title: "Family Learning",
//     description:
//       "A flexible learning arrangement for children and adults in one family.",
//     icon: Heart,
//     label: "Family package",
//   },
// ];

// const CONTACT_PATH = "/contact";

// function getContactUrl(params: {
//   intent: string;
//   plan: PlanType;
//   children: number;
//   weeklyClasses: number;
//   duration: number;
//   currency: string;
// }) {
//   const query = new URLSearchParams({
//     intent: params.intent,
//     plan: params.plan,
//     children: String(params.children),
//     weeklyClasses: String(params.weeklyClasses),
//     duration: String(params.duration),
//     currency: params.currency,
//   });

//   return `${CONTACT_PATH}?${query.toString()}`;
// }

// function SelectionButton({
//   selected,
//   children,
//   onClick,
// }: {
//   selected: boolean;
//   children: React.ReactNode;
//   onClick: () => void;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       aria-pressed={selected}
//       className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-200 ${
//         selected
//           ? "border-emerald-800 bg-emerald-900 text-white shadow-md shadow-emerald-950/10"
//           : "border-stone-200 bg-white text-stone-700 hover:border-emerald-700 hover:bg-emerald-50"
//       }`}
//     >
//       {children}
//     </button>
//   );
// }

// function PricingPlanCard({
//   plan,
//   selected,
//   onSelect,
// }: {
//   plan: (typeof PLAN_OPTIONS)[number];
//   selected: boolean;
//   onSelect: () => void;
// }) {
//   const Icon = plan.icon;

//   return (
//     <button
//       type="button"
//       onClick={onSelect}
//       aria-pressed={selected}
//       className={`relative flex h-full flex-col rounded-3xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 ${
//         selected
//           ? "border-amber-500 bg-white shadow-xl shadow-emerald-950/10 ring-1 ring-amber-500"
//           : "border-stone-200 bg-white/80 shadow-sm hover:border-emerald-800/40 hover:shadow-lg"
//       }`}
//     >
//       {plan.popular && (
//         <span className="absolute -top-3 left-6 rounded-full bg-amber-600 px-4 py-1 text-xs font-bold tracking-wide text-white shadow-md">
//           MOST POPULAR
//         </span>
//       )}

//       <div className="mb-5 flex items-start justify-between">
//         <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-900">
//           <Icon size={25} strokeWidth={1.7} />
//         </div>

//         <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
//           {plan.label}
//         </span>
//       </div>

//       <h3 className="text-xl font-bold tracking-tight text-emerald-950">
//         {plan.title}
//       </h3>

//       <p className="mt-2 min-h-[72px] text-sm leading-6 text-stone-600">
//         {plan.description}
//       </p>

//       <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-5">
//         <span className="text-sm font-semibold text-emerald-900">
//           {selected ? "Selected plan" : "Explore plan"}
//         </span>

//         <span
//           className={`flex h-8 w-8 items-center justify-center rounded-full ${
//             selected
//               ? "bg-emerald-900 text-white"
//               : "bg-stone-100 text-stone-500"
//           }`}
//         >
//           {selected ? <Check size={17} /> : <ArrowRight size={17} />}
//         </span>
//       </div>
//     </button>
//   );
// }

// export function PricingGrid() {
//   const {
//     data: configuration,
//     isLoading,
//     isError,
//     refetch,
//   } = usePricingPlans();

//   const { list } = useLocalized();

//   const [selectedPlan, setSelectedPlan] = useState<PlanType>("sibling");

//   const [children, setChildren] = useState(2);
//   const [weeklyClasses, setWeeklyClasses] = useState(3);
//   const [duration, setDuration] = useState(30);
//   const [currency, setCurrency] = useState("USD");

//   const features = configuration ? list(configuration.features) : [];

//   const currencies = configuration?.currencies ?? [];

//   const selectedCurrency =
//     currencies.find((item) => item.code === currency) ?? currencies[0];

//   const siblingDiscounts = configuration?.siblingDiscounts ?? [];

//   const discount = useMemo(() => {
//     if (selectedPlan !== "sibling" || children < 2) return 0;

//     const matchingTier = siblingDiscounts
//       .filter((tier) => tier.children <= children)
//       .sort((a, b) => b.children - a.children)[0];

//     return matchingTier?.percentage ?? 0;
//   }, [selectedPlan, children, siblingDiscounts]);

//   const contactUrl = getContactUrl({
//     intent: "pricing",
//     plan: selectedPlan,
//     children: selectedPlan === "individual" ? 1 : children,
//     weeklyClasses,
//     duration,
//     currency: selectedCurrency?.code ?? currency,
//   });

//   const trialUrl = getContactUrl({
//     intent: "free-trial",
//     plan: selectedPlan,
//     children: selectedPlan === "individual" ? 1 : children,
//     weeklyClasses,
//     duration,
//     currency: selectedCurrency?.code ?? currency,
//   });

//   const selectPlan = (plan: PlanType) => {
//     setSelectedPlan(plan);

//     if (plan === "individual") setChildren(1);
//     if (plan === "sibling" && children < 2) setChildren(2);
//     if (plan === "family" && children < 2) setChildren(2);
//   };

//   if (isLoading) {
//     return (
//       <section className="mx-auto max-w-7xl px-5 py-20">
//         <div className="mb-10 h-10 w-64 animate-pulse rounded-lg bg-stone-200" />
//         <div className="grid gap-6 md:grid-cols-3">
//           {[1, 2, 3].map((item) => (
//             <div
//               key={item}
//               className="h-72 animate-pulse rounded-3xl bg-stone-100"
//             />
//           ))}
//         </div>
//       </section>
//     );
//   }

//   if (isError || !configuration) {
//     return (
//       <div className="mx-auto max-w-xl px-5 py-20 text-center">
//         <p className="font-semibold text-stone-800">
//           We couldn't load the pricing options.
//         </p>
//         <button
//           type="button"
//           onClick={() => refetch()}
//           className="mt-4 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-white"
//         >
//           Try again
//         </button>
//       </div>
//     );
//   }

//   return (
//     <section className="relative overflow-hidden bg-[#F8F7F1] px-5 py-20 sm:py-28">
//       {/* Decorative background */}
//       <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-emerald-100/50 blur-3xl" />
//       <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-amber-100/50 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl">
//         {/* Header */}
//         <div className="mx-auto mb-14 max-w-3xl text-center">
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-white/70 px-4 py-2 text-xs font-bold tracking-[0.18em] text-amber-800">
//             <Sparkles size={14} />
//             LEARNING FOR EVERY FAMILY
//           </div>

//           <h2 className="text-4xl font-bold leading-tight tracking-tight text-emerald-950 sm:text-5xl lg:text-6xl">
//             A beautiful learning journey
//             <span className="block font-serif font-medium italic text-amber-700">
//               for every family.
//             </span>
//           </h2>

//           <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
//             Choose a learning plan that fits your family, your schedule, and
//             your goals. Enjoy flexible options and special savings when siblings
//             learn together.
//           </p>
//         </div>

//         {/* Plan cards */}
//         <div className="grid gap-6 md:grid-cols-3">
//           {PLAN_OPTIONS.map((plan) => (
//             <PricingPlanCard
//               key={plan.id}
//               plan={plan}
//               selected={selectedPlan === plan.id}
//               onSelect={() => selectPlan(plan.id)}
//             />
//           ))}
//         </div>

//         {/* Plan builder */}
//         <div className="mt-12 grid overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-xl shadow-emerald-950/5 lg:grid-cols-[1.4fr_0.8fr]">
//           <div className="p-6 sm:p-10">
//             <div className="mb-8">
//               <span className="text-xs font-bold tracking-[0.18em] text-amber-700">
//                 PERSONALISE YOUR PLAN
//               </span>
//               <h3 className="mt-2 text-2xl font-bold text-emerald-950 sm:text-3xl">
//                 Build your learning schedule
//               </h3>
//               <p className="mt-2 text-sm leading-6 text-stone-500">
//                 Adjust the options below to find a suitable learning
//                 arrangement.
//               </p>
//             </div>

//             {/* Children */}
//             {selectedPlan !== "individual" && (
//               <div className="mb-8">
//                 <div className="mb-3 flex items-center justify-between">
//                   <label className="font-semibold text-stone-800">
//                     Number of family members
//                   </label>
//                   <span className="text-xs text-stone-500">
//                     {selectedPlan === "sibling"
//                       ? "Children"
//                       : "Children and adults"}
//                   </span>
//                 </div>

//                 <div className="grid grid-cols-4 gap-3">
//                   {[2, 3, 4, 5].map((number) => (
//                     <SelectionButton
//                       key={number}
//                       selected={children === number}
//                       onClick={() => setChildren(number)}
//                     >
//                       {number === 5 ? "5+" : number}
//                     </SelectionButton>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Frequency */}
//             <div className="mb-8">
//               <label className="mb-3 block font-semibold text-stone-800">
//                 Classes per week
//               </label>

//               <div className="grid grid-cols-4 gap-3">
//                 {configuration.weeklyFrequencies.map((number) => (
//                   <SelectionButton
//                     key={number}
//                     selected={weeklyClasses === number}
//                     onClick={() => setWeeklyClasses(number)}
//                   >
//                     {number}
//                   </SelectionButton>
//                 ))}
//               </div>
//             </div>

//             {/* Duration */}
//             <div className="mb-8">
//               <label className="mb-3 block font-semibold text-stone-800">
//                 Lesson duration
//               </label>

//               <div className="grid grid-cols-2 gap-3">
//                 {configuration.classDurations.map((minutes) => (
//                   <SelectionButton
//                     key={minutes}
//                     selected={duration === minutes}
//                     onClick={() => setDuration(minutes)}
//                   >
//                     <span className="inline-flex items-center gap-2">
//                       <Clock size={16} />
//                       {minutes} minutes
//                     </span>
//                   </SelectionButton>
//                 ))}
//               </div>
//             </div>

//             {/* Currency */}
//             <div>
//               <label
//                 htmlFor="pricing-currency"
//                 className="mb-3 block font-semibold text-stone-800"
//               >
//                 Preferred currency
//               </label>

//               <select
//                 id="pricing-currency"
//                 value={selectedCurrency?.code ?? currency}
//                 onChange={(event) => setCurrency(event.target.value)}
//                 className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm font-medium text-stone-800 outline-none transition focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/10"
//               >
//                 {currencies.map((item) => (
//                   <option key={item.code} value={item.code}>
//                     {item.name} ({item.code}) {item.symbol}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Summary */}
//           <div className="relative flex flex-col justify-between overflow-hidden bg-[#174735] p-6 text-white sm:p-10">
//             <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
//             <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

//             <div className="relative">
//               <div className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-amber-300">
//                 <BookOpen size={16} />
//                 YOUR LEARNING PLAN
//               </div>

//               <h3 className="text-3xl font-bold">
//                 {PLAN_OPTIONS.find((plan) => plan.id === selectedPlan)?.title}
//               </h3>

//               <p className="mt-3 text-sm leading-6 text-emerald-100/80">
//                 Your selected learning arrangement at a glance.
//               </p>

//               <div className="my-8 space-y-4 border-y border-white/15 py-6">
//                 <div className="flex items-center justify-between gap-4">
//                   <span className="text-sm text-emerald-100/75">Students</span>
//                   <strong>
//                     {selectedPlan === "individual" ? 1 : children}
//                     {selectedPlan === "individual" ? " student" : " members"}
//                   </strong>
//                 </div>

//                 <div className="flex items-center justify-between gap-4">
//                   <span className="text-sm text-emerald-100/75">
//                     Weekly classes
//                   </span>
//                   <strong>{weeklyClasses} per student</strong>
//                 </div>

//                 <div className="flex items-center justify-between gap-4">
//                   <span className="text-sm text-emerald-100/75">
//                     Lesson duration
//                   </span>
//                   <strong>{duration} minutes</strong>
//                 </div>

//                 <div className="flex items-center justify-between gap-4">
//                   <span className="text-sm text-emerald-100/75">
//                     Estimated monthly classes
//                   </span>
//                   <strong>{weeklyClasses * 4} per student</strong>
//                 </div>
//               </div>

//               {selectedPlan === "sibling" && (
//                 <div className="mb-6 rounded-2xl border border-amber-300/30 bg-white/5 p-4">
//                   <div className="flex items-center gap-2 text-amber-300">
//                     <Sparkles size={17} />
//                     <span className="text-sm font-bold">Family savings</span>
//                   </div>

//                   {discount > 0 ? (
//                     <p className="mt-2 text-2xl font-bold text-white">
//                       {discount}% sibling discount
//                     </p>
//                   ) : (
//                     <p className="mt-2 text-sm text-emerald-100">
//                       Contact us for a family discount quotation.
//                     </p>
//                   )}

//                   <p className="mt-1 text-xs leading-5 text-emerald-100/70">
//                     Suggested discount applies to eligible additional children's
//                     tuition, subject to academy confirmation.
//                   </p>
//                 </div>
//               )}

//               {selectedPlan === "family" && (
//                 <div className="mb-6 rounded-2xl border border-amber-300/30 bg-white/5 p-4">
//                   <p className="font-semibold text-amber-300">
//                     Custom family package
//                   </p>
//                   <p className="mt-1 text-sm leading-5 text-emerald-100/75">
//                     We will discuss your family's learning needs and prepare a
//                     personalised quotation.
//                   </p>
//                 </div>
//               )}

//               <div className="mb-8">
//                 <p className="text-xs font-semibold tracking-wider text-amber-300">
//                   TUITION
//                 </p>
//                 <p className="mt-2 text-2xl font-bold">
//                   Contact us for pricing
//                 </p>
//                 <p className="mt-2 text-xs leading-5 text-emerald-100/70">
//                   Your preferred currency: {selectedCurrency?.code ?? currency}.
//                   Final tuition will be confirmed by the academy.
//                 </p>
//               </div>
//             </div>

//             <div className="relative space-y-3">
//               <a
//                 href={contactUrl}
//                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D9BF83] px-5 py-4 text-sm font-bold text-emerald-950 transition hover:bg-[#E8D5A5]"
//               >
//                 Request a tuition quote
//                 <ArrowRight size={17} />
//               </a>

//               {configuration.trialAvailable && (
//                 <a
//                   href={trialUrl}
//                   className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
//                 >
//                   Book a free trial
//                   <ArrowRight size={17} />
//                 </a>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Features */}
//         {features.length > 0 && (
//           <div className="mt-14 text-center">
//             <h3 className="text-2xl font-bold text-emerald-950">
//               A meaningful learning experience
//             </h3>

//             <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//               {features.map((feature, index) => (
//                 <div
//                   key={`${feature}-${index}`}
//                   className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white/80 p-4 text-left"
//                 >
//                   <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
//                     <Check size={17} />
//                   </span>
//                   <span className="text-sm font-medium text-stone-700">
//                     {feature}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         <p className="mt-8 text-center text-xs leading-5 text-stone-500">
//           Monthly class estimates are based on four weeks. Actual schedules may
//           vary. Discounts and tuition are subject to academy confirmation.
//         </p>
//       </div>
//     </section>
//   );
// }


import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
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

/** Price of one hour of teaching, in US dollars. Lesson prices are derived from it. */
const BASE_HOURLY_RATE_USD = 8;
/** Used for "classes per month" and the monthly price. */
const WEEKS_PER_MONTH = 4;
/** Discount (%) on every extra member of a Family plan. */
const FAMILY_MEMBER_DISCOUNT = 12;
/** Safety cap: no combination of discounts can go above this (%). */
const MAX_TOTAL_DISCOUNT = 35;
const MAX_STUDENTS = 8;
/** International format, digits only. */
const WHATSAPP_NUMBER = "93700000000";
const CONTACT_PATH = "/contact";

/** How many units of each currency equal 1 US dollar. Update these when rates change. */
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

/** Used only when the API does not return a currency list. */
const FALLBACK_CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "AED", name: "UAE Dirham", symbol: "AED" },
  { code: "SAR", name: "Saudi Riyal", symbol: "SAR" },
];

/** Used only when the API does not return sibling discounts. */
const FALLBACK_SIBLING_TIERS = [
  { children: 2, percentage: 10 },
  { children: 3, percentage: 15 },
  { children: 4, percentage: 20 },
  { children: 5, percentage: 25 },
];

/** Commitment discounts: pay for several months at once and save. */
const BILLING_OPTIONS: {
  id: BillingId;
  label: string;
  months: number;
  discount: number;
  badge?: string;
}[] = [
  { id: "monthly", label: "Monthly", months: 1, discount: 0 },
  { id: "quarterly", label: "3 months", months: 3, discount: 5 },
  { id: "semiannual", label: "6 months", months: 6, discount: 10, badge: "Popular" },
  { id: "annual", label: "12 months", months: 12, discount: 15, badge: "Best value" },
];

const PLAN_OPTIONS = [
  {
    id: "individual" as const,
    title: "Individual Learning",
    description: "Personal attention and a schedule designed around one student.",
    icon: GraduationCap,
    label: "1 student",
    perk: "One-to-one focus",
  },
  {
    id: "sibling" as const,
    title: "Sibling Learning",
    description: "Children learn together and the family saves on every extra child.",
    icon: Users,
    label: "2–8 children",
    perk: "Up to {max}% off",
    popular: true,
  },
  {
    id: "family" as const,
    title: "Family Learning",
    description: "A flexible arrangement for children and adults in one family.",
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
  noDiscounts: "Add a sibling or choose a longer billing plan to unlock discounts.",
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

/** Converts US dollars to a currency, with sensible rounding (whole tens for high-rate currencies). */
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

function calculate({ plan, students, weekly, duration, billing, tiers }: CalcInput) {
  const option = BILLING_OPTIONS.find((b) => b.id === billing) ?? BILLING_OPTIONS[0];
  const count = plan === "individual" ? 1 : Math.max(2, students);

  const perClassUsd = (BASE_HOURLY_RATE_USD * duration) / 60;
  const perStudentUsd = perClassUsd * weekly * WEEKS_PER_MONTH;

  const memberPct =
    plan === "sibling" ? tierPercent(count, tiers) : plan === "family" ? FAMILY_MEMBER_DISCOUNT : 0;

  const listUsd = perStudentUsd * count;
  const afterMembersUsd = perStudentUsd + perStudentUsd * (count - 1) * (1 - memberPct / 100);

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
    perClassEffectiveUsd: classesPerMonth > 0 ? effectiveUsd / classesPerMonth : 0,
    perStudentEffectiveUsd: effectiveUsd / count,
  };
}

/* ═══════════════════════════════════════════════════════════════════
 *  Small building blocks
 * ═══════════════════════════════════════════════════════════════════ */

function Diamond({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={className} fill="currentColor">
      <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2L10 0z" />
    </svg>
  );
}

/** Fades and rises into view once */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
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

/** Number that glides to its new value. Remount it (key) when the currency changes. */
function AnimatedAmount({ value, code, symbol }: { value: number; code: string; symbol?: string }) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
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

function StepLabel({ n, children, hint }: { n: number; children: ReactNode; hint?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[11px] font-bold text-[#10291E]">
          {n}
        </span>
        <span className="font-semibold text-[#1A2E22]">{children}</span>
      </div>
      {hint && <span className="text-xs text-[#6B7A71]">{hint}</span>}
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
          ? "border-[#1B4332] bg-gradient-to-b from-[#2A6148] to-[#1B4332] text-white shadow-md shadow-[#1B4332]/20 ring-1 ring-[#E8C766]/60"
          : "border-[#C59B38]/25 bg-white text-[#33443A] hover:border-[#C59B38] hover:bg-[#FBF6E6]"
      } ${className}`}
    >
      {children}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════════
 *  Main component
 * ═══════════════════════════════════════════════════════════════════ */

export function PricingGrid() {
  const { data: configuration, isLoading, isError, refetch } = usePricingPlans();
  const { list } = useLocalized();

  const [plan, setPlan] = useState<PlanType>("sibling");
  const [students, setStudents] = useState(2);
  const [weeklyChoice, setWeeklyChoice] = useState(3);
  const [durationChoice, setDurationChoice] = useState(30);
  const [billing, setBilling] = useState<BillingId>("quarterly");
  const [currencyChoice, setCurrencyChoice] = useState("USD");

  /* Values from the API, with safe fallbacks */
  const weeklyOptions = configuration?.weeklyFrequencies?.length ? configuration.weeklyFrequencies : [2, 3, 4, 5];
  const durationOptions = configuration?.classDurations?.length ? configuration.classDurations : [30, 45, 60];
  const currencies = configuration?.currencies?.length ? configuration.currencies : FALLBACK_CURRENCIES;
  const tiers: Tier[] = configuration?.siblingDiscounts?.length
    ? configuration.siblingDiscounts
    : FALLBACK_SIBLING_TIERS;
  const features = configuration ? list(configuration.features) : [];

  /* Make sure the selected values always exist in the lists */
  const weekly = weeklyOptions.includes(weeklyChoice) ? weeklyChoice : weeklyOptions[0];
  const duration = durationOptions.includes(durationChoice) ? durationChoice : durationOptions[0];
  const currency = currencies.find((c) => c.code === currencyChoice) ?? currencies[0];
  const code = currency.code;
  const symbol = currency.symbol;

  const maxTierPercent = Math.max(...tiers.map((t) => t.percentage), 0);

  /* The plan the customer is currently building */
  const result = useMemo(
    () => calculate({ plan, students, weekly, duration, billing, tiers }),
    [plan, students, weekly, duration, billing, tiers],
  );

  /* Live "from" price for every plan card, using the current schedule */
  const planPrices = useMemo(() => {
    const out = {} as Record<PlanType, number>;
    (["individual", "sibling", "family"] as PlanType[]).forEach((id) => {
      out[id] = calculate({ plan: id, students: Math.max(2, students), weekly, duration, billing, tiers }).effectiveUsd;
    });
    return out;
  }, [students, weekly, duration, billing, tiers]);

  /* Monthly price for each billing option, so the customer can compare them */
  const billingPrices = useMemo(
    () =>
      BILLING_OPTIONS.map((option) => ({
        option,
        usd: calculate({ plan, students, weekly, duration, billing: option.id, tiers }).effectiveUsd,
      })),
    [plan, students, weekly, duration, tiers],
  );

  const money = (usd: number, perClass = false) => fmt(toCurrency(usd, code, perClass), code, symbol);
  const amount = (usd: number) => toCurrency(usd, code);

  const selectPlan = (id: PlanType) => {
    setPlan(id);
    if (id === "individual") setStudents(1);
    else if (students < 2) setStudents(2);
  };

  const changeStudents = (delta: number) =>
    setStudents((current) => Math.min(MAX_STUDENTS, Math.max(2, current + delta)));

  const planTitle = PLAN_OPTIONS.find((p) => p.id === plan)?.title ?? "";

  /* Links: quote, trial and WhatsApp all carry the whole selection */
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

  /* ── Loading and error states ── */
  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto mb-10 h-10 w-72 animate-pulse rounded-lg bg-[#EFE9D6]" />
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-64 animate-pulse rounded-3xl bg-[#F3EEDC]" />
          ))}
        </div>
      </section>
    );
  }

  if (isError || !configuration) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <p className="font-semibold text-[#1A2E22]">{COPY.loadError}</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white ring-1 ring-[#E8C766]/60"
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
    result.billingPct > 0 ? fill(COPY.discountBilling, { label: result.billingLabel, pct: result.billingPct }) : null;

  return (
    <section id="pricing" className="relative overflow-hidden bg-[#F8F7F1] px-4 py-16 sm:px-6 sm:py-24">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -end-40 -top-40 h-96 w-96 rounded-full bg-[#CFE6CF]/60 blur-3xl" />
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
          <h2 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#1A2E22] sm:text-5xl lg:text-6xl">
            {COPY.titleLine1}
            <span className="block bg-gradient-to-r from-[#B8892B] via-[#E8C766] to-[#B8892B] bg-clip-text font-medium italic text-transparent">
              {COPY.titleLine2}
            </span>
          </h2>
          <div aria-hidden="true" className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C59B38]" />
            <Diamond className="size-4 text-[#C59B38]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C59B38]" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#4A5850] sm:text-lg">{COPY.subtitle}</p>
        </Reveal>

        {/* ───────── Step 1: plan cards with live prices ───────── */}
        <Reveal>
          <p className="mb-4 text-center text-xs font-bold tracking-[0.18em] text-[#8A6A1E] sm:text-start">
            {COPY.plansTitle}
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {PLAN_OPTIONS.map((option) => {
              const Icon = option.icon;
              const selected = plan === option.id;
              const perk = fill(option.perk, { max: maxTierPercent, pct: FAMILY_MEMBER_DISCOUNT });
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => selectPlan(option.id)}
                  aria-pressed={selected}
                  className={`group relative flex h-full flex-col rounded-[26px] p-px text-start transition duration-300 hover:-translate-y-1 ${
                    selected
                      ? "bg-gradient-to-br from-[#F6DD8E] via-[#C59B38] to-[#F6DD8E] shadow-[0_24px_50px_-20px_rgba(197,155,56,0.6)]"
                      : "bg-gradient-to-br from-[#E8C766]/50 via-[#C59B38]/10 to-[#E8C766]/40 hover:from-[#F6DD8E] hover:to-[#F6DD8E]"
                  }`}
                >
                  {option.popular && (
                    <span className="absolute -top-3 start-6 z-10 rounded-full bg-gradient-to-r from-[#C59B38] to-[#E8C766] px-3.5 py-1 text-[10px] font-bold tracking-wider text-[#10291E] shadow-md">
                      MOST POPULAR
                    </span>
                  )}
                  <span className="flex h-full w-full flex-col rounded-[25px] bg-gradient-to-b from-white to-[#FEFCF5] p-5 sm:p-6">
                    <span className="mb-4 flex items-start justify-between">
                      <span
                        className={`grid size-12 place-items-center rounded-2xl transition ${
                          selected
                            ? "bg-gradient-to-br from-[#2A6148] to-[#1B4332] text-[#E8C766]"
                            : "bg-[#EEF6EA] text-[#1B4332]"
                        }`}
                      >
                        <Icon size={24} strokeWidth={1.7} />
                      </span>
                      <span className="rounded-full bg-[#FBF6E6] px-3 py-1 text-xs font-medium text-[#6B5A22] ring-1 ring-[#C59B38]/25">
                        {option.label}
                      </span>
                    </span>

                    <span className="font-display text-xl font-bold text-[#1A2E22]">{option.title}</span>
                    <span className="mt-1.5 min-h-[3.25rem] text-sm leading-6 text-[#4A5850]">{option.description}</span>

                    {/* live price */}
                    <span className="mt-4 flex items-end justify-between border-t border-dashed border-[#C59B38]/30 pt-4">
                      <span>
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B7A71]">
                          {COPY.fromLabel}
                        </span>
                        <span className="font-display text-2xl font-bold text-[#1B4332]">
                          <AnimatedAmount key={code} value={amount(planPrices[option.id])} code={code} symbol={symbol} />
                          <span className="ms-1 text-xs font-medium text-[#6B7A71]">{COPY.perMonth}</span>
                        </span>
                      </span>
                      <span className="rounded-full bg-[#1B4332]/5 px-2.5 py-1 text-[11px] font-semibold text-[#1B4332] ring-1 ring-[#1B4332]/10">
                        {perk}
                      </span>
                    </span>

                    <span className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#1B4332]">
                        {selected ? "Selected plan" : "Choose this plan"}
                      </span>
                      <span
                        className={`grid size-8 place-items-center rounded-full transition ${
                          selected
                            ? "bg-[#1B4332] text-[#E8C766]"
                            : "bg-[#F3EEDC] text-[#8A6A1E] group-hover:bg-[#1B4332] group-hover:text-[#E8C766]"
                        }`}
                      >
                        {selected ? <Check size={16} /> : <ArrowRight size={16} className="rtl:rotate-180" />}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ───────── Builder + live summary ───────── */}
        <Reveal className="mt-10 sm:mt-12">
          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
            {/* Builder */}
            <div className="relative rounded-[2rem] border border-[#C59B38]/25 bg-white p-5 shadow-xl shadow-[#1B4332]/5 sm:p-9">
              <div className="mb-8">
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#8A6A1E]">{COPY.builderEyebrow}</span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#1A2E22] sm:text-3xl">{COPY.builderTitle}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6B7A71]">{COPY.builderText}</p>
              </div>

              {/* 1. Students */}
              {plan !== "individual" && (
                <div className="mb-8">
                  <StepLabel n={1} hint={plan === "sibling" ? COPY.stepStudentsSibling : COPY.stepStudentsFamily}>
                    {COPY.stepStudents}
                  </StepLabel>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Fewer students"
                      onClick={() => changeStudents(-1)}
                      disabled={students <= 2}
                      className="grid size-11 place-items-center rounded-xl border border-[#C59B38]/30 bg-white text-[#1B4332] transition hover:bg-[#FBF6E6] disabled:opacity-40"
                    >
                      <Minus size={18} />
                    </button>
                    <div className="grid h-11 min-w-[5.5rem] flex-1 place-items-center rounded-xl bg-[#FBF6E6] font-display text-xl font-bold text-[#1B4332] ring-1 ring-[#C59B38]/25 tabular-nums">
                      {students}
                    </div>
                    <button
                      type="button"
                      aria-label="More students"
                      onClick={() => changeStudents(1)}
                      disabled={students >= MAX_STUDENTS}
                      className="grid size-11 place-items-center rounded-xl border border-[#C59B38]/30 bg-white text-[#1B4332] transition hover:bg-[#FBF6E6] disabled:opacity-40"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  {/* Sibling savings ladder */}
                  {plan === "sibling" && (
                    <div className="mt-4">
                      <p className="mb-2 text-xs font-semibold text-[#6B7A71]">{COPY.siblingLadderTitle}</p>
                      <div className="flex flex-wrap gap-2">
                        {[...tiers]
                          .sort((a, b) => a.children - b.children)
                          .map((tier, i, all) => {
                            const active = result.memberPct === tier.percentage && students >= tier.children;
                            const isLast = i === all.length - 1;
                            return (
                              <span
                                key={tier.children}
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition ${
                                  active
                                    ? "bg-gradient-to-r from-[#F6DD8E] to-[#E8C766] text-[#10291E] ring-[#C59B38]"
                                    : "bg-[#FBF6E6] text-[#6B5A22] ring-[#C59B38]/25"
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
                <StepLabel n={plan === "individual" ? 1 : 2}>{COPY.stepWeekly}</StepLabel>
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                  {weeklyOptions.map((number) => (
                    <Segment key={number} selected={weekly === number} onClick={() => setWeeklyChoice(number)}>
                      {number}
                    </Segment>
                  ))}
                </div>
              </div>

              {/* 3. Duration */}
              <div className="mb-8">
                <StepLabel n={plan === "individual" ? 2 : 3}>{COPY.stepDuration}</StepLabel>
                <div className={`grid gap-2.5 sm:gap-3 ${durationOptions.length > 2 ? "grid-cols-3" : "grid-cols-2"}`}>
                  {durationOptions.map((minutes) => (
                    <Segment key={minutes} selected={duration === minutes} onClick={() => setDurationChoice(minutes)}>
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
                <StepLabel n={plan === "individual" ? 3 : 4}>{COPY.stepBilling}</StepLabel>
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
                            ? "border-[#1B4332] bg-gradient-to-b from-[#2A6148] to-[#1B4332] text-white shadow-md shadow-[#1B4332]/20 ring-1 ring-[#E8C766]/60"
                            : "border-[#C59B38]/25 bg-white text-[#33443A] hover:border-[#C59B38] hover:bg-[#FBF6E6]"
                        }`}
                      >
                        {option.badge && (
                          <span className="absolute -top-2.5 rounded-full bg-gradient-to-r from-[#C59B38] to-[#E8C766] px-2 py-0.5 text-[9px] font-bold tracking-wide text-[#10291E]">
                            {option.badge}
                          </span>
                        )}
                        <span className="text-sm font-bold">{option.label}</span>
                        <span
                          className={`mt-1 text-[11px] font-semibold ${selected ? "text-[#F0D27A]" : "text-[#8A6A1E]"}`}
                        >
                          {option.discount > 0 ? `Save ${option.discount}%` : "No commitment"}
                        </span>
                        <span className={`mt-1.5 text-xs tabular-nums ${selected ? "text-white/80" : "text-[#6B7A71]"}`}>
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
                <StepLabel n={plan === "individual" ? 4 : 5}>{COPY.stepCurrency}</StepLabel>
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
                            ? "border-[#C59B38] bg-gradient-to-r from-[#F6DD8E] to-[#E8C766] text-[#10291E] shadow-sm"
                            : "border-[#C59B38]/25 bg-white text-[#33443A] hover:border-[#C59B38] hover:bg-[#FBF6E6]"
                        }`}
                      >
                        {item.code}
                        <span className="ms-1.5 text-xs font-medium opacity-70">{item.symbol}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile: price bar that follows you while you build */}
              <div className="sticky bottom-3 z-30 mt-8 lg:hidden">
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#10291E] to-[#1B4332] p-3 ps-5 shadow-2xl shadow-black/30 ring-1 ring-[#E8C766]/50">
                  <div className="leading-tight">
                    <p className="font-display text-xl font-bold text-[#F6DD8E]">
                      <AnimatedAmount key={code} value={amount(result.effectiveUsd)} code={code} symbol={symbol} />
                      <span className="ms-1 text-xs font-medium text-white/60">{COPY.perMonth}</span>
                    </p>
                    {result.savingsPct >= 1 && (
                      <p className="text-[11px] text-emerald-200">
                        {COPY.youSave} {Math.round(result.savingsPct)}%
                      </p>
                    )}
                  </div>
                  <a
                    href={buildUrl("pricing")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#F6DD8E] to-[#C59B38] px-4 py-2.5 text-xs font-bold text-[#10291E]"
                  >
                    {COPY.stickyCta}
                    <ArrowRight size={14} className="rtl:rotate-180" />
                  </a>
                </div>
              </div>
            </div>

            {/* Live summary */}
            <aside className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1F5039] via-[#173A2B] to-[#10291E] p-6 text-white shadow-[0_40px_80px_-30px_rgba(16,41,30,0.7)] ring-1 ring-[#E8C766]/30 sm:p-9 lg:sticky lg:top-24">
              <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full border border-white/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -end-12 -top-12 size-48 rounded-full border border-white/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -start-16 size-56 rounded-full bg-[#E8C766]/10 blur-3xl" />

              <div className="relative">
                <div className="mb-4 flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#F0D27A]">
                  <BookOpen size={15} />
                  {COPY.summaryTitle}
                </div>
                <h3 className="font-display text-2xl font-bold sm:text-3xl">{planTitle}</h3>
                <p className="mt-1.5 text-sm text-emerald-100/75">{COPY.summaryText}</p>

                {/* Price */}
                <div className="my-6 rounded-2xl border border-[#E8C766]/30 bg-white/5 p-5 backdrop-blur">
                  <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
                    <span className="font-display text-4xl font-bold text-[#F6DD8E] sm:text-5xl">
                      <AnimatedAmount key={code} value={amount(result.effectiveUsd)} code={code} symbol={symbol} />
                    </span>
                    <span className="pb-1.5 text-sm text-emerald-100/70">{COPY.perMonth}</span>
                  </div>

                  {result.savingsUsd > 0.005 && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="text-sm text-emerald-100/60 line-through tabular-nums">{money(result.listUsd)}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F6DD8E] to-[#E8C766] px-2.5 py-1 text-xs font-bold text-[#10291E]">
                        <Sparkles size={12} />
                        {COPY.youSave} {money(result.savingsUsd)} ({Math.round(result.savingsPct)}%)
                      </span>
                    </div>
                  )}

                  <p className="mt-3 text-xs text-emerald-100/70">
                    {result.months > 1
                      ? fill(COPY.billedEvery, { months: result.months, total: money(result.cycleUsd) })
                      : COPY.billedMonthly}
                  </p>
                </div>

                {/* Breakdown */}
                <dl className="space-y-3 border-y border-white/15 py-5 text-sm">
                  {[
                    [COPY.rowStudents, String(result.count)],
                    [COPY.rowWeekly, `${weekly} per student`],
                    [COPY.rowDuration, `${duration} minutes`],
                    [COPY.rowMonthlyClasses, String(result.classesPerMonth)],
                    [COPY.rowPerClass, money(result.perClassEffectiveUsd, true)],
                    ...(result.count > 1 ? [[COPY.rowPerStudent, money(result.perStudentEffectiveUsd)]] : []),
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4">
                      <dt className="text-emerald-100/70">{label}</dt>
                      <dd className="font-semibold tabular-nums">{value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Discounts */}
                <div className="mt-5">
                  <p className="mb-2.5 text-[11px] font-bold tracking-wider text-[#F0D27A]">
                    {COPY.discountsTitle.toUpperCase()}
                  </p>
                  {memberDiscountLine || billingDiscountLine ? (
                    <ul className="space-y-2 text-sm">
                      {[memberDiscountLine, billingDiscountLine].filter(Boolean).map((line) => (
                        <li key={line} className="flex items-start gap-2 text-emerald-50">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#E8C766] text-[#10291E]">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-emerald-100/70">{COPY.noDiscounts}</p>
                  )}

                  {/* Savings meter */}
                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs text-emerald-100/70">
                      <span>{COPY.meterLabel}</span>
                      <span className="font-semibold tabular-nums text-[#F0D27A]">{Math.round(result.savingsPct)}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#C59B38] to-[#F6DD8E] transition-all duration-500"
                        style={{ width: `${Math.min(100, (result.savingsPct / MAX_TOTAL_DISCOUNT) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-7 space-y-3">
                  <a
                    href={buildUrl("pricing")}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#F6DD8E] to-[#C59B38] px-5 py-4 text-sm font-bold text-[#10291E] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_16px_36px_-12px_rgba(232,199,102,0.6)] transition hover:-translate-y-0.5"
                  >
                    {COPY.quoteButton}
                    <ArrowRight size={17} className="rtl:rotate-180" />
                  </a>

                  {configuration.trialAvailable && (
                    <a
                      href={buildUrl("free-trial")}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <BadgeCheck size={17} className="text-[#E8C766]" />
                      {COPY.trialButton}
                    </a>
                  )}

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#25D366]/20"
                  >
                    <MessageCircle size={17} className="text-[#25D366]" />
                    {COPY.whatsappButton}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </Reveal>

        {/* ───────── Perks and included features ───────── */}
        <Reveal className="mt-14 sm:mt-16">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 rounded-2xl border border-[#C59B38]/25 bg-white/80 p-4 shadow-sm backdrop-blur"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#F6DD8E] to-[#C59B38] text-[#10291E]">
                  <Icon size={19} />
                </span>
                <span className="text-sm font-semibold text-[#1A2E22]">{text}</span>
              </div>
            ))}
          </div>

          {features.length > 0 && (
            <div className="mt-12 text-center">
              <h3 className="font-display text-2xl font-bold text-[#1A2E22]">{COPY.featuresTitle}</h3>
              <div className="mt-7 grid gap-3 text-start sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature, index) => (
                  <div
                    key={`${feature}-${index}`}
                    className="flex items-center gap-3 rounded-2xl border border-[#C59B38]/20 bg-white p-4"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#EEF6EA] text-[#1B4332]">
                      <Check size={17} />
                    </span>
                    <span className="text-sm font-medium text-[#33443A]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-[#6B7A71]">{COPY.finePrint}</p>
        </Reveal>
      </div>
    </section>
  );
}
