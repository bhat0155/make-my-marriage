// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import HomePage from "./page";

describe("homepage", () => {
  afterEach(cleanup);

  it("renders the hero headline and primary calls to action", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Less chaos. More celebration." }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Start Planning" })).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Log In" })).toHaveAttribute("href", "/login");
  });

  it("renders every section anchor used by the navigation", () => {
    const { container } = render(<HomePage />);
    expect(container.querySelector("#features")).not.toBeNull();
    expect(container.querySelector("#how-it-works")).not.toBeNull();
    expect(container.querySelector("#about")).not.toBeNull();
  });

  it("switches the hero preview tabs", () => {
    render(<HomePage />);
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("tab", { name: "Tasks" }));
    expect(screen.getByRole("tab", { name: "Tasks" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Active Responsibilities")).toBeInTheDocument();
  });

  it("toggles the mobile menu", () => {
    render(<HomePage />);
    const toggle = screen.getByRole("button", { name: "Toggle navigation menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  it("moves between hero tabs with the arrow keys and keeps panels in the DOM", () => {
    render(<HomePage />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "Overview" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Events" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("tabindex", "-1");
    const controls = screen.getByRole("tab", { name: "Overview" }).getAttribute("aria-controls")!;
    expect(document.getElementById(controls)).not.toBeNull();
  });

  it("closes the mobile menu on Escape", () => {
    render(<HomePage />);
    const toggle = screen.getByRole("button", { name: "Toggle navigation menu" });
    fireEvent.click(toggle);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
