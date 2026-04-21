import Link from "next/link";
import {
  Check,
  Star,
  Clock,
  Globe,
  FileCheck,
  Share2,
  Gift,
  Play,
  BookOpen,
  ChevronDown,
  FileText,
} from "lucide-react";
import { CourseArt } from "@/components/ui/CourseArt";
import { Badge } from "@/components/ui/Badge";
import type { Course } from "@/lib/data";

// -----------------------------------------------------------------------------
// Course Hero — Rydon-style soft-wash banner with breadcrumb, title, rating,
// instructor, meta row, and a sticky enroll card on the right.
// -----------------------------------------------------------------------------
export function CourseHero({ course }: { course: Course }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-100/40 border-b border-brand-100">
      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-20 pt-10 pb-14 lg:pb-20">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
          <div className="max-w-3xl">
            <nav className="flex items-center gap-1.5 text-xs text-ink-500 mb-5">
              <Link href="/dashboard" className="hover:text-ink-800">
                Dashboard
              </Link>
              <span>›</span>
              <Link href="/#popular" className="hover:text-ink-800">
                Catalog
              </Link>
              <span>›</span>
              <span className="text-ink-700 font-semibold">{course.category}</span>
            </nav>

            <Badge tint={course.tint} className="mb-4">
              {course.category} · {course.level}
            </Badge>

            <h1 className="text-display-xl font-display font-bold text-ink-900 tracking-tight">
              {course.title}
            </h1>

            <p className="mt-4 text-lg text-ink-600 leading-relaxed max-w-2xl">
              {course.summary}
            </p>

            <div className="mt-7 flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white flex items-center justify-center font-bold text-sm">
                {course.instructor
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <div className="text-xs text-ink-500">Taught by</div>
                <div className="text-sm font-bold text-ink-900">{course.instructor}</div>
              </div>
            </div>

            <div className="mt-6 flex items-center flex-wrap gap-4 text-sm text-ink-700">
              <span className="flex items-center gap-1">
                <Star size={14} className="fill-amber-400 text-amber-400" strokeWidth={0} />
                <span className="font-bold text-ink-900">{course.rating}</span>
                <span className="text-ink-500">
                  ({(course.learners / 1000).toFixed(1)}k ratings · {course.learners.toLocaleString()} enrolled)
                </span>
              </span>
            </div>

            <div className="mt-4 flex items-center flex-wrap gap-x-6 gap-y-2 text-xs text-ink-600">
              <span className="flex items-center gap-1.5">
                <BookOpen size={13} />
                {course.modules} modules
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} />
                {course.durationHours} hours
              </span>
              <span className="flex items-center gap-1.5">
                <Globe size={13} />
                English, Spanish
              </span>
              {course.ceuCredits > 0 && (
                <span className="flex items-center gap-1.5">
                  <FileCheck size={13} />
                  {course.ceuCredits} CEU · {course.accreditor}
                </span>
              )}
              <span className="text-ink-400">Updated {course.updated}</span>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <EnrollCard course={course} />
          </div>
        </div>
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Enroll Card — Rydon-style rounded card with play overlay, price, CTAs
// -----------------------------------------------------------------------------
export function EnrollCard({ course }: { course: Course }) {
  return (
    <div className="rounded-3xl bg-white border border-ink-200 shadow-lift p-4">
      <div className="relative mb-4">
        <CourseArt tint={course.tint} glyph={course.glyph} size="sm" category={course.category} />
        <button className="absolute inset-0 m-auto h-12 w-12 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-105 transition">
          <Play size={16} className="fill-brand-700 text-brand-700 ml-0.5" strokeWidth={0} />
        </button>
      </div>

      <div className="px-2 pb-2">
        <button className="w-full mb-2.5 inline-flex items-center justify-center h-12 rounded-xl bg-brand-700 text-white font-semibold hover:bg-brand-800 shadow-glow transition">
          Enroll now
        </button>
        <button className="w-full mb-4 inline-flex items-center justify-center h-11 rounded-xl border border-ink-200 text-ink-800 font-semibold hover:border-ink-300 hover:bg-ink-50 transition">
          Preview 2 lessons free
        </button>

        <div className="text-center text-[11px] text-ink-500 mb-4">
          Full lifetime access · Certificate included
        </div>

        <div className="border-t border-ink-100 pt-4">
          <div className="text-xs font-bold text-ink-700 uppercase tracking-wider mb-3">
            This course includes
          </div>
          <ul className="space-y-2 text-sm text-ink-700">
            <IncludeRow>{course.durationHours} hours on-demand video</IncludeRow>
            <IncludeRow>{course.modules} hands-on exercises</IncludeRow>
            <IncludeRow>Downloadable resources</IncludeRow>
            {course.ceuCredits > 0 && (
              <IncludeRow>
                {course.ceuCredits} CEU credits · {course.accreditor}
              </IncludeRow>
            )}
            <IncludeRow>Certificate of completion</IncludeRow>
          </ul>
        </div>

        <div className="mt-4 pt-4 border-t border-ink-100 flex gap-2 text-xs text-ink-600">
          <button className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-lg hover:bg-ink-50 transition">
            <Share2 size={12} /> Share
          </button>
          <button className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-lg hover:bg-ink-50 transition">
            <Gift size={12} /> Gift this course
          </button>
        </div>
      </div>
    </div>
  );
}

function IncludeRow({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-xs leading-relaxed">
      <Check size={13} className="text-success-700 mt-0.5 shrink-0" strokeWidth={2.5} />
      <span>{children}</span>
    </li>
  );
}

// -----------------------------------------------------------------------------
// What You'll Learn — 2-column checklist of outcomes
// -----------------------------------------------------------------------------
export function WhatYoullLearn({ course }: { course: Course }) {
  return (
    <section className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 py-12">
      <div className="rounded-3xl bg-white border border-ink-200 p-8 lg:p-10 shadow-soft">
        <h2 className="text-display-md font-display font-bold text-ink-900 mb-6">
          What you'll learn
        </h2>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-4">
          {course.outcomes.map((o, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="h-5 w-5 rounded-full bg-success-50 text-success-700 flex items-center justify-center shrink-0 mt-0.5">
                <Check size={11} strokeWidth={3} />
              </div>
              <span className="text-sm text-ink-700 leading-relaxed">{o}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Skills chips
// -----------------------------------------------------------------------------
export function Skills({ course }: { course: Course }) {
  return (
    <section className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 py-10">
      <h2 className="text-xl font-display font-bold text-ink-900 mb-5">Skills you'll gain</h2>
      <div className="flex flex-wrap gap-2">
        {course.skills.map((s) => (
          <span
            key={s}
            className="inline-flex items-center px-3.5 h-8 rounded-full bg-white border border-ink-200 text-sm text-ink-800 hover:border-brand-300 hover:text-brand-800 transition"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// About
// -----------------------------------------------------------------------------
export function AboutCourse({ course }: { course: Course }) {
  return (
    <section className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 py-10">
      <h2 className="text-xl font-display font-bold text-ink-900 mb-5">About this course</h2>
      <p className="text-base text-ink-700 leading-relaxed max-w-4xl">{course.about}</p>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Syllabus — collapsible sections (first 2 expanded by default)
// -----------------------------------------------------------------------------
export function Syllabus({ course }: { course: Course }) {
  if (course.syllabus.length === 0) {
    return null;
  }

  const totalLectures = course.syllabus.reduce((sum, s) => sum + s.lectures, 0);
  const totalMinutes = course.syllabus.reduce((sum, s) => sum + s.minutes, 0);

  return (
    <section className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 py-10">
      <h2 className="text-display-md font-display font-bold text-ink-900 mb-2">
        Course syllabus
      </h2>
      <p className="text-sm text-ink-600 mb-6">
        {course.syllabus.length} sections · {totalLectures} lectures · {totalMinutes} min total
      </p>

      <div className="rounded-2xl border border-ink-200 bg-white overflow-hidden">
        {course.syllabus.map((section, idx) => (
          <details
            key={section.index}
            open={idx < 2}
            className="group border-b border-ink-100 last:border-0"
          >
            <summary className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-ink-50 transition list-none">
              <span className="inline-flex items-center justify-center h-7 px-3 rounded-md bg-brand-50 text-brand-800 text-xs font-bold">
                Section {section.index}
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-ink-900 text-sm leading-tight">
                  {section.title}
                </div>
                <div className="text-xs text-ink-500 mt-0.5">{section.subtitle}</div>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-xs text-ink-500 whitespace-nowrap">
                <span>{section.lectures} lectures</span>
                <span>~{section.minutes} min</span>
              </div>
              <ChevronDown
                size={16}
                className="text-ink-400 group-open:rotate-180 transition-transform"
              />
            </summary>

            <div className="px-5 pb-4 pt-1 bg-ink-50/40">
              <div className="divide-y divide-ink-100 border-l-2 border-brand-100 pl-4 ml-12">
                {section.lessons.map((l, i) => {
                  const Icon = l.type === "video" ? Play : l.type === "quiz" ? FileCheck : FileText;
                  return (
                    <div key={i} className="flex items-center gap-3 py-2.5">
                      <Icon size={13} className="text-brand-600 shrink-0" strokeWidth={2} />
                      <span className="flex-1 text-sm text-ink-700">{l.title}</span>
                      <span className="text-xs text-ink-500 tabular-nums">{l.length}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Instructor
// -----------------------------------------------------------------------------
export function Instructor({ course }: { course: Course }) {
  return (
    <section className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 py-10">
      <h2 className="text-xl font-display font-bold text-ink-900 mb-6">Instructor</h2>
      <div className="flex gap-5 max-w-3xl">
        <div className="h-20 w-20 shrink-0 rounded-full bg-gradient-to-br from-brand-400 to-brand-800 text-white flex items-center justify-center font-bold text-xl">
          {course.instructor
            .split(" ")
            .map((w) => w[0])
            .slice(0, 2)
            .join("")}
        </div>
        <div>
          <div className="text-lg font-display font-bold text-ink-900">{course.instructor}</div>
          <div className="text-sm text-ink-600">{course.instructorTitle}</div>

          <div className="mt-3 flex items-center gap-5 text-xs text-ink-700">
            <span className="flex items-center gap-1">
              <Star size={12} className="fill-amber-400 text-amber-400" strokeWidth={0} />
              <span className="font-bold">{course.rating} rating</span>
            </span>
            <span>{(course.learners / 1000).toFixed(1)}k+ students</span>
            <span>8 courses</span>
          </div>

          <p className="mt-4 text-sm text-ink-600 leading-relaxed">
            Board-certified clinician with 15+ years of hospital experience and a passion for
            making healthcare compliance approachable. Frequent speaker at ANCC and APA
            conferences.
          </p>
        </div>
      </div>
    </section>
  );
}
