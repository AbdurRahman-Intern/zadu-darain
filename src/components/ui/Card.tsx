import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds a lift-on-hover effect for cards that are links or clickable. */
  interactive?: boolean;
}

export function Card({ interactive, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-brand-900/5 bg-white shadow-card',
        interactive && 'transition duration-300 hover:-translate-y-1 hover:shadow-lift',
        className,
      )}
      {...rest}
    />
  );
}
