import { describe, expect, it } from "vitest";
import { z } from "zod";
import { ApiError, notFound } from "./errors";
import { errorToResponse, paginated } from "./responses";

describe("error mapping", () => {
  it("maps ApiError to the documented error envelope", async () => {
    const { response, expected } = errorToResponse(notFound());
    expect(expected).toBe(true);
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      error: { code: "NOT_FOUND", message: "Resource not found" },
    });
  });

  it("maps ZodError to VALIDATION_ERROR with field details", async () => {
    const parsed = z.object({ email: z.email() }).safeParse({ email: "nope" });
    if (parsed.success) throw new Error("expected failure");
    const { response } = errorToResponse(parsed.error);
    const body = await response.json();
    expect(response.status).toBe(400);
    expect(body.error.code).toBe("VALIDATION_ERROR");
    expect(body.error.details.email).toBeTruthy();
  });

  it("hides internals for unexpected errors", async () => {
    const { response, expected } = errorToResponse(new Error("connection string leaked"));
    const text = await response.text();
    expect(expected).toBe(false);
    expect(response.status).toBe(500);
    expect(text).not.toContain("leaked");
  });

  it("uses custom status when provided", () => {
    const error = new ApiError("EXTERNAL_SERVICE_ERROR", "down", { status: 503 });
    expect(errorToResponse(error).response.status).toBe(503);
  });
});

describe("paginated", () => {
  it("returns { data, pagination }", async () => {
    const response = paginated([1], { page: 1, limit: 50, total: 1, totalPages: 1 });
    expect(await response.json()).toEqual({
      data: [1],
      pagination: { page: 1, limit: 50, total: 1, totalPages: 1 },
    });
  });
});
