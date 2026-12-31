import Link from "next/link";
import { Container, Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <Section className="bg-surface-container-low">
      <Container width="3xl" className="gap-gutter-lg flex flex-col items-center text-center">
        <div className="gap-gutter-sm flex flex-col">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Your wedding deserves better organisation.
          </h2>
          <p className="text-body-lg text-on-surface-variant text-pretty">
            Bring all your wedding planning together and make every detail easier to manage.
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/signup">Start Planning</Link>
        </Button>
      </Container>
    </Section>
  );
}
