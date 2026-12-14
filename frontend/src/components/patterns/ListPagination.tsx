import { useId } from "react";
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChoiceCombobox } from "@/components/patterns/ChoiceCombobox";

type Props = {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  disabled?: boolean;
  showBoundaryControls?: boolean;
};

export function ListPagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  disabled = false,
  showBoundaryControls = true,
}: Props) {
  const sizeId = useId();
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-xs text-muted-foreground"
    >
      <span aria-live="polite">
        {total
          ? `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, total)} of ${total}`
          : "0 results"}
      </span>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex items-center gap-2">
          <label htmlFor={sizeId}>Rows per page</label>
          <ChoiceCombobox
            id={sizeId}
            className="h-8 w-20"
            value={pageSize}
            onValueChange={(value) => onPageSizeChange(Number(value))}
            disabled={disabled}
            options={[10, 25, 50].map((size) => ({
              value: String(size),
              label: String(size),
            }))}
          />
        </div>
        <div className="flex items-center gap-1">
          {showBoundaryControls && (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="First page"
              disabled={disabled || page <= 1}
              onClick={() => onPageChange(1)}
            >
              <ChevronFirst />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Previous page"
            disabled={disabled || page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <ChevronLeft />
          </Button>
          <span>
            Page {page} of {pages}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Next page"
            disabled={disabled || page >= pages}
            onClick={() => onPageChange(page + 1)}
          >
            <ChevronRight />
          </Button>
          {showBoundaryControls && (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Last page"
              disabled={disabled || page >= pages}
              onClick={() => onPageChange(pages)}
            >
              <ChevronLast />
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
