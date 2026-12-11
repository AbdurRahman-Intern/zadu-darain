import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Badge({ children, tone = 'sage', className }: { children: ReactNode; tone?: 'sage' | 'gold'; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        tone === 'sage' ? 'bg-sage text-brand-900' : 'bg-gold-500/20 text-gold-700',
        className,
      )}
    >
      {children}
    </span>
  );
}
