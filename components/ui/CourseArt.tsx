import { cn } from "@/lib/utils";
import { ScenePhoto, type ScenePhotoId } from "./ScenePhoto";

// Course cover artwork. When a `category` is provided, a real healthcare
// photo (Unsplash, commercially licensed) is used as the cover — matching
// the Rydon-style presentation. Falls back to a flat-color monogram tile
// when no category is passed or the category isn't mapped.
const tints: Record<string, { bg: string; ring: string; glyph: string; accent: string }> = {
  violet:  { bg: "bg-brand-100", ring: "ring-brand-200", glyph: "text-brand-800", accent: "bg-brand-500" },
  teal:    { bg: "bg-[#DFF6F4]", ring: "ring-[#BFEDEA]", glyph: "text-[#02837C]", accent: "bg-[#00C0AF]" },
  amber:   { bg: "bg-[#FEF2CB]", ring: "ring-[#FDDF8A]", glyph: "text-[#633806]", accent: "bg-[#EF9F27]" },
  rose:    { bg: "bg-[#FFE0E8]", ring: "ring-[#F4C0D1]", glyph: "text-[#8C1016]", accent: "bg-[#D4537E]" },
  emerald: { bg: "bg-success-50", ring: "ring-[#CBF9DF]", glyph: "text-success-700", accent: "bg-success-500" },
  sky:     { bg: "bg-[#E6F1FB]", ring: "ring-[#B5D4F4]", glyph: "text-[#0C447C]", accent: "bg-[#378ADD]" },
};

// Maps a course's category string to a ScenePhoto id. Categories not in this
// map render the monogram fallback so future categories still have a cover.
const categoryPhoto: Record<string, ScenePhotoId> = {
  "Compliance":      "cover-compliance",
  "Clinical Skills": "cover-clinical",
  "Patient Care":    "cover-patient-care",
  "Documentation":   "cover-documentation",
  "Leadership":      "cover-leadership",
  "Health Tech":     "cover-health-tech",
};

export function CourseArt({
  tint = "violet",
  glyph,
  className,
  size = "md",
  category,
}: {
  tint?: keyof typeof tints;
  glyph: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  category?: string;
}) {
  const t = tints[tint] ?? tints.violet;
  const dims =
    size === "sm"
      ? "aspect-[16/10]"
      : size === "lg"
        ? "aspect-[2/1]"
        : "aspect-[16/10]";

  const photoKey = category ? categoryPhoto[category] : undefined;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl ring-1 ring-inset",
        t.bg,
        t.ring,
        dims,
        className
      )}
      aria-hidden={photoKey ? undefined : true}
    >
      {photoKey ? (
        <>
          <ScenePhoto name={photoKey} sizes="(max-width: 768px) 100vw, 33vw" />
          {/* Subtle brand-tinted gradient overlay so the cover reads as part
              of the card rather than a raw photo. */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/25 via-transparent to-transparent" />
        </>
      ) : (
        <>
          <div className={cn("absolute -left-6 -top-6 w-24 h-24 rounded-full opacity-40", t.accent)} />
          <div className={cn("absolute -right-8 -bottom-10 w-28 h-28 rounded-full opacity-25", t.accent)} />
          <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 100 60" preserveAspectRatio="none">
            <defs>
              <pattern id={`g-${tint}-${glyph}`} width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M8 0H0V8" fill="none" stroke="currentColor" strokeWidth="0.25" className={t.glyph} />
              </pattern>
            </defs>
            <rect width="100" height="60" fill={`url(#g-${tint}-${glyph})`} />
          </svg>
          <div className={cn("relative flex h-full w-full items-center justify-center font-display font-bold", t.glyph)}>
            <span className="text-[clamp(2.25rem,5vw,3.5rem)] leading-none tracking-tight">
              {glyph}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
