import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CourseFormatCards } from "@/components/course-format-cards";
import { CourseLanding } from "@/components/course-landing";
import { JsonLd } from "@/components/json-ld";
import { LiveFormatCards } from "@/components/live-format-cards";
import { courses, getCourse } from "@/content/site";
import { heroImageForCourse } from "@/lib/course-media";
import {
  breadcrumbJsonLd,
  courseJsonLd,
  pageMetadata,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return courses
    .filter((course) => course.published)
    .map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) {
    return { title: "Course" };
  }

  return pageMetadata({
    title: course.seoTitle,
    description: course.benefit,
    path: `/courses/${course.slug}`,
    image: heroImageForCourse(course),
    imageAlt: course.title,
  });
}

async function CourseDetail({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) {
    notFound();
  }

  const categoryCrumb = course.categoryIds.includes("international-business")
    ? {
        name: "International Business",
        path: "/international-business",
      }
    : course.categoryIds.includes("professional-development")
      ? {
          name: "Professional Development",
          path: "/professional-development",
        }
      : {
          name: "Florida Real Estate",
          path: "/florida-real-estate",
        };

  return (
    <>
      <JsonLd data={courseJsonLd(course)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          categoryCrumb,
          { name: course.title, path: `/courses/${course.slug}` },
        ])}
      />
      <CourseLanding
        course={course}
        formatCards={
          course.formats.some(
            (f) => f.format === "livestream" || f.format === "classroom",
          ) ? (
            // The usual cards show until the class dates arrive.
            <Suspense fallback={<CourseFormatCards course={course} />}>
              <LiveFormatCards course={course} />
            </Suspense>
          ) : undefined
        }
      />
    </>
  );
}

export default function CourseDetailPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <CourseDetail params={params} />
    </Suspense>
  );
}
