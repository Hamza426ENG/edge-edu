import Link from "next/link";
import { Mail, ArrowLeft } from "lucide-react";
import { AuthSplitLayout, AuthHeading } from "@/components/auth/AuthSplitLayout";

export default function VerifyEmailPage() {
  return (
    <AuthSplitLayout>
      <div className="text-center">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-6">
          <Mail size={28} className="text-brand-700" strokeWidth={1.75} />
        </div>

        <AuthHeading
          title="Check your email"
          subtitle="We sent a verification link to your work email. Click it within 15 minutes to activate your account."
        />

        <div className="rounded-xl bg-brand-50 border border-brand-100 p-4 text-sm text-brand-800 mb-6 text-left">
          <div className="font-semibold mb-1">Didn't get it?</div>
          <div className="text-brand-700 text-xs leading-relaxed">
            Corporate spam filters sometimes block education emails. Check your junk folder, or ask IT to
            allowlist <code className="font-mono">@edgeedu.com</code>.
          </div>
        </div>

        <button className="w-full inline-flex items-center justify-center h-11 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-700 hover:border-ink-300 hover:bg-ink-50 transition">
          Resend verification email
        </button>

        <Link
          href="/sign-in"
          className="mt-6 inline-flex items-center gap-1.5 text-xs text-ink-500 hover:text-ink-900 transition"
        >
          <ArrowLeft size={12} />
          Back to sign in
        </Link>
      </div>
    </AuthSplitLayout>
  );
}
