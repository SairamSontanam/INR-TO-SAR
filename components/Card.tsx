import type { ReactNode } from "react";

export default function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-border-light bg-paper-soft p-4 shadow-sm dark:border-border-dark dark:bg-ink-soft ${className}`}
    >
      {children}
    </div>
  );
}
