import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { brand } from '@/services/config/brand';
import { cn } from '@/lib/cn';

/** The logo mark. Replace this SVG when the final academy logo is ready. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#511E34" />
      <path d="M10 38V26a14 14 0 0 1 28 0v12z" fill="#F9EFF2" />
      <path d="M24 6v5" stroke="#C69A53" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M18 38V28a6 6 0 0 1 12 0v10z" fill="#511E34" />
      <path d="M4 38h40" stroke="#C69A53" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BrandLogo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const { t } = useTranslation();
  return (
    <Link to="/" className={cn('flex items-center gap-2.5', className)} aria-label={`${brand.name} - ${t('nav.home')}`}>
      <LogoMark className="size-10" />
      <span className="leading-tight">
        <span className={cn('block font-display text-lg font-semibold', tone === 'dark' ? 'text-brand-900' : 'text-ivory')}>
          {brand.name}
        </span>
        <span className={cn('hidden text-[0.7rem] font-medium tracking-wide min-[420px]:block', tone === 'dark' ? 'text-gold-700' : 'text-gold-500')}>
          {t('hero.eyebrow')}
        </span>
      </span>
    </Link>
  );
}
