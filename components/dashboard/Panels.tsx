import { Sparkles, Check, Trophy, AlertCircle, Calendar } from "lucide-react";
import { currentUser } from "@/lib/data";

// -----------------------------------------------------------------------------
// Learning Journey — line chart showing study hours vs exam hours over months
// CSS-only SVG, no chart lib needed for this demo
// -----------------------------------------------------------------------------
export function LearningJourney() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May"];
  // Two series: study hours and exam hours (mock data)
  const study = [22, 38, 52, 48, 62];
  const exams = [8, 14, 20, 28, 22];
  const max = 80;

  const w = 380;
  const h = 160;
  const padL = 28;
  const padR = 8;
  const padT = 8;
  const padB = 24;
  const cw = w - padL - padR;
  const ch = h - padT - padB;

  const point = (i: number, v: number, total: number) => {
    const x = padL + (i / (total - 1)) * cw;
    const y = padT + ch - (v / max) * ch;
    return [x, y] as const;
  };

  const path = (data: number[]) =>
    data
      .map((v, i) => {
        const [x, y] = point(i, v, data.length);
        return `${i === 0 ? "M" : "L"}${x},${y}`;
      })
      .join(" ");

  const areaPath = (data: number[]) => {
    const top = data
      .map((v, i) => {
        const [x, y] = point(i, v, data.length);
        return `${i === 0 ? "M" : "L"}${x},${y}`;
      })
      .join(" ");
    const [firstX] = point(0, 0, data.length);
    const [lastX] = point(data.length - 1, 0, data.length);
    const baseY = padT + ch;
    return `${top} L${lastX},${baseY} L${firstX},${baseY} Z`;
  };

  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-ink-900">Learning journey</h3>
          <div className="mt-2 flex gap-4 text-xs">
            <LegendDot color="#8139D0" label="Study" />
            <LegendDot color="#00C0AF" label="Exams" />
          </div>
        </div>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" aria-hidden="true">
        <defs>
          <linearGradient id="studyFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8139D0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#8139D0" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Gridlines */}
        {[80, 60, 40, 20, 0].map((v, i) => {
          const y = padT + ch - (v / max) * ch;
          return (
            <g key={i}>
              <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#EDEDED" strokeWidth="1" />
              <text x="0" y={y + 3} fontSize="9" fill="#888" fontFamily="system-ui">
                {v}h
              </text>
            </g>
          );
        })}

        {/* Study area */}
        <path d={areaPath(study)} fill="url(#studyFill)" />

        {/* Study line */}
        <path d={path(study)} fill="none" stroke="#8139D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Exams line */}
        <path
          d={path(exams)}
          fill="none"
          stroke="#00C0AF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="4 4"
        />

        {/* Study points */}
        {study.map((v, i) => {
          const [x, y] = point(i, v, study.length);
          return <circle key={i} cx={x} cy={y} r="3" fill="#8139D0" />;
        })}

        {/* Month labels */}
        {months.map((m, i) => {
          const [x] = point(i, 0, months.length);
          return (
            <text
              key={m}
              x={x}
              y={h - 6}
              fontSize="10"
              fill="#888"
              textAnchor="middle"
              fontFamily="system-ui"
            >
              {m}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-ink-500">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      <span>{label}</span>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Learning Profile — AI insights panel. The dashboard already hinted at this
// but we surface it more prominently with a "powered by your learning history" tag.
// -----------------------------------------------------------------------------
export function LearningProfile() {
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-1.5 text-brand-700 mb-1">
            <Sparkles size={13} strokeWidth={2.5} />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em]">Your learning profile</span>
          </div>
          <h3 className="font-bold text-ink-900">Built from your last 90 days</h3>
        </div>
      </div>

      <div className="space-y-2.5">
        {currentUser.profile.map((p) => (
          <div
            key={p.label}
            className="flex items-center justify-between gap-3 py-2 border-t border-ink-100 first:border-0 first:pt-0"
          >
            <span className="text-sm text-ink-600">{p.label}</span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand-50 border border-brand-100 text-xs font-bold text-brand-800">
              {p.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Weekly Activity — 7-day vertical bar chart
// -----------------------------------------------------------------------------
export function WeeklyActivity() {
  // Hours studied M-S
  const days = [
    { d: "M", h: 0.8 },
    { d: "T", h: 1.2 },
    { d: "W", h: 0.6 },
    { d: "T", h: 1.5 },
    { d: "F", h: 0.9 },
    { d: "S", h: 0.2 },
    { d: "S", h: 1.1 },
  ];
  const maxH = Math.max(...days.map((x) => x.h));

  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5">
      <h3 className="font-bold text-ink-900 mb-4">Weekly activity</h3>
      <div className="flex items-end justify-between gap-2 h-20">
        {days.map((day, i) => {
          const pct = (day.h / maxH) * 100;
          const isBig = pct > 70;
          return (
            <div key={i} className="flex flex-col items-center gap-1 flex-1">
              <div className="flex-1 w-full flex items-end">
                <div
                  className={`w-full rounded-sm ${isBig ? "bg-brand-700" : "bg-brand-200"} transition-all hover:bg-brand-800`}
                  style={{ height: `${pct}%`, minHeight: "2px" }}
                />
              </div>
              <div className="text-[10px] text-ink-500 font-semibold">{day.d}</div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 pt-3 border-t border-ink-100 text-xs text-ink-500">
        Avg <span className="text-ink-900 font-bold">52 min/day</span> this week
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Today's Priorities
// -----------------------------------------------------------------------------
export function TodayPriorities() {
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5">
      <div className="flex items-center gap-1.5 mb-4">
        <h3 className="font-bold text-ink-900">Today's priorities</h3>
        <span className="ml-auto text-[10px] font-semibold text-ink-500 bg-ink-100 px-2 py-0.5 rounded-full">
          {currentUser.todaysPriorities.length}
        </span>
      </div>

      <div className="space-y-2">
        {currentUser.todaysPriorities.map((p) => (
          <label
            key={p.id}
            className="group flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-ink-50 cursor-pointer transition"
          >
            <span className="h-4 w-4 rounded border-2 border-ink-300 group-hover:border-brand-500 transition flex items-center justify-center shrink-0">
              <Check size={10} className="opacity-0 group-hover:opacity-100 text-brand-700" strokeWidth={3} />
            </span>
            <span className="text-sm text-ink-800 flex-1">{p.title}</span>
            <span
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                p.tag === "Required"
                  ? "bg-danger-50 text-danger-700"
                  : p.tag === "Quiz"
                    ? "bg-brand-50 text-brand-800"
                    : "bg-ink-100 text-ink-600"
              }`}
            >
              {p.tag}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Milestones
// -----------------------------------------------------------------------------
export function Milestones() {
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5">
      <div className="flex items-center gap-1.5 mb-4">
        <Trophy size={14} className="text-brand-700" />
        <h3 className="font-bold text-ink-900">Your milestones</h3>
      </div>

      <div className="space-y-3">
        {currentUser.milestones.map((m, i) => {
          const isNext = m.title.startsWith("Next");
          return (
            <div key={i} className="flex gap-3">
              <div
                className={`h-8 w-8 rounded-lg flex items-center justify-center text-[10px] font-display font-bold shrink-0 ${
                  isNext
                    ? "bg-ink-100 text-ink-400 border border-dashed border-ink-300"
                    : "bg-brand-50 text-brand-800 border border-brand-100"
                }`}
              >
                {m.glyph}
              </div>
              <div className="min-w-0">
                <div className={`text-sm font-semibold leading-tight ${isNext ? "text-ink-500" : "text-ink-900"}`}>
                  {m.title}
                </div>
                <div className="text-[11px] text-ink-500 mt-0.5 leading-snug">{m.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Upcoming Deadlines
// -----------------------------------------------------------------------------
export function UpcomingDeadlines() {
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-5">
      <div className="flex items-center gap-1.5 mb-4">
        <Calendar size={14} className="text-brand-700" />
        <h3 className="font-bold text-ink-900">Upcoming deadlines</h3>
      </div>

      <div className="space-y-3">
        {currentUser.deadlines.map((d, i) => (
          <div
            key={i}
            className={`group flex items-center gap-3 rounded-xl p-3 -mx-1 transition cursor-pointer ${
              d.urgent
                ? "bg-danger-50/50 border border-danger-50 hover:bg-danger-50"
                : "hover:bg-ink-50"
            }`}
          >
            <div
              className={`h-10 w-10 rounded-lg flex flex-col items-center justify-center shrink-0 text-[10px] font-bold ${
                d.urgent
                  ? "bg-white border border-danger-500/30 text-danger-700"
                  : "bg-white border border-ink-200 text-ink-700"
              }`}
            >
              <span className="text-[9px] font-semibold opacity-60">{d.date.split(" ")[0]}</span>
              <span className="text-sm leading-none">{d.date.split(" ")[1]}</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-ink-900 leading-tight truncate">{d.title}</div>
              <div className="text-[10px] text-ink-500 mt-0.5 flex items-center gap-1.5">
                <span className="inline-block px-1.5 py-0.5 rounded bg-ink-100 text-ink-700 font-semibold">
                  {d.tag}
                </span>
                {d.urgent && (
                  <span className="inline-flex items-center gap-0.5 text-danger-700 font-semibold">
                    <AlertCircle size={9} />
                    Due soon
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
