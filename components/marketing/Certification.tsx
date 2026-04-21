import { Award, Share2, Download, GraduationCap, Users, Briefcase } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { EdgeMark } from "@/components/ui/Logo";
import { PortraitPhoto } from "@/components/ui/ScenePhoto";

// Rydon-style "Why Choose Rydon Africa?" section — circular icon badges on
// the left, bulleted reasons + certificate preview on the right.
export function Certification() {
  return (
    <Section id="cert" className="bg-white">
      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
        <div className="relative mx-auto max-w-md lg:max-w-none order-2 lg:order-1">
          {/* Floating portrait peeking out behind the cert preview */}
          <div
            aria-hidden="true"
            className="absolute -top-10 -left-12 -z-10 hidden md:block"
          >
            <PortraitPhoto name="cert-graduate" tint="gold" size="md" />
          </div>
          <CertificatePreview />
        </div>

        <div className="order-1 lg:order-2">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700 mb-3">
            Why choose Edge Edu?
          </span>
          <h2 className="text-display-lg font-display font-bold text-ink-900 mb-5">
            Credentials your team can actually use
          </h2>
          <p className="text-ink-600 text-lg leading-relaxed mb-8 max-w-xl">
            Every Edge Edu certificate is ANCC or APA accredited where applicable, stamped with completion date and CEU credits, verifiable by employer, and ready to post to LinkedIn with one click.
          </p>

          <div className="space-y-5">
            <Reason
              icon={GraduationCap}
              title="Accredited degrees"
              desc="ANCC and APA accreditation — recognized by 50+ health systems."
            />
            <Reason
              icon={Users}
              title="Training from experts"
              desc="Clinical directors and compliance officers at DHR Health, Knippenberg, and United Medical Doctors."
            />
            <Reason
              icon={Briefcase}
              title="Off-the-shelf training"
              desc="Drop-in HIPAA and safety modules your team can start this week."
            />
          </div>

          <div className="grid grid-cols-3 gap-6 mt-10 py-6 border-t border-b border-ink-200 max-w-lg">
            <Stat value="50K+" label="Certificates issued" />
            <Stat value="92%" label="Employer recognition" />
            <Stat value="180+" label="Accredited courses" />
          </div>
        </div>
      </div>
    </Section>
  );
}

function Reason({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="h-12 w-12 shrink-0 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center ring-4 ring-brand-100">
        <Icon size={18} strokeWidth={2} />
      </div>
      <div>
        <div className="font-display font-bold text-ink-900">{title}</div>
        <div className="mt-1 text-sm text-ink-600 leading-relaxed">{desc}</div>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-display font-bold text-brand-800">{value}</div>
      <div className="text-xs text-ink-500 mt-1 leading-snug">{label}</div>
    </div>
  );
}

function CertificatePreview() {
  return (
    <div>
      <div className="relative rounded-3xl bg-white shadow-lift border border-ink-200 overflow-hidden">
        {/* Gold ornamental corners */}
        <svg className="absolute top-4 left-4 text-gold-600" width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M1 10V1h9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        <svg className="absolute top-4 right-4 text-gold-600" width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M27 10V1h-9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        <svg className="absolute bottom-4 left-4 text-gold-600" width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M1 18v9h9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        <svg className="absolute bottom-4 right-4 text-gold-600" width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path d="M27 18v9h-9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>

        {/* Inner frame */}
        <div className="absolute inset-5 rounded-2xl border border-brand-100 pointer-events-none" />

        <div className="relative px-8 pt-10 pb-8 flex flex-col items-center text-center">
          {/* Wordmark */}
          <div className="flex items-center gap-2">
            <EdgeMark size={20} className="text-brand-700" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-800">
              Edge Edu
            </span>
          </div>

          <div className="mt-6 text-[10px] font-bold uppercase tracking-[0.28em] text-ink-500">
            Certificate of Completion
          </div>

          <div className="mt-5 font-display italic text-base text-ink-600 leading-tight">
            This certifies that
          </div>

          <div className="mt-3 font-display font-bold text-3xl md:text-4xl text-brand-800 tracking-tight">
            John Doe, RN
          </div>
          <div className="mt-1 text-xs text-ink-500">DHR Health — Med/Surg Unit 4</div>

          <div className="mt-5 text-sm text-ink-600 leading-relaxed">
            has successfully completed
          </div>

          <div className="mt-1 font-display font-bold text-lg text-ink-900">
            HIPAA Compliance Fundamentals
          </div>
          <div className="mt-1 text-[11px] text-ink-500">
            2.5 CEU · Accredited by ANCC
          </div>

          {/* Signature row */}
          <div className="mt-8 grid grid-cols-3 items-end w-full gap-4">
            <div className="text-left">
              <div className="font-display italic text-sm text-ink-800">Amira Hassan</div>
              <div className="mt-1 w-24 border-t border-ink-400" />
              <div className="mt-1 text-[10px] text-ink-500 uppercase tracking-wider">
                Dr. Amira Hassan
              </div>
              <div className="text-[10px] text-ink-400">Director of Compliance</div>
            </div>

            {/* Seal */}
            <div className="flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gold-500/20 blur-md" />
                <div className="relative h-16 w-16 rounded-full border-2 border-gold-600 flex items-center justify-center bg-gradient-to-br from-gold-50 to-gold-500/20">
                  <Award size={22} className="text-gold-700" strokeWidth={1.75} />
                </div>
              </div>
              <div className="mt-1 text-[9px] font-bold uppercase tracking-widest text-gold-700">
                Verified
              </div>
            </div>

            <div className="text-right">
              <div className="font-display italic text-sm text-ink-800 invisible">sig</div>
              <div className="mt-1 w-20 border-t border-ink-400 ml-auto" />
              <div className="mt-1 text-[10px] text-ink-500 uppercase tracking-wider">
                April 21, 2026
              </div>
              <div className="text-[10px] text-ink-400">Date awarded</div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-ink-100 w-full flex items-center justify-between text-[10px] text-ink-400">
            <span className="font-mono tracking-wider">ID · EE-2026-04-0182</span>
            <span>Verify at edgeedu.co/verify</span>
          </div>
        </div>
      </div>

      {/* Action row — sits below the certificate, no longer clipping content */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <button className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-white border border-ink-200 text-xs font-semibold text-ink-700 shadow-sm hover:border-brand-300 hover:text-brand-700 transition">
          <Share2 size={12} />
          Share to LinkedIn
        </button>
        <button className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-white border border-ink-200 text-xs font-semibold text-ink-700 shadow-sm hover:border-brand-300 hover:text-brand-700 transition">
          <Download size={12} />
          Download PDF
        </button>
      </div>
    </div>
  );
}
