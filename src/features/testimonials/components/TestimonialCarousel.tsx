import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Play, Quote } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { CardSkeletons, QueryState } from '@/components/ui/QueryState';
import { useLocalized } from '@/hooks/useLocalized';
import { cn } from '@/lib/cn';
import { useTestimonials } from '../hooks/useTestimonials';

/**
 * One testimonial at a time with previous/next buttons and dots.
 * No auto-rotation: moving content is hard to read and bad for accessibility.
 */
export function TestimonialCarousel() {
  const { t } = useTranslation();
  const { text } = useLocalized();
  const query = useTestimonials();
  const [index, setIndex] = useState(0);
  const items = query.data ?? [];
  const current = items[Math.min(index, Math.max(items.length - 1, 0))];

  const go = (delta: number) => setIndex((value) => (value + delta + items.length) % items.length);

  return (
    <QueryState
      isLoading={query.isLoading}
      isError={query.isError}
      isEmpty={items.length === 0}
      onRetry={() => void query.refetch()}
      loadingFallback={<CardSkeletons count={1} className="mx-auto max-w-3xl" />}
    >
      {current && (
        <div className="mx-auto max-w-3xl">
          <figure
            aria-live="polite"
            className="relative rounded-3xl border border-brand-900/5 bg-white p-8 shadow-card sm:p-10"
          >
            <Quote aria-hidden="true" className="mb-4 size-9 text-gold-500 rtl:-scale-x-100" />
            {current.type === 'video' && (
              <div className="mb-5 flex aspect-video items-center justify-center rounded-2xl bg-sage text-brand-900">
                {current.videoUrl ? (
                  <video className="size-full rounded-2xl" controls preload="none" src={current.videoUrl} />
                ) : (
                  <span className="flex items-center gap-2 font-medium">
                    <Play aria-hidden="true" className="size-6" />
                    {t('testimonials.videoSoon')}
                  </span>
                )}
              </div>
            )}
            <blockquote className="text-lg text-ink sm:text-xl">{text(current.quote)}</blockquote>
            <figcaption className="mt-6 flex flex-wrap items-center gap-3">
              <span className="font-semibold text-brand-900">{text(current.authorName)}</span>
              <Badge>{t(`testimonials.types.${current.type}`)}</Badge>
              {current.isPlaceholder && <Badge tone="gold">{t('common.sampleBadge')}</Badge>}
            </figcaption>
          </figure>

          {current.isPlaceholder && <p className="mt-3 text-center text-sm text-ink-soft">{t('testimonials.sampleNotice')}</p>}

          {items.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t('testimonials.previous')}
                className="inline-flex size-10 items-center justify-center rounded-full border border-brand-900/20 bg-white text-brand-900 hover:bg-sage"
              >
                <ChevronLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
              </button>
              <div className="flex gap-2">
                {items.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(dotIndex)}
                    aria-label={t('testimonials.goTo', { number: dotIndex + 1 })}
                    aria-current={dotIndex === index}
                    className={cn('h-2.5 rounded-full transition-all', dotIndex === index ? 'w-7 bg-brand-900' : 'w-2.5 bg-brand-900/25')}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t('testimonials.next')}
                className="inline-flex size-10 items-center justify-center rounded-full border border-brand-900/20 bg-white text-brand-900 hover:bg-sage"
              >
                <ChevronRight aria-hidden="true" className="size-5 rtl:rotate-180" />
              </button>
            </div>
          )}
        </div>
      )}
    </QueryState>
  );
}
