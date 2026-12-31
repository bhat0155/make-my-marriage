import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/health", () => {
  it("returns an ok envelope without any external credentials", async () => {
    const response = await GET(new NextRequest("http://localhost:3000/api/health"), {
      params: Promise.resolve({}),
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("x-request-id")).toBeTruthy();
    expect(body.data.status).toBe("ok");
    expect(body.data.service).toBe("make-my-marriage");
  });
});
