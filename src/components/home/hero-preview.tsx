"use client";

import { Circle, CircleCheck } from "lucide-react";
import * as React from "react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TabId = "overview" | "events" | "tasks";

const tabs: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "events", label: "Events" },
  { id: "tasks", label: "Tasks" },
];

const metrics = [
  { label: "Functions", value: "4 Scheduled", accent: false },
  { label: "Guest RSVPs", value: "186 / 240", accent: true },
  { label: "Tasks Done", value: "28 / 36", accent: false },
  { label: "Logged Spend", value: "₹14.8L", accent: false },
];

const upcoming = [
  { name: "Haldi Morning", meta: "Nov 19 · Courtyard Lawn", guests: "110 Guests" },
  { name: "Mehendi Afternoon", meta: "Nov 20 · Garden Pavilion", guests: "145 Guests" },
  { name: "Sangeet Night", meta: "Nov 20 · Grand Ballroom", guests: "220 Guests" },
];

const recentTasks = [
  { title: "Confirm Sangeet sound check", who: "Rohan", done: true },
  { title: "Finalise Haldi marigold order", who: "Sunita", done: false },
  { title: "Send digital invite reminder", who: "Meera", done: false },
];

const schedule = [
  { name: "Haldi", when: "Nov 19 · 10:00 AM", detail: "Courtyard Lawn · 110 Confirmed" },
  { name: "Mehendi", when: "Nov 20 · 01:30 PM", detail: "Garden Pavilion · 145 Confirmed" },
  { name: "Sangeet", when: "Nov 20 · 07:30 PM", detail: "Grand Ballroom · 220 Confirmed" },
  {
    name: "Wedding Ceremony",
    when: "Nov 21 · 05:00 PM",
    detail: "Lakefront Mandap · 240 Invited",
    highlight: true,
  },
];

const responsibilities = [
  { title: "Approve Sangeet playlist & cues", status: "Rohan · Done", done: true },
  { title: "Collect dietary notes from Delhi guests", status: "Meera · Due Fri", done: false },
  { title: "Update pandit ji arrival timings", status: "Vikram · Due Sat", done: false },
];

/** Interactive product preview shown in the hero (Overview / Events / Tasks tabs). */
export function HeroPreview() {
  const [active, setActive] = useState<TabId>("overview");

  function onTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : e.key === "ArrowLeft"
          ? (index - 1 + tabs.length) % tabs.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    const target = next === null ? undefined : tabs[next];
    if (!target) return;
    e.preventDefault();
    setActive(target.id);
    document.getElementById(`hero-tab-${target.id}`)?.focus();
  }

  return (
    <div className="bg-surface-container-low border-outline-variant overflow-hidden rounded-lg border shadow-sm">
      <div className="px-gutter-lg py-gutter-md border-outline-variant bg-surface gap-gutter-sm flex flex-wrap items-center justify-between border-b">
        <div className="gap-gutter-sm flex items-center">
          <span className="bg-primary size-2.5 rounded-full" aria-hidden />
          <span className="font-title text-title-md text-on-surface">Meera &amp; Aarav</span>
          <span className="text-body-sm text-outline tabular-nums">Nov 19–22, 2026</span>
        </div>
        <div
          role="tablist"
          aria-label="Workspace preview tabs"
          className="gap-gutter-xs flex items-center"
        >
          {tabs.map((tab, index) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`hero-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`hero-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                className={cn(
                  "font-label text-label-sm ease-state-change rounded-base focus-visible:outline-primary px-3 py-1 transition-colors focus-visible:outline-2",
                  selected
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant border-outline-variant hover:bg-primary-container border",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`hero-panel-${tab.id}`}
          aria-labelledby={`hero-tab-${tab.id}`}
          hidden={tab.id !== active}
          className="p-gutter-lg"
        >
          {tab.id === "overview" ? <OverviewPanel /> : null}
          {tab.id === "events" ? <EventsPanel /> : null}
          {tab.id === "tasks" ? <TasksPanel /> : null}
        </div>
      ))}
    </div>
  );
}

