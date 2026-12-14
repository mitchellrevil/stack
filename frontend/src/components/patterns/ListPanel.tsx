import type { ReactNode } from "react";
import { Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export function ListPanel({
  label,
  toolbar,
  footer,
  children,
  busy,
  className = "",
}: {
  label: string;
  toolbar?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  busy?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`list-panel ${className}`}
      aria-label={label}
      aria-busy={busy}
    >
      {toolbar && <div className="list-toolbar">{toolbar}</div>}
      <div
        className="list-content"
        role="region"
        aria-label={`${label} results`}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard users need to scroll tables without row actions.
        tabIndex={0}
      >
        {children}
      </div>
      {footer && <div className="list-footer">{footer}</div>}
    </section>
  );
}

export function ListEmptyState({
  title,
  onClear,
}: {
  title: string;
  onClear?: () => void;
}) {
  return (
    <Empty role="status" className="min-h-40 gap-3 rounded-none">
      <EmptyHeader>
        <Inbox className="size-5 text-muted-foreground" aria-hidden="true" />
        <EmptyTitle className="text-sm">{title}</EmptyTitle>
      </EmptyHeader>
      {onClear && (
        <Button size="sm" variant="outline" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </Empty>
  );
}
