import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-700 text-white shadow-glow hover:bg-brand-800 active:translate-y-px",
        secondary:
          "bg-white/80 backdrop-blur border border-ink-200 text-ink-800 hover:bg-white hover:border-ink-300 active:translate-y-px",
        ghost:
          "text-ink-700 hover:bg-ink-100 hover:text-ink-900",
        outline:
          "border border-brand-700 text-brand-700 hover:bg-brand-50 active:translate-y-px",
        link:
          "text-brand-700 hover:text-brand-800 underline-offset-4 hover:underline h-auto p-0",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-14 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";
