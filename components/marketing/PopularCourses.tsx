"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { CourseCard } from "@/components/ui/CourseCard";
import { courses, categories, type CourseCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

type TabValue = "all" | CourseCategory;

export function PopularCourses() {
  const [tab, setTab] = useState<TabValue>("all");

  const filtered =
    tab === "all" ? courses : courses.filter((c) => c.category === tab);

  return (
    <Section
      id="popular"
      eyebrow="Explore"
      title="Search courses"
      subtitle="Filter by category to find your next CEU, certification, or skill gap. Every card links to a full syllabus."
      align="center"
      className="bg-brand-50/40"
    >
      {/* Rydon-style pill tabs */}
      <div className="relative mb-10 flex justify-center">
        <div className="flex flex-wrap justify-center gap-2 rounded-full bg-white border border-ink-200 p-1.5 shadow-soft">
          <Tab value="all" current={tab} onClick={setTab}>
            All courses
          </Tab>
          {categories.map((cat) => (
            <Tab key={cat} value={cat} current={tab} onClick={setTab}>
              {cat}
            </Tab>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-ink-200 p-12 text-center text-ink-500 text-sm">
          No courses in this category yet — we're adding more every week.
        </div>
      )}
    </Section>
  );
}

function Tab({
  value,
  current,
  onClick,
  children,
}: {
  value: TabValue;
  current: TabValue;
  onClick: (v: TabValue) => void;
  children: React.ReactNode;
}) {
  const active = value === current;
  return (
    <button
      onClick={() => onClick(value)}
      className={cn(
        "px-4 h-9 rounded-full text-sm font-semibold transition whitespace-nowrap",
        active
          ? "bg-brand-700 text-white shadow-glow"
          : "text-ink-700 hover:text-brand-800"
      )}
    >
      {children}
    </button>
  );
}
