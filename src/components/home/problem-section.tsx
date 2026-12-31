import { MailCheck, ReceiptText, CircleCheckBig, Users, type LucideIcon } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/shared/section";

const points: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Users,
    title: "Keep everyone on the same page.",
    body: "Couples and parents share one live view of schedules, updates, and decisions.",
  },
  {
    icon: CircleCheckBig,
    title: "Stay on top of wedding tasks.",
    body: "Assign every responsibility clearly so nothing slips through the cracks.",
  },
  {
    icon: MailCheck,
    title: "Manage guests and RSVPs.",
    body: "Track attendance across individual functions without chasing spreadsheets.",
  },
  {
    icon: ReceiptText,
    title: "Track expenses and vendors.",
    body: "Keep vendor contacts and recorded wedding expenses neatly organised.",
  },
];

export function ProblemSection() {
  return (
    <Section className="bg-surface-container-low">
      <Container className="gap-gutter-xl flex flex-col">
        <SectionHeading
          className="gap-gutter-md"
          title="Everything scattered? Not anymore."
          description="Wedding planning often gets spread across WhatsApp messages, spreadsheets, phone calls, notes, and multiple conversations. Make My Marriage brings everything together in one calm workspace."
        />

        <div className="gap-gutter-lg grid grid-cols-1 items-stretch sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="bg-surface border-outline-variant p-gutter-lg gap-gutter-md flex h-full flex-col rounded-md border"
            >
              <span className="bg-primary-container text-primary rounded-base flex size-10 items-center justify-center">
                <Icon size={18} aria-hidden />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-lg text-on-surface">{title}</h3>
                <p className="text-body-sm text-on-surface-variant">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
