/** Error codes from API_DESIGN.md §8. Business-specific codes may be added per module. */
export const ERROR_CODES = {
  VALIDATION_ERROR: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INVALID_TOKEN: 404,
  TOKEN_EXPIRED: 410,
  RATE_LIMITED: 429,
  UPLOAD_ERROR: 400,
  EXTERNAL_SERVICE_ERROR: 502,
  INTERNAL_ERROR: 500,
} as const;

export type ErrorCode = keyof typeof ERROR_CODES;

/** Field-level details, e.g. { email: "Invalid email address" }. */
export type ErrorDetails = Record<string, string>;

/**
 * Throw this from services and route handlers for any expected failure.
 * Anything else is treated as a bug and returned as INTERNAL_ERROR.
 */
export class ApiError extends Error {
  readonly code: ErrorCode;
  readonly status: number;
  readonly details?: ErrorDetails;

  constructor(
    code: ErrorCode,
    message: string,
    options?: { details?: ErrorDetails; status?: number },
  ) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = options?.status ?? ERROR_CODES[code];
    this.details = options?.details;
  }
}

export const notFound = (message = "Resource not found") => new ApiError("NOT_FOUND", message);
export const forbidden = (message = "You do not have permission to do this") =>
  new ApiError("FORBIDDEN", message);
export const unauthenticated = (message = "Authentication required") =>
  new ApiError("UNAUTHENTICATED", message);
