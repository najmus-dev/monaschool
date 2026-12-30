import { courses } from "@/content/site";

export type LiveFormat = "livestream" | "classroom";

export const formatNames: Record<LiveFormat, string> = {
  livestream: "Livestream",
  classroom: "Classroom",
};

/** Courses that offer a Zoom or in-person format, taken from the catalog. */
export function liveCourseOptions() {
  return courses
    .filter((course) => course.published)
    .map((course) => ({
      slug: course.slug,
      title: course.title,
      formats: course.formats
        .filter((f) => f.format === "livestream" || f.format === "classroom")
        .map((f) => ({
          format: f.format as LiveFormat,
          price: f.priceCents / 100,
        })),
    }))
    .filter((course) => course.formats.length > 0);
}

export function courseTitle(slug: string) {
  return courses.find((course) => course.slug === slug)?.title ?? slug;
}


/** Mona's internal scheduling restrictions for Q1 2027. Never shown publicly. */
export function blockedReason(start: string, end: string, format: LiveFormat, endTime: string) {
  const overlaps = (from: string, to: string) => start <= to && end >= from;
  if (overlaps("2027-01-20", "2027-01-22")) {
    return "January 20 to 22 is blocked. No training can be scheduled.";
  }
  if (overlaps("2027-02-08", "2027-03-10") && (format === "classroom" || endTime > "18:00")) {
    return "February 8 to March 10 allows daytime virtual classes only (Ramadan and Eid).";
  }
  return null;
}