function OverviewPanel() {
  return (
    <div className="gap-gutter-lg flex flex-col">
      <div className="gap-gutter-md grid grid-cols-2 sm:grid-cols-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="bg-surface border-outline-variant p-gutter-md rounded-base flex flex-col gap-1 border"
          >
            <span className="font-label text-label-sm text-outline">{m.label}</span>
            <span
              className={cn(
                "font-title text-title-lg tabular-nums",
                m.accent ? "text-primary" : "text-on-surface",
              )}
            >
              {m.value}
            </span>
          </div>
        ))}
      </div>

      <div className="gap-gutter-md grid grid-cols-1 sm:grid-cols-12">
        <div className="border-outline-variant p-gutter-md gap-gutter-sm rounded-base flex flex-col border sm:col-span-7">
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-on-surface">Upcoming Functions</span>
            <span className="font-label text-label-sm text-primary">4 Events</span>
          </div>
          <div className="divide-outline-variant divide-y">
            {upcoming.map((e) => (
              <div key={e.name} className="gap-gutter-sm flex items-center justify-between py-2">
                <div>
                  <p className="font-label text-label-md text-on-surface">{e.name}</p>
                  <p className="text-body-sm text-outline tabular-nums">{e.meta}</p>
                </div>
                <Badge className="tabular-nums">{e.guests}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="border-outline-variant p-gutter-md gap-gutter-sm rounded-base flex flex-col border sm:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-on-surface">Recent Tasks</span>
            <span className="font-label text-label-sm text-outline">Family</span>
          </div>
          <div className="gap-gutter-sm flex flex-col">
            {recentTasks.map((t) => (
              <div
                key={t.title}
                className="gap-gutter-sm bg-surface rounded-base flex items-start p-2"
              >
                {t.done ? (
                  <CircleCheck size={16} className="text-primary mt-0.5 shrink-0" aria-hidden />
                ) : (
                  <Circle size={16} className="text-outline mt-0.5 shrink-0" aria-hidden />
                )}
                <div>
                  <p className="font-label text-label-md text-on-surface">{t.title}</p>
                  <p className="text-body-sm text-outline">Assigned to {t.who}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EventsPanel() {
  return (
    <div className="gap-gutter-md flex flex-col">
      <div className="flex items-center justify-between">
        <span className="font-title text-title-md text-on-surface">Wedding Functions Schedule</span>
        <span className="font-label text-label-sm text-primary">Udaipur</span>
      </div>
      <div className="gap-gutter-md grid grid-cols-1 sm:grid-cols-2">
        {schedule.map((e) => (
          <div
            key={e.name}
            className={cn(
              "p-gutter-md rounded-base flex flex-col gap-1 border",
              e.highlight ? "border-primary bg-primary-container" : "border-outline-variant",
            )}
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "font-title text-title-md",
                  e.highlight ? "text-on-primary-container" : "text-on-surface",
                )}
              >
                {e.name}
              </span>
              <span className="text-mono-sm text-primary font-mono tabular-nums">{e.when}</span>
            </div>
            <p
              className={cn(
                "text-body-sm",
                e.highlight ? "text-on-primary-container" : "text-on-surface-variant",
              )}
            >
              {e.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TasksPanel() {
  return (
    <div className="gap-gutter-md flex flex-col">
      <div className="flex items-center justify-between">
        <span className="font-title text-title-md text-on-surface">Active Responsibilities</span>
        <span className="font-label text-label-sm text-primary tabular-nums">
          28 of 36 Completed
        </span>
      </div>
      <div className="divide-outline-variant border-outline-variant rounded-base divide-y border">
        {responsibilities.map((r) => (
          <div
            key={r.title}
            className="p-gutter-md gap-gutter-sm flex items-center justify-between"
          >
            <div className="gap-gutter-sm flex items-center">
              {r.done ? (
                <CircleCheck size={16} className="text-primary shrink-0" aria-hidden />
              ) : (
                <Circle size={16} className="text-outline shrink-0" aria-hidden />
              )}
              <span className="text-body-md text-on-surface">{r.title}</span>
            </div>
            {r.done ? (
              <span className="font-label text-label-sm text-outline">{r.status}</span>
            ) : (
              <Badge>{r.status}</Badge>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
