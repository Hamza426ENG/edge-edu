import { notFound } from "next/navigation";
import {
  CourseHero,
  WhatYoullLearn,
  Skills,
  AboutCourse,
  Syllabus,
  Instructor,
} from "@/components/course/CourseSections";
import { courses, getCourse } from "@/lib/data";

export function generateStaticParams() {
  return courses.map((c) => ({ id: c.id }));
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const course = getCourse(params.id);
  if (!course) notFound();

  return (
    <div className="bg-white min-h-screen">
      <CourseHero course={course} />
      <WhatYoullLearn course={course} />
      <Skills course={course} />
      <AboutCourse course={course} />
      <Syllabus course={course} />
      <Instructor course={course} />
    </div>
  );
}
