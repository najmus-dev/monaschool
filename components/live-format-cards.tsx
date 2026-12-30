import { connection } from "next/server";
import type { Course } from "@/content/site";
import { listOpenClasses, type OpenClass } from "@/lib/registrations";
import { CourseFormatCards } from "./course-format-cards";

/** The course's format cards, with the class dates published in admin. */
export async function LiveFormatCards({ course }: { course: Course }) {
  await connection();

  let classes: OpenClass[] = [];
  try {
    classes = await listOpenClasses(course.slug);
  } catch (error) {
    // The page still works without the database.
    console.error("[course classes]", error);
  }

  return <CourseFormatCards course={course} classes={classes} />;
}
