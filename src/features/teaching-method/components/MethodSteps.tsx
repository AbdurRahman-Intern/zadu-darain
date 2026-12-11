import { useTranslation } from 'react-i18next';
import { BarChart3, ClipboardCheck, MessageSquareHeart, UserCheck, Video } from 'lucide-react';
import { cn } from '@/lib/cn';

const steps = [
  { key: 'assess', icon: ClipboardCheck },
  { key: 'select', icon: UserCheck },
  { key: 'lessons', icon: Video },
  { key: 'monitor', icon: BarChart3 },
  { key: 'feedback', icon: MessageSquareHeart },
] as const;

/** Numbered vertical journey. `tone="dark"` is used on emerald backgrounds. */
export function MethodSteps({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const { t } = useTranslation();
  const dark = tone === 'dark';
  return (
    <ol className="space-y-5">
      {steps.map(({ key, icon: Icon }, index) => (
        <li key={key} className="flex items-start gap-4">
          <span
            className={cn(
              'relative inline-flex size-12 shrink-0 items-center justify-center rounded-full border-2 font-display text-lg font-semibold',
              dark ? 'border-gold-500 bg-brand-700 text-gold-500' : 'border-gold-500 bg-white text-brand-900',
            )}
          >
            {index + 1}
          </span>
          <div>
            <h3 className={cn('flex items-center gap-2 font-sans text-base font-semibold', dark && 'text-ivory')}>
              <Icon aria-hidden="true" className={cn('size-4', dark ? 'text-gold-500' : 'text-brand-500')} />
              {t(`method.steps.${key}.title`)}
            </h3>
            <p className={cn('mt-0.5 text-sm', dark ? 'text-ivory/75' : 'text-ink-soft')}>{t(`method.steps.${key}.text`)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
