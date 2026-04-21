import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { courses } from "@/lib/data";
import { CourseCard } from "@/components/ui/CourseCard";

// Rydon-style "Most popular courses" row reused for personalized recommendations.
export function Recommended() {
  const recs = courses.filter((c) =>
    !["hipaa-fundamentals", "medication-safety", "patient-communication"].includes(c.id)
  ).slice(0, 3);

  return (
    <section className="mt-8">
      <div className="flex items-end justify-between mb-5">
        <div>
          <div className="flex items-center gap-1.5 text-brand-700 mb-1">
            <Sparkles size={13} strokeWidth={2.5} />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em]">
              Recommended for you
            </span>
          </div>
          <h2 className="text-xl font-display font-bold text-ink-900">
            Based on your role and completed modules
          </h2>
        </div>
        <Link
          href="/#popular"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-800 hover:text-brand-900"
        >
          View all
          <ArrowRight size={14} strokeWidth={2.5} />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {recs.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </section>
  );
}
