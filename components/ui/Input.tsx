import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, leftIcon, rightIcon, ...props }, ref) => (
    <div
      className={cn(
        "group flex items-center gap-2.5 w-full rounded-xl border border-ink-200 bg-white px-3.5 h-11 transition-all",
        "focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100",
        className
      )}
    >
      {leftIcon && (
        <span className="text-ink-400 group-focus-within:text-brand-600 transition-colors">
          {leftIcon}
        </span>
      )}
      <input
        ref={ref}
        {...props}
        className="flex-1 min-w-0 bg-transparent outline-none text-sm text-ink-900 placeholder:text-ink-400"
      />
      {rightIcon && <span className="text-ink-400">{rightIcon}</span>}
    </div>
  )
);
Input.displayName = "Input";

export function Label({
  children,
  htmlFor,
  hint,
}: {
  children: ReactNode;
  htmlFor?: string;
  hint?: string;
}) {
  return (
    <div className="flex items-end justify-between mb-1.5">
      <label
        htmlFor={htmlFor}
        className="text-xs font-semibold text-ink-700 tracking-wide"
      >
        {children}
      </label>
      {hint && <span className="text-xs text-ink-500">{hint}</span>}
    </div>
  );
}
