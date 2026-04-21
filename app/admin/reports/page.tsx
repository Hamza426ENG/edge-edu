import { Download, TrendingUp, Activity, PieChart as PieIcon, FileSpreadsheet, FileText } from "lucide-react";
import { PageHeader, ProgressBar } from "@/components/admin/Widgets";
import {
  EnrollmentTrendChart,
  WeeklyActiveChart,
  DepartmentBreakdown,
} from "@/components/admin/OverviewCharts";
import { courseStats, orgMetrics, learners } from "@/lib/admin-data";

export default function ReportsPage() {
  const overdueLearners = learners.filter((l) => l.complianceRisk === "Overdue");
  const topPerformers = [...learners].sort((a, b) => b.avgQuizScore - a.avgQuizScore).slice(0, 6);
  const hoursByRole = [
    { role: "Registered Nurse", hours: 1820 },
    { role: "Medical Scribe", hours: 960 },
    { role: "Charge Nurse", hours: 540 },
    { role: "Clinical Coordinator", hours: 420 },
    { role: "Telehealth Coordinator", hours: 310 },
    { role: "Infection Preventionist", hours: 280 },
  ];
  const maxHours = Math.max(...hoursByRole.map((h) => h.hours));

  return (
    <div className="p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
      <PageHeader
        title="Reports & analytics"
        subtitle="Org-wide training health. Export any view for your board pack or compliance audit."
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
              <FileSpreadsheet size={14} />
              Export CSV
            </button>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition">
              <FileText size={14} />
              Generate PDF
            </button>
          </>
        }
      />

      {/* Period picker */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {[
          { label: "This week", active: false },
          { label: "This month", active: true },
          { label: "This quarter", active: false },
          { label: "YTD", active: false },
          { label: "Custom…", active: false },
        ].map((p) => (
          <button
            key={p.label}
            className={`h-9 px-3 rounded-lg text-xs font-semibold transition ${
              p.active
                ? "bg-brand-700 text-white shadow-glow"
                : "bg-white border border-ink-200 text-ink-700 hover:border-ink-300"
            }`}
          >
            {p.label}
          </button>
        ))}
        <span className="text-[11px] text-ink-500 ml-2">Mar 20 – Apr 20, 2026</span>
      </div>

      {/* Headline KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICardLarge
          icon={TrendingUp}
          label="Enrollments"
          value={orgMetrics.totalLearners.toLocaleString()}
          delta={orgMetrics.learnersDelta}
          sub="this month"
        />
        <KPICardLarge
          icon={Activity}
          label="Learning hours"
          value={orgMetrics.hoursThisWeek.toLocaleString()}
          delta={12}
          sub="this week"
        />
        <KPICardLarge
          icon={PieIcon}
          label="Avg completion"
          value={`${orgMetrics.completionRate}%`}
          delta={4}
          sub="rolling 30d"
        />
        <KPICardLarge
          icon={Download}
          label="CEUs issued"
          value={orgMetrics.ceuIssued.toLocaleString()}
          delta={8}
          sub="YTD"
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <EnrollmentTrendChart />
        </div>
        <WeeklyActiveChart />
      </div>

      <div className="grid lg:grid-cols-5 gap-4 mb-6">
        <div className="lg:col-span-3">
          <DepartmentBreakdown />
        </div>
        <div className="lg:col-span-2 rounded-2xl bg-white border border-ink-200 p-6">
          <h3 className="font-bold text-ink-900 mb-4">Hours by role</h3>
          <div className="space-y-3">
            {hoursByRole.map((h) => (
              <div key={h.role}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-ink-800">{h.role}</span>
                  <span className="font-bold text-ink-900 tabular-nums">{h.hours.toLocaleString()}h</span>
                </div>
                <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-400 to-brand-700 rounded-full"
                    style={{ width: `${(h.hours / maxHours) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables: top performers + overdue */}
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <div className="rounded-2xl bg-white border border-ink-200 overflow-hidden">
          <div className="p-6 pb-4">
            <h3 className="font-bold text-ink-900">Top performers</h3>
            <p className="text-xs text-ink-500 mt-0.5">Highest quiz average</p>
          </div>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-ink-100">
              {topPerformers.map((l, i) => (
                <tr key={l.id} className="hover:bg-ink-50/60 transition">
                  <td className="pl-6 pr-2 py-2.5 w-8 text-xs font-bold text-ink-400 tabular-nums">#{i + 1}</td>
                  <td className="px-2 py-2.5">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-full bg-gradient-to-br text-white font-bold text-[10px] flex items-center justify-center ${
                        {
                          violet: "from-brand-400 to-brand-700",
                          teal: "from-teal-400 to-teal-700",
                          amber: "from-amber-400 to-amber-700",
                          rose: "from-rose-400 to-rose-700",
                          emerald: "from-emerald-400 to-emerald-700",
                          sky: "from-sky-400 to-sky-700",
                        }[l.tint]
                      }`}>{l.initials}</div>
                      <div className="min-w-0">
                        <div className="font-semibold text-ink-900 truncate">{l.name}</div>
                        <div className="text-[11px] text-ink-500 truncate">{l.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-right pr-6">
                    <span className="text-sm font-bold text-success-700">{l.avgQuizScore}%</span>
                    <div className="text-[10px] text-ink-500">{l.hoursLearned}h learned</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl bg-white border border-ink-200 overflow-hidden">
          <div className="p-6 pb-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-ink-900">Overdue learners</h3>
              <p className="text-xs text-ink-500 mt-0.5">Action needed</p>
            </div>
            <button className="h-8 px-3 rounded-lg bg-brand-700 text-white text-xs font-semibold hover:bg-brand-800">
              Send nudge to all
            </button>
          </div>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-ink-100">
              {overdueLearners.slice(0, 6).map((l) => (
                <tr key={l.id} className="hover:bg-ink-50/60 transition">
                  <td className="pl-6 pr-2 py-2.5">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-full bg-gradient-to-br text-white font-bold text-[10px] flex items-center justify-center ${
                        {
                          violet: "from-brand-400 to-brand-700",
                          teal: "from-teal-400 to-teal-700",
                          amber: "from-amber-400 to-amber-700",
                          rose: "from-rose-400 to-rose-700",
                          emerald: "from-emerald-400 to-emerald-700",
                          sky: "from-sky-400 to-sky-700",
                        }[l.tint]
                      }`}>{l.initials}</div>
                      <div className="min-w-0">
                        <div className="font-semibold text-ink-900 truncate">{l.name}</div>
                        <div className="text-[11px] text-ink-500 truncate">{l.department} · {l.facility.split("—")[0].trim()}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 w-36">
                    <ProgressBar
                      value={
                        Object.values(l.progress).reduce((s, p) => s + p.percent, 0) /
                        (l.assignedCourseIds.length || 1)
                      }
                      tone="danger"
                      showValue={false}
                    />
                  </td>
                  <td className="px-3 py-2.5 text-right pr-6">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-danger-50 text-danger-700">
                      Overdue
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Per-course performance table */}
      <div className="rounded-2xl bg-white border border-ink-200 overflow-hidden">
        <div className="p-6 pb-4">
          <h3 className="font-bold text-ink-900">Course performance</h3>
          <p className="text-xs text-ink-500 mt-0.5">All courses in catalog</p>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-[11px] uppercase tracking-wide text-ink-500 font-bold">
            <tr>
              <th className="text-left font-bold px-6 py-3">Course</th>
              <th className="text-left font-bold px-3 py-3">Enrolled</th>
              <th className="text-left font-bold px-3 py-3">Completed</th>
              <th className="text-left font-bold px-3 py-3">Completion rate</th>
              <th className="text-left font-bold px-3 py-3">Avg score</th>
              <th className="text-left font-bold px-3 py-3">Satisfaction</th>
              <th className="text-left font-bold px-3 py-3">Overdue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {courseStats.map((c) => (
              <tr key={c.courseId} className="hover:bg-ink-50/60 transition">
                <td className="px-6 py-3">
                  <div className="font-semibold text-ink-900">{c.course.title}</div>
                  <div className="text-[11px] text-ink-500">{c.course.category}</div>
                </td>
                <td className="px-3 py-3 font-bold text-ink-900 tabular-nums">{c.enrolled}</td>
                <td className="px-3 py-3 font-bold text-ink-900 tabular-nums">{c.completed}</td>
                <td className="px-3 py-3 w-44">
                  <ProgressBar value={c.completionRate} tone={c.completionRate > 75 ? "success" : "brand"} />
                </td>
                <td className="px-3 py-3 font-bold text-ink-900 tabular-nums">{c.avgScore}%</td>
                <td className="px-3 py-3 font-bold text-ink-900">{c.satisfaction}/5</td>
                <td className="px-3 py-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    c.overdue > 5 ? "bg-danger-50 text-danger-700" : "bg-ink-100 text-ink-600"
                  }`}>
                    {c.overdue}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KPICardLarge({
  icon: Icon,
  label,
  value,
  delta,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  delta: number;
  sub: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-500">{label}</span>
        <span className="h-8 w-8 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
          <Icon size={15} strokeWidth={2.25} />
        </span>
      </div>
      <div className="text-2xl font-bold text-ink-900 tracking-tight">{value}</div>
      <div className="mt-1 flex items-center gap-2 text-[11px]">
        <span className="inline-flex items-center font-bold px-1.5 py-0.5 rounded bg-success-50 text-success-700">
          +{delta}%
        </span>
        <span className="text-ink-500">{sub}</span>
      </div>
    </div>
  );
}
