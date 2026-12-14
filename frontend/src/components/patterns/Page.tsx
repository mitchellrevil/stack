import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { PageHeading } from "./PageHeading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

// AppShell owns the main landmark and gutters. Each page supplies one heading.
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0">
        <PageHeading>{title}</PageHeading>
        {description && (
          <p className="mt-1 max-w-prose text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </header>
  );
}

export function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="dashboard-panel flex-row items-center justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
          {value}
        </p>
      </div>
      <Icon className="size-5 text-primary" aria-hidden />
    </Card>
  );
}

export function StatusBadge({
  tone,
  label,
}: {
  tone: "neutral" | "info" | "success" | "warning" | "danger";
  label: string;
}) {
  return (
    <Badge
      variant="outline"
      data-tone={tone}
      className="status-badge rounded-sm"
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {label}
    </Badge>
  );
}
