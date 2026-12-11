import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { navItems } from '@/components/navigation/navItems';
import { useCourses } from '@/features/courses/hooks/useCourses';
import { useLocalized } from '@/hooks/useLocalized';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { brand } from '@/services/config/brand';

export function Footer() {
  const { t } = useTranslation();
  const { text } = useLocalized();
  const { data: courses } = useCourses();

  return (
    <footer className="relative mt-0 bg-brand-900 text-ivory/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <BrandLogo tone="light" />
          <p className="max-w-xs text-sm text-ivory/75">{t('footer.blurb')}</p>
        </div>

        <nav aria-label={t('footer.explore')}>
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-gold-500">{t('footer.explore')}</h2>
          <ul className="space-y-2 text-sm">
            {navItems
              .filter((item) => item.to !== '/')
              .map((item) => (
                <li key={item.to}>
                  <Link className="hover:text-white hover:underline" to={item.to}>
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            <li>
              <Link className="hover:text-white hover:underline" to="/teaching-method">
                {t('nav.teachingMethod')}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t('footer.popularCourses')}>
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-gold-500">{t('footer.popularCourses')}</h2>
          <ul className="space-y-2 text-sm">
            {(courses ?? []).slice(0, 6).map((course) => (
              <li key={course.id}>
                <Link className="hover:text-white hover:underline" to={`/courses/${course.slug}`}>
                  {text(course.title)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-gold-500">{t('footer.contact')}</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MessageCircle aria-hidden="true" className="size-4 text-gold-500" />
              <a className="hover:underline" href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                {t('common.chatWhatsApp')}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail aria-hidden="true" className="size-4 text-gold-500" />
              <a className="hover:underline" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 text-gold-500" />
              <span>{t('footer.online')}</span>
            </li>
          </ul>
          <p className="mt-4 text-xs text-ivory/55">{t('footer.placeholderNote')}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-ivory/65">
        {t('footer.rights', { year: new Date().getFullYear(), brand: brand.name })}
      </div>
    </footer>
  );
}
