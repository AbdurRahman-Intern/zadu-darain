import { Loader2 } from 'lucide-react';

/** Shown while the first lazy route chunk loads. Kept free of i18n so it can render instantly. */
export function RouteFallback() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-screen items-center justify-center bg-ivory text-brand-700">
      <Loader2 aria-hidden="true" className="size-8 animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
