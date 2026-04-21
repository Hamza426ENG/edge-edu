import Link from "next/link";
import { Play, Clock, ArrowRight } from "lucide-react";
import { currentUser, getCourse } from "@/lib/data";
import { CourseArt } from "@/components/ui/CourseArt";

// Rydon-style row header: big bold title left + "View all →" right.
// Cards below are the learner's in-progress courses with a play overlay.
export function ContinueLearning() {
  const enrolled = [...currentUser.enrolled].sort((a, b) => b.progress - a.progress);

  return (
    <section className="mb-8">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h2 className="text-xl font-display font-bold text-ink-900">Continue learning</h2>
          <p className="text-xs text-ink-500 mt-1">
            You're on a {currentUser.streak}-day streak — keep it going
          </p>
        </div>
        <Link
          href="#"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-800 hover:text-brand-900"
        >
          View all
          <ArrowRight size={14} strokeWidth={2.5} />
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {enrolled.slice(0, 3).map((e) => {
          const course = getCourse(e.courseId);
          if (!course) return null;

          return (
            <Link
              key={e.courseId}
              href={`/courses/${course.id}`}
              className="group flex gap-4 rounded-2xl bg-white border border-ink-200 p-3 transition-all hover:-translate-y-0.5 hover:shadow-soft hover:border-brand-200"
            >
              <div className="relative w-28 shrink-0">
                <CourseArt
                  tint={course.tint}
                  glyph={course.glyph}
                  size="md"
                  category={course.category}
                  className="h-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-9 w-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-md group-hover:scale-110 transition">
                    <Play size={14} className="fill-brand-700 text-brand-700 ml-0.5" strokeWidth={0} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col min-w-0 flex-1 py-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-brand-700 mb-1">
                  {course.category}
                </div>
                <div className="font-display font-semibold text-ink-900 text-sm leading-snug line-clamp-2">
                  {course.title}
                </div>
                <div className="mt-1 text-[11px] text-ink-500 line-clamp-1">
                  Next: {e.nextModule}
                </div>

                <div className="mt-auto pt-2">
                  <div className="flex items-center justify-between text-[10px] text-ink-500 mb-1">
                    <span>
                      Module {e.modulesDone} of {e.modulesTotal}
                    </span>
                    <span className="flex items-center gap-0.5 font-semibold text-brand-800">
                      <Clock size={10} /> {e.nextLength}
                    </span>
                  </div>
                  <div className="h-1 rounded-full bg-ink-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-500 to-brand-700 rounded-full transition-all"
                      style={{ width: `${e.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
