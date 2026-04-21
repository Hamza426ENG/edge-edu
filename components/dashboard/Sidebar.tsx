import Link from "next/link";
import {
  Home,
  Award,
  CheckSquare,
  BarChart3,
  Trophy,
  ListTodo,
  HelpCircle,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { EdgeEduLogo } from "@/components/ui/Logo";
import { currentUser } from "@/lib/data";

const mainNav = [
  { href: "/dashboard", label: "Home", icon: Home, active: true },
  { href: "#", label: "Certifications", icon: Award, badge: true },
  { href: "#", label: "My assignments", icon: CheckSquare },
  { href: "#", label: "Results", icon: BarChart3 },
];

const otherNav = [
  { href: "#", label: "Badges", icon: Trophy, badge: true },
  { href: "#", label: "My tasks", icon: ListTodo },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex w-[220px] shrink-0 flex-col bg-white border-r border-ink-100 h-screen sticky top-0">
      <div className="p-6 pb-4">
        <Link href="/">
          <EdgeEduLogo size="sm" />
        </Link>
      </div>

      <nav className="flex-1 px-3 pb-4 flex flex-col gap-1 overflow-y-auto">
        <SectionLabel>Main</SectionLabel>
        {mainNav.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}

        <SectionLabel className="mt-4">Other</SectionLabel>
        {otherNav.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}

        <div className="mt-auto" />

        <NavItem href="/admin" label="Admin console" icon={ShieldCheck} />
        <NavItem href="#" label="Help & support" icon={HelpCircle} />
        <NavItem href="#" label="Settings" icon={Settings} />
      </nav>

      {/* User footer */}
      <div className="p-3 border-t border-ink-100">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-ink-50 transition cursor-pointer">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
            {currentUser.initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-ink-900 truncate">{currentUser.name}</div>
            <div className="text-[10px] text-ink-500 truncate">Joined {currentUser.joinedOn}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400 ${className}`}
    >
      {children}
    </div>
  );
}

function NavItem({
  href,
  label,
  icon: Icon,
  active,
  badge,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  active?: boolean;
  badge?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group relative flex items-center gap-3 h-9 px-3 rounded-lg text-sm transition ${
        active
          ? "bg-brand-50 text-brand-800 font-semibold"
          : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
      }`}
    >
      <Icon size={16} strokeWidth={active ? 2.25 : 1.75} />
      <span className="flex-1 truncate">{label}</span>
      {badge && <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />}
    </Link>
  );
}
