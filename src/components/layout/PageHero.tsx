import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { asset } from '@/lib/asset';
import { LeafSprig, MosqueSkyline } from '@/components/illustrations/Decor';

/** Banner photo per section, chosen from the first part of the address. */
const BANNERS: Record<string, string> = {
  about: 'hands',
  courses: 'desk',
  teachers: 'arcade',
  programs: 'garden',
  pricing: 'sunrise',
  faq: 'garden',
  contact: 'sunrise',
  'teaching-method': 'lesson',
};

export interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}

/** Shared banner for inner pages: breadcrumb, h1, subtitle, soft skyline. */
export function PageHero({ title, subtitle, crumbs, children }: PageHeroProps) {
  const { t } = useTranslation();
  const banner = BANNERS[useLocation().pathname.split('/')[1]];
  return (
    <div className="relative overflow-hidden bg-cream">
      <MosqueSkyline fill="#DCE8DB" className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-70" />
      {banner && (
        <img
          src={asset(`images/banners/${banner}.jpg`)}
          alt=""
          className="pointer-events-none absolute inset-y-0 end-0 hidden h-full w-1/2 object-cover md:block [mask-image:linear-gradient(to_right,transparent,black_55%)] rtl:[mask-image:linear-gradient(to_left,transparent,black_55%)]"
        />
      )}
      <LeafSprig className="pointer-events-none absolute -end-4 bottom-0 hidden h-40 opacity-60 lg:block rtl:-scale-x-100" />
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8">
        {crumbs && (
          <nav aria-label={t('common.breadcrumb')} className="mb-4 text-sm text-ink-soft">
            <ol className="flex flex-wrap items-center gap-1">
              <li>
                <Link className="hover:text-brand-900 hover:underline" to="/">
                  {t('common.home')}
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1">
                  <ChevronRight aria-hidden="true" className="size-4 rtl:rotate-180" />
                  {crumb.to ? (
                    <Link className="hover:text-brand-900 hover:underline" to={crumb.to}>
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-medium text-brand-900">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-3xl text-4xl sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-ink-soft">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}
