import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookOpenCheck, CalendarDays, Leaf, Star, Users } from 'lucide-react';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { Card } from '@/components/ui/Card';
import { CardSkeletons, QueryState } from '@/components/ui/QueryState';
import { useLocalized } from '@/hooks/useLocalized';
import type { ProgramKind } from '@/types';
import { usePrograms } from '../hooks/usePrograms';

const programIcons: Record<ProgramKind, typeof Star> = {
  weekly: CalendarDays,
  family: Users,
  revision: BookOpenCheck,
  special: Star,
  seasonal: Leaf,
};

export function ProgramGrid() {
  const { t } = useTranslation();
  const { text } = useLocalized();
  const query = usePrograms();
  const programs = query.data ?? [];
  return (
    <QueryState
      isLoading={query.isLoading}
      isError={query.isError}
      isEmpty={programs.length === 0}
      onRetry={() => void query.refetch()}
      loadingFallback={<CardSkeletons count={3} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" />}
    >
      {/* Flex + centring keeps an incomplete last row (5 items in 3 columns) balanced. */}
      <ul className="flex flex-wrap justify-center gap-5">
        {programs.map((program) => {
          const Icon = programIcons[program.kind];
          return (
            <li key={program.id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)]">
              <Card className="flex h-full flex-col p-6">
                <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-sage text-brand-900">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="text-xl">{text(program.title)}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-soft">{text(program.summary)}</p>
                <p className="mt-4 text-xs font-medium text-gold-700">
                  {t('programs.schedule')}: {text(program.schedule)}
                </p>
                <Link
                  to={`/contact?program=${program.kind}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-900 hover:text-gold-700"
                >
                  {t('programs.ask')}
                  <ArrowIcon />
                </Link>
              </Card>
            </li>
          );
        })}
      </ul>
    </QueryState>
  );
}
