import { CircleCheck } from "lucide-react";
import { Container, Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const benefits = [
  "Family members working together in one workspace",
  "Clear assigned responsibilities with due dates",
  "Shared wedding information and live progress",
];

const responsibilities = [
  ["Sunita (Mother)", "8 / 10 done"],
  ["Vikram (Father)", "6 / 7 done"],
  ["Rohan (Brother)", "9 / 11 done"],
];

const progress = [
  { label: "Haldi & Mehendi", percent: 90, bar: "bg-primary" },
  { label: "Sangeet Night", percent: 75, bar: "bg-secondary" },
  { label: "Guest RSVPs", percent: 78, bar: "bg-tertiary" },
];

const card =
  "bg-surface-container-low border-outline-variant p-gutter-md gap-gutter-sm flex flex-col rounded-base border";

export function FamilySection() {
  return (
    <Section className="bg-surface-container-low">
      <Container className="gap-gutter-xl grid grid-cols-1 items-center lg:grid-cols-12">
        <div className="gap-gutter-md flex flex-col lg:col-span-5">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Planning together makes it easier.
          </h2>
          <p className="text-body-lg text-on-surface-variant text-pretty">
            A wedding is a family celebration. Give everyone a shared place to coordinate,
            contribute, and stay updated.
          </p>
          <ul className="gap-gutter-sm pt-gutter-xs flex flex-col">
            {benefits.map((text) => (
              <li
                key={text}
                className="gap-gutter-sm text-body-md text-on-surface flex items-center"
              >
                <CircleCheck size={16} className="text-primary shrink-0" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-surface border-outline-variant p-gutter-lg gap-gutter-lg flex flex-col rounded-lg border">
            <div className="border-outline-variant pb-gutter-md gap-gutter-sm flex flex-wrap items-center justify-between border-b">
              <div>
                <h3 className="font-title text-title-lg text-on-surface">Family Coordination</h3>
                <p className="text-body-sm text-outline">5 family members active this week</p>
              </div>
              <Badge className="px-3 py-1">Shared Access</Badge>
            </div>

            <div className="gap-gutter-md grid grid-cols-1 sm:grid-cols-2">
              <div className={card}>
                <span className="font-label text-label-md text-on-surface">
                  Assigned Responsibilities
                </span>
                <div className="flex flex-col gap-2">
                  {responsibilities.map(([name, done]) => (
                    <div key={name} className="flex items-center justify-between">
                      <span className="text-body-sm text-on-surface">{name}</span>
                      <span className="text-mono-sm text-primary font-mono tabular-nums">
                        {done}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={card}>
                <span className="font-label text-label-md text-on-surface">
                  Progress Across Activities
                </span>
                <div className="gap-gutter-sm flex flex-col">
                  {progress.map((p) => (
                    <div key={p.label} className="flex flex-col gap-1">
                      <div className="text-body-sm flex justify-between">
                        <span className="text-on-surface">{p.label}</span>
                        <span className="text-primary tabular-nums">{p.percent}%</span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={p.label}
                        aria-valuenow={p.percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="bg-primary-container h-2 w-full overflow-hidden rounded-full"
                      >
                        <div
                          className={cn("h-full rounded-full", p.bar)}
                          style={{ width: `${p.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
