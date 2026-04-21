import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  MapPin,
  Briefcase,
  CalendarDays,
  Flame,
  Award,
  Clock,
  CheckCircle2,
  MessageSquare,
  Send,
  Plus,
} from "lucide-react";
import { getLearner } from "@/lib/admin-data";
import { getCourse } from "@/lib/data";
import { PageHeader, ProgressBar, Avatar, RiskPill, Donut } from "@/components/admin/Widgets";

export default function LearnerDetail({ params }: { params: { id: string } }) {
  const learner = getLearner(params.id);
  if (!learner) return notFound();

  const avgProgress = Math.round(
    Object.values(learner.progress).reduce((s, p) => s + p.percent, 0) / (learner.assignedCourseIds.length || 1)
  );
  const completedCount = Object.values(learner.progress).filter((p) => p.status === "Completed").length;

  return (
    <div className="p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
      <Link href="/admin/learners" className="inline-flex items-center gap-1 text-xs font-bold text-ink-500 hover:text-ink-800 mb-4">
        <ArrowLeft size={12} />
        Back to learners
      </Link>

      {/* Hero */}
      <div className="rounded-3xl bg-white border border-ink-200 p-6 mb-6">
        <div className="flex flex-wrap items-start gap-5">
          <Avatar initials={learner.initials} tint={learner.tint} size={72} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h1 className="text-display-md font-bold text-ink-900 tracking-tight">{learner.name}</h1>
              <RiskPill risk={learner.complianceRisk} />
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border border-ink-200 bg-ink-50 text-ink-700">
                {learner.status}
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs text-ink-600 flex-wrap">
              <span className="inline-flex items-center gap-1">
                <Briefcase size={12} /> {learner.role}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} /> {learner.facility}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail size={12} /> {learner.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <CalendarDays size={12} /> Joined {learner.joinedOn}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
              <MessageSquare size={14} />
              Message
            </button>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
              <Send size={14} />
              Nudge
            </button>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition">
              <Plus size={14} strokeWidth={2.5} />
              Assign course
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="Avg progress" value={`${avgProgress}%`} sub={`across ${learner.assignedCourseIds.length} courses`} icon={Clock} tone="brand" />
        <StatCard label="Hours learned" value={learner.hoursLearned} sub="all time" icon={Clock} />
        <StatCard label="Quiz avg" value={`${learner.avgQuizScore}%`} sub="all assessments" icon={CheckCircle2} tone="success" />
        <StatCard label="Streak" value={`${learner.streak}d`} sub={`${learner.certificatesEarned} certificates`} icon={Flame} tone="warning" />
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        {/* Left — enrolled courses */}
        <div className="space-y-4 min-w-0">
          <div className="rounded-2xl bg-white border border-ink-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-ink-900">Enrolled courses</h2>
                <p className="text-xs text-ink-500 mt-0.5">
                  {completedCount} of {learner.assignedCourseIds.length} completed
                </p>
              </div>
              <button className="text-xs font-bold text-brand-700 hover:text-brand-800">Assign new</button>
            </div>

            <div className="space-y-3">
              {learner.assignedCourseIds.map((cid) => {
                const c = getCourse(cid);
                const p = learner.progress[cid];
                if (!c || !p) return null;

                return (
                  <Link
                    key={cid}
                    href={`/admin/courses/${cid}`}
                    className="block rounded-xl border border-ink-200 hover:border-brand-200 hover:shadow-soft transition p-4 group"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`h-12 w-12 rounded-xl flex items-center justify-center text-white font-display italic text-lg shrink-0 bg-gradient-to-br ${
                          {
                            violet: "from-brand-400 to-brand-700",
                            teal: "from-teal-400 to-teal-700",
                            amber: "from-amber-400 to-amber-700",
                            rose: "from-rose-400 to-rose-700",
                            emerald: "from-emerald-400 to-emerald-700",
                            sky: "from-sky-400 to-sky-700",
                          }[c.tint]
                        }`}
                      >
                        {c.glyph}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-semibold text-ink-900 truncate group-hover:text-brand-700">
                              {c.title}
                            </div>
                            <div className="text-[11px] text-ink-500 mt-0.5">
                              {c.category} · {c.durationHours}h · {p.modulesDone}/{p.modulesTotal} modules
                            </div>
                          </div>
                          <StatusPill status={p.status} />
                        </div>

                        <div className="mt-3 flex items-center gap-4">
                          <div className="flex-1">
                            <ProgressBar value={p.percent} tone={p.status === "Overdue" ? "danger" : p.status === "Completed" ? "success" : "brand"} />
                          </div>
                          <div className="text-[11px] text-ink-500 shrink-0">
                            {p.status === "Completed" ? "Completed" : `Due ${p.dueOn}`} · Quiz {p.quizAvg}%
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Activity timeline */}
          <div className="rounded-2xl bg-white border border-ink-200 p-6">
            <h2 className="font-bold text-ink-900 mb-4">Activity timeline</h2>
            <div className="relative pl-6">
              <div className="absolute left-2 top-1 bottom-1 w-px bg-ink-100" />
              {[
                { when: "Today, 09:22", title: "Started Security Rule module", sub: "HIPAA Compliance Fundamentals", tone: "brand" as const },
                { when: "Yesterday, 14:05", title: "Passed quiz: Privacy Rule", sub: "Score 92%", tone: "success" as const },
                { when: "Apr 18, 11:12", title: "Completed module 2", sub: "HIPAA Compliance Fundamentals", tone: "brand" as const },
                { when: "Apr 15, 16:40", title: "Earned certificate", sub: "Patient Communication", tone: "warning" as const },
                { when: "Apr 10, 08:55", title: "Logged in from DHR Health", sub: "Desktop · Chrome", tone: "neutral" as const },
              ].map((e, i) => (
                <div key={i} className="relative pl-4 py-2.5">
                  <span
                    className={`absolute left-[-6px] top-4 h-2.5 w-2.5 rounded-full ring-2 ring-white ${
                      {
                        brand: "bg-brand-600",
                        success: "bg-success-500",
                        warning: "bg-warning-500",
                        neutral: "bg-ink-300",
                      }[e.tone]
                    }`}
                  />
                  <div className="text-sm font-semibold text-ink-900 leading-tight">{e.title}</div>
                  <div className="text-[11px] text-ink-500 mt-0.5">
                    {e.sub} · {e.when}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — profile panels */}
        <aside className="space-y-4 min-w-0">
          <div className="rounded-2xl bg-white border border-ink-200 p-5 flex items-center gap-5">
            <Donut value={avgProgress} size={72} tone={avgProgress > 75 ? "success" : "brand"} />
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wide text-ink-500">Overall progress</div>
              <div className="text-2xl font-bold text-ink-900">{avgProgress}%</div>
              <div className="text-[11px] text-ink-500 mt-0.5">
                across {learner.assignedCourseIds.length} assigned courses
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-ink-200 p-5">
            <h3 className="font-bold text-ink-900 mb-3">Certifications</h3>
            {learner.certificatesEarned === 0 ? (
              <div className="text-sm text-ink-500 italic">No certifications issued yet.</div>
            ) : (
              <div className="space-y-2.5">
                {Array.from({ length: learner.certificatesEarned }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-warning-50/40 border border-warning-500/10">
                    <div className="h-9 w-9 rounded-lg bg-warning-500/10 text-warning-700 flex items-center justify-center">
                      <Award size={15} strokeWidth={2.25} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-ink-900 leading-tight">
                        {["HIPAA Privacy & Security", "Medication Safety", "Patient Communication", "Infection Control"][i]}
                      </div>
                      <div className="text-[11px] text-ink-500 mt-0.5">
                        Issued Mar 2026 · expires 2028
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white border border-ink-200 p-5">
            <h3 className="font-bold text-ink-900 mb-3">Strengths & focus</h3>
            <div className="space-y-2 text-sm">
              <StatLine label="Best time" value="9–11 AM" />
              <StatLine label="Avg session" value="52 min" />
              <StatLine label="Strongest topic" value="Patient safety" />
              <StatLine label="Focus area" value="Breach response" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  tone = "neutral",
}: {
  label: string;
  value: string | number;
  sub: string;
  icon: React.ElementType;
  tone?: "neutral" | "brand" | "success" | "warning" | "danger";
}) {
  const cls = {
    neutral: "bg-ink-50 text-ink-700",
    brand: "bg-brand-50 text-brand-700",
    success: "bg-success-50 text-success-700",
    warning: "bg-warning-50 text-warning-700",
    danger: "bg-danger-50 text-danger-700",
  }[tone];
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-500">{label}</span>
        <span className={`h-8 w-8 rounded-lg flex items-center justify-center ${cls}`}>
          <Icon size={15} strokeWidth={2.25} />
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-ink-900 tracking-tight">{value}</span>
        <span className="text-[11px] text-ink-500">{sub}</span>
      </div>
    </div>
  );
}

function StatLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-t border-ink-100 first:border-0 first:pt-0">
      <span className="text-ink-600">{label}</span>
      <span className="font-bold text-ink-900">{value}</span>
    </div>
  );
}

function StatusPill({ status }: { status: "Not started" | "In progress" | "Completed" | "Overdue" }) {
  const cfg = {
    "Not started": "bg-ink-100 text-ink-700 border-ink-200",
    "In progress": "bg-brand-50 text-brand-700 border-brand-500/20",
    "Completed": "bg-success-50 text-success-700 border-success-500/20",
    "Overdue": "bg-danger-50 text-danger-700 border-danger-500/20",
  }[status];
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${cfg}`}>
      {status}
    </span>
  );
}
