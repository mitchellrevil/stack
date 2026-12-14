import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function PageHeading({
  className,
  as: Heading = "h1",
  ...props
}: ComponentProps<"h1"> & { as?: "h1" | "h2" }) {
  return (
    <Heading
      data-slot="page-heading"
      className={cn(
        "text-[28px] leading-9 font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  );
}
