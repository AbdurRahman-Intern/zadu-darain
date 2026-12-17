import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Seo } from '@/components/shared/Seo';
import { PlanBuilder, type BuilderState } from '@/features/pricing/components/page/PlanBuilder';
import { PlanCards } from '@/features/pricing/components/page/PlanCards';
import { PricingBottom } from '@/features/pricing/components/page/PricingBottom';
import { PricingHero } from '@/features/pricing/components/page/PricingHero';
import { PLAN_KINDS, type PlanKind } from '@/features/pricing/components/page/shared';
import { usePricingPlans } from '@/features/pricing/hooks/usePricingPlans';

const pick = (value: string | null, allowed: number[], fallback: number) => {
  const n = Number(value);
  return allowed.includes(n) ? n : fallback;
};

export default function PricingPage() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const { data: configuration } = usePricingPlans();

  const queryPlan = params.get('plan') as PlanKind | null;
  const [state, setState] = useState<BuilderState>(() => {
    const plan = queryPlan && PLAN_KINDS.includes(queryPlan) ? queryPlan : 'sibling';
    return {
      plan,
      students: plan === 'individual' ? 1 : pick(params.get('students'), [2, 3, 4, 5], 3),
      weekly: pick(params.get('weekly'), [2, 3, 4, 5], 3),
      duration: pick(params.get('duration'), [30, 60], 30),
      currency: params.get('currency') ?? 'USD',
    };
  });

  const choosePlan = (plan: PlanKind) => {
    setState((s) => ({ ...s, plan, students: plan === 'individual' ? 1 : Math.max(2, s.students) }));
    document.getElementById('builder')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <>
      <Seo title={t('seo.pricing.title')} description={t('seo.pricing.description')} />
      <PricingHero />
      <PlanCards selected={state.plan} onSelect={choosePlan} />
      <PlanBuilder value={state} onChange={setState} currencies={configuration?.currencies} />
      <PricingBottom />
    </>
  );
}
