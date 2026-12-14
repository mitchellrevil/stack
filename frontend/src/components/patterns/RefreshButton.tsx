import { useRef, useState, type ComponentProps } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type RefreshButtonProps = Omit<
  ComponentProps<typeof Button>,
  "onClick" | "asChild"
> & {
  onRefresh: () => Promise<unknown>;
};

export function RefreshButton({
  onRefresh,
  disabled = false,
  children,
  ...props
}: RefreshButtonProps) {
  const [refreshing, setRefreshing] = useState(false);
  const pending = useRef(false);

  async function refresh() {
    if (pending.current) return;
    pending.current = true;
    setRefreshing(true);
    // Queries own their error messages. Always release the button, including on failure.
    // Keep one full turn visible even when the response arrives immediately.
    await Promise.allSettled([
      Promise.resolve().then(onRefresh),
      new Promise<void>((resolve) => {
        setTimeout(resolve, 600);
      }),
    ]);
    pending.current = false;
    setRefreshing(false);
  }

  return (
    <Button
      type="button"
      {...props}
      disabled={disabled || refreshing}
      aria-busy={refreshing}
      onClick={() => void refresh()}
    >
      <RefreshCw
        aria-hidden="true"
        className={
          refreshing
            ? "animate-spin [animation-duration:600ms] motion-reduce:animate-none"
            : undefined
        }
      />
      {children}
    </Button>
  );
}
