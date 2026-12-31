import { Container, Section } from "@/components/shared/section";

export function BrandSection() {
  return (
    <Section className="bg-primary-container">
      <Container width="4xl" className="gap-gutter-md flex flex-col items-center text-center">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary-container text-balance">
          Spend less time coordinating. More time celebrating.
        </h2>
        <p className="text-body-lg text-primary max-w-prose text-pretty">
          When every event, task, and guest detail has a clear home, families can step back from
          endless follow-ups and be present for the moments that matter.
        </p>
      </Container>
    </Section>
  );
}
