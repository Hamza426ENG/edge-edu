import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { careerPaths } from "@/lib/data";
import { cn } from "@/lib/utils";

const tintStyles: Record<string, { bg: string; glyph: string; border: string }> = {
  violet: { bg: "bg-brand-100", glyph: "text-brand-800", border: "hover:border-brand-300" },
  teal: { bg: "bg-[#DFF6F4]", glyph: "text-[#02837C]", border: "hover:border-[#8AE2DA]" },
  amber: { bg: "bg-[#FEF2CB]", glyph: "text-[#633806]", border: "hover:border-[#FDD76D]" },
  sky: { bg: "bg-[#E6F1FB]", glyph: "text-[#0C447C]", border: "hover:border-[#85B7EB]" },
  emerald: { bg: "bg-success-50", glyph: "text-success-700", border: "hover:border-[#9DF3C7]" },
  rose: { bg: "bg-[#FFE0E8]", glyph: "text-[#8C1016]", border: "hover:border-[#F4C0D1]" },
};

// Rydon-style "Solutions for every stage of learning" — wide pale-wash
// container, 4-up card grid with bold circular-ish icon tiles, tight copy.
export function CareerPaths() {
  return (
    <Section id="paths" className="bg-white">
      <div className="rounded-3xl bg-brand-50 border border-brand-100 px-6 md:px-10 lg:px-14 py-14 md:py-16">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700 mb-3">
            Career paths
          </span>
          <h2 className="text-display-lg font-display font-bold text-ink-900 mb-4">
            Solutions for every stage of learning
          </h2>
          <p className="text-ink-600 text-lg leading-relaxed">
            Four bundled tracks built from real healthcare career ladders — not generic tech roles. Each ends with an industry certification.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {careerPaths.map((path) => {
            const t = tintStyles[path.tint] ?? tintStyles.violet;
            return (
              <Link
                key={path.id}
                href={`/sign-up?path=${path.id}`}
                className={cn(
                  "group relative flex flex-col gap-4 rounded-2xl border border-ink-200 bg-white p-6 transition-all",
                  "hover:-translate-y-1 hover:shadow-lift",
                  t.border
                )}
              >
                <div
                  className={cn(
                    "h-14 w-14 rounded-2xl flex items-center justify-center font-display font-bold text-xl",
                    t.bg,
                    t.glyph
                  )}
                >
                  {path.glyph}
                </div>

                <div>
                  <h3 className="font-display font-bold text-ink-900 text-lg leading-snug">
                    {path.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed line-clamp-3">
                    {path.summary}
                  </p>
                </div>

                <div className="mt-auto pt-4 border-t border-ink-100 flex items-center justify-between text-xs text-ink-500">
                  <span>{path.courses} courses · {path.months} months</span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 font-semibold transition-colors",
                      t.glyph,
                      "group-hover:underline"
                    )}
                  >
                    Explore
                    <ArrowUpRight size={13} strokeWidth={2.5} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
