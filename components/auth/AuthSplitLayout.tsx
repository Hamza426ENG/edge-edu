import Link from "next/link";
import type { ReactNode } from "react";
import { Star, ShieldCheck } from "lucide-react";
import { EdgeEduLogo, EdgeMark } from "@/components/ui/Logo";
import { Particles } from "@/components/ui/Illustrations";
import { PortraitPhoto } from "@/components/ui/ScenePhoto";
import { clients } from "@/lib/data";

// Rydon-style auth split: left soft-wash illustration panel with the brand
// mark + a floating quote chip and a course mini-preview; right form column
// on white with the form centered. Illustration uses SVG blobs tinted in Edge
// purple so the page stays fully on-brand without needing external assets.
export function AuthSplitLayout({
  children,
  accentQuote,
  showLogo = true,
  showClientStrip = true,
}: {
  children: ReactNode;
  accentQuote?: { title: string; body: string };
  showLogo?: boolean;
  showClientStrip?: boolean;
}) {
  const quote = accentQuote ?? {
    title: "Did you know?",
    body: "Edge learners complete HIPAA recertification 3.2× faster than the industry average.",
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.05fr_1fr] bg-white">
      {/* Left — soft Rydon wash */}
      <aside className="relative hidden lg:flex overflow-hidden bg-brand-50">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute -top-20 -left-10 w-[460px] h-[460px] rounded-full bg-brand-200/60 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-200/40 blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col w-full p-10">
          <div className="flex items-center gap-2 text-brand-800">
            <EdgeMark size={22} />
            <span className="font-display text-lg font-bold tracking-tight">
              Edge <span className="font-medium text-brand-500">Edu</span>
            </span>
          </div>

          {/* Central illustration — Clinician portrait with floating cards */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="relative mx-auto w-full max-w-sm">
              {/* Character photo */}
              <div className="relative flex justify-center">
                <PortraitPhoto name="auth-clinician" tint="teal" size="lg" />
                <Particles className="pointer-events-none" />
              </div>

              {/* Stat chip — floats above the portrait, top-right */}
              <div className="absolute top-4 -right-2 z-10 inline-flex items-center gap-2 rounded-full bg-white border border-white px-3 py-2 shadow-lift">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={11} className="fill-amber-400 text-amber-400" strokeWidth={0} />
                  ))}
                </div>
                <span className="text-xs font-bold text-ink-900">4.9/5</span>
              </div>

              {/* Quote card — floats below */}
              <div className="relative z-10 -mt-6 rounded-2xl bg-white border border-white shadow-lift p-4 max-w-[320px] mx-auto">
                <div className="flex items-center gap-1.5 text-brand-700 mb-2">
                  <ShieldCheck size={12} strokeWidth={2.5} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                    {quote.title}
                  </span>
                </div>
                <p className="text-sm font-display font-bold text-ink-900 leading-snug">
                  {quote.body}
                </p>
              </div>

              {/* Floating compliance chip */}
              <div className="absolute -bottom-2 -right-4 z-20 rotate-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-brand-100 px-3 py-1.5 shadow-lift text-xs font-bold text-brand-800">
                  HIPAA · SOC 2 · ISO 27001
                </div>
              </div>
            </div>
          </div>

          <div className="relative text-xs text-ink-500 flex items-center gap-5">
            <span>Built with 50+ leading healthcare providers</span>
          </div>
        </div>
      </aside>

      {/* Right — form column */}
      <div className="flex flex-col min-h-screen">
        {showLogo && (
          <header className="flex items-center justify-between px-6 md:px-12 py-6">
            <Link href="/">
              <EdgeEduLogo size="md" />
            </Link>
            <Link
              href="/"
              className="text-xs text-ink-500 hover:text-ink-900 transition"
            >
              ← Back to home
            </Link>
          </header>
        )}

        <main className="flex-1 flex items-center justify-center px-6 md:px-12 py-8">
          <div className="w-full max-w-md">{children}</div>
        </main>

        {showClientStrip && (
          <footer className="px-6 md:px-12 py-6 border-t border-ink-100">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400 mb-3">
              Trusted by teams at
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 items-center">
              {clients.slice(0, 4).map((c) => (
                <span
                  key={c.name}
                  className="text-[11px] font-bold tracking-tight text-ink-400 uppercase"
                >
                  {c.name}
                </span>
              ))}
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}

export function AuthHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8">
      <h1 className="text-display-md font-display font-bold text-ink-900 tracking-tight">{title}</h1>
      {subtitle && (
        <p className="mt-2 text-sm text-ink-600 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
