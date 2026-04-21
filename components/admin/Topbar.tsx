import Link from "next/link";
import { Bell, Search, Plus } from "lucide-react";
import { currentAdmin } from "@/lib/admin-data";

export function AdminTopbar() {
  return (
    <div className="glass-strong sticky top-0 z-30 flex items-center justify-between h-16 px-6 border-b border-ink-100">
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 text-xs text-ink-500">
          <span className="font-semibold text-ink-700">Edge Edu</span>
          <span className="text-ink-300">/</span>
          <span className="px-2 py-0.5 rounded-md bg-ink-100 font-semibold text-ink-700">
            Production
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:flex items-center w-80 h-10 rounded-xl border border-ink-200 bg-white px-3 gap-2 text-ink-500 hover:border-ink-300 transition">
          <Search size={15} />
          <input
            placeholder="Search courses, learners, assignments…"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-400"
          />
          <kbd className="hidden lg:inline text-[10px] font-mono bg-ink-100 text-ink-500 px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </div>

        <Link
          href="/admin/courses/new"
          className="hidden md:inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-brand-700 text-white text-sm font-semibold shadow-glow hover:bg-brand-800 transition"
        >
          <Plus size={15} strokeWidth={2.5} />
          New course
        </Link>

        <button className="relative h-10 w-10 rounded-xl hover:bg-ink-100 flex items-center justify-center text-ink-700">
          <Bell size={18} />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger-500" />
        </button>

        <div className="flex items-center gap-2.5 pl-2 pr-1 h-10 rounded-xl hover:bg-ink-100 transition">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white flex items-center justify-center text-xs font-bold">
            {currentAdmin.initials}
          </div>
        </div>
      </div>
    </div>
  );
}
