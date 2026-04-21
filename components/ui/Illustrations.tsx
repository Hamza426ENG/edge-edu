// Inline-SVG illustration library, styled in the flat-color-with-blob
// Rydon Africa LMS aesthetic but painted with Edge's purple/teal/gold
// palette so nothing leaves the brand system. All scenes are a fixed
// viewBox and scale to their container via `className`. No external
// assets — keeps the pipeline zero-asset and fully themeable.

import { cn } from "@/lib/utils";

type IllustrationProps = {
  className?: string;
};

// ---------------------------------------------------------------------------
// Backdrop — Rydon-style organic blob used as a backdrop for any scene.
// ---------------------------------------------------------------------------
export function BlobBackdrop({
  className,
  variant = "brand",
}: IllustrationProps & { variant?: "brand" | "teal" | "gold" | "mix" }) {
  const gradients: Record<string, [string, string]> = {
    brand: ["#C6AAFC", "#F5F2FC"],
    teal: ["#8AE2DA", "#DFF6F4"],
    gold: ["#FDD78D", "#FEF2CB"],
    mix: ["#C6AAFC", "#8AE2DA"],
  };
  const [a, b] = gradients[variant];
  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("absolute inset-0 w-full h-full", className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`blob-${variant}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={a} stopOpacity="0.9" />
          <stop offset="100%" stopColor={b} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M200,60 C280,40 360,110 370,200 C380,290 300,360 210,360 C120,360 40,290 40,200 C40,110 120,80 200,60 Z"
        fill={`url(#blob-${variant})`}
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Floating particles — stars, dots, sparkles. Use for ambient decoration.
// ---------------------------------------------------------------------------
export function Particles({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("absolute inset-0 w-full h-full pointer-events-none", className)}
      aria-hidden="true"
    >
      <g fill="#FFC200">
        <path d="M50 60 L54 70 L64 74 L54 78 L50 88 L46 78 L36 74 L46 70 Z" />
        <path d="M340 120 L343 128 L351 131 L343 134 L340 142 L337 134 L329 131 L337 128 Z" />
      </g>
      <g fill="#8139D0">
        <circle cx="80" cy="300" r="3.5" />
        <circle cx="320" cy="260" r="3" />
      </g>
      <g fill="#00C0AF">
        <circle cx="200" cy="340" r="4" />
        <circle cx="360" cy="200" r="2.5" />
      </g>
      <g fill="#FFFFFF">
        <circle cx="120" cy="80" r="2" />
        <circle cx="280" cy="340" r="2" />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Student with laptop — used in the hero and auth side panel. Sits inside
// a tinted blob, evokes the Rydon "Learn in-demand skills" portrait.
// ---------------------------------------------------------------------------
export function StudentWithLaptop({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 360"
      className={cn("w-full h-auto", className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="swl-blob" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#C6AAFC" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F5F2FC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="swl-laptop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A2D30" />
          <stop offset="100%" stopColor="#14101E" />
        </linearGradient>
      </defs>

      <circle cx="180" cy="170" r="150" fill="url(#swl-blob)" />

      {/* Body + hoodie */}
      <g transform="translate(90,100)">
        <ellipse cx="90" cy="180" rx="85" ry="20" fill="#8139D0" opacity="0.15" />
        {/* Torso */}
        <path
          d="M40 95 Q 40 70 90 70 Q 140 70 140 95 L 150 190 Q 90 200 30 190 Z"
          fill="#8139D0"
        />
        {/* Neck shadow */}
        <rect x="76" y="55" width="28" height="22" rx="6" fill="#4F4F52" />
        {/* Head */}
        <circle cx="90" cy="40" r="36" fill="#EFC9A3" />
        {/* Hair */}
        <path
          d="M54 38 Q 60 8 90 6 Q 120 8 126 38 L 122 22 Q 100 12 80 18 Q 62 22 56 32 Z"
          fill="#2A2D30"
        />
        {/* Eyes */}
        <circle cx="78" cy="40" r="2.2" fill="#14101E" />
        <circle cx="100" cy="40" r="2.2" fill="#14101E" />
        {/* Smile */}
        <path d="M80 52 Q 90 58 100 52" stroke="#14101E" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Laptop */}
        <g transform="translate(12,140)">
          <rect x="0" y="34" width="156" height="10" rx="3" fill="#4F4F52" />
          <path d="M6 34 L 22 0 L 134 0 L 150 34 Z" fill="url(#swl-laptop)" />
          <rect x="26" y="4" width="104" height="26" rx="2" fill="#C6AAFC" />
          {/* Screen glow */}
          <rect x="32" y="8" width="46" height="3" rx="1.5" fill="#FFFFFF" opacity="0.9" />
          <rect x="32" y="14" width="70" height="3" rx="1.5" fill="#FFFFFF" opacity="0.7" />
          <rect x="32" y="20" width="36" height="3" rx="1.5" fill="#FFFFFF" opacity="0.7" />
        </g>
        {/* Arms resting on laptop */}
        <path d="M32 150 Q 25 170 46 176" stroke="#EFC9A3" strokeWidth="18" strokeLinecap="round" fill="none" />
        <path d="M148 150 Q 155 170 134 176" stroke="#EFC9A3" strokeWidth="18" strokeLinecap="round" fill="none" />
      </g>

      {/* Floating tokens around the subject */}
      <g>
        <circle cx="52" cy="80" r="5" fill="#FFC200" />
        <path d="M310 120 L 316 132 L 328 132 L 318 140 L 322 152 L 310 144 L 298 152 L 302 140 L 292 132 L 304 132 Z" fill="#00C0AF" />
        <rect x="300" y="250" width="26" height="26" rx="7" fill="#FFFFFF" stroke="#C6AAFC" strokeWidth="2" />
        <path d="M305 263 L 310 268 L 321 257" stroke="#8139D0" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Clinician — scrub-wearing character used on career / certification blocks.
// ---------------------------------------------------------------------------
export function Clinician({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 360"
      className={cn("w-full h-auto", className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cln-blob" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#8AE2DA" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#DFF6F4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="180" cy="170" r="150" fill="url(#cln-blob)" />

      <g transform="translate(100,80)">
        {/* Scrubs top */}
        <path
          d="M35 100 Q 35 75 80 75 Q 125 75 125 100 L 135 200 Q 80 210 25 200 Z"
          fill="#00C0AF"
        />
        {/* V-neck */}
        <path d="M70 76 L 80 100 L 90 76" fill="#FFFFFF" />
        {/* Stethoscope */}
        <path
          d="M56 82 Q 56 110 80 130 Q 104 110 104 82"
          stroke="#14101E"
          strokeWidth="3"
          fill="none"
        />
        <circle cx="80" cy="138" r="7" fill="#14101E" />
        {/* Neck */}
        <rect x="68" y="58" width="24" height="22" rx="6" fill="#E5B585" />
        {/* Head */}
        <circle cx="80" cy="40" r="34" fill="#F4CBA3" />
        {/* Hair */}
        <path
          d="M46 40 Q 50 10 80 6 Q 110 10 114 40 L 110 24 Q 90 14 70 20 Q 54 24 50 32 Z"
          fill="#3A1F15"
        />
        {/* Cap / hair band */}
        <path d="M48 24 Q 80 8 112 24 L 110 30 Q 80 18 50 30 Z" fill="#622498" />
        {/* Eyes + smile */}
        <circle cx="70" cy="40" r="2.2" fill="#14101E" />
        <circle cx="90" cy="40" r="2.2" fill="#14101E" />
        <path
          d="M71 52 Q 80 58 89 52"
          stroke="#14101E"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        {/* Badge */}
        <g transform="translate(106,120)">
          <rect width="24" height="30" rx="3" fill="#FFFFFF" stroke="#C6AAFC" strokeWidth="1.5" />
          <rect x="4" y="4" width="16" height="5" rx="1" fill="#8139D0" />
          <rect x="4" y="13" width="16" height="2.5" rx="1" fill="#C6AAFC" />
          <rect x="4" y="18" width="10" height="2.5" rx="1" fill="#C6AAFC" />
        </g>
      </g>

      {/* Floating tokens */}
      <g>
        <circle cx="60" cy="90" r="5" fill="#FFC200" />
        <path d="M300 100 L 305 110 L 315 110 L 307 117 L 310 128 L 300 122 L 290 128 L 293 117 L 285 110 L 295 110 Z" fill="#8139D0" />
        <g transform="translate(295,240)">
          <circle r="14" fill="#FFFFFF" stroke="#00C0AF" strokeWidth="2" />
          <path
            d="M0 -6 V 6 M -6 0 H 6"
            stroke="#00C0AF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Astronaut — used in the "Find your fit" carousel slide. More detailed than
// the earlier inline version; matches Rydon's exploratory motif.
// ---------------------------------------------------------------------------
export function Astronaut({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 280"
      className={cn("w-full h-auto", className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ast-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#C6AAFC" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#DFF6F4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="140" rx="150" ry="115" fill="url(#ast-bg)" />

      {/* Planet surface */}
      <path d="M0 230 Q 160 200 320 230 L 320 280 L 0 280 Z" fill="#C6AAFC" opacity="0.4" />

      {/* Astronaut */}
      <g transform="translate(110,50)">
        {/* Backpack */}
        <rect x="4" y="70" width="28" height="46" rx="6" fill="#622498" />
        {/* Body suit */}
        <path
          d="M10 70 Q 10 50 50 50 Q 90 50 90 70 L 98 150 Q 50 160 2 150 Z"
          fill="#FFFFFF"
          stroke="#C6AAFC"
          strokeWidth="2"
        />
        {/* Chest panel */}
        <rect x="34" y="90" width="32" height="24" rx="4" fill="#F5F2FC" stroke="#8139D0" strokeWidth="1.5" />
        <rect x="38" y="94" width="8" height="8" rx="2" fill="#00C0AF" />
        <rect x="50" y="94" width="8" height="8" rx="2" fill="#FFC200" />
        <rect x="38" y="104" width="20" height="3" rx="1" fill="#8139D0" />
        {/* Helmet */}
        <circle cx="50" cy="36" r="32" fill="#C6AAFC" />
        <circle cx="50" cy="36" r="26" fill="#F5F2FC" />
        {/* Face */}
        <circle cx="50" cy="38" r="20" fill="#EFC9A3" />
        <circle cx="43" cy="36" r="2" fill="#14101E" />
        <circle cx="57" cy="36" r="2" fill="#14101E" />
        <path d="M44 46 Q 50 51 56 46" stroke="#14101E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        {/* Helmet glare */}
        <path d="M30 24 Q 38 14 50 12" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Flag arm */}
        <path d="M86 88 Q 112 82 130 52" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M86 88 Q 112 82 130 52" stroke="#C6AAFC" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Flag pole */}
        <rect x="128" y="10" width="3" height="60" fill="#14101E" />
        <path d="M131 14 L 162 22 L 131 34 Z" fill="#FFC200" />
      </g>

      {/* Stars */}
      <g fill="#FFFFFF">
        <circle cx="40" cy="60" r="2" />
        <circle cx="280" cy="80" r="2.5" />
        <circle cx="260" cy="40" r="1.5" />
        <circle cx="60" cy="120" r="1.5" />
      </g>
      <g fill="#FFC200">
        <path d="M20 180 L 23 186 L 29 186 L 24 190 L 26 196 L 20 192 L 14 196 L 16 190 L 11 186 L 17 186 Z" />
        <path d="M290 200 L 293 206 L 299 206 L 294 210 L 296 216 L 290 212 L 284 216 L 286 210 L 281 206 L 287 206 Z" />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Graduate — used in certification / career-path scenes. Cap, scroll, smile.
// ---------------------------------------------------------------------------
export function Graduate({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 280"
      className={cn("w-full h-auto", className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="grd-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FDD78D" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FEF2CB" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="140" rx="150" ry="115" fill="url(#grd-bg)" />

      <g transform="translate(110,50)">
        {/* Gown */}
        <path
          d="M10 100 Q 10 70 50 70 Q 90 70 90 100 L 100 200 Q 50 210 0 200 Z"
          fill="#622498"
        />
        {/* V-stripe */}
        <path d="M36 70 L 50 130 L 64 70 Z" fill="#FFC200" />
        {/* Neck */}
        <rect x="42" y="52" width="16" height="22" rx="5" fill="#E5B585" />
        {/* Head */}
        <circle cx="50" cy="38" r="30" fill="#F4CBA3" />
        {/* Hair */}
        <path d="M22 40 Q 26 10 50 6 Q 74 10 78 40 L 74 24 Q 60 16 50 18 Q 36 20 28 30 Z" fill="#2A2D30" />
        {/* Eyes + smile */}
        <circle cx="42" cy="38" r="2" fill="#14101E" />
        <circle cx="58" cy="38" r="2" fill="#14101E" />
        <path d="M43 48 Q 50 54 57 48" stroke="#14101E" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Mortarboard */}
        <rect x="24" y="14" width="52" height="10" rx="2" fill="#14101E" />
        <polygon points="50,0 16,18 50,22 84,18" fill="#14101E" />
        {/* Tassel */}
        <path d="M76 22 L 82 32" stroke="#FFC200" strokeWidth="2" />
        <circle cx="84" cy="34" r="3" fill="#FFC200" />
        {/* Scroll */}
        <g transform="translate(-30,140)">
          <rect x="0" y="0" width="60" height="28" rx="4" fill="#FFFFFF" stroke="#C6AAFC" strokeWidth="1.5" />
          <rect x="6" y="6" width="30" height="3" rx="1.5" fill="#8139D0" />
          <rect x="6" y="12" width="44" height="2.5" rx="1" fill="#C6AAFC" />
          <rect x="6" y="18" width="24" height="2.5" rx="1" fill="#C6AAFC" />
          {/* Ribbon */}
          <circle cx="60" cy="14" r="6" fill="#F5222D" />
          <path d="M56 18 L 50 30 L 58 26 Z" fill="#F5222D" />
          <path d="M64 18 L 70 30 L 62 26 Z" fill="#F5222D" />
        </g>
      </g>

      <g>
        {/* Confetti */}
        <rect x="40" y="80" width="10" height="3" rx="1.5" fill="#00C0AF" transform="rotate(20 45 81)" />
        <rect x="280" y="60" width="10" height="3" rx="1.5" fill="#8139D0" transform="rotate(-30 285 61)" />
        <circle cx="60" cy="200" r="3" fill="#FFC200" />
        <circle cx="280" cy="220" r="3" fill="#00C0AF" />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Category cover scenes for CourseArt — one flat illustration per category,
// tinted with the course's own color so the library stays distinctive without
// photography. Each keeps a consistent 16:10 viewBox so it can drop into the
// existing CourseArt container.
// ---------------------------------------------------------------------------

export function ComplianceScene({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 100" className={cn("w-full h-full", className)} aria-hidden="true">
      <circle cx="80" cy="54" r="60" fill="#F5F2FC" opacity="0.7" />
      <g transform="translate(58,18)">
        <path
          d="M22 0 L 44 8 V 30 C 44 50 32 62 22 66 C 12 62 0 50 0 30 V 8 Z"
          fill="#8139D0"
        />
        <path
          d="M13 34 L 20 42 L 33 22"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
      <g fill="#00C0AF" opacity="0.7">
        <circle cx="30" cy="30" r="3" />
        <circle cx="130" cy="72" r="3" />
      </g>
      <g fill="#FFC200">
        <path d="M130 20 L 132 24 L 137 24 L 133 27 L 134 32 L 130 29 L 126 32 L 127 27 L 123 24 L 128 24 Z" />
      </g>
    </svg>
  );
}

export function ClinicalScene({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 100" className={cn("w-full h-full", className)} aria-hidden="true">
      <ellipse cx="80" cy="54" rx="66" ry="40" fill="#DFF6F4" opacity="0.8" />
      {/* Heart with pulse */}
      <g transform="translate(40,30)">
        <path
          d="M40 40 C 40 20 20 10 20 28 C 20 10 0 20 0 40 C 0 52 20 62 20 62 C 20 62 40 52 40 40 Z"
          fill="#00C0AF"
        />
      </g>
      <polyline
        points="20,70 46,70 54,54 64,86 74,60 84,70 140,70"
        fill="none"
        stroke="#622498"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#FFC200">
        <circle cx="132" cy="24" r="3" />
      </g>
    </svg>
  );
}

export function PatientCareScene({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 100" className={cn("w-full h-full", className)} aria-hidden="true">
      <ellipse cx="80" cy="54" rx="66" ry="40" fill="#FFE0E8" opacity="0.85" />
      {/* Two hands cradling a heart */}
      <g transform="translate(48,24)">
        <path
          d="M32 28 C 32 16 16 10 16 22 C 16 10 0 16 0 28 C 0 38 16 46 16 46 C 16 46 32 38 32 28 Z"
          fill="#F5767F"
          transform="translate(14,2)"
        />
        {/* Left palm */}
        <path
          d="M0 50 Q 4 32 24 30 L 30 40 L 24 60 L 4 62 Z"
          fill="#FDC9A0"
        />
        {/* Right palm */}
        <path
          d="M64 50 Q 60 32 40 30 L 34 40 L 40 60 L 60 62 Z"
          fill="#FDC9A0"
        />
      </g>
      <g fill="#8139D0" opacity="0.7">
        <circle cx="28" cy="28" r="3" />
      </g>
    </svg>
  );
}

export function DocumentationScene({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 100" className={cn("w-full h-full", className)} aria-hidden="true">
      <ellipse cx="80" cy="54" rx="66" ry="40" fill="#FEF2CB" opacity="0.9" />
      <g transform="translate(50,16)">
        <rect x="0" y="0" width="60" height="72" rx="6" fill="#FFFFFF" stroke="#C86D21" strokeWidth="1.5" />
        <rect x="8" y="10" width="28" height="5" rx="2" fill="#8139D0" />
        <rect x="8" y="22" width="44" height="3" rx="1.5" fill="#C8C8C8" />
        <rect x="8" y="30" width="44" height="3" rx="1.5" fill="#C8C8C8" />
        <rect x="8" y="38" width="36" height="3" rx="1.5" fill="#C8C8C8" />
        <rect x="8" y="50" width="18" height="14" rx="2" fill="#DFF6F4" />
        <rect x="30" y="50" width="22" height="3" rx="1.5" fill="#C8C8C8" />
        <rect x="30" y="56" width="22" height="3" rx="1.5" fill="#C8C8C8" />
      </g>
      {/* Pen */}
      <g transform="translate(108,58) rotate(30)">
        <rect x="0" y="0" width="40" height="6" rx="2" fill="#FFC200" />
        <polygon points="40,0 46,3 40,6" fill="#14101E" />
      </g>
      <g fill="#00C0AF">
        <circle cx="30" cy="30" r="3" />
      </g>
    </svg>
  );
}

export function LeadershipScene({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 100" className={cn("w-full h-full", className)} aria-hidden="true">
      <ellipse cx="80" cy="54" rx="66" ry="40" fill="#F5F2FC" opacity="0.85" />
      {/* Podium + figure */}
      <g transform="translate(44,14)">
        <circle cx="36" cy="14" r="12" fill="#EFC9A3" />
        <path d="M24 8 Q 36 -2 48 8" stroke="#14101E" strokeWidth="3" fill="none" />
        <path
          d="M20 36 Q 20 22 36 22 Q 52 22 52 36 L 56 56 L 16 56 Z"
          fill="#8139D0"
        />
        <rect x="6" y="56" width="60" height="12" rx="2" fill="#622498" />
        <rect x="16" y="68" width="40" height="4" rx="1" fill="#4F4F52" />
      </g>
      {/* Trophy */}
      <g transform="translate(116,20)">
        <path d="M8 0 H 28 V 14 Q 28 26 18 28 Q 8 26 8 14 Z" fill="#FFC200" />
        <path d="M2 4 Q 2 12 8 14" stroke="#FFC200" strokeWidth="2" fill="none" />
        <path d="M34 4 Q 34 12 28 14" stroke="#FFC200" strokeWidth="2" fill="none" />
        <rect x="14" y="28" width="8" height="6" fill="#885208" />
        <rect x="8" y="34" width="20" height="4" rx="1" fill="#885208" />
      </g>
    </svg>
  );
}

export function HealthTechScene({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 100" className={cn("w-full h-full", className)} aria-hidden="true">
      <ellipse cx="80" cy="54" rx="66" ry="40" fill="#E6F1FB" opacity="0.9" />
      {/* Tablet with video call */}
      <g transform="translate(30,18)">
        <rect x="0" y="0" width="100" height="66" rx="8" fill="#14101E" />
        <rect x="4" y="4" width="92" height="58" rx="6" fill="#C6AAFC" />
        {/* Caller */}
        <circle cx="50" cy="26" r="12" fill="#EFC9A3" />
        <path d="M38 20 Q 50 10 62 20" stroke="#14101E" strokeWidth="3" fill="none" />
        <path d="M34 52 Q 34 40 50 40 Q 66 40 66 52 Z" fill="#8139D0" />
        {/* Signal bars */}
        <rect x="82" y="8" width="3" height="4" fill="#00C0AF" />
        <rect x="86" y="6" width="3" height="6" fill="#00C0AF" />
        <rect x="90" y="4" width="3" height="8" fill="#00C0AF" />
      </g>
      <g fill="#FFC200">
        <circle cx="140" cy="78" r="3" />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Dispatcher — picks a category-specific scene for CourseArt based on the
// course category string. Falls back to null so the old monogram tile shows.
// ---------------------------------------------------------------------------
export function CategoryScene({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  switch (category) {
    case "Compliance":
      return <ComplianceScene className={className} />;
    case "Clinical Skills":
      return <ClinicalScene className={className} />;
    case "Patient Care":
      return <PatientCareScene className={className} />;
    case "Documentation":
      return <DocumentationScene className={className} />;
    case "Leadership":
      return <LeadershipScene className={className} />;
    case "Health Tech":
      return <HealthTechScene className={className} />;
    default:
      return null;
  }
}
