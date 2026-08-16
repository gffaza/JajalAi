import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[var(--lab-radius)] border border-[color-mix(in_srgb,var(--lab-ink)_8%,transparent)] bg-[color-mix(in_srgb,var(--lab-surface)_90%,transparent)] p-5",
        className,
      )}
      {...props}
    />
  );
}
