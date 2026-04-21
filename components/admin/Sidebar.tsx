"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ClipboardList,
  Award,
  BarChart3,
  Settings,
  LifeBuoy,
  ArrowLeftRight,
  ShieldCheck,
} from "lucide-react";
import { EdgeEduLogo } from "@/components/ui/Logo";
import { currentAdmin } from "@/lib/admin-data";
import { cn } from "@/lib/utils";

const mainNav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/learners", label: "Learners", icon: Users },
  { href: "/admin/assignments", label: "Assignments", icon: ClipboardList },
  { href: "/admin/certifications", label: "Certifications", icon: Award },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
];

const bottomNav = [
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-[232px] shrink-0 flex-col bg-white border-r border-ink-100 h-screen sticky top-0">
      <div className="p-6 pb-4">
        <Link href="/admin" className="block">
          <EdgeEduLogo size="sm" />
        </Link>
        <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-brand-50 border border-brand-100 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-800">
          <ShieldCheck size={11} strokeWidth={2.5} />
          Admin console
        </div>
      </div>

      <nav className="flex-1 px-3 pb-4 flex flex-col gap-1 overflow-y-auto">
        <SectionLabel>Workspace</SectionLabel>
        {mainNav.map((item) => (
          <NavItem key={item.href} {...item} active={isActive(pathname, item.href, item.exact)} />
        ))}

        <div className="mt-auto" />

        <SectionLabel>Account</SectionLabel>
        {bottomNav.map((item) => (
          <NavItem key={item.href} {...item} active={isActive(pathname, item.href)} />
        ))}
        <NavItem href="/dashboard" label="Switch to learner" icon={ArrowLeftRight} />
        <NavItem href="#" label="Help & support" icon={LifeBuoy} />
      </nav>

      <div className="p-3 border-t border-ink-100">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-ink-50 transition cursor-pointer">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
            {currentAdmin.initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-ink-900 truncate">{currentAdmin.name}</div>
            <div className="text-[10px] text-ink-500 truncate">{currentAdmin.role}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function isActive(pathname: string, href: string, exact = false) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(href + "/");
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
      {children}
    </div>
  );
}

function NavItem({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center gap-3 h-9 px-3 rounded-lg text-sm transition",
        active
          ? "bg-brand-50 text-brand-800 font-semibold"
          : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
      )}
    >
      <Icon size={16} strokeWidth={active ? 2.25 : 1.75} />
      <span className="flex-1 truncate">{label}</span>
      {active && <span className="h-5 w-1 rounded-full bg-brand-700" />}
    </Link>
  );
}
