import type { ReactNode } from "react";

// Keep the toolbar and footer reachable when a wide or long table scrolls.
export function ListPanel({
  label,
  toolbar,
  footer,
  busy,
  children,
}: {
  label: string;
  toolbar?: ReactNode;
  footer?: ReactNode;
  busy?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={label}
      aria-busy={busy}
      className="list-panel min-w-0 overflow-hidden rounded-lg border bg-card"
    >
      {toolbar && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2.5">
          {toolbar}
        </div>
      )}
      {children}
      {footer && (
        <div className="border-t px-3 py-2.5 text-sm text-muted-foreground">
          {footer}
        </div>
      )}
    </section>
  );
}
