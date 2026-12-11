import { useTranslation } from 'react-i18next';
import { Play } from 'lucide-react';
import { MosqueSkyline } from '@/components/illustrations/Decor';
import { env } from '@/services/config/env';

/**
 * Intro video area. Set VITE_INTRO_VIDEO_URL to an .mp4 to show a real player;
 * until then it shows an honest "coming soon" panel rather than a fake video.
 */
export function VideoPanel() {
  const { t } = useTranslation();
  if (env.introVideoUrl) {
    return (
      <video className="aspect-video w-full rounded-3xl bg-brand-900 shadow-lift" controls preload="none" aria-label={t('method.videoTitle')}>
        <source src={env.introVideoUrl} type="video/mp4" />
        {t('method.videoFallback')}
      </video>
    );
  }
  return (
    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-3xl bg-brand-900 shadow-lift">
      <MosqueSkyline fill="#315B48" className="absolute inset-x-0 bottom-0 w-full" />
      <div className="relative flex flex-col items-center gap-3 text-ivory">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-gold-500 text-brand-900">
          <Play aria-hidden="true" className="size-7 translate-x-0.5 rtl:-translate-x-0.5 rtl:-scale-x-100" />
        </span>
        <p className="font-medium">{t('method.videoTitle')}</p>
        <p className="text-sm text-ivory/70">{t('method.videoSoon')}</p>
      </div>
    </div>
  );
}
