import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("keeps a custom font-size token next to a text color", () => {
    expect(cn("text-label-lg", "text-on-primary")).toBe("text-label-lg text-on-primary");
  });

  it("still lets a later font-size override an earlier one", () => {
    expect(cn("text-label-lg", "text-body-sm")).toBe("text-body-sm");
  });

  it("still lets a later color override an earlier one", () => {
    expect(cn("text-primary", "text-outline")).toBe("text-outline");
  });
});
