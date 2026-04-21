"use client";

import Link from "next/link";
import { Bell, Heart, Search, ShoppingCart, ChevronDown, Globe } from "lucide-react";
import { useState } from "react";
import { EdgeEduLogo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const links = [
  { label: "Catalog", href: "/#courses" },
  { label: "Career paths", href: "/#paths" },
  { label: "For teams", href: "/#teams" },
  { label: "Certifications", href: "/#cert" },
];

export function Navbar({ sticky = true }: { sticky?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "z-40 w-full px-4 md:px-6 pt-4",
        sticky && "sticky top-0"
      )}
    >
      <nav
        className="glass mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-2xl px-4 md:px-6 py-3 shadow-soft"
        role="navigation"
        aria-label="Primary"
      >
        <Link href="/" className="shrink-0">
          <EdgeEduLogo size="md" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            className="hidden md:flex items-center justify-center h-10 w-10 rounded-xl text-ink-600 hover:bg-ink-100 transition"
          >
            <Search size={18} />
          </button>
          <Link
            href="/sign-in"
            className="hidden sm:inline-flex text-sm font-semibold text-ink-700 hover:text-ink-900 px-3 py-2"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center h-10 px-5 text-sm font-semibold bg-brand-700 text-white rounded-xl shadow-glow hover:bg-brand-800 transition"
          >
            Sign up
          </Link>
          <button
            className="md:hidden p-2 text-ink-700"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden mx-auto max-w-7xl mt-2 glass rounded-2xl p-4 flex flex-col gap-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 text-ink-700 font-medium">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

// Rydon-style logged-in top bar: logo + centered search + language/heart/cart/bell/avatar.
// Replaces the old left-sidebar-only shell with a full-width navigation that uses
// the full viewport for content (matches Rydon Africa's LMS layout).
export function AppNavbar() {
  return (
    <div className="sticky top-0 z-30 bg-white border-b border-ink-100">
      <div className="flex items-center justify-between gap-6 h-16 px-6 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-10">
          <Link href="/dashboard">
            <EdgeEduLogo size="sm" />
          </Link>
        </div>

        <div className="flex-1 max-w-xl hidden md:flex items-center h-10 rounded-full border border-ink-200 bg-ink-50/40 px-4 gap-2 text-ink-500 hover:border-brand-300 transition">
          <Search size={15} />
          <input
            placeholder="Search for over 50+ courses, skills, or CEUs"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-400"
          />
          <kbd className="hidden lg:inline text-[10px] font-mono bg-white border border-ink-200 text-ink-500 px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </div>

        <div className="flex items-center gap-1">
          <Link
            href="#"
            className="hidden lg:inline-flex text-sm font-semibold text-ink-700 hover:text-brand-700 px-3 py-2"
          >
            Teach on Edge
          </Link>
          <button className="hidden md:inline-flex items-center gap-1 h-10 px-3 rounded-xl text-sm text-ink-700 hover:bg-ink-50 transition">
            <Globe size={15} />
            <span className="text-sm">English</span>
            <ChevronDown size={13} className="text-ink-400" />
          </button>
          <IconButton label="Favorites"><Heart size={17} /></IconButton>
          <IconButton label="Cart"><ShoppingCart size={17} /></IconButton>
          <IconButton label="Notifications" dot>
            <Bell size={17} />
          </IconButton>
          <button className="ml-1 flex items-center gap-1 h-10 pl-1 pr-2 rounded-full hover:bg-ink-50 transition">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white flex items-center justify-center text-xs font-bold">
              SS
            </div>
            <ChevronDown size={13} className="text-ink-400" />
          </button>
        </div>
      </div>

      <AppSubNav />
    </div>
  );
}

function IconButton({
  children,
  label,
  dot,
}: {
  children: React.ReactNode;
  label: string;
  dot?: boolean;
}) {
  return (
    <button
      aria-label={label}
      className="relative h-10 w-10 rounded-xl hover:bg-ink-50 flex items-center justify-center text-ink-700"
    >
      {children}
      {dot && <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger-500" />}
    </button>
  );
}

// Rydon-style sub-nav under the app bar — Home / My Learning / Find your New Career.
function AppSubNav() {
  const items = [
    { href: "/dashboard", label: "Home", active: true },
    { href: "#", label: "My Learning", active: false },
    { href: "#", label: "Find your New Career", active: false },
  ];

  return (
    <div className="border-t border-ink-100 bg-white">
      <div className="flex items-center gap-2 h-11 px-6 max-w-[1440px] mx-auto">
        {items.map((i) => (
          <Link
            key={i.label}
            href={i.href}
            className={cn(
              "relative inline-flex items-center h-full px-3 text-sm font-semibold transition",
              i.active ? "text-brand-800" : "text-ink-600 hover:text-ink-900"
            )}
          >
            {i.label}
            {i.active && (
              <span className="absolute left-3 right-3 bottom-0 h-0.5 bg-brand-700 rounded-full" />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
