"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Lock, User, Stethoscope, FileText, ShieldCheck, Video, Building2 } from "lucide-react";
import { AuthSplitLayout, AuthHeading } from "@/components/auth/AuthSplitLayout";
import { Input, Label } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

const roles = [
  { id: "nurse", label: "Nurse", icon: Stethoscope },
  { id: "scribe", label: "Scribe", icon: FileText },
  { id: "compliance", label: "Compliance", icon: ShieldCheck },
  { id: "telehealth", label: "Telehealth", icon: Video },
  { id: "admin", label: "Admin", icon: Building2 },
];

export default function SignUpPage() {
  const [role, setRole] = useState("nurse");

  return (
    <AuthSplitLayout
      accentQuote={{
        title: "Built for healthcare",
        body: "93% of Edge learners earn their first certificate within 6 weeks of sign-up.",
      }}
    >
      <AuthHeading
        title="Create your account"
        subtitle="Start a free 14-day trial. No credit card required."
      />

      <form className="space-y-5">
        {/* Role pills — drives onboarding personalization */}
        <div>
          <Label>What's your role?</Label>
          <div className="grid grid-cols-5 gap-1.5">
            {roles.map((r) => {
              const Icon = r.icon;
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 h-16 rounded-xl border text-xs font-semibold transition",
                    active
                      ? "border-brand-500 bg-brand-50 text-brand-800 ring-2 ring-brand-100"
                      : "border-ink-200 bg-white text-ink-600 hover:border-brand-200 hover:text-brand-700"
                  )}
                >
                  <Icon size={15} />
                  <span className="text-[10px]">{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Name */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="first">First name</Label>
            <Input id="first" placeholder="Sami" leftIcon={<User size={15} />} />
          </div>
          <div>
            <Label htmlFor="last">Last name</Label>
            <Input id="last" placeholder="Saeed" />
          </div>
        </div>

        <div>
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@dhrhealth.com"
            leftIcon={<Mail size={15} />}
          />
        </div>

        <div>
          <Label htmlFor="password" hint="Min 8 characters">
            Create password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            leftIcon={<Lock size={15} />}
          />
        </div>

        <label className="flex items-start gap-2 text-xs text-ink-600 leading-relaxed">
          <input
            type="checkbox"
            className="mt-0.5 h-3.5 w-3.5 rounded border-ink-300 text-brand-700 focus:ring-brand-500"
          />
          <span>
            I agree to Edge Edu's{" "}
            <a className="font-semibold text-brand-700 hover:underline">Terms</a> and{" "}
            <a className="font-semibold text-brand-700 hover:underline">HIPAA-aware Privacy Policy</a>.
          </span>
        </label>

        <Link
          href="/verify-email"
          className="w-full inline-flex items-center justify-center h-12 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 shadow-glow transition"
        >
          Start free trial
        </Link>
      </form>

      <div className="mt-8 text-center text-sm text-ink-600">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-semibold text-brand-700 hover:text-brand-900">
          Sign in
        </Link>
      </div>
    </AuthSplitLayout>
  );
}
