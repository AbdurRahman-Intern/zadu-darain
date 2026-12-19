import { courses as allCourses } from "@/data";
import { CourseCard } from "./CourseCard";

/** Renders the courses. `limit` is used on the homepage. */
export function CourseGrid({ limit }: { limit?: number }) {
  const courses = allCourses.slice(0, limit);
  return (
    /* 2 columns on phones keeps the page short; 4 on desktop */
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
      {courses.map((course, index) => (
        <li key={course.id}>
          <CourseCard course={course} index={index} />
        </li>
      ))}
    </ul>
  );
}
