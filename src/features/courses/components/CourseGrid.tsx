import { CardSkeletons, QueryState } from "@/components/ui/QueryState";
import { useCourses } from "../hooks/useCourses";
import { CourseCard } from "./CourseCard";

/** Loads courses and renders them. `limit` is used on the homepage. */
export function CourseGrid({ limit }: { limit?: number }) {
  const query = useCourses();
  const courses = (query.data ?? []).slice(0, limit);
  return (
    <QueryState
      isLoading={query.isLoading}
      isError={query.isError}
      isEmpty={courses.length === 0}
      onRetry={() => void query.refetch()}
      loadingFallback={<CardSkeletons count={limit ?? 8} />}
    >
      {/* 2 columns on phones keeps the page short; 4 on desktop */}
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {courses.map((course, index) => (
          <li key={course.id}>
            <CourseCard course={course} index={index} />
          </li>
        ))}
      </ul>
    </QueryState>
  );
}
