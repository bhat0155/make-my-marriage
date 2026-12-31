import { afterEach, describe, expect, it, vi } from "vitest";
import { getAppEnv, getMongoEnv } from "./env";

afterEach(() => vi.unstubAllEnvs());

describe("env", () => {
  it("app config works with no integration credentials", () => {
    expect(getAppEnv().APP_URL).toBe("http://localhost:3000");
  });

  it("integration config fails lazily, naming variables but not values", () => {
    vi.stubEnv("MONGODB_URI", "not-a-uri-secret-value");
    vi.stubEnv("MONGODB_DB_NAME", "");
    let message = "";
    try {
      getMongoEnv();
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).toContain("MONGODB_URI");
    expect(message).toContain("MONGODB_DB_NAME");
    expect(message).not.toContain("not-a-uri-secret-value");
  });
});
