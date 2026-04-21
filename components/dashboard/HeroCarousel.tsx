"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Sparkles, GraduationCap } from "lucide-react";
import { PortraitPhoto, type ScenePhotoId } from "@/components/ui/ScenePhoto";
import { cn } from "@/lib/utils";

// Rydon-style hero banner for the logged-in dashboard. Soft-wash background
// with a floating card on the left, an illustration scene on the right, and
// paging arrows. Three slides cycle through "find your fit", "recertify
// quickly", and "build a career path". Matches the banner pattern shown in
// the Rydon Africa dashboard mock while using Edge's purple/teal palette.
type Slide = {
  icon: React.ElementType;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  photo: ScenePhotoId;
  tint: "brand" | "teal" | "gold";
};

const slides: Slide[] = [
  {
    icon: Sparkles,
    eyebrow: "Find your fit",
    title: "Discover courses built for your role",
    body: "Pick your role and we'll surface the CEU tracks your peers at DHR Health and United Medical Doctors are completing this month.",
    cta: "Browse the catalog",
    href: "/#popular",
    photo: "carousel-find-fit",
    tint: "brand",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Recertify quickly",
    title: "Annual HIPAA recertification — 3 hours left",
    body: "You're 25% through the course. Finish by April 30 to stay current on the Privacy, Security, and Breach Notification Rules.",
    cta: "Resume training",
    href: "/courses/hipaa-fundamentals",
    photo: "carousel-recertify",
    tint: "teal",
  },
  {
    icon: GraduationCap,
    eyebrow: "Career path",
    title: "Grow into RN Compliance Specialist",
    body: "A 4-month bundled track built from the actual career ladder at Knippenberg Medical. 10 courses, one credential.",
    cta: "Explore paths",
    href: "/#paths",
    photo: "carousel-career",
    tint: "gold",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const go = (dir: 1 | -1) => {
    setIndex((i) => (i + dir + total) % total);
  };

  const slide = slides[index];
  const Icon = slide.icon;

  return (
    <section className="relative mb-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-100 via-brand-50 to-accent-100 border border-brand-100 min-h-[260px] md:min-h-[280px]">
        {/* Decorative orbs */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-16 -right-10 w-80 h-80 rounded-full bg-accent-200/40 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 w-72 h-72 rounded-full bg-brand-300/30 blur-3xl" />
        </div>

        <div className="relative grid md:grid-cols-[1fr_1fr] items-center gap-8 p-6 md:p-10">
          {/* Left — floating card */}
          <div className="relative z-10 max-w-md">
            <div className="rounded-2xl bg-white shadow-lift border border-white p-5">
              <div className="flex items-center gap-1.5 text-brand-700 mb-2">
                <Icon size={13} strokeWidth={2.5} />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  {slide.eyebrow}
                </span>
              </div>
              <h2 className="font-display font-bold text-xl text-ink-900 leading-snug">
                {slide.title}
              </h2>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">{slide.body}</p>
              <Link
                href={slide.href}
                className="mt-4 inline-flex items-center gap-1.5 h-10 px-5 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 shadow-glow transition"
              >
                {slide.cta}
                <ArrowRight size={14} strokeWidth={2.5} />
              </Link>
            </div>
          </div>

          {/* Right — portrait photo inside a Rydon-style tinted blob */}
          <div className="relative hidden md:flex items-center justify-center h-full">
            <PortraitPhoto name={slide.photo} tint={slide.tint} size="md" />
          </div>
        </div>

        {/* Paging arrows */}
        <button
          onClick={() => go(-1)}
          aria-label="Previous"
          className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 backdrop-blur border border-white flex items-center justify-center text-ink-700 hover:text-brand-700 shadow-soft transition"
        >
          <ArrowLeft size={16} />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next"
          className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 backdrop-blur border border-white flex items-center justify-center text-ink-700 hover:text-brand-700 shadow-soft transition"
        >
          <ArrowRight size={16} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-6 bg-brand-700" : "w-1.5 bg-brand-200 hover:bg-brand-400"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

