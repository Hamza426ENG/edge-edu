"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Play, Star, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { CourseArt } from "@/components/ui/CourseArt";
import { PortraitPhoto } from "@/components/ui/ScenePhoto";
import { Particles } from "@/components/ui/Illustrations";
import { cn } from "@/lib/utils";
import { courses } from "@/lib/data";

const roles = [
  { id: "nurse", label: "Nurse" },
  { id: "scribe", label: "Medical scribe" },
  { id: "compliance", label: "Compliance" },
  { id: "telehealth", label: "Telehealth" },
  { id: "admin", label: "Admin" },
];

export function Hero() {
  const [role, setRole] = useState("nurse");

  return (
    <section className="relative overflow-hidden bg-hero-wash">
      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-20 pt-14 md:pt-20 pb-20 md:pb-28">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20 items-center">
          {/* Left: Rydon-style stacked copy + dual CTA + social proof */}
          <div className="stagger relative">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-brand-100 pl-2 pr-4 py-1.5 text-xs font-semibold text-brand-800 shadow-soft">
              <span className="flex items-center justify-center h-5 w-5 rounded-full bg-brand-50 text-brand-700">
                <ShieldCheck size={11} strokeWidth={2.5} />
              </span>
              <span>HIPAA · SOC 2 Type II · ISO 27001</span>
            </div>

            <h1 className="mt-6 text-display-xl font-display font-bold text-ink-900 tracking-tight">
              Learn in-demand healthcare skills,
              <br />
              <span className="text-brand-700">prove your worth.</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-ink-600 max-w-xl">
              CEU-accredited courses for clinical staff, scribes, and compliance teams — built with
              <span className="font-semibold text-ink-800"> 50+ leading healthcare providers</span>.
              Learn what you need, prove it, and move your career forward.
            </p>

            {/* Dual CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center gap-1.5 h-12 px-6 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 shadow-glow transition"
              >
                Get started for free
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
              <button className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white border border-ink-200 text-ink-800 font-semibold text-sm hover:border-brand-300 hover:text-brand-800 transition">
                <span className="h-6 w-6 rounded-full bg-brand-700 text-white flex items-center justify-center">
                  <Play size={10} className="ml-0.5" strokeWidth={0} fill="white" />
                </span>
                Watch demo
              </button>
            </div>

            {/* Rydon-style 5-star social proof row */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} className="fill-amber-400 text-amber-400" strokeWidth={0} />
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold text-ink-900">4.9/5</span>{" "}
                <span className="text-ink-500">from 500+ healthcare teams</span>
              </div>
            </div>

            {/* Role chip row */}
            <div className="mt-8 flex flex-wrap items-center gap-2 max-w-xl">
              <span className="text-xs font-semibold text-ink-500 mr-1">I'm a</span>
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-semibold transition border",
                    role === r.id
                      ? "bg-brand-800 text-white border-brand-800"
                      : "bg-white text-brand-800 border-brand-100 hover:border-brand-300"
                  )}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Rydon-style blob w/ floating preview */}
          <div className="relative hidden lg:block animate-fade-in">
            <HeroBlobStack />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroBlobStack() {
  const course = courses[0];
  return (
    <div className="relative max-w-md mx-auto">
      {/* Portrait photo in a Rydon-style tinted blob */}
      <div className="relative -mb-20 z-0 flex justify-center">
        <PortraitPhoto name="hero-student" tint="brand" size="lg" />
        <Particles className="z-0" />
      </div>

      {/* Streak chip top-left */}
      <div className="absolute -top-2 -left-6 z-20 animate-fade-up">
        <div className="glass-strong rounded-2xl px-4 py-3 shadow-lift flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-display font-bold text-lg">
            8
          </div>
          <div>
            <div className="text-xs font-semibold text-ink-900">Day 8 streak</div>
            <div className="text-[11px] text-ink-500">Keep it going, Sami</div>
          </div>
        </div>
      </div>

      {/* Main course preview — Rydon card composition, sits in front of the illustration */}
      <div className="relative z-10 rounded-3xl bg-white border border-ink-200 shadow-lift p-5 animate-fade-up">
        <div className="relative">
          <CourseArt tint={course.tint} glyph={course.glyph} size="md" category={course.category} />
          <button className="absolute inset-0 m-auto h-14 w-14 rounded-full bg-white/95 backdrop-blur shadow-lg flex items-center justify-center hover:scale-105 transition">
            <Play size={18} className="fill-brand-700 text-brand-700 ml-0.5" strokeWidth={0} />
          </button>
          <div className="absolute top-3 left-3">
            <Badge tint="violet">{course.category}</Badge>
          </div>
          <div className="absolute top-3 right-3">
            <Badge tint="emerald" className="gap-1">
              <Sparkles size={10} strokeWidth={2.5} />
              {course.ceuCredits} CEU
            </Badge>
          </div>
        </div>

        <div className="mt-4 pb-1">
          <h3 className="font-display font-bold text-ink-900 text-lg leading-snug">
            {course.title}
          </h3>
          <div className="mt-1 text-xs text-ink-500">
            {course.instructor} · {course.instructorTitle}
          </div>

          <div className="mt-3 flex items-center gap-3 text-xs text-ink-600">
            <span className="flex items-center gap-1">
              <Star size={12} className="fill-amber-400 text-amber-400" strokeWidth={0} />
              <span className="font-bold text-ink-900">{course.rating}</span>
              <span className="text-ink-400">({(course.learners / 1000).toFixed(1)}k)</span>
            </span>
            <span className="h-1 w-1 rounded-full bg-ink-200" />
            <span className="flex items-center gap-1">
              <Users size={12} />
              {course.modules} modules
            </span>
          </div>

          <div className="mt-4 rounded-xl bg-brand-50 border border-brand-100 p-3">
            <div className="flex justify-between text-[11px] font-semibold text-brand-800 mb-1.5">
              <span>Module 3 of {course.modules} — The Security Rule</span>
              <span>25%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white overflow-hidden">
              <div className="h-full bg-brand-700" style={{ width: "25%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Certificate mini-preview floating behind */}
      <div className="absolute -bottom-6 -right-6 z-10 rotate-3 animate-fade-up">
        <div className="glass-strong rounded-2xl p-4 shadow-lift w-52">
          <div className="flex items-center gap-2 text-brand-700">
            <ShieldCheck size={14} strokeWidth={2.5} />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em]">Certificate</span>
          </div>
          <div className="mt-1 text-sm font-display font-semibold text-ink-900 leading-tight">
            Awarded upon completion
          </div>
          <div className="mt-2 text-[10px] text-ink-500">
            Accredited by ANCC · Shareable to LinkedIn
          </div>
        </div>
      </div>
    </div>
  );
}
