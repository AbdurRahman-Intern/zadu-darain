import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TeacherAvatar } from '@/components/illustrations/TeacherAvatar';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { useLocalized } from '@/hooks/useLocalized';
import type { Teacher } from '@/types';

export function TeacherPhoto({ teacher, index = 0, className }: { teacher: Teacher; index?: number; className?: string }) {
  const { text } = useLocalized();
  if (teacher.photoUrl) {
    return <img src={teacher.photoUrl} alt={text(teacher.name)} loading="lazy" className={className} />;
  }
  return <TeacherAvatar gender={teacher.gender} variant={index} className={className} />;
}

export function TeacherCard({ teacher, index }: { teacher: Teacher; index: number }) {
  const { t } = useTranslation();
  const { text } = useLocalized();
  return (
    <Card interactive className="group relative flex h-full flex-col overflow-hidden text-center">
      <TeacherPhoto teacher={teacher} index={index} className="aspect-[5/4] w-full object-cover" />
      <div className="flex flex-1 flex-col items-center p-5">
        <h3 className="text-lg">
          <Link to={`/teachers/${teacher.slug}`} className="after:absolute after:inset-0">
            {text(teacher.name)}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-gold-700">{text(teacher.specialities)}</p>
        {teacher.experienceYears !== null && (
          <p className="mt-1 text-xs text-ink-soft">{t('common.yearsExperience', { years: teacher.experienceYears })}</p>
        )}
        {teacher.isPlaceholder && <Badge tone="gold" className="mt-3">{t('common.sampleBadge')}</Badge>}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-900 group-hover:text-gold-700">
          {t('common.viewProfile')}
          <ArrowIcon />
        </span>
      </div>
    </Card>
  );
}
