import { CalendarPlus, CheckCheck, NotebookText, UserPlus, type LucideIcon } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/shared/section";

const steps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: CalendarPlus,
    title: "Create your wedding.",
    body: "Set up your shared workspace with your wedding dates and city in under two minutes.",
  },
  {
    icon: NotebookText,
    title: "Add your events.",
    body: "List your Haldi, Mehendi, Sangeet, and ceremony with venues and timings.",
  },
  {
    icon: UserPlus,
    title: "Invite your family.",
    body: "Bring parents, siblings, and close coordinators into the same workspace.",
  },
  {
    icon: CheckCheck,
    title: "Start organising everything together.",
    body: "Assign tasks, track RSVPs, log expenses, and share your wedding website.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-surface">
      <Container className="gap-gutter-xl flex flex-col">
        <SectionHeading title="Get started in four simple steps." />

        <ol className="gap-gutter-lg grid grid-cols-1 items-stretch sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              className="bg-surface-container-low border-outline-variant p-gutter-lg gap-gutter-md flex h-full flex-col rounded-md border"
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-primary">Step {i + 1}</span>
                <Icon size={18} className="text-primary" aria-hidden />
              </div>
              <h3 className="font-title text-title-lg text-on-surface">{title}</h3>
              <p className="text-body-sm text-on-surface-variant">{body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
