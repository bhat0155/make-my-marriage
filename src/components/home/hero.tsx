import Link from "next/link";
import { Container, Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { HeroPreview } from "./hero-preview";

export function Hero() {
  return (
    <Section className="bg-surface">
      <Container className="gap-gutter-xl grid grid-cols-1 items-center lg:grid-cols-12">
        <div className="gap-gutter-lg flex flex-col lg:col-span-5">
          <div className="gap-gutter-md flex flex-col">
            <span className="gap-gutter-xs bg-primary-container text-on-primary-container font-label text-label-sm inline-flex w-fit items-center rounded-full px-3 py-1">
              <span className="bg-primary size-1.5 rounded-full" aria-hidden />
              Shared Indian Wedding Workspace
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Less chaos. More celebration.
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Planning a wedding involves hundreds of little details. Bring your events, guests,
              tasks, expenses, and family coordination together in one simple workspace.
            </p>
          </div>

          <div className="gap-gutter-md flex flex-wrap items-center">
            <Button asChild>
              <Link href="/signup">Start Planning</Link>
            </Button>
            <Button asChild variant="secondary">
              <a href="#how-it-works">See How It Works</a>
            </Button>
          </div>

          <p className="text-body-sm text-outline">
            Everything your wedding needs, together in one place.
          </p>
        </div>

        <div className="lg:col-span-7">
          <HeroPreview />
        </div>
      </Container>
    </Section>
  );
}
