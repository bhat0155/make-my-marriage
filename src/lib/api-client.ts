/**
 * Browser-side client for the app's own REST API (same-origin, cookie-authenticated).
 * Unwraps the `{ data }` envelope and surfaces `{ error }` as a typed ApiClientError.
 */
export type ApiErrorBody = {
  code: string;
  message: string;
  details?: Record<string, string>;
};

export class ApiClientError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: Record<string, string>,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

type RequestOptions = Omit<RequestInit, "body" | "method"> & { body?: unknown };

async function request<T>(method: string, path: string, options: RequestOptions = {}) {
  const { body, headers, ...rest } = options;
  const response = await fetch(path, {
    ...rest,
    method,
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 204) return undefined as T;

  const json = (await response.json().catch(() => null)) as { error?: ApiErrorBody } | T | null;

  if (!response.ok) {
    const error = (json as { error?: ApiErrorBody } | null)?.error;
    throw new ApiClientError(
      response.status,
      error?.code ?? "INTERNAL_ERROR",
      error?.message ?? "Request failed",
      error?.details,
    );
  }
  return json as T;
}

export const api = {
  get: <T>(path: string, options?: RequestOptions) => request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("POST", path, { ...options, body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>("PATCH", path, { ...options, body }),
  delete: <T>(path: string, options?: RequestOptions) => request<T>("DELETE", path, options),
};
