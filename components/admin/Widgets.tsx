import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// -----------------------------------------------------------------------------
// KPI tile — the workhorse of the overview dashboard
// -----------------------------------------------------------------------------
export function KPICard({
  label,
  value,
  delta,
  deltaLabel = "vs last week",
  icon: Icon,
  tone = "neutral",
  sub,
}: {
  label: string;
  value: string | number;
  delta?: number;
  deltaLabel?: string;
  icon?: LucideIcon;
  tone?: "neutral" | "brand" | "success" | "warning" | "danger";
  sub?: string;
}) {
  const toneClasses = {
    neutral: "bg-ink-50 text-ink-700",
    brand: "bg-brand-50 text-brand-700",
    success: "bg-success-50 text-success-700",
    warning: "bg-warning-50 text-warning-700",
    danger: "bg-danger-50 text-danger-700",
  }[tone];

  const positive = (delta ?? 0) >= 0;

  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-500">{label}</span>
        {Icon && (
          <span className={cn("h-8 w-8 rounded-lg flex items-center justify-center", toneClasses)}>
            <Icon size={15} strokeWidth={2.25} />
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-ink-900 tracking-tight">{value}</span>
        {sub && <span className="text-xs text-ink-500">{sub}</span>}
      </div>

      {delta !== undefined && (
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 text-[11px] font-bold px-1.5 py-0.5 rounded",
              positive ? "bg-success-50 text-success-700" : "bg-danger-50 text-danger-700"
            )}
          >
            {positive ? <ArrowUpRight size={11} strokeWidth={3} /> : <ArrowDownRight size={11} strokeWidth={3} />}
            {positive ? "+" : ""}
            {delta}
          </span>
          <span className="text-[11px] text-ink-500">{deltaLabel}</span>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// Progress bar with label — used in tables and detail views
// -----------------------------------------------------------------------------
export function ProgressBar({
  value,
  className,
  tone = "brand",
  showValue = true,
}: {
  value: number;
  className?: string;
  tone?: "brand" | "success" | "warning" | "danger";
  showValue?: boolean;
}) {
  const color = {
    brand: "bg-brand-600",
    success: "bg-success-500",
    warning: "bg-warning-500",
    danger: "bg-danger-500",
  }[tone];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex-1 h-1.5 bg-ink-100 rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
      {showValue && (
        <span className="text-[11px] font-bold text-ink-700 tabular-nums w-9 text-right">
          {Math.round(value)}%
        </span>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// Section header used across admin pages
// -----------------------------------------------------------------------------
export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-display-md font-bold text-ink-900 tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-ink-600 max-w-xl">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

// -----------------------------------------------------------------------------
// Filter pill row
// -----------------------------------------------------------------------------
export function FilterBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-4 p-3 rounded-xl bg-white border border-ink-200">
      {children}
    </div>
  );
}

export function FilterPill({
  label,
  active,
  count,
  onClick,
}: {
  label: string;
  active?: boolean;
  count?: number;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-semibold transition",
        active
          ? "bg-brand-700 text-white shadow-glow"
          : "bg-white border border-ink-200 text-ink-700 hover:border-ink-300 hover:bg-ink-50"
      )}
    >
      {label}
      {count !== undefined && (
        <span
          className={cn(
            "inline-flex items-center justify-center h-4 min-w-[18px] px-1 rounded-full text-[10px] font-bold",
            active ? "bg-white/20 text-white" : "bg-ink-100 text-ink-700"
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}

// -----------------------------------------------------------------------------
// Donut / radial indicator — compact one-number visualization
// -----------------------------------------------------------------------------
export function Donut({
  value,
  label,
  size = 56,
  tone = "brand",
}: {
  value: number;
  label?: string;
  size?: number;
  tone?: "brand" | "success" | "warning" | "danger";
}) {
  const stroke = 6;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (value / 100) * c;
  const color = {
    brand: "#8139D0",
    success: "#168254",
    warning: "#C86D21",
    danger: "#F5222D",
  }[tone];

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#EDEDED" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${dash} ${c}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-ink-900">
        {label ?? `${Math.round(value)}%`}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Risk pill for compliance status
// -----------------------------------------------------------------------------
export function RiskPill({ risk }: { risk: "On track" | "Due soon" | "Overdue" }) {
  const tone = risk === "On track" ? "success" : risk === "Due soon" ? "warning" : "danger";
  const classes = {
    success: "bg-success-50 text-success-700 border-success-500/20",
    warning: "bg-warning-50 text-warning-700 border-warning-500/20",
    danger: "bg-danger-50 text-danger-700 border-danger-500/20",
  }[tone];
  return (
    <span className={cn("inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border", classes)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", {
        success: "bg-success-500",
        warning: "bg-warning-500",
        danger: "bg-danger-500",
      }[tone])} />
      {risk}
    </span>
  );
}

// -----------------------------------------------------------------------------
// Compact avatar used in tables / activity rows
// -----------------------------------------------------------------------------
export function Avatar({
  initials,
  tint = "violet",
  size = 32,
}: {
  initials: string;
  tint?: "violet" | "teal" | "amber" | "rose" | "emerald" | "sky";
  size?: number;
}) {
  const gradient = {
    violet: "from-brand-400 to-brand-700",
    teal: "from-teal-400 to-teal-700",
    amber: "from-amber-400 to-amber-700",
    rose: "from-rose-400 to-rose-700",
    emerald: "from-emerald-400 to-emerald-700",
    sky: "from-sky-400 to-sky-700",
  }[tint];
  return (
    <div
      className={cn(
        "rounded-full bg-gradient-to-br text-white font-bold flex items-center justify-center shrink-0",
        gradient
      )}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}
