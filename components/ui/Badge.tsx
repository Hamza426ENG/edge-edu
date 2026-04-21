import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide",
  {
    variants: {
      tint: {
        violet: "bg-brand-50 text-brand-800 border border-brand-100",
        teal: "bg-[#DFF6F4] text-[#02837C] border border-[#BFEDEA]",
        amber: "bg-[#FEF2CB] text-[#633806] border border-[#FDDF8A]",
        rose: "bg-[#FFEBEC] text-[#8C1016] border border-[#FFDEE0]",
        emerald: "bg-success-50 text-success-700 border border-[#CBF9DF]",
        sky: "bg-[#E6F1FB] text-[#0C447C] border border-[#B5D4F4]",
        neutral: "bg-ink-100 text-ink-700 border border-ink-200",
        brand: "bg-brand-700 text-white border border-brand-700",
        ghost: "bg-white/70 backdrop-blur text-ink-700 border border-white/60",
      },
    },
    defaultVariants: { tint: "violet" },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tint, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tint }), className)} {...props} />;
}
