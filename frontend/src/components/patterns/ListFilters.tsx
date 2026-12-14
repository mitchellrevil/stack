import { useId, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ListFilters({
  search,
  onSearchChange,
  searchLabel,
  placeholder = searchLabel,
  hint,
  children,
  actions,
  onClear,
  className = "",
}: {
  search: string;
  onSearchChange: (value: string) => void;
  searchLabel: string;
  placeholder?: string;
  hint?: string;
  children?: ReactNode;
  actions?: ReactNode;
  onClear?: () => void;
  className?: string;
}) {
  const hintId = useId();
  return (
    <div
      className={`list-filters ${className}`}
      role="search"
      aria-label={`${searchLabel} filters`}
    >
      <div className="flex w-full min-w-0 flex-none flex-wrap items-start gap-2 sm:w-auto sm:flex-1">
        <div className="w-full min-w-0 sm:w-80">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              aria-label={searchLabel}
              aria-describedby={hint ? hintId : undefined}
              placeholder={placeholder}
              value={search}
              maxLength={120}
              className="h-9 bg-card pl-8"
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>
          {hint && (
            <p id={hintId} className="mt-2 text-xs text-muted-foreground">
              {hint}
            </p>
          )}
        </div>
        {children}
        {onClear && (
          <Button
            type="button"
            variant="ghost"
            className="h-9"
            onClick={onClear}
          >
            <X />
            Clear filters
          </Button>
        )}
      </div>
      {actions && (
        <div className="ml-auto flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
