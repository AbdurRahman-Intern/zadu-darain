import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { languageMeta, supportedLanguages, toLanguage } from '@/lib/i18n';
import { cn } from '@/lib/cn';

/** Dropdown to change language. Persistence is handled by the i18next language detector. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = toLanguage(i18n.resolvedLanguage);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('common.language')}: ${languageMeta[current].label}`}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-1.5 rounded-full border border-brand-900/15 bg-white px-3 py-2 text-sm font-medium text-brand-900 hover:bg-cream"
      >
        <Globe aria-hidden="true" className="size-4" />
        {/* Icon-only on phones to keep the header on one line; the aria-label still names the language. */}
        <span className="hidden sm:inline">{languageMeta[current].label}</span>
        <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t('common.language')}
          className="absolute end-0 top-full z-50 mt-2 min-w-40 overflow-hidden rounded-xl border border-brand-900/10 bg-white py-1 shadow-lift"
        >
          {supportedLanguages.map((code) => (
            <li key={code} role="option" aria-selected={code === current}>
              <button
                type="button"
                lang={code}
                onClick={() => {
                  void i18n.changeLanguage(code);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-start text-sm text-brand-900 hover:bg-sage/50"
              >
                {languageMeta[code].label}
                {code === current && <Check aria-hidden="true" className="size-4 text-gold-700" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
