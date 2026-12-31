import * as React from "react";
import { cn } from "@/lib/utils";

const widths = { "7xl": "max-w-7xl", "4xl": "max-w-4xl", "3xl": "max-w-3xl" } as const;

/** Centered page container with the Stitch horizontal margins. */
export function Container({
  width = "7xl",
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { width?: keyof typeof widths }) {
  return (
    <div
      className={cn("px-gutter-md sm:px-page-margin mx-auto", widths[width], className)}
      {...props}
    />
  );
}

/** Full-width homepage section: Stitch vertical rhythm plus a bottom hairline. */
export function Section({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn(
        "py-section-sm lg:py-section-lg border-outline-variant scroll-mt-16 border-b",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

/** Section heading block: headline plus optional lead paragraph. */
export function SectionHeading({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("gap-gutter-sm flex max-w-2xl flex-col", className)}>
      <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
        {title}
      </h2>
      {description ? (
        <p className="text-body-lg text-on-surface-variant text-pretty">{description}</p>
      ) : null}
    </div>
  );
}
