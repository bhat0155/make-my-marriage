import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

/** Small pill / tag used for status, counts and assignees. */
const badgeVariants = cva("inline-flex items-center font-label text-label-sm", {
  variants: {
    tone: {
      soft: "bg-primary-container text-on-primary-container",
      solid: "bg-primary text-on-primary",
      success: "bg-success text-on-success",
    },
    shape: { pill: "rounded-full", square: "rounded-base" },
  },
  defaultVariants: { tone: "soft", shape: "pill" },
});

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, shape, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone, shape }), "px-2.5 py-0.5", className)} {...props} />
  );
}
