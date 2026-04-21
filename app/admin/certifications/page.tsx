import Link from "next/link";
import { Award, Plus, Clock, ShieldCheck, AlertTriangle, Users } from "lucide-react";
import { PageHeader, ProgressBar } from "@/components/admin/Widgets";
import { certificationPrograms } from "@/lib/admin-data";
import { getCourse } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";

export default function CertificationsPage() {
  const totals = certificationPrograms.reduce(
    (s, p) => ({
      enrolled: s.enrolled + p.enrolled,
      issued: s.issued + p.issued,
      expiring: s.expiring + p.expiringSoon,
    }),
    { enrolled: 0, issued: 0, expiring: 0 }
  );

  return (
    <div className="p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
      <PageHeader
        title="Certifications"
        subtitle="Accredited programs that issue a certificate on completion. CEU credits tracked per accreditor."
        actions={
          <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition">
            <Plus size={14} strokeWidth={2.5} />
            New program
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MiniStat label="Programs" value={certificationPrograms.length} icon={ShieldCheck} />
        <MiniStat label="Learners enrolled" value={totals.enrolled.toLocaleString()} icon={Users} />
        <MiniStat label="Certificates issued" value={totals.issued.toLocaleString()} icon={Award} tone="success" />
        <MiniStat label="Expiring soon" value={totals.expiring} icon={AlertTriangle} tone="warning" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {certificationPrograms.map((p) => {
          const progressPct = Math.round((p.issued / p.enrolled) * 100);
          return (
            <div key={p.id} className="rounded-2xl bg-white border border-ink-200 p-6 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-warning-500/20 to-brand-500/20 border border-warning-500/30 flex items-center justify-center">
                  <Award size={20} className="text-brand-700" strokeWidth={2} />
                </div>
                <div className="flex items-center gap-2">
                  <Badge tint={p.status === "Active" ? "emerald" : "neutral"}>
                    {p.status}
                  </Badge>
                  <Badge tint="sky">{p.accreditor}</Badge>
                </div>
              </div>

              <h3 className="font-bold text-ink-900 text-lg leading-tight">{p.name}</h3>
              <div className="mt-1 text-xs text-ink-500 flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  <Clock size={11} />
                  {p.durationMonths}-month program
                </span>
                {p.ceuTotal > 0 && (
                  <>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Award size={11} />
                      {p.ceuTotal} CEU
                    </span>
                  </>
                )}
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wide text-ink-500">Enrolled</div>
                  <div className="text-xl font-bold text-ink-900">{p.enrolled}</div>
                </div>
                <div className="h-8 w-px bg-ink-100" />
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wide text-ink-500">Issued</div>
                  <div className="text-xl font-bold text-success-700">{p.issued}</div>
                </div>
                <div className="h-8 w-px bg-ink-100" />
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wide text-ink-500">Expiring</div>
                  <div className="text-xl font-bold text-warning-700">{p.expiringSoon}</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold text-ink-700">Issuance rate</span>
                  <span className="font-bold text-ink-900">{progressPct}%</span>
                </div>
                <ProgressBar value={progressPct} tone="brand" showValue={false} />
              </div>

              <div className="mt-4 pt-4 border-t border-ink-100">
                <div className="text-[10px] font-bold uppercase tracking-wide text-ink-500 mb-2">
                  Required courses ({p.courseIds.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.courseIds.map((cid) => {
                    const c = getCourse(cid);
                    if (!c) return null;
                    return (
                      <Link
                        key={cid}
                        href={`/admin/courses/${cid}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-ink-50 hover:bg-brand-50 hover:text-brand-800 text-xs font-semibold text-ink-700 border border-ink-100 transition"
                      >
                        <span
                          className={`h-2 w-2 rounded-full shrink-0 ${
                            {
                              violet: "bg-brand-500",
                              teal: "bg-teal-500",
                              amber: "bg-amber-500",
                              rose: "bg-rose-500",
                              emerald: "bg-emerald-500",
                              sky: "bg-sky-500",
                            }[c.tint]
                          }`}
                        />
                        {c.title}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button className="flex-1 h-9 rounded-lg border border-ink-200 bg-white text-xs font-semibold text-ink-800 hover:border-ink-300">
                  View roster
                </button>
                <button className="flex-1 h-9 rounded-lg bg-brand-700 text-white text-xs font-semibold hover:bg-brand-800">
                  Issue bulk
                </button>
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
