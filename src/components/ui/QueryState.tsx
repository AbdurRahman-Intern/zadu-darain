import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircle, Inbox, Loader2 } from 'lucide-react';
import { Button } from './Button';

interface QueryStateProps {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  onRetry?: () => void;
  /** Optional custom loading placeholder (e.g. skeleton cards). */
  loadingFallback?: ReactNode;
  emptyMessage?: string;
  children: ReactNode;
}

/**
 * Wraps any data-driven block and renders the right state:
 * loading, error (with retry), empty, or the real content.
 */
export function QueryState({ isLoading, isError, isEmpty, onRetry, loadingFallback, emptyMessage, children }: QueryStateProps) {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div role="status" aria-live="polite">
        {loadingFallback ?? (
          <div className="flex items-center justify-center gap-3 py-16 text-ink-soft">
            <Loader2 aria-hidden="true" className="size-6 animate-spin" />
            <span>{t('common.loading')}</span>
          </div>
        )}
        <span className="sr-only">{t('common.loading')}</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 py-12 text-center">
        <AlertCircle aria-hidden="true" className="size-10 text-gold-700" />
        <h3 className="text-xl">{t('common.errorTitle')}</h3>
        <p className="text-ink-soft">{t('common.errorText')}</p>
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            {t('common.retry')}
          </Button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-12 text-center">
        <Inbox aria-hidden="true" className="size-10 text-brand-500" />
        <h3 className="text-xl">{t('common.emptyTitle')}</h3>
        <p className="text-ink-soft">{emptyMessage ?? t('common.emptyText')}</p>
      </div>
    );
  }

  return <>{children}</>;
}

/** Grey placeholder blocks shown while card grids load. */
export function CardSkeletons({ count = 4, className }: { count?: number; className?: string }) {
  return (
    <div className={className ?? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-4'} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="h-56 animate-pulse rounded-2xl bg-sage/60" />
      ))}
    </div>
  );
}
