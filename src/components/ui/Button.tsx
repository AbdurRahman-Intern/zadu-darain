import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'outline' | 'gold' | 'light' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 ' +
  'disabled:cursor-not-allowed disabled:opacity-60 active:translate-y-px';

const variants: Record<Variant, string> = {
  primary: 'bg-brand-900 text-white shadow-card hover:bg-brand-700 hover:shadow-lift',
  outline: 'border-2 border-brand-900 bg-transparent text-brand-900 hover:bg-brand-900 hover:text-white',
  gold: 'bg-gold-500 text-brand-900 shadow-card hover:brightness-105 hover:shadow-lift',
  light: 'bg-white text-brand-900 shadow-card hover:bg-cream',
  ghost: 'text-brand-900 hover:bg-sage/60',
};

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md', extra?: string) =>
  cn(base, variants[variant], sizes[size], extra);

interface StyleProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant,
  size,
  className,
  children,
  type = 'button',
  ...rest
}: StyleProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

/** Internal navigation button (React Router). */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...rest
}: StyleProps & Omit<LinkProps, 'className' | 'children'>) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

/** External link button (WhatsApp, email). Opens safely in a new tab when asked. */
export function ButtonAnchor({
  variant,
  size,
  className,
  children,
  ...rest
}: StyleProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
