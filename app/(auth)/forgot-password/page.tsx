import Link from "next/link";
import { Mail, KeyRound, ArrowLeft } from "lucide-react";
import { AuthSplitLayout, AuthHeading } from "@/components/auth/AuthSplitLayout";
import { Input, Label } from "@/components/ui/Input";

export default function ForgotPasswordPage() {
  return (
    <AuthSplitLayout>
      <div className="text-center">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-6">
          <KeyRound size={26} className="text-brand-700" strokeWidth={1.75} />
        </div>
      </div>

      <AuthHeading
        title="Forgot your password?"
        subtitle="Enter the work email tied to your Edge Edu account. We'll send a reset link."
      />

      <form className="space-y-5">
        <div>
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@dhrhealth.com"
            leftIcon={<Mail size={15} />}
          />
        </div>

        <Link
          href="/password-sent"
          className="w-full inline-flex items-center justify-center h-12 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 shadow-glow transition"
        >
          Send reset link
        </Link>
      </form>

      <div className="mt-8 text-center">
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-1.5 text-xs text-ink-500 hover:text-ink-900 transition"
        >
          <ArrowLeft size={12} />
          Back to sign in
        </Link>
      </div>
    </AuthSplitLayout>
  );
}
