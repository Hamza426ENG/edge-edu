"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, UserPlus, Download, Mail, MoreHorizontal, Users, Flame, Award, Activity } from "lucide-react";
import { PageHeader, ProgressBar, Avatar, RiskPill, FilterPill } from "@/components/admin/Widgets";
import { learners } from "@/lib/admin-data";

const risks = ["All", "On track", "Due soon", "Overdue"] as const;
const statuses = ["All", "Active", "On leave", "Invited", "Suspended"] as const;

export default function LearnersPage() {
  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState<(typeof risks)[number]>("All");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");

  const filtered = useMemo(() => {
    return learners.filter((l) => {
      if (risk !== "All" && l.complianceRisk !== risk) return false;
      if (status !== "All" && l.status !== status) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !l.name.toLowerCase().includes(q) &&
          !l.role.toLowerCase().includes(q) &&
          !l.facility.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [query, risk, status]);

  const totals = useMemo(() => {
    return {
      total: learners.length,
      active: learners.filter((l) => l.status === "Active").length,
      overdue: learners.filter((l) => l.complianceRisk === "Overdue").length,
      certs: learners.reduce((s, l) => s + l.certificatesEarned, 0),
    };
  }, []);

  return (
    <div className="p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
      <PageHeader
        title="Learners"
        subtitle="Everyone assigned training across your Edge facilities."
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
              <Download size={14} />
              Export CSV
            </button>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition">
              <UserPlus size={14} strokeWidth={2.5} />
              Invite learner
            </button>
          </>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MiniStat label="Total learners" value={totals.total} icon={Users} />
        <MiniStat label="Active" value={totals.active} icon={Activity} tone="success" />
        <MiniStat label="Overdue" value={totals.overdue} icon={Flame} tone="danger" />
        <MiniStat label="Certificates" value={totals.certs} icon={Award} tone="warning" />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[240px] max-w-md h-10 rounded-xl border border-ink-200 bg-white px-3 flex items-center gap-2">
          <Search size={15} className="text-ink-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, role, facility…"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-400"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-bold uppercase tracking-wide text-ink-400">Risk</span>
          {risks.map((r) => (
            <FilterPill key={r} label={r} active={risk === r} onClick={() => setRisk(r)} />
          ))}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap ml-auto">
          <span className="text-[10px] font-bold uppercase tracking-wide text-ink-400">Status</span>
          {statuses.map((s) => (
            <FilterPill key={s} label={s} active={status === s} onClick={() => setStatus(s)} />
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-ink-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-[11px] uppercase tracking-wide text-ink-500 font-bold">
            <tr>
              <th className="text-left font-bold px-5 py-3">Learner</th>
              <th className="text-left font-bold px-3 py-3">Role</th>
              <th className="text-left font-bold px-3 py-3">Facility</th>
              <th className="text-left font-bold px-3 py-3 w-32">Courses</th>
              <th className="text-left font-bold px-3 py-3 w-40">Avg progress</th>
              <th className="text-left font-bold px-3 py-3">Quiz avg</th>
              <th className="text-left font-bold px-3 py-3">Risk</th>
              <th className="text-left font-bold px-3 py-3">Last active</th>
              <th className="w-16"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((l) => {
              const avgProgress =
                Object.values(l.progress).reduce((s, p) => s + p.percent, 0) / (l.assignedCourseIds.length || 1);
              return (
                <tr key={l.id} className="hover:bg-ink-50/60 transition">
                  <td className="px-5 py-3">
                    <Link href={`/admin/learners/${l.id}`} className="flex items-center gap-3 group">
                      <Avatar initials={l.initials} tint={l.tint} size={36} />
                      <div className="min-w-0">
                        <div className="font-semibold text-ink-900 truncate group-hover:text-brand-700">
                          {l.name}
                        </div>
                        <div className="text-[11px] text-ink-500 truncate">{l.email}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-ink-700">{l.role}</td>
                  <td className="px-3 py-3 text-ink-700 text-xs max-w-[220px] truncate">{l.facility}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-baseline gap-1">
                      <span className="font-bold text-ink-900 tabular-nums">{l.assignedCourseIds.length}</span>
                      <span className="text-[11px] text-ink-500">assigned</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <ProgressBar value={avgProgress} tone={l.complianceRisk === "Overdue" ? "danger" : "brand"} />
                  </td>
                  <td className="px-3 py-3">
                    <span className="font-bold text-ink-900 tabular-nums">{l.avgQuizScore}%</span>
                  </td>
                  <td className="px-3 py-3">
                    <RiskPill risk={l.complianceRisk} />
                  </td>
                  <td className="px-3 py-3 text-ink-500 text-xs">{l.lastActive}</td>
                  <td className="px-2 py-3">
                    <div className="flex items-center gap-0.5">
                      <button
                        className="h-8 w-8 rounded-lg hover:bg-ink-100 flex items-center justify-center text-ink-500"
                        aria-label="Email"
                      >
                        <Mail size={14} />
                      </button>
                      <button
                        className="h-8 w-8 rounded-lg hover:bg-ink-100 flex items-center justify-center text-ink-500"
                        aria-label="More"
                      >
                        <MoreHorizontal size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="px-5 py-10 text-center text-sm text-ink-500">
                  No learners match those filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-xs text-ink-500">
        Showing <span className="font-bold text-ink-900">{filtered.length}</span> of{" "}
        <span className="font-bold text-ink-900">{learners.length}</span> learners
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
