import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { AuthSplitLayout, AuthHeading } from "@/components/auth/AuthSplitLayout";

export default function PasswordSentPage() {
  return (
    <AuthSplitLayout>
      <div className="text-center">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-success-50 border border-[#CBF9DF] flex items-center justify-center mb-6">
          <CheckCircle2 size={30} className="text-success-700" strokeWidth={1.75} />
        </div>

        <AuthHeading
          title="Reset link sent"
          subtitle="Check your email for a password reset link. It's valid for 30 minutes."
        />

        <div className="rounded-xl bg-ink-50 border border-ink-100 p-4 text-left mb-6">
          <div className="text-xs font-bold text-ink-700 mb-2 uppercase tracking-wider">
            What happens next
          </div>
          <ol className="space-y-2 text-sm text-ink-600">
            <li className="flex gap-2">
              <span className="text-brand-700 font-bold">1.</span>
              Click the link in your email
            </li>
            <li className="flex gap-2">
              <span className="text-brand-700 font-bold">2.</span>
              Set a new password (min 8 characters)
            </li>
            <li className="flex gap-2">
              <span className="text-brand-700 font-bold">3.</span>
              You'll be signed in automatically
            </li>
          </ol>
        </div>

        <button className="w-full inline-flex items-center justify-center h-11 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-700 hover:border-ink-300 hover:bg-ink-50 transition">
          Didn't get it? Resend link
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
