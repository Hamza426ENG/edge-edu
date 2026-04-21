"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BookOpen, Plus, Search, Filter, MoreHorizontal, Users, Award } from "lucide-react";
import { PageHeader, ProgressBar, FilterPill } from "@/components/admin/Widgets";
import { Badge } from "@/components/ui/Badge";
import { CourseArt } from "@/components/ui/CourseArt";
import { courseStats } from "@/lib/admin-data";
import { categories } from "@/lib/data";

export default function AdminCourses() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [status, setStatus] = useState<"All" | "Published" | "Draft" | "Archived">("All");

  const filtered = useMemo(() => {
    return courseStats.filter((c) => {
      if (category !== "All" && c.course.category !== category) return false;
      if (status !== "All" && c.status !== status) return false;
      if (query && !c.course.title.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [query, category, status]);

  const totals = useMemo(() => {
    return courseStats.reduce(
      (s, c) => ({
        enrolled: s.enrolled + c.enrolled,
        completed: s.completed + c.completed,
        active: s.active + c.active,
      }),
      { enrolled: 0, completed: 0, active: 0 }
    );
  }, []);

  return (
    <div className="p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
      <PageHeader
        title="Courses"
        subtitle="Build, publish, and analyse your catalog. All CEU credits are validated by accreditor before release."
        actions={
          <Link
            href="/admin/courses/new"
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition"
          >
            <Plus size={14} strokeWidth={2.5} />
            New course
          </Link>
        }
      />

      {/* Quick stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MiniStat label="Courses" value={courseStats.length} sub="in catalog" icon={BookOpen} />
        <MiniStat label="Total enrollments" value={totals.enrolled.toLocaleString()} sub="all time" icon={Users} />
        <MiniStat label="Active learners" value={totals.active.toLocaleString()} sub="in progress" icon={Users} />
        <MiniStat label="Completions" value={totals.completed.toLocaleString()} sub="all time" icon={Award} />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[240px] max-w-md h-10 rounded-xl border border-ink-200 bg-white px-3 flex items-center gap-2">
          <Search size={15} className="text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses by title…"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-400"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <FilterPill label="All" active={category === "All"} count={courseStats.length} onClick={() => setCategory("All")} />
          {categories.map((cat) => (
            <FilterPill
              key={cat}
              label={cat}
              active={category === cat}
              count={courseStats.filter((c) => c.course.category === cat).length}
              onClick={() => setCategory(cat)}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          <span className="text-[10px] font-bold uppercase tracking-wide text-ink-400">Status</span>
          {(["All", "Published", "Draft"] as const).map((s) => (
            <FilterPill key={s} label={s} active={status === s} onClick={() => setStatus(s)} />
          ))}
        </div>
      </div>

      {/* Course table */}
      <div className="rounded-2xl bg-white border border-ink-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-[11px] uppercase tracking-wide text-ink-500 font-bold">
            <tr>
              <th className="text-left font-bold px-5 py-3">Course</th>
              <th className="text-left font-bold px-3 py-3">Category</th>
              <th className="text-left font-bold px-3 py-3 w-44">Enrollment</th>
              <th className="text-left font-bold px-3 py-3 w-36">Completion</th>
              <th className="text-left font-bold px-3 py-3">Avg score</th>
              <th className="text-left font-bold px-3 py-3">Rating</th>
              <th className="text-left font-bold px-3 py-3">Status</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((c) => (
              <tr key={c.courseId} className="hover:bg-ink-50/60 transition">
                <td className="px-5 py-4">
                  <Link href={`/admin/courses/${c.courseId}`} className="flex items-center gap-3 group">
                    <div className="h-10 w-14 rounded-lg overflow-hidden shrink-0">
                      <CourseArt tint={c.course.tint} glyph={c.course.glyph} className="!h-10" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-ink-900 truncate group-hover:text-brand-700">
                        {c.course.title}
                      </div>
                      <div className="text-[11px] text-ink-500 truncate">
                        {c.course.instructor} · {c.course.durationHours}h · {c.course.modules} modules
                      </div>
                    </div>
                  </Link>
                </td>
                <td className="px-3 py-4">
                  <Badge tint={c.course.tint}>{c.course.category}</Badge>
                </td>
                <td className="px-3 py-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-ink-900 tabular-nums">{c.enrolled}</span>
                    <span className="text-[11px] text-ink-500">
                      +{c.newThisWeek} this week
                    </span>
                  </div>
                </td>
                <td className="px-3 py-4">
                  <ProgressBar value={c.completionRate} tone={c.completionRate > 75 ? "success" : "brand"} />
                </td>
                <td className="px-3 py-4">
                  <span className="font-bold text-ink-900 tabular-nums">{c.avgScore}%</span>
                </td>
                <td className="px-3 py-4">
                  <span className="font-bold text-ink-900">{c.course.rating}</span>{" "}
                  <span className="text-[11px] text-ink-500">({(c.course.learners / 1000).toFixed(1)}k)</span>
                </td>
                <td className="px-3 py-4">
                  <StatusPill status={c.status} />
                </td>
                <td className="px-2 py-4">
                  <button className="h-8 w-8 rounded-lg hover:bg-ink-100 flex items-center justify-center text-ink-500">
                    <MoreHorizontal size={15} />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-10 text-center text-sm text-ink-500">
                  <div className="inline-flex flex-col items-center gap-2">
                    <Filter size={18} className="text-ink-300" />
                    No courses match those filters.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  sub,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  sub: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-4 flex items-center gap-3">
      <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
        <Icon size={16} strokeWidth={2.25} />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">{label}</div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-bold text-ink-900 tabular-nums">{value}</span>
          <span className="text-[11px] text-ink-500">{sub}</span>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: "Published" | "Draft" | "Archived" }) {
  const cls = {
    Published: "bg-success-50 text-success-700 border-success-500/20",
    Draft: "bg-warning-50 text-warning-700 border-warning-500/20",
    Archived: "bg-ink-100 text-ink-600 border-ink-200",
  }[status];
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === "Published" ? "bg-success-500" : status === "Draft" ? "bg-warning-500" : "bg-ink-400"}`} />
      {status}
    </span>
  );
}
