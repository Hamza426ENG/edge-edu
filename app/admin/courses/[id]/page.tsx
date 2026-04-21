import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Users,
  Clock,
  Award,
  Star,
  BookOpen,
  Edit,
  Settings,
  Download,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { getCourse } from "@/lib/data";
import { courseStats, learners } from "@/lib/admin-data";
import { PageHeader, ProgressBar, Avatar, RiskPill, Donut } from "@/components/admin/Widgets";
import { Badge } from "@/components/ui/Badge";
import { CourseArt } from "@/components/ui/CourseArt";

export default function AdminCourseDetail({ params }: { params: { id: string } }) {
  const course = getCourse(params.id);
  const stats = courseStats.find((c) => c.courseId === params.id);
  if (!course || !stats) return notFound();

  const enrolledLearners = learners.filter((l) => l.assignedCourseIds.includes(course.id));

  return (
    <div className="p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
      <Link
        href="/admin/courses"
        className="inline-flex items-center gap-1 text-xs font-bold text-ink-500 hover:text-ink-800 mb-4"
      >
        <ArrowLeft size={12} />
        Back to courses
      </Link>

      {/* Hero */}
      <div className="rounded-3xl bg-white border border-ink-200 p-6 mb-6 flex flex-col md:flex-row gap-6 items-start">
        <div className="w-full md:w-64 shrink-0 rounded-2xl overflow-hidden">
          <CourseArt tint={course.tint} glyph={course.glyph} className="!h-44" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge tint={course.tint}>{course.category}</Badge>
            <Badge tint="neutral">{course.level}</Badge>
            {course.ceuCredits > 0 && (
              <Badge tint="emerald" className="gap-1">
                <Award size={11} strokeWidth={2.5} />
                {course.ceuCredits} CEU
              </Badge>
            )}
            {course.accreditor && <Badge tint="sky">{course.accreditor}</Badge>}
            <StatusPill status={stats.status} />
          </div>

          <h1 className="text-display-md font-bold text-ink-900 tracking-tight">{course.title}</h1>
          <p className="mt-2 text-sm text-ink-600 max-w-2xl">{course.summary}</p>

          <div className="mt-4 flex items-center gap-4 text-xs text-ink-600 flex-wrap">
            <span className="flex items-center gap-1.5">
              <Star size={13} className="fill-amber-400 text-amber-400" strokeWidth={0} />
              <span className="font-bold text-ink-900">{course.rating}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={13} />
              <span className="font-bold text-ink-900">{stats.enrolled}</span> enrolled
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {course.durationHours}h
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen size={13} />
              {course.modules} modules
            </span>
            <span className="text-ink-400">·</span>
            <span>Updated {course.updated}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full md:w-auto">
          <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition">
            <Edit size={14} />
            Edit course
          </button>
          <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
            <Settings size={14} />
            Settings
          </button>
          <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="Enrolled" value={stats.enrolled} sub={`+${stats.newThisWeek} this week`} />
        <StatCard label="Completion" value={`${stats.completionRate}%`} sub={`${stats.completed} completions`} />
        <StatCard label="Avg score" value={`${stats.avgScore}%`} sub="across all quizzes" />
        <StatCard label="Satisfaction" value={stats.satisfaction} sub="of 5.0" />
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-6">
        {/* Left */}
        <div className="space-y-6 min-w-0">
          {/* Curriculum */}
          <div className="rounded-2xl bg-white border border-ink-200 p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-bold text-ink-900">Curriculum</h2>
                <p className="text-xs text-ink-500 mt-0.5">
                  {course.syllabus.length} modules in syllabus · drag to reorder
                </p>
              </div>
              <button className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:text-brand-800">
                <Edit size={12} />
                Edit curriculum
              </button>
            </div>

            {course.syllabus.length === 0 ? (
              <div className="text-sm text-ink-500 italic">No modules published yet. Start adding modules to preview the learner view.</div>
            ) : (
              <div className="space-y-3">
                {course.syllabus.map((s) => (
                  <div key={s.index} className="rounded-xl border border-ink-200 overflow-hidden">
                    <div className="flex items-center gap-3 p-3 bg-ink-50/60 border-b border-ink-100">
                      <div className="h-8 w-8 rounded-lg bg-brand-50 text-brand-800 flex items-center justify-center text-xs font-bold">
                        {s.index}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm text-ink-900 truncate">{s.title}</div>
                        <div className="text-[11px] text-ink-500 truncate">{s.subtitle}</div>
                      </div>
                      <span className="text-[11px] text-ink-500 font-semibold">
                        {s.lectures} lectures · {s.minutes} min
                      </span>
                    </div>
                    <div className="divide-y divide-ink-100">
                      {s.lessons.map((l, li) => (
                        <div key={li} className="flex items-center gap-3 px-4 py-2.5 text-xs">
                          <span
                            className={`h-6 w-6 rounded-md flex items-center justify-center shrink-0 text-[10px] font-bold ${
                              l.type === "video"
                                ? "bg-brand-50 text-brand-700"
                                : l.type === "reading"
                                  ? "bg-sky-50 text-sky-700"
                                  : "bg-warning-50 text-warning-700"
                            }`}
                          >
                            {l.type === "video" ? "▶" : l.type === "reading" ? "≡" : "?"}
                          </span>
                          <span className="flex-1 text-ink-800">{l.title}</span>
                          <span className="text-ink-500">{l.length}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Enrolled learners */}
          <div className="rounded-2xl bg-white border border-ink-200 overflow-hidden">
            <div className="flex items-center justify-between p-6 pb-4">
              <div>
                <h2 className="font-bold text-ink-900">Enrolled learners</h2>
                <p className="text-xs text-ink-500 mt-0.5">
                  {enrolledLearners.length} learners across the org
                </p>
              </div>
              <Link
                href={`/admin/learners`}
                className="text-xs font-bold text-brand-700 hover:text-brand-800"
              >
                View all
              </Link>
            </div>

            <table className="w-full text-sm">
              <thead className="bg-ink-50 text-[11px] uppercase tracking-wide text-ink-500 font-bold">
                <tr>
                  <th className="text-left font-bold px-6 py-3">Learner</th>
                  <th className="text-left font-bold px-3 py-3">Progress</th>
                  <th className="text-left font-bold px-3 py-3">Quiz avg</th>
                  <th className="text-left font-bold px-3 py-3">Risk</th>
                  <th className="text-left font-bold px-3 py-3">Last activity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {enrolledLearners.slice(0, 8).map((l) => {
                  const p = l.progress[course.id]!;
                  return (
                    <tr key={l.id} className="hover:bg-ink-50/60 transition">
                      <td className="px-6 py-3">
                        <Link href={`/admin/learners/${l.id}`} className="flex items-center gap-3 group">
                          <Avatar initials={l.initials} tint={l.tint} size={32} />
                          <div className="min-w-0">
                            <div className="font-semibold text-ink-900 truncate group-hover:text-brand-700">
                              {l.name}
                            </div>
                            <div className="text-[11px] text-ink-500 truncate">{l.role}</div>
                          </div>
                        </Link>
                      </td>
                      <td className="px-3 py-3 w-48">
                        <ProgressBar value={p.percent} tone={p.status === "Overdue" ? "danger" : "brand"} />
                      </td>
                      <td className="px-3 py-3">
                        <span className="font-bold text-ink-900">{p.quizAvg}%</span>
                      </td>
                      <td className="px-3 py-3">
                        <RiskPill risk={l.complianceRisk} />
                      </td>
                      <td className="px-3 py-3 text-ink-500 text-xs">{p.lastActivity}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right */}
        <aside className="space-y-4 min-w-0">
          <div className="rounded-2xl bg-white border border-ink-200 p-5">
            <h3 className="font-bold text-ink-900 mb-4">Completion funnel</h3>
            <div className="flex items-center justify-between gap-3 mb-4">
              <Donut value={stats.completionRate} tone="success" size={72} />
              <div className="text-xs text-ink-600 flex-1">
                <div className="text-[10px] font-bold uppercase tracking-wide text-ink-500">Finished</div>
                <div className="text-2xl font-bold text-ink-900">{stats.completed}</div>
                <div className="text-[11px] text-ink-500 mt-0.5">
                  of {stats.enrolled} enrolled
                </div>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <FunnelRow label="Enrolled" value={stats.enrolled} color="bg-brand-200" pct={100} />
              <FunnelRow
                label="Started"
                value={stats.enrolled - Math.round(stats.enrolled * 0.08)}
                color="bg-brand-400"
                pct={92}
              />
              <FunnelRow
                label="Passed quizzes"
                value={Math.round(stats.enrolled * 0.73)}
                color="bg-brand-600"
                pct={73}
              />
              <FunnelRow label="Completed" value={stats.completed} color="bg-success-500" pct={stats.completionRate} />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-ink-200 p-5">
            <h3 className="font-bold text-ink-900 mb-3">Outcomes</h3>
            <ul className="space-y-2 text-sm text-ink-700">
              {course.outcomes.map((o, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-success-500 mt-0.5 shrink-0" />
                  <span className="leading-snug">{o}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-ink-200 p-5">
            <h3 className="font-bold text-ink-900 mb-3">Health checks</h3>
            <HealthRow ok label="Quiz coverage" detail="1+ quiz per module" />
            <HealthRow ok label="Accreditor metadata" detail={`${course.accreditor ?? "—"}`} />
            <HealthRow ok={course.syllabus.length > 0} label="Curriculum complete" detail={`${course.syllabus.length} modules published`} />
            <HealthRow ok={stats.satisfaction > 4} label="Learner satisfaction" detail={`${stats.satisfaction}/5.0`} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string | number; sub: string }) {
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5">
      <div className="text-[11px] font-semibold uppercase tracking-wide text-ink-500 mb-1">{label}</div>
      <div className="text-2xl font-bold text-ink-900 tracking-tight">{value}</div>
      <div className="text-[11px] text-ink-500 mt-1">{sub}</div>
    </div>
  );
}

function FunnelRow({ label, value, pct, color }: { label: string; value: number; pct: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] mb-1">
        <span className="font-semibold text-ink-700">{label}</span>
        <span className="font-bold text-ink-900">{value.toLocaleString()}</span>
      </div>
      <div className="h-1.5 bg-ink-100 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function HealthRow({ ok, label, detail }: { ok: boolean; label: string; detail: string }) {
  return (
    <div className="flex items-start gap-2 py-1.5 border-t border-ink-100 first:border-0 first:pt-0">
      {ok ? (
        <CheckCircle2 size={13} className="text-success-500 mt-0.5 shrink-0" />
      ) : (
        <XCircle size={13} className="text-danger-500 mt-0.5 shrink-0" />
      )}
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold text-ink-900 leading-tight">{label}</div>
        <div className="text-[11px] text-ink-500 mt-0.5">{detail}</div>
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
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Published"
            ? "bg-success-500"
            : status === "Draft"
              ? "bg-warning-500"
              : "bg-ink-400"
        }`}
      />
      {status}
    </span>
  );
}
