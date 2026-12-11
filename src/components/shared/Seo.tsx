import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { brand } from '@/services/config/brand';

interface SeoProps {
  title: string;
  description: string;
}

/** Sets the title and meta tags in <head>. Reuses existing tags so nothing is duplicated. */
function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function Seo({ title, description }: SeoProps) {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    const fullTitle = pathname === '/' ? `${brand.name} | ${title}` : `${title} | ${brand.name}`;
    const url = `${brand.siteUrl}${pathname}`;
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:locale', i18n.resolvedLanguage ?? 'en');
    setMeta('property', 'og:image', `${brand.siteUrl}/og-image.svg`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, pathname, i18n.resolvedLanguage]);

  return null;
}
