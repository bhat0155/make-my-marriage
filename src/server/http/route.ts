import { randomUUID } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import { logger } from "@/server/logger";
import { errorToResponse } from "./responses";

export type RouteContext = { requestId: string };

type Handler<P> = (
  request: NextRequest,
  context: RouteContext & { params: Promise<P> },
) => Promise<NextResponse> | NextResponse;

/**
 * Wraps a Route Handler with request IDs, timing, centralised error mapping and logging.
 *
 * `operation` is a static label such as "health.get". Never log the URL path: public
 * routes carry secret tokens in it (/api/public/invitations/:token).
 *
 * Authentication, authorisation and Zod validation are added by later modules, in the
 * documented order: auth -> authz -> validation -> service.
 */
export function route<P = Record<string, never>>(operation: string, handler: Handler<P>) {
  return async (request: NextRequest, nextContext: { params: Promise<P> }) => {
    const requestId = randomUUID();
    const startedAt = performance.now();
    let response: NextResponse;
    let errorCode: string | undefined;

    try {
      response = await handler(request, { requestId, params: nextContext.params });
    } catch (error) {
      const mapped = errorToResponse(error);
      response = mapped.response;
      errorCode = (error as { code?: string }).code ?? "INTERNAL_ERROR";
      if (!mapped.expected) {
        logger.error({ requestId, operation, err: error }, "Unhandled error in route handler");
      }
    }

    response.headers.set("x-request-id", requestId);
    logger.info(
      {
        requestId,
        operation,
        method: request.method,
        status: response.status,
        durationMs: Math.round(performance.now() - startedAt),
        ...(errorCode ? { errorCode } : {}),
      },
      "request",
    );
    return response;
  };
}
