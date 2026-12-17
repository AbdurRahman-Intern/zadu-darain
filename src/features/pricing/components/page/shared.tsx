import type { ReactNode } from 'react';

/** Small gold label with a line on each side, used above section titles. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#8A5A16]">
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-[#C59B38]" />
      {children}
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-[#C59B38]" />
    </p>
  );
}

export type PlanKind = 'individual' | 'sibling' | 'family';
export const PLAN_KINDS: PlanKind[] = ['individual', 'sibling', 'family'];
