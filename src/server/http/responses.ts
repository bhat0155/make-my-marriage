import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { ApiError, type ErrorCode, type ErrorDetails } from "./errors";

/** Response envelopes from API_DESIGN.md §6–7. */

export type PagePagination = { page: number; limit: number; total: number; totalPages: number };
export type CursorPagination = { nextCursor: string | null };

export const ok = <T>(data: T, init?: ResponseInit) => NextResponse.json({ data }, init);

export const created = <T>(data: T) => NextResponse.json({ data }, { status: 201 });

export const paginated = <T>(data: T[], pagination: PagePagination | CursorPagination) =>
  NextResponse.json({ data, pagination });

export const success = () => NextResponse.json({ success: true });

export const noContent = () => new NextResponse(null, { status: 204 });

export function errorResponse(
  code: ErrorCode,
  message: string,
  status: number,
  details?: ErrorDetails,
) {
  return NextResponse.json(
    { error: { code, message, ...(details ? { details } : {}) } },
    { status },
  );
}

/** Flatten a ZodError into `{ "field.path": "message" }`. */
export function zodDetails(error: ZodError): ErrorDetails {
  const details: ErrorDetails = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    details[key] ??= issue.message;
  }
  return details;
}

export function errorToResponse(error: unknown): { response: NextResponse; expected: boolean } {
  if (error instanceof ApiError) {
    return {
      response: errorResponse(error.code, error.message, error.status, error.details),
      expected: true,
    };
  }
  if (error instanceof ZodError) {
    return {
      response: errorResponse("VALIDATION_ERROR", "Invalid request data", 400, zodDetails(error)),
      expected: true,
    };
  }
  // Never leak internals (stack traces, driver messages) to the client.
  return {
    response: errorResponse("INTERNAL_ERROR", "Something went wrong", 500),
    expected: false,
  };
}
