import Link from "next/link";
import { Mail, Lock, Eye } from "lucide-react";
import { AuthSplitLayout, AuthHeading } from "@/components/auth/AuthSplitLayout";
import { Input, Label } from "@/components/ui/Input";

export default function SignInPage() {
  return (
    <AuthSplitLayout>
      <AuthHeading
        title="Welcome back"
        subtitle="Sign in to continue your CEU-accredited learning."
      />

      <form className="space-y-5">
        <div>
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@dhrhealth.com"
            leftIcon={<Mail size={15} />}
            autoComplete="email"
          />
        </div>

        <div>
          <Label htmlFor="password" hint="Forgot password?">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            leftIcon={<Lock size={15} />}
            rightIcon={
              <button type="button" aria-label="Show password" className="hover:text-brand-600 transition">
                <Eye size={15} />
              </button>
            }
            autoComplete="current-password"
          />
          <div className="mt-1.5 flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs text-ink-600">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 rounded border-ink-300 text-brand-700 focus:ring-brand-500"
              />
              Keep me signed in on this device
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-brand-700 hover:text-brand-900"
            >
              Forgot?
            </Link>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="w-full inline-flex items-center justify-center h-12 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 shadow-glow transition"
        >
          Sign in
        </Link>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-ink-200" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-xs text-ink-500">or</span>
          </div>
        </div>

        <button
          type="button"
          className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-700 hover:border-ink-300 hover:bg-ink-50 transition"
        >
          <SsoIcon />
          Continue with SSO
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-ink-600">
        New to Edge Edu?{" "}
        <Link href="/sign-up" className="font-semibold text-brand-700 hover:text-brand-900">
          Create an account
        </Link>
      </div>
    </AuthSplitLayout>
  );
}

function SsoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1l5 2.5v4c0 3.5-2 6-5 7.5-3-1.5-5-4-5-7.5v-4L8 1z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
