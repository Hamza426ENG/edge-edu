import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CourseCard } from "@/components/ui/CourseCard";
import { courses } from "@/lib/data";

// Rydon-style "Most popular courses" row — section header with "View all →"
// action on the right, 3-up course cards below in a clean grid.
export function FeaturedCourses() {
  const featured = [
    courses.find((c) => c.id === "hipaa-fundamentals")!,
    courses.find((c) => c.id === "medication-safety")!,
    courses.find((c) => c.id === "patient-communication")!,
  ];

  return (
    <Section className="bg-white" id="featured">
      <div className="flex items-end justify-between gap-6 mb-8">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700 mb-3">
            Editor's picks
          </span>
          <h2 className="text-display-lg font-display font-bold text-ink-900">
            Most popular courses
          </h2>
          <p className="mt-2 text-ink-600 max-w-2xl">
            Curated by clinical directors at DHR Health, Knippenberg, and United Medical Doctors.
          </p>
        </div>
        <Link
          href="/#popular"
          className="hidden md:inline-flex items-center gap-1.5 text-sm font-bold text-brand-800 hover:text-brand-900 transition whitespace-nowrap"
        >
          View all
          <ArrowRight size={14} strokeWidth={2.5} />
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {featured.map((c) => (
          <CourseCard key={c.id} course={c} featured />
        ))}
      </div>
    </Section>
  );
}
