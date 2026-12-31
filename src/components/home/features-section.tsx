import {
  CalendarDays,
  Contact,
  Globe,
  Images,
  Link2,
  ListChecks,
  Mail,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import * as React from "react";
import { Container, Section, SectionHeading } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** One bento tile: icon + title + description, with a small product mock below. */
function FeatureCard({
  icon: Icon,
  title,
  description,
  className,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={cn(
        "bg-surface-container-low border-outline-variant p-gutter-lg gap-gutter-lg flex h-full flex-col justify-between rounded-md border",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="gap-gutter-sm flex items-center">
          <Icon size={18} className="text-primary" aria-hidden />
          <h3 className="font-title text-title-lg text-on-surface">{title}</h3>
        </div>
        <p className="text-body-md text-on-surface-variant text-pretty">{description}</p>
      </div>
      {children}
    </article>
  );
}

const panel = "bg-surface border-outline-variant rounded-base border";
const listPanel = cn(panel, "divide-outline-variant divide-y");
const row = "px-gutter-md flex items-center justify-between py-2";

const events = [
  { name: "Haldi", when: "Nov 19 · 10 AM" },
  { name: "Mehendi", when: "Nov 20 · 1 PM" },
  { name: "Sangeet", when: "Nov 20 · 7 PM" },
  { name: "Ceremony", when: "Nov 21 · 5 PM", highlight: true },
];

export function FeaturesSection() {
  return (
    <Section id="features" className="bg-surface">
      <Container className="gap-gutter-xl flex flex-col">
        <SectionHeading
          title="One workspace. Every wedding detail."
          description="Built for multi-day Indian weddings—with dedicated tools for every function, guest list, and family member."
        />

        <div className="gap-gutter-lg grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-12">
          <FeatureCard
            className="lg:col-span-7"
            icon={CalendarDays}
            title="Wedding Events"
            description="Organise multiple functions such as Haldi, Mehendi, Sangeet, and the wedding ceremony."
          >
            <div className={cn(panel, "p-gutter-md gap-gutter-sm grid grid-cols-2 sm:grid-cols-4")}>
              {events.map((e) => (
                <div
                  key={e.name}
                  className={cn(
                    "rounded-base border p-2.5",
                    e.highlight
                      ? "bg-primary-container border-primary"
                      : "bg-surface-container-low border-outline-variant",
                  )}
                >
                  <p
                    className={cn(
                      "font-label text-label-md",
                      e.highlight ? "text-on-primary-container" : "text-on-surface",
                    )}
                  >
                    {e.name}
                  </p>
                  <p
                    className={cn(
                      "text-mono-sm font-mono tabular-nums",
                      e.highlight ? "text-primary" : "text-outline",
                    )}
                  >
                    {e.when}
                  </p>
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-5"
            icon={ListChecks}
            title="Tasks & Assignments"
            description="Create tasks, assign responsibilities, and track progress."
          >
            <div className={cn(panel, "p-gutter-md gap-gutter-sm flex flex-col")}>
              {[
                ["Confirm dhol players", "Rohan"],
                ["Finalise mithai boxes", "Kavita"],
              ].map(([task, who]) => (
                <div key={task} className="text-body-sm flex items-center justify-between">
                  <span className="text-body-sm text-on-surface">{task}</span>
                  <Badge className="px-2">{who}</Badge>
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-5"
            icon={Users}
            title="Guest Management"
            description="Maintain guest lists and track RSVPs."
          >
            <div className={listPanel}>
              <div className={row}>
                <span className="font-label text-label-md text-on-surface">Kapoor Family (4)</span>
                <Badge tone="success" className="px-2">
                  Attending
                </Badge>
              </div>
              <div className={row}>
                <span className="font-label text-label-md text-on-surface">
                  Neha &amp; Arjun (2)
                </span>
                <Badge className="px-2">Pending</Badge>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-7"
            icon={Link2}
            title="Digital Invitations"
            description="Share invitations and collect responses through simple links."
          >
            <div
              className={cn(
                panel,
                "p-gutter-md gap-gutter-md flex flex-wrap items-center justify-between",
              )}
            >
              <div className="gap-gutter-sm flex items-center">
                <Mail size={16} className="text-primary" aria-hidden />
                <span className="text-mono-sm text-on-surface-variant font-mono">
                  makemymarriage.in/rsvp/meera-aarav
                </span>
              </div>
              <Badge tone="solid" shape="square" className="px-3 py-1 tabular-nums">
                186 Responses
              </Badge>
            </div>
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-6"
            icon={Wallet}
            title="Expense Tracking"
            description="Record and monitor wedding expenses."
          >
            <div className={listPanel}>
              {[
                ["Floral & Mandap Decor", "₹4,20,000"],
                ["Catering Advance (Sangeet)", "₹6,50,000"],
              ].map(([item, amount]) => (
                <div key={item} className={row}>
                  <span className="text-body-sm text-on-surface">{item}</span>
                  <span className="text-mono-sm text-on-surface font-mono tabular-nums">
                    {amount}
                  </span>
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-6"
            icon={Contact}
            title="Vendor Management"
            description="Keep vendor details and information organised."
          >
            <div className={listPanel}>
              {[
                ["Raghav Photography", "Contact & Notes Saved"],
                ["Shubham Mehendi Artists", "Nov 20 · 12:30 PM"],
              ].map(([vendor, note]) => (
                <div key={vendor} className={row}>
                  <span className="font-label text-label-md text-on-surface">{vendor}</span>
                  <span className="text-body-sm text-outline">{note}</span>
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-6"
            icon={Globe}
            title="Wedding Website"
            description="Create a simple website to share wedding information, venue details, and livestream links."
          >
            <div
              className={cn(panel, "p-gutter-md gap-gutter-sm flex items-center justify-between")}
            >
              <div className="flex flex-col">
                <span className="font-headline text-title-md text-on-surface">
                  Meera &amp; Aarav
                </span>
                <span className="text-body-sm text-outline">
                  Schedule, Venue Map &amp; Livestream Embed
                </span>
              </div>
              <Badge shape="square" className="px-2.5 py-1">
                Live
              </Badge>
            </div>
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-6"
            icon={Images}
            title="Photo Gallery"
            description="Collect and share wedding memories through a private gallery."
          >
            <div className="gap-gutter-sm grid grid-cols-3">
              {[
                ["Haldi", "64 photos"],
                ["Sangeet", "128 photos"],
              ].map(([album, count]) => (
                <div key={album} className={cn(panel, "flex flex-col gap-1 p-2.5")}>
                  <span className="font-label text-label-sm text-on-surface">{album}</span>
                  <span className="text-mono-sm text-outline font-mono tabular-nums">{count}</span>
                </div>
              ))}
              <div className="bg-primary-container border-outline-variant rounded-base flex flex-col gap-1 border p-2.5">
                <span className="font-label text-label-sm text-on-primary-container">Private</span>
                <span className="text-mono-sm text-primary font-mono">Family Only</span>
              </div>
            </div>
          </FeatureCard>
        </div>
      </Container>
    </Section>
  );
}
