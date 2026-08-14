import type { ButtonHTMLAttributes, ReactNode } from "react";

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <button
      className={cx(
        "lab-btn",
        variant === "primary" && "lab-btn-primary",
        variant === "secondary" && "lab-btn-secondary",
        variant === "ghost" && "lab-btn-ghost",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={cx("lab-badge", className)}>{children}</span>;
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="lab-empty">
      <p className="lab-empty-title">{title}</p>
      {description ? <p className="lab-empty-desc">{description}</p> : null}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description,
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="lab-error" role="alert">
      <p className="lab-error-title">{title}</p>
      {description ? <p className="lab-error-desc">{description}</p> : null}
    </div>
  );
}

export function LoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="lab-loading" aria-live="polite" aria-busy="true">
      <span className="lab-spinner" aria-hidden />
      <span>{label}</span>
    </div>
  );
}

export function ResultCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="lab-result">
      <h2 className="lab-result-title">{title}</h2>
      <div className="lab-result-body">{children}</div>
    </article>
  );
}

export { cx };
