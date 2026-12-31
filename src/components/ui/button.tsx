import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

/** Button styles taken from the Stitch design system (primary / secondary / tertiary). */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap rounded-base font-label text-label-lg transition-colors ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary hover:bg-secondary",
        secondary:
          "border border-outline-variant bg-surface-container-low text-primary hover:bg-primary-container",
        tertiary: "text-on-surface hover:text-primary",
      },
      size: {
        sm: "px-gutter-lg py-2.5",
        md: "px-gutter-lg py-3",
        lg: "px-gutter-xl py-3.5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
