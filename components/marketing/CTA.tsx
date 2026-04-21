import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EdgeEduLogo } from "@/components/ui/Logo";

export function CTA() {
  return (
    <section className="relative px-6 md:px-12 lg:px-20 py-20">
      <div className="relative mx-auto max-w-5xl rounded-3xl overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-12 md:p-16 text-center">
        <svg className="absolute inset-0 w-full h-full opacity-[0.08]" aria-hidden="true">
          <defs>
            <pattern id="cta-pattern" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-pattern)" />
        </svg>

        <div className="relative">
          <h2 className="text-display-lg font-display font-bold text-white">
            Start training your team{" "}
            <span className="text-brand-200">this week</span>
          </h2>
          <p className="mt-5 text-brand-100 text-lg max-w-xl mx-auto">
            Free 14-day trial for teams. No credit card. Export your CEU records and audit logs anytime.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-1.5 h-12 px-6 rounded-xl bg-white text-brand-900 font-semibold hover:bg-brand-50 transition"
            >
              Start free for your team
              <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
            <Link
              href="/#popular"
              className="inline-flex items-center h-12 px-6 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition"
            >
              Browse catalog
            </Link>
          </div>
          <div className="mt-6 text-xs text-brand-200">
            Trusted by 50+ healthcare orgs · HIPAA & SOC 2 compliant
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    {
      title: "Platform",
      links: ["Browse courses", "Career paths", "Certifications", "For teams", "Teach on Edge"],
    },
    {
      title: "Resources",
      links: ["Blog", "Help center", "Community", "Compliance library", "Mobile app"],
    },
    {
      title: "Company",
      links: ["About", "Careers", "Press", "Contact", "Privacy policy"],
    },
  ];

  return (
    <footer className="bg-ink-900 text-ink-200">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 py-16">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
          <div>
            <EdgeEduLogo size="md" className="text-white [&_span]:text-white" />
            <p className="mt-4 text-sm text-ink-400 leading-relaxed max-w-xs">
              Accredited healthcare training, built with the providers who use it.
            </p>
            <div className="mt-5 flex gap-2">
              {["Twitter", "LinkedIn", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="h-9 w-9 rounded-lg border border-ink-700 hover:border-ink-400 flex items-center justify-center text-xs font-semibold text-ink-400 hover:text-white transition"
                >
                  {s.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-bold text-white mb-4">{col.title}</div>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-ink-400 hover:text-white transition">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-ink-700 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-500">
          <div>© 2026 Edge Edu. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <span>HIPAA · SOC 2 Type II · ISO 27001</span>
            <span>English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
