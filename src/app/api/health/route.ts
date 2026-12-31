import { ok } from "@/server/http/responses";
import { route } from "@/server/http/route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Liveness check. Deliberately touches no external service. */
export const GET = route("health.get", () =>
  ok({ status: "ok", service: "make-my-marriage", timestamp: new Date().toISOString() }),
);
