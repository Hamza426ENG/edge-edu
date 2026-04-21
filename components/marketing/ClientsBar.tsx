import { clients } from "@/lib/data";

// Rydon-style "Join the 500+ leading companies" strip — small eyebrow copy
// plus a single row of monochrome wordmarks sitting on a pale brand wash.
export function ClientsBar() {
  return (
    <section className="relative bg-white py-14">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div className="rounded-3xl bg-brand-50 border border-brand-100 px-6 md:px-10 py-8 md:py-10">
          <p className="text-center text-sm font-medium text-ink-600 mb-6">
            Join the <span className="font-bold text-ink-900">500+</span> leading healthcare teams growing with Edge Edu
          </p>
          <div className="fade-edges-x">
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 md:gap-x-14">
              {clients.map((c) => (
                <ClientMark key={c.name} name={c.name} short={c.short} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientMark({ name, short }: { name: string; short: string }) {
  const first = short.charAt(0);
  return (
    <div className="flex items-center gap-2 text-ink-400 hover:text-brand-700 transition">
      <div className="h-7 w-7 rounded-md border border-current flex items-center justify-center text-xs font-bold">
        {first}
      </div>
      <span className="text-sm font-bold tracking-tight uppercase whitespace-nowrap">{name}</span>
    </div>
  );
}
