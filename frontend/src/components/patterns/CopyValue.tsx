import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyValue({ label, value }: { label: string; value: string }) {
  const [result, setResult] = useState<{ value: string; ok: boolean } | null>(
    null,
  );
  const current = result?.value === value ? result : null;
  async function copy() {
    setResult(null);
    try {
      await navigator.clipboard.writeText(value);
      setResult({ value, ok: true });
    } catch {
      setResult({ value, ok: false });
    }
  }
  return (
    <span className="inline-flex max-w-full shrink-0 flex-wrap items-center gap-1">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground"
        aria-label={`Copy ${label}`}
        title={value ? `Copy ${label}` : "No value to copy"}
        disabled={!value}
        onClick={() => void copy()}
      >
        <span className="icon-swap" key={current?.ok ? "copied" : "copy"}>
          {current?.ok ? (
            <Check className="size-3.5" />
          ) : (
            <Copy className="size-3.5" />
          )}
        </span>
      </Button>
      <span
        role="status"
        className={
          current && !current.ok
            ? "max-w-52 text-xs text-destructive"
            : "sr-only"
        }
      >
        {current
          ? current.ok
            ? `${label} copied.`
            : "Copy failed. Select the value and copy it manually."
          : ""}
      </span>
    </span>
  );
}
