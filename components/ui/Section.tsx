import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

export function Orbs({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden pointer-events-none",
        className
      )}
      aria-hidden="true"
    >
      <div className="absolute -top-20 -left-20 w-[480px] h-[480px] rounded-full bg-brand-300/30 blur-3xl" />
      <div className="absolute top-12 right-0 w-[420px] h-[420px] rounded-full bg-brand-200/40 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-[#E5D9F9]/50 blur-3xl" />
    </div>
  );
}

export function Section({
  className,
  children,
  eyebrow,
  title,
  subtitle,
  align = "left",
  ...props
}: Omit<HTMLAttributes<HTMLElement>, "title"> & {
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <section
      className={cn("relative py-20 px-6 md:px-12 lg:px-20", className)}
      {...props}
    >
      {(eyebrow || title || subtitle) && (
        <div
          className={cn(
            "max-w-3xl mb-12",
            align === "center" && "mx-auto text-center"
          )}
        >
          {eyebrow && (
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700 mb-3">
              {eyebrow}
            </span>
          )}
          {title && (
            <h2 className="text-display-lg font-bold text-ink-900 mb-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-ink-600 text-lg leading-relaxed">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
