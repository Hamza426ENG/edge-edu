"use client";

import Link from "next/link";
import { Star, Clock, Award, Heart, Play } from "lucide-react";
import { CourseArt } from "./CourseArt";
import { Badge } from "./Badge";
import type { Course } from "@/lib/data";
import { cn } from "@/lib/utils";

// Rydon-style course card: full-bleed colorful cover, play button overlay,
// category chip top-left, heart top-right, title + instructor + rating + meta.
export function CourseCard({
  course,
  featured = false,
  className,
}: {
  course: Course;
  featured?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/courses/${course.id}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-white border border-ink-200 transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-lift hover:border-brand-200",
        featured && "shadow-soft",
        className
      )}
    >
      <div className="relative">
        <CourseArt
          tint={course.tint}
          glyph={course.glyph}
          size="md"
          category={course.category}
          className="rounded-none"
        />

        {/* Play overlay — shows on hover */}
        <div className="absolute inset-0 bg-ink-900/0 group-hover:bg-ink-900/20 transition-colors flex items-center justify-center">
          <div className="h-12 w-12 rounded-full bg-white/95 backdrop-blur shadow-lift flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition">
            <Play size={16} className="fill-brand-700 text-brand-700 ml-0.5" strokeWidth={0} />
          </div>
        </div>

        {/* Category chip */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <Badge tint={course.tint === "amber" ? "amber" : course.tint === "teal" ? "teal" : course.tint === "rose" ? "rose" : course.tint === "sky" ? "sky" : course.tint === "emerald" ? "emerald" : "violet"}>
            {course.category}
          </Badge>
        </div>

        {/* Heart bookmark */}
        <button
          aria-label="Save to favorites"
          onClick={(e) => {
            e.preventDefault();
          }}
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 backdrop-blur hover:bg-white flex items-center justify-center shadow-sm transition"
        >
          <Heart size={14} className="text-ink-600 hover:text-danger-600 transition" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 px-5 py-4">
        <h3 className="font-display font-bold text-ink-900 leading-snug line-clamp-2 group-hover:text-brand-800 transition-colors">
          {course.title}
        </h3>
        <div className="text-xs text-ink-500 truncate">{course.instructor}</div>

        <div className="mt-1 flex items-center gap-2 text-xs text-ink-600">
          <span className="flex items-center gap-1">
            <Star size={12} className="fill-amber-400 text-amber-400" strokeWidth={0} />
            <span className="font-bold text-ink-900">{course.rating}</span>
            <span className="text-ink-400">({(course.learners / 1000).toFixed(1)}k)</span>
          </span>
          <span className="h-1 w-1 rounded-full bg-ink-200" />
          <span className="flex items-center gap-1">
            <Clock size={12} strokeWidth={2} />
            {course.durationHours}h
          </span>
          <span className="h-1 w-1 rounded-full bg-ink-200" />
          <span>{course.level}</span>
        </div>

        <div className="mt-auto pt-3 border-t border-ink-100 flex items-center justify-between">
          {course.ceuCredits > 0 ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-success-700">
              <Award size={12} strokeWidth={2.5} />
              {course.ceuCredits} CEU · {course.accreditor}
            </span>
          ) : (
            <span className="text-[11px] font-semibold text-ink-500">{course.modules} modules</span>
          )}
          <span className="text-sm font-bold text-brand-800">Free</span>
        </div>
      </div>
    </Link>
  );
}
