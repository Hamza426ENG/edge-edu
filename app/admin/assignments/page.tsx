import Link from "next/link";
import { CalendarDays, Plus, Users, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { PageHeader, ProgressBar } from "@/components/admin/Widgets";
import { assignments } from "@/lib/admin-data";
import { getCourse } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";

export default function AssignmentsPage() {
  const totals = assignments.reduce(
    (s, a) => ({
      learners: s.learners + a.learners,
      completed: s.completed + a.completed,
      overdue: s.overdue + a.overdue,
    }),
    { learners: 0, completed: 0, overdue: 0 }
  );

  return (
    <div className="p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
      <PageHeader
        title="Assignments"
        subtitle="Training you've assigned to cohorts, departments, or the whole org — tracked to the due date."
        actions={
          <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition">
            <Plus size={14} strokeWidth={2.5} />
            New assignment
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MiniStat label="Active assignments" value={assignments.length} icon={CalendarDays} />
        <MiniStat label="Total learners assigned" value={totals.learners.toLocaleString()} icon={Users} />
        <MiniStat label="Completed" value={totals.completed.toLocaleString()} icon={CheckCircle2} tone="success" />
        <MiniStat label="Overdue" value={totals.overdue} icon={AlertTriangle} tone="danger" />
      </div>

      <div className="grid gap-4">
        {assignments.map((a) => {
          const course = getCourse(a.courseId);
          const pct = Math.round((a.completed / a.learners) * 100);
          return (
            <div key={a.id} className="rounded-2xl bg-white border border-ink-200 p-6">
              <div className="flex flex-wrap items-start gap-4 justify-between mb-4">
                <div className="min-w-0 max-w-2xl">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <PriorityPill priority={a.priority} />
                    {course && <Badge tint={course.tint}>{course.category}</Badge>}
                    <span className="text-[11px] text-ink-500">Assigned by {a.assignedBy}</span>
                  </div>
                  <h3 className="font-bold text-ink-900">{a.title}</h3>
                  {course && (
                    <Link
                      href={`/admin/courses/${course.id}`}
                      className="text-xs text-brand-700 font-semibold hover:text-brand-800 inline-flex items-center gap-1 mt-1"
                    >
                      {course.title} →
                    </Link>
                  )}
                  <div className="mt-3 flex items-center gap-4 text-xs text-ink-600 flex-wrap">
                    <span className="inline-flex items-center gap-1">
                      <Users size={12} />
                      {a.learners} learners
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} />
                      Started {a.startedOn}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-ink-900">
                      <CalendarDays size={12} />
                      Due {a.dueDate}
                    </span>
                    <span className="text-ink-500">· {a.audience}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button className="h-9 px-3 rounded-lg border border-ink-200 bg-white text-xs font-semibold text-ink-700 hover:border-ink-300">
                    View cohort
                  </button>
                  <button className="h-9 px-3 rounded-lg bg-brand-700 text-white text-xs font-semibold hover:bg-brand-800">
                    Send nudge
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-[1fr_auto_auto_auto] gap-4 md:gap-8 items-center">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-ink-700">Completion</span>
                    <span className="font-bold text-ink-900">{pct}%</span>
                  </div>
                  <ProgressBar value={pct} tone={a.overdue > 10 ? "danger" : pct > 75 ? "success" : "brand"} showValue={false} />
                </div>
                <MetricCell label="Completed" value={a.completed} />
                <MetricCell label="In progress" value={a.learners - a.completed - a.overdue} />
                <MetricCell label="Overdue" value={a.overdue} tone={a.overdue > 0 ? "danger" : "neutral"} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  icon: Icon,
  tone = "brand",
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  tone?: "brand" | "success" | "warning" | "danger";
}) {
  const cls = {
    brand: "bg-brand-50 text-brand-700",
    success: "bg-success-50 text-success-700",
    warning: "bg-warning-50 text-warning-700",
    danger: "bg-danger-50 text-danger-700",
  }[tone];
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-4 flex items-center gap-3">
      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${cls}`}>
        <Icon size={16} strokeWidth={2.25} />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">{label}</div>
        <div className="text-lg font-bold text-ink-900 tabular-nums">{value}</div>
      </div>
    </div>
  );
}

function MetricCell({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: number;
  tone?: "neutral" | "danger";
}) {
  return (
    <div className="min-w-[88px]">
      <div className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">{label}</div>
      <div className={`text-lg font-bold tabular-nums ${tone === "danger" ? "text-danger-700" : "text-ink-900"}`}>
        {value}
      </div>
    </div>
  );
}

function PriorityPill({ priority }: { priority: "Required" | "Recommended" | "Optional" }) {
  const cls = {
    Required: "bg-danger-50 text-danger-700 border-danger-500/20",
    Recommended: "bg-warning-50 text-warning-700 border-warning-500/20",
    Optional: "bg-ink-100 text-ink-700 border-ink-200",
  }[priority];
  return (
    <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full border ${cls}`}>
      {priority}
    </span>
  );
}
