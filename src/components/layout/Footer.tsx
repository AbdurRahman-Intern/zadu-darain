import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { navItems } from '@/components/navigation/navItems';
import { courses } from '@/data';
import { useLocalized } from '@/hooks/useLocalized';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { brand } from '@/services/config/brand';
import { WhatsAppIcon, EmailIcon } from '@/components/ui/BrandIcons';

export function Footer() {
  const { t } = useTranslation();
  const whatsappUrl = buildWhatsAppUrl();
  const { text } = useLocalized();

  return (
    <footer className="relative mt-0 bg-[#1B3A2E] text-[#DCE8DB] border-t-4 border-[#C59B38]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <BrandLogo tone="light" />
          <p className="max-w-xs text-sm text-[#B9CDBF]">{t('footer.blurb')}</p>
        </div>

        <nav aria-label={t('footer.explore')}>
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-[#E8C766]">{t('footer.explore')}</h2>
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
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-[#E8C766]">{t('footer.popularCourses')}</h2>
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
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-wider text-[#E8C766]">{t('footer.contact')}</h2>
          <ul className="space-y-3 text-sm">
            {whatsappUrl && (
              <li className="flex items-center gap-2">
                <WhatsAppIcon aria-hidden="true" className="size-5 text-[#25D366]" />
                <a className="hover:text-white hover:underline" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {t('common.chatWhatsApp')}
                </a>
              </li>
            )}
            {brand.email && (
              <li className="flex items-center gap-2">
                <EmailIcon aria-hidden="true" className="size-5 text-[#E8C766]" />
                <a className="hover:text-white hover:underline" href={`mailto:${brand.email}`}>
                  {brand.email}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 text-[#E8C766]" />
              <span>{t('footer.online')}</span>
            </li>
          </ul>
          <p className="mt-4 text-xs text-[#9DB5A5]">{t('footer.placeholderNote')}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-[#9DB5A5]">
        {t('footer.rights', { year: new Date().getFullYear(), brand: brand.name })}
      </div>
    </footer>
  );
}
