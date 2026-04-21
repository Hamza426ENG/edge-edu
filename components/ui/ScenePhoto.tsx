import Image from "next/image";
import { cn } from "@/lib/utils";

// Curated free-use Unsplash stock photos for each surface. All IDs have been
// probed for availability. Each entry pairs an Unsplash photo id with the
// keywords the photographer tagged it with, used as alt text for a11y.
// Attribution is best-effort: Unsplash licenses these for commercial use
// without attribution, but you should credit the photographers where it
// naturally fits (e.g. a "photo credits" link in the footer).
export type ScenePhotoId =
  | "hero-student"
  | "auth-clinician"
  | "carousel-find-fit"
  | "carousel-recertify"
  | "carousel-career"
  | "cert-graduate"
  | "cover-compliance"
  | "cover-clinical"
  | "cover-patient-care"
  | "cover-documentation"
  | "cover-leadership"
  | "cover-health-tech";

const photos: Record<ScenePhotoId, { id: string; alt: string }> = {
  "hero-student":       { id: "photo-1559839734-2b71ea197ec2", alt: "Smiling healthcare professional learning on a laptop" },
  "auth-clinician":     { id: "photo-1612349317150-e413f6a5b16d", alt: "Nurse in scrubs smiling" },
  "carousel-find-fit":  { id: "photo-1522202176988-66273c2fd55f", alt: "Medical student studying on a laptop" },
  "carousel-recertify": { id: "photo-1576091160550-2173dba999ef", alt: "Clinician reviewing compliance documents" },
  "carousel-career":    { id: "photo-1601912552080-0fb89fd08042", alt: "Nurse leader smiling in a healthcare facility" },
  "cert-graduate":      { id: "photo-1627556704302-624286467c65", alt: "Healthcare graduate with diploma" },
  "cover-compliance":       { id: "photo-1450101499163-c8848c66ca85", alt: "Compliance documents being signed" },
  "cover-clinical":         { id: "photo-1584982751601-97dcc096659c", alt: "Stethoscope on clinical workstation" },
  "cover-patient-care":     { id: "photo-1579684385127-1ef15d508118", alt: "Caregiver holding a patient's hand" },
  "cover-documentation":    { id: "photo-1434030216411-0b793f4b4173", alt: "Clinician writing a note" },
  "cover-leadership":       { id: "photo-1543269865-cbf427effbad", alt: "Clinical team meeting" },
  "cover-health-tech":      { id: "photo-1551190822-a9333d879b1f", alt: "Tablet used for a virtual visit" },
};

function unsplashUrl(id: string, w: number) {
  // auto=format lets Unsplash serve WebP where supported; fit=crop keeps the
  // composition focused on the subject; q=80 is a sensible quality default.
  return `https://images.unsplash.com/${id}?w=${w}&auto=format&fit=crop&q=80`;
}

type ScenePhotoProps = {
  name: ScenePhotoId;
  className?: string;
  sizes?: string;
  priority?: boolean;
  rounded?: "sm" | "md" | "lg" | "xl" | "full" | "none";
};

// Full-bleed photo with object-cover. Drop into any positioned container —
// the parent controls aspect ratio, this fills it.
export function ScenePhoto({
  name,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  rounded = "none",
}: ScenePhotoProps) {
  const p = photos[name];
  const r = {
    none: "",
    sm: "rounded-lg",
    md: "rounded-xl",
    lg: "rounded-2xl",
    xl: "rounded-3xl",
    full: "rounded-full",
  }[rounded];

  return (
    <Image
      src={unsplashUrl(p.id, 1200)}
      alt={p.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", r, className)}
    />
  );
}

// Photo with a Rydon-style soft blob backdrop. Used for hero / auth portraits
// where the subject sits inside a tinted organic shape. The photo itself is
// circle-masked via an SVG clip-path so it echoes the "character in a blob"
// motif from the Rydon reference.
export function PortraitPhoto({
  name,
  className,
  tint = "brand",
  size = "lg",
}: {
  name: ScenePhotoId;
  className?: string;
  tint?: "brand" | "teal" | "gold";
  size?: "md" | "lg";
}) {
  const p = photos[name];
  const gradients: Record<string, [string, string]> = {
    brand: ["#C6AAFC", "#F5F2FC"],
    teal:  ["#8AE2DA", "#DFF6F4"],
    gold:  ["#FDD78D", "#FEF2CB"],
  };
  const [a, b] = gradients[tint];
  const dim = size === "md" ? 280 : 360;

  return (
    <div
      className={cn("relative", className)}
      style={{ width: dim, height: dim, maxWidth: "100%" }}
    >
      {/* Soft tinted blob backdrop */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`pp-${tint}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={a} stopOpacity="0.95" />
            <stop offset="100%" stopColor={b} stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M200,40 C290,20 370,110 380,200 C390,300 300,370 200,370 C100,370 20,300 20,200 C20,110 110,60 200,40 Z"
          fill={`url(#pp-${tint})`}
        />
      </svg>

      {/* Photo masked into a Rydon-style rounded-blob shape. */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-lift"
        style={{
          width: "78%",
          height: "82%",
          borderRadius: "52% 48% 48% 52% / 46% 54% 46% 54%",
        }}
      >
        <Image
          src={unsplashUrl(p.id, 900)}
          alt={p.alt}
          fill
          sizes="360px"
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}
