import { cn } from "@/lib/utils";

// Edge brand mark — a stylized "e" built from two angular strokes that echo
// the "edge" motif. Rendered as a single purple glyph, scaled for light
// backgrounds. Aligns with the Edge Design System brand primary (#8139D0).
export function EdgeMark({
  size = 20,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {/* Outer rounded square — brand-primary fill */}
      <rect x="0" y="0" width="24" height="24" rx="7" fill="currentColor" />
      {/* "e" glyph cut from the tile */}
      <path
        d="M16.5 13.2H9.2a3 3 0 0 0 5.35 1.22l1.52 1.18A5 5 0 1 1 16.9 11c0 .35-.04.7-.1 1.04l-.3 1.16Zm-1.65-2.3a3 3 0 0 0-5.65 0h5.65Z"
        fill="white"
      />
    </svg>
  );
}

// Edge Edu wordmark. Inter-only, Rydon-style: "Edge" bold tight + "Edu" in
// the display cut at medium weight for hierarchy. No italics — weight and
// color do the contrast work, like the Rydon Africa wordmark.
export function EdgeEduLogo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: { mark: 20, text: "text-base", gap: "gap-2" },
    md: { mark: 26, text: "text-lg", gap: "gap-2" },
    lg: { mark: 34, text: "text-2xl", gap: "gap-2.5" },
  };
  const s = sizes[size];
  return (
    <div className={cn("flex items-center text-brand-700", s.gap, className)}>
      <EdgeMark size={s.mark} className="text-brand-700" />
      <span className={cn("font-display font-bold tracking-tight leading-none", s.text)}>
        Edge<span className="font-medium text-brand-500 ml-1">Edu</span>
      </span>
    </div>
  );
}
