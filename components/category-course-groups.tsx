import type { Course } from "@/content/site";
import { CourseCard } from "@/components/course-card";

export type CourseGroup = {
  id: string;
  title: string;
  courses: Course[];
  /** Optional section heading shown once above this group when it changes. */
  section?: string;
};

export function CategoryCourseGroups({ groups }: { groups: CourseGroup[] }) {
  let lastSection: string | undefined;

  return (
    <div className="space-y-14">
      {groups.map((group) => {
        const showSection = Boolean(group.section && group.section !== lastSection);
        if (group.section) lastSection = group.section;

        return (
          <div key={group.id} id={group.id} className="scroll-mt-28">
            {showSection ? (
              <p className="mb-3 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#C08430]">
                {group.section}
              </p>
            ) : null}
            <div className="mb-5">
              <h3 className="font-sans text-[1.25rem] font-bold tracking-[-0.015em] text-[#001830] sm:text-[1.35rem]">
                {group.title}
              </h3>
            </div>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {group.courses.map((course) => (
                <li key={`${group.id}-${course.slug}`}>
                  <CourseCard course={course} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
