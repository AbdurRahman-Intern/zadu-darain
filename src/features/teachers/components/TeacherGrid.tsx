import { CardSkeletons, QueryState } from '@/components/ui/QueryState';
import { useTeachers } from '../hooks/useTeachers';
import { TeacherCard } from './TeacherCard';

export function TeacherGrid({ limit }: { limit?: number }) {
  const query = useTeachers();
  const teachers = (query.data ?? []).slice(0, limit);
  return (
    <QueryState
      isLoading={query.isLoading}
      isError={query.isError}
      isEmpty={teachers.length === 0}
      onRetry={() => void query.refetch()}
      loadingFallback={<CardSkeletons count={limit ?? 4} />}
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {teachers.map((teacher, index) => (
          <li key={teacher.id}>
            <TeacherCard teacher={teacher} index={index} />
          </li>
        ))}
      </ul>
    </QueryState>
  );
}
