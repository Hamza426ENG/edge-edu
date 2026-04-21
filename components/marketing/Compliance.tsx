import { ShieldCheck, Lock, FileCheck, BadgeCheck } from "lucide-react";
import { compliance } from "@/lib/data";
import { Section } from "@/components/ui/Section";

const icons = [ShieldCheck, Lock, FileCheck, BadgeCheck];

// Rydon-style 4-card grid sitting on a rounded pale-wash block.
export function Compliance() {
  return (
    <Section id="compliance" className="bg-white">
      <div className="rounded-3xl bg-brand-50 border border-brand-100 px-6 md:px-10 lg:px-14 py-14 md:py-16">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700 mb-3">
            Built for healthcare procurement
          </span>
          <h2 className="text-display-lg font-display font-bold text-ink-900 mb-4">
            Security and compliance your CISO will approve
          </h2>
          <p className="text-ink-600 text-lg leading-relaxed">
            Every Edge product ships with healthcare-grade security controls. Request a SOC 2 report or HIPAA BAA anytime.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {compliance.map((c, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            return (
              <div
                key={c.name}
                className="group relative rounded-2xl border border-ink-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-soft hover:-translate-y-0.5"
              >
                <div className="h-12 w-12 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center ring-4 ring-brand-100 mb-4">
                  <Icon size={18} strokeWidth={2} />
                </div>
                <div className="font-display font-bold text-ink-900">{c.name}</div>
                <div className="text-xs text-ink-500 mt-1">{c.note}</div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
