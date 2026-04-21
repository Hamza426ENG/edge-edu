import { Building2, Palette, ShieldCheck, KeyRound, Webhook, BellRing } from "lucide-react";
import { PageHeader } from "@/components/admin/Widgets";
import { currentAdmin } from "@/lib/admin-data";
import { compliance } from "@/lib/data";

export default function SettingsPage() {
  return (
    <div className="p-6 lg:p-8 max-w-[1120px] w-full mx-auto">
      <PageHeader
        title="Settings"
        subtitle="Org-wide preferences for your Edge Edu workspace. Changes apply to every admin and learner."
      />

      <div className="grid lg:grid-cols-[200px_1fr] gap-6">
        {/* Settings nav */}
        <nav className="space-y-0.5 self-start sticky top-20">
          {[
            { icon: Building2, label: "Organization", active: true },
            { icon: Palette, label: "Branding" },
            { icon: ShieldCheck, label: "Compliance & SSO" },
            { icon: KeyRound, label: "API keys" },
            { icon: Webhook, label: "Integrations" },
            { icon: BellRing, label: "Notifications" },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-2.5 h-9 px-3 rounded-lg text-sm text-left transition ${
                item.active
                  ? "bg-brand-50 text-brand-800 font-semibold"
                  : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
              }`}
            >
              <item.icon size={15} strokeWidth={item.active ? 2.25 : 1.75} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="space-y-6 min-w-0">
          {/* Org profile */}
          <Section title="Organization profile" subtitle="Used in certificates, emails, and the learner header.">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Organization name">
                <input
                  defaultValue="Edge Edu"
                  className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                />
              </Field>
              <Field label="Support email">
                <input
                  defaultValue={currentAdmin.email}
                  className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                />
              </Field>
              <Field label="Default facility">
                <input
                  defaultValue="DHR Health"
                  className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500"
                />
              </Field>
              <Field label="Timezone">
                <select className="w-full h-11 px-3 rounded-xl border border-ink-200 bg-white text-sm outline-none focus:border-brand-500">
                  <option>America/Chicago</option>
                  <option>America/New_York</option>
                  <option>America/Los_Angeles</option>
                  <option>UTC</option>
                </select>
              </Field>
            </div>
          </Section>

          {/* Compliance badges */}
          <Section title="Compliance" subtitle="What your buyers see on your procurement page.">
            <div className="grid sm:grid-cols-2 gap-3">
              {compliance.map((c) => (
                <div key={c.name} className="rounded-xl border border-ink-200 bg-white p-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
                    <ShieldCheck size={18} strokeWidth={2.25} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-ink-900">{c.name}</div>
                    <div className="text-[11px] text-ink-500">{c.note}</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-success-50 text-success-700 border border-success-500/20">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </Section>

          {/* Admin team */}
          <Section title="Admin team" subtitle="Who can manage this workspace.">
            <div className="divide-y divide-ink-100">
              {[
                { name: "Hamza Zulfqar", role: "Super Admin", email: "hamza.zulfqar@onedge.co" },
                { name: "Amira Hassan", role: "Program Manager", email: "amira.hassan@edge.example" },
                { name: "Marcus Chen", role: "Instructor", email: "marcus.chen@edge.example" },
                { name: "Audit Partners LLC", role: "Auditor (read-only)", email: "audit@edge.example" },
              ].map((p) => (
                <div key={p.email} className="flex items-center gap-3 py-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white text-xs font-bold flex items-center justify-center">
                    {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-ink-900 truncate">{p.name}</div>
                    <div className="text-[11px] text-ink-500 truncate">{p.email}</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-800 border border-brand-100">
                    {p.role}
                  </span>
                  <button className="text-[11px] font-bold text-ink-500 hover:text-ink-800 px-2 py-1">
                    Manage
                  </button>
                </div>
              ))}
            </div>

            <button className="mt-4 h-10 px-4 rounded-xl border border-ink-200 bg-white text-sm font-semibold text-ink-800 hover:border-ink-300 transition">
              Invite admin
            </button>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-white border border-ink-200 p-6">
      <div className="mb-5">
        <h2 className="font-bold text-ink-900">{title}</h2>
        {subtitle && <p className="text-xs text-ink-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-xs font-semibold text-ink-700 mb-1.5">{label}</div>
      {children}
    </label>
  );
}
