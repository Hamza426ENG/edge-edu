import Link from "next/link";
import {
  Users,
  BookOpen,
  Award,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  UserPlus,
  Flag,
  XCircle,
  Download,
} from "lucide-react";
import {
  orgMetrics,
  recentActivity,
  courseStats,
  assignments,
  learners,
} from "@/lib/admin-data";
import { KPICard, PageHeader, ProgressBar, Avatar, RiskPill } from "@/components/admin/Widgets";
import {
  EnrollmentTrendChart,
  WeeklyActiveChart,
  DepartmentBreakdown,
} from "@/components/admin/OverviewCharts";

export default function AdminOverview() {
  const topCourses = [...courseStats]
    .sort((a, b) => b.enrolled - a.enrolled)
    .slice(0, 4);

  const atRisk = learners
    .filter((l) => l.complianceRisk !== "On track")
    .slice(0, 5);

  const dueSoonAssignments = [...assignments]
    .sort((a, b) => b.overdue - a.overdue)
    .slice(0, 3);

  return (
    <div className="p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
      <PageHeader
        title="Training overview"
        subtitle="Edge Edu, April 2026 — org-wide learning health at a glance."
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
              <Download size={14} />
              Export report
            </button>
            <Link
              href="/admin/courses/new"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition"
            >
              <BookOpen size={14} strokeWidth={2.5} />
              New course
            </Link>
          </>
        }
      />

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard
          label="Total learners"
          value={orgMetrics.totalLearners.toLocaleString()}
          delta={orgMetrics.learnersDelta}
          icon={Users}
          tone="brand"
        />
        <KPICard
          label="Active this week"
          value={orgMetrics.activeThisWeek.toLocaleString()}
          delta={orgMetrics.activeDelta}
          icon={TrendingUp}
          tone="success"
          sub={`of ${orgMetrics.totalLearners.toLocaleString()}`}
        />
        <KPICard
          label="Completion rate"
          value={`${orgMetrics.completionRate}%`}
          delta={orgMetrics.completionDelta}
          icon={CheckCircle2}
          tone="success"
        />
        <KPICard
          label="CEUs issued"
          value={orgMetrics.ceuIssued.toLocaleString()}
          delta={orgMetrics.ceuDelta}
          icon={Award}
          tone="warning"
        />
      </div>

      {/* Secondary stats row — compliance + catalog */}
      <div className="grid lg:grid-cols-3 gap-4 mb-8">
        <div className="rounded-2xl bg-white border border-ink-200 p-5 flex items-center gap-5">
          <div className="relative">
            <svg width="64" height="64" className="-rotate-90">
              <circle cx="32" cy="32" r="26" stroke="#EDEDED" strokeWidth="6" fill="none" />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="#168254"
                strokeWidth="6"
                fill="none"
                strokeDasharray={`${(orgMetrics.complianceOnTrack / 100) * 2 * Math.PI * 26} ${2 * Math.PI * 26}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-ink-900">
              {orgMetrics.complianceOnTrack}%
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold uppercase tracking-wide text-ink-500 mb-1">
              Compliance health
            </div>
            <div className="text-sm text-ink-700">
              <span className="font-bold text-ink-900">{orgMetrics.complianceOnTrack}%</span> on track ·{" "}
              <span className="font-bold text-danger-700">{orgMetrics.complianceOverdue}</span> overdue
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-ink-200 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">
            Catalog
          </div>
          <div className="flex items-end gap-4">
            <div>
              <div className="text-2xl font-bold text-ink-900">{orgMetrics.coursesPublished}</div>
              <div className="text-xs text-ink-500">Published</div>
            </div>
            <div className="h-10 w-px bg-ink-100" />
            <div>
              <div className="text-2xl font-bold text-ink-900">{orgMetrics.coursesDraft}</div>
              <div className="text-xs text-ink-500">In draft</div>
            </div>
            <div className="flex-1" />
            <Link
              href="/admin/courses"
              className="text-xs font-bold text-brand-700 hover:text-brand-800 inline-flex items-center gap-0.5"
            >
              Manage
              <ArrowUpRight size={12} strokeWidth={2.5} />
            </Link>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-ink-200 p-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-ink-500 mb-2">
            This week
          </div>
          <div className="flex items-baseline gap-2">
            <div className="text-2xl font-bold text-ink-900">
              {orgMetrics.hoursThisWeek.toLocaleString()}
            </div>
            <span className="text-xs text-ink-500">learning hours</span>
          </div>
          <div className="mt-2 text-xs text-ink-500">
            Avg <span className="font-bold text-ink-900">4.5h/learner</span> across active cohort
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-4 mb-8">
        <div className="lg:col-span-2">
          <EnrollmentTrendChart />
        </div>
        <WeeklyActiveChart />
      </div>

      <div className="grid lg:grid-cols-5 gap-4 mb-8">
        <div className="lg:col-span-3">
          <DepartmentBreakdown />
        </div>

        {/* Recent activity feed */}
        <div className="lg:col-span-2 rounded-2xl bg-white border border-ink-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-ink-900">Recent activity</h3>
              <p className="text-xs text-ink-500 mt-0.5">Last 3 hours</p>
            </div>
            <Link href="/admin/reports" className="text-xs font-bold text-brand-700 hover:text-brand-800">
              View all
            </Link>
          </div>

          <div className="space-y-1">
            {recentActivity.map((e) => (
              <div key={e.id} className="flex items-center gap-3 py-2.5 border-t border-ink-100 first:border-0">
                <Avatar initials={e.initials} tint={e.tint} size={32} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-ink-800 leading-tight">
                    <span className="font-semibold text-ink-900">{e.learner}</span>{" "}
                    <ActivityVerb type={e.type} />{" "}
                    <span className="font-semibold text-brand-700">{e.target}</span>
                  </div>
                  <div className="text-[11px] text-ink-500 mt-0.5">{e.when}</div>
                </div>
                <ActivityIcon type={e.type} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top courses + At-risk + Due soon */}
      <div className="grid lg:grid-cols-3 gap-4 mb-8">
        <div className="rounded-2xl bg-white border border-ink-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-ink-900">Top courses</h3>
              <p className="text-xs text-ink-500 mt-0.5">By enrollment</p>
            </div>
            <Link href="/admin/courses" className="text-xs font-bold text-brand-700 hover:text-brand-800">
              All courses
            </Link>
          </div>
          <div className="space-y-4">
            {topCourses.map((c) => (
              <Link key={c.courseId} href={`/admin/courses/${c.courseId}`} className="block group">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-ink-800 truncate group-hover:text-brand-700">
                    {c.course.title}
                  </span>
                  <span className="font-bold text-ink-900 tabular-nums">{c.enrolled}</span>
                </div>
                <ProgressBar value={c.completionRate} tone={c.completionRate > 75 ? "success" : "brand"} showValue={false} />
                <div className="flex items-center justify-between mt-1 text-[10px] text-ink-500">
                  <span>{c.completionRate}% completion</span>
                  <span>{c.avgScore}% avg score</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-ink-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-ink-900 flex items-center gap-2">
                <AlertTriangle size={15} className="text-warning-500" strokeWidth={2.5} />
                Learners at risk
              </h3>
              <p className="text-xs text-ink-500 mt-0.5">Overdue or falling behind</p>
            </div>
            <Link href="/admin/learners" className="text-xs font-bold text-brand-700 hover:text-brand-800">
              View all
            </Link>
          </div>
          <div className="space-y-1">
            {atRisk.map((l) => (
              <Link key={l.id} href={`/admin/learners/${l.id}`} className="flex items-center gap-3 py-2 border-t border-ink-100 first:border-0 group">
                <Avatar initials={l.initials} tint={l.tint} size={32} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-ink-900 truncate group-hover:text-brand-700">
                    {l.name}
                  </div>
                  <div className="text-[11px] text-ink-500 truncate">{l.role} · {l.department}</div>
                </div>
                <RiskPill risk={l.complianceRisk} />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-ink-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-ink-900">Assignments needing attention</h3>
              <p className="text-xs text-ink-500 mt-0.5">Highest overdue counts</p>
            </div>
            <Link href="/admin/assignments" className="text-xs font-bold text-brand-700 hover:text-brand-800">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {dueSoonAssignments.map((a) => {
              const pct = Math.round((a.completed / a.learners) * 100);
              return (
                <div key={a.id}>
                  <div className="flex items-start justify-between gap-3 text-xs mb-1">
                    <span className="font-semibold text-ink-800 leading-tight line-clamp-2">{a.title}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-danger-50 text-danger-700 font-bold shrink-0">
                      {a.overdue} overdue
                    </span>
                  </div>
                  <ProgressBar value={pct} tone={a.overdue > 10 ? "danger" : "brand"} showValue={false} />
                  <div className="mt-1 text-[10px] text-ink-500">
                    {a.completed}/{a.learners} completed · due {a.dueDate}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityVerb({ type }: { type: (typeof recentActivity)[number]["type"] }) {
  const verbs: Record<typeof type, string> = {
    enrolled: "enrolled in",
    completed: "completed",
    certified: "earned",
    failed: "failed",
    invited: "was invited to",
    flagged: "flagged for",
  };
  return <span className="text-ink-600">{verbs[type]}</span>;
}

function ActivityIcon({ type }: { type: (typeof recentActivity)[number]["type"] }) {
  const map = {
    enrolled: { Icon: BookOpen, cls: "text-brand-700 bg-brand-50" },
    completed: { Icon: CheckCircle2, cls: "text-success-700 bg-success-50" },
    certified: { Icon: Award, cls: "text-warning-700 bg-warning-50" },
    failed: { Icon: XCircle, cls: "text-danger-700 bg-danger-50" },
    invited: { Icon: UserPlus, cls: "text-brand-700 bg-brand-50" },
    flagged: { Icon: Flag, cls: "text-danger-700 bg-danger-50" },
  } as const;
  const { Icon, cls } = map[type];
  return (
    <span className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${cls}`}>
      <Icon size={13} strokeWidth={2.25} />
    </span>
  );
}
