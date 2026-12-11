import { useTranslation } from 'react-i18next';
import { Check, Sparkles, User, Users } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { CardSkeletons, QueryState } from '@/components/ui/QueryState';
import { useLocalized } from '@/hooks/useLocalized';
import { cn } from '@/lib/cn';
import type { PricingPlan, PricingPlanKind } from '@/types';
import { usePricingPlans } from '../hooks/usePricingPlans';

const planIcons: Record<PricingPlanKind, typeof User> = { individual: User, family: Users, custom: Sparkles };
const ctaKeys: Record<PricingPlanKind, string> = {
  individual: 'pricing.getStarted',
  family: 'pricing.choosePlan',
  custom: 'pricing.contactUs',
};

function PriceLine({ plan }: { plan: PricingPlan }) {
  const { t } = useTranslation();
  if (!plan.price) return <p className="text-sm font-medium text-gold-700">{t('pricing.contactForPricing')}</p>;
  const key = plan.price.period === 'month' ? 'pricing.perMonth' : 'pricing.perClass';
  return <p className="text-lg font-semibold text-brand-900">{t(key, { amount: plan.price.amount, currency: plan.price.currency })}</p>;
}

function PricingCard({ plan }: { plan: PricingPlan }) {
  const { t } = useTranslation();
  const { text, list } = useLocalized();
  const Icon = planIcons[plan.kind];
  return (
    <div
      className={cn(
        'relative flex h-full flex-col rounded-3xl border bg-white p-7 text-center shadow-card',
        plan.highlighted ? 'border-gold-500 shadow-lift lg:-my-4 lg:py-11' : 'border-brand-900/10',
      )}
    >
      {plan.highlighted && (
        <span className="absolute inset-x-0 top-0 mx-auto w-fit -translate-y-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold text-brand-900">
          {t('pricing.mostPopular')}
        </span>
      )}
      <span className="mx-auto mb-3 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-sage text-brand-900">
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-2xl">{text(plan.name)}</h3>
      <p className="mt-1 text-sm text-ink-soft">{text(plan.tagline)}</p>
      <div className="my-4">
        <PriceLine plan={plan} />
      </div>
      <ul className="mx-auto mb-7 space-y-2.5 text-start text-sm">
        {list(plan.features).map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <ButtonLink to={`/contact?plan=${plan.kind}`} variant={plan.highlighted ? 'primary' : 'outline'} className="mt-auto w-full">
        {t(ctaKeys[plan.kind])}
      </ButtonLink>
    </div>
  );
}

export function PricingGrid() {
  const { t } = useTranslation();
  const query = usePricingPlans();
  const plans = query.data ?? [];
  return (
    <QueryState
      isLoading={query.isLoading}
      isError={query.isError}
      isEmpty={plans.length === 0}
      onRetry={() => void query.refetch()}
      loadingFallback={<CardSkeletons count={3} className="grid gap-6 lg:grid-cols-3" />}
    >
      <ul className="mx-auto grid max-w-5xl gap-8 pt-4 lg:grid-cols-3 lg:items-center">
        {plans.map((plan) => (
          <li key={plan.id} className="h-full">
            <PricingCard plan={plan} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-sm text-ink-soft">{t('pricing.note')}</p>
    </QueryState>
  );
}
