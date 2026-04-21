import { enrollmentTrend, weeklyActive, departmentBreakdown } from "@/lib/admin-data";

// -----------------------------------------------------------------------------
// Enrollment vs completion line/area combo
// -----------------------------------------------------------------------------
export function EnrollmentTrendChart() {
  const data = enrollmentTrend;
  const max = Math.max(...data.map((d) => Math.max(d.enrollments, d.completions))) + 40;

  const w = 640;
  const h = 220;
  const padL = 40;
  const padR = 12;
  const padT = 16;
  const padB = 32;
  const cw = w - padL - padR;
  const ch = h - padT - padB;

  const pt = (i: number, v: number) => {
    const x = padL + (i / (data.length - 1)) * cw;
    const y = padT + ch - (v / max) * ch;
    return [x, y] as const;
  };

  const pathFor = (key: "enrollments" | "completions") =>
    data.map((d, i) => `${i === 0 ? "M" : "L"}${pt(i, d[key])[0]},${pt(i, d[key])[1]}`).join(" ");

  const areaFor = (key: "enrollments" | "completions") => {
    const top = pathFor(key);
    const [firstX] = pt(0, 0);
    const [lastX] = pt(data.length - 1, 0);
    const baseY = padT + ch;
    return `${top} L${lastX},${baseY} L${firstX},${baseY} Z`;
  };

  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-ink-900">Enrollments & completions</h3>
          <p className="text-xs text-ink-500 mt-0.5">Rolling 4 months</p>
        </div>
        <div className="flex gap-4 text-xs">
          <Legend color="#8139D0" label="Enrollments" />
          <Legend color="#21B573" label="Completions" />
        </div>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" aria-hidden="true">
        <defs>
          <linearGradient id="enrollFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8139D0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#8139D0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="completeFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#21B573" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#21B573" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((p, i) => {
          const y = padT + ch * (1 - p);
          const v = Math.round(max * p);
          return (
            <g key={i}>
              <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#EDEDED" strokeWidth="1" />
              <text x={padL - 8} y={y + 3} fontSize="10" fill="#888" textAnchor="end" fontFamily="system-ui">
                {v}
              </text>
            </g>
          );
        })}

        <path d={areaFor("enrollments")} fill="url(#enrollFill)" />
        <path d={areaFor("completions")} fill="url(#completeFill)" />

        <path d={pathFor("enrollments")} fill="none" stroke="#8139D0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pathFor("completions")} fill="none" stroke="#21B573" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 4" />

        {data.map((d, i) => {
          const [x, y] = pt(i, d.enrollments);
          return <circle key={`e${i}`} cx={x} cy={y} r="3.5" fill="#8139D0" />;
        })}
        {data.map((d, i) => {
          const [x, y] = pt(i, d.completions);
          return <circle key={`c${i}`} cx={x} cy={y} r="3.5" fill="#21B573" />;
        })}

        {data.map((d, i) => {
          const [x] = pt(i, 0);
          return (
            <text key={d.month} x={x} y={h - 10} fontSize="11" fill="#888" textAnchor="middle" fontFamily="system-ui">
              {d.month}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Weekly-active bar chart
// -----------------------------------------------------------------------------
export function WeeklyActiveChart() {
  const data = weeklyActive;
  const max = Math.max(...data.map((d) => d.count));
  const total = data.reduce((s, d) => s + d.count, 0);
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-ink-900">Weekly active learners</h3>
          <p className="text-xs text-ink-500 mt-0.5">{total.toLocaleString()} sessions this week</p>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2 h-32">
        {data.map((d, i) => {
          const pct = (d.count / max) * 100;
          const peak = pct > 85;
          return (
            <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
              <div className="flex-1 w-full flex items-end">
                <div
                  className={`w-full rounded-md ${peak ? "bg-brand-700" : "bg-brand-300"} hover:bg-brand-800 transition`}
                  style={{ height: `${pct}%`, minHeight: "4px" }}
                  title={`${d.count} sessions`}
                />
              </div>
              <div className="text-[10px] text-ink-500 font-semibold">{d.d}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Department breakdown — horizontal bars
// -----------------------------------------------------------------------------
export function DepartmentBreakdown() {
  const max = Math.max(...departmentBreakdown.map((d) => d.learners));
  return (
    <div className="rounded-2xl bg-white border border-ink-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-ink-900">Department breakdown</h3>
          <p className="text-xs text-ink-500 mt-0.5">Enrolled learners by track</p>
        </div>
      </div>
      <div className="space-y-4">
        {departmentBreakdown.map((d) => (
          <div key={d.name}>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-ink-800">{d.name}</span>
              <span className="text-ink-500">
                <span className="font-bold text-ink-900">{d.learners}</span> learners ·{" "}
                <span className="text-success-700 font-bold">{d.completion}%</span> complete
              </span>
            </div>
            <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-500 to-brand-700 rounded-full"
                style={{ width: `${(d.learners / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-ink-600">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      <span>{label}</span>
    </div>
  );
}
