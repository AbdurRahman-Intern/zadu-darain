

import { teachers as allTeachers } from "@/data";
import { TeacherCard } from "./TeacherCard";

export function TeacherGrid({ limit }: { limit?: number }) {

  const teachers =
    typeof limit === "number" ? allTeachers.slice(0, limit) : allTeachers;

  return (
      <ul
        className="
          grid grid-cols-1 gap-6
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
        "
      >
        {teachers.map((teacher, index) => (
          <li key={teacher.id} className="min-w-0">
            <TeacherCard teacher={teacher} index={index} />
          </li>
        ))}
      </ul>
    
  );
}
