import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input">
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-11 w-full rounded-[10px] border border-[color-mix(in_srgb,var(--lab-ink)_15%,transparent)] bg-[var(--lab-bg-elevated)] px-3 py-2 text-sm text-[var(--lab-ink)] placeholder:text-[var(--lab-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lab-accent)] disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";
