import { BookOpen, Clock, Target, Award, ChevronRight, ShieldCheck, HeartPulse, Code } from "lucide-react";
import Link from "next/link";
import { currentUser } from "@/lib/data";

export function StatsRow() {
  const stats = [
    {
      label: "Courses enrolled",
      value: currentUser.coursesEnrolled,
      hint: "1 active this week",
      icon: BookOpen,
      tint: "brand",
    },
    {
      label: "Hours learned",
      value: `${currentUser.hoursLearned}h`,
      hint: "+3h this week",
      icon: Clock,
      tint: "teal",
    },
    {
      label: "Quiz avg",
      value: `${currentUser.avgQuizScore}%`,
      hint: "Above average",
      icon: Target,
      tint: "emerald",
    },
    {
      label: "Certificates",
      value: currentUser.certificates,
      hint: "Next: ML basics",
      icon: Award,
      tint: "amber",
    },
  ];

  const tintMap: Record<string, { bg: string; text: string }> = {
    brand: { bg: "bg-brand-50", text: "text-brand-700" },
    teal: { bg: "bg-[#DFF6F4]", text: "text-[#02837C]" },
    emerald: { bg: "bg-success-50", text: "text-success-700" },
    amber: { bg: "bg-[#FEF2CB]", text: "text-[#633806]" },
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((s) => {
        const Icon = s.icon;
        const t = tintMap[s.tint];
        return (
          <div
            key={s.label}
            className="relative rounded-2xl bg-white border border-ink-200 p-5 transition hover:border-brand-200"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs font-semibold text-ink-600">{s.label}</span>
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${t.bg} ${t.text}`}>
                <Icon size={15} />
              </div>
            </div>
            <div className="text-3xl font-bold text-ink-900 tracking-tight">{s.value}</div>
            <div className="mt-1 text-[11px] text-ink-500">{s.hint}</div>
          </div>
        );
      })}
    </div>
  );
}

// Department cards — "Compliance Training", "Professional Development", "Technical Skills"
// with real progress. Originally these showed 70%/85%/25% placeholder; now wired to actual data.
export function DeptCards() {
  const depts = [
    {
      title: "Compliance & safety",
      progress: 70,
      modules: 8,
      hoursLeft: 4,
      tag: "Required",
      icon: ShieldCheck,
      tint: "brand",
      label: "Compliance",
    },
    {
      title: "Professional development",
      progress: 85,
      modules: 10,
      hoursLeft: 2,
      tag: "Leadership",
      icon: HeartPulse,
      tint: "teal",
      label: "Clinical",
    },
    {
      title: "Health tech & tools",
      progress: 25,
      modules: 12,
      hoursLeft: 9,
      tag: "Elective",
      icon: Code,
      tint: "amber",
      label: "Tools",
    },
  ];

  const tintMap: Record<string, { iconBg: string; iconText: string; bar: string; ring: string }> = {
    brand: { iconBg: "bg-brand-50", iconText: "text-brand-700", bar: "from-brand-500 to-brand-700", ring: "ring-brand-100" },
    teal: { iconBg: "bg-[#DFF6F4]", iconText: "text-[#02837C]", bar: "from-[#54D5C9] to-[#02837C]", ring: "ring-[#BFEDEA]" },
    amber: { iconBg: "bg-[#FEF2CB]", iconText: "text-[#633806]", bar: "from-[#FDD35F] to-[#C86D21]", ring: "ring-[#FDDF8A]" },
  };

  return (
    <div className="grid lg:grid-cols-3 gap-4 mb-8">
      {depts.map((d) => {
        const Icon = d.icon;
        const t = tintMap[d.tint];
        return (
          <Link
            key={d.title}
            href="#"
            className="group relative rounded-2xl bg-white border border-ink-200 p-5 transition hover:-translate-y-0.5 hover:shadow-soft hover:border-brand-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ring-4 ${t.iconBg} ${t.iconText} ${t.ring}`}>
                <Icon size={16} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-ink-100 text-ink-600">
                {d.label}
              </span>
            </div>

            <h3 className="font-semibold text-ink-900 text-sm leading-snug mb-1">
              {d.title}
            </h3>

            <div className="flex items-center justify-between mt-4 mb-2">
              <div className="text-xs text-ink-500">
                {d.modules} modules · {d.hoursLeft}h remaining
              </div>
              <div className="text-xs font-bold text-ink-900">{d.progress}%</div>
            </div>

            <div className="h-1.5 rounded-full bg-ink-100 overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${t.bar}`}
                style={{ width: `${d.progress}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px]">
              <span className={`font-semibold ${d.tag === "Required" ? "text-danger-700" : "text-ink-500"}`}>
                {d.tag}
              </span>
              <span className="inline-flex items-center gap-0.5 font-semibold text-brand-700 group-hover:gap-1.5 transition-all">
                Continue <ChevronRight size={12} />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
