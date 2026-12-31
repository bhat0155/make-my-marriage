import pino from "pino";
import { getAppEnv } from "@/server/config/env";

/** Field paths that must never reach a log line. Extend as new secrets appear. */
const REDACTED_PATHS = [
  "password",
  "*.password",
  "token",
  "*.token",
  "tokenHash",
  "*.tokenHash",
  "invitationToken",
  "*.invitationToken",
  "galleryToken",
  "*.galleryToken",
  "sessionToken",
  "*.sessionToken",
  "cookie",
  "*.cookie",
  "authorization",
  "*.authorization",
  "headers.cookie",
  "headers.authorization",
  "signedUrl",
  "*.signedUrl",
  "uri",
  "*.uri",
];

const env = getAppEnv();

export const logger = pino({
  level: env.LOG_LEVEL ?? (env.NODE_ENV === "production" ? "info" : "debug"),
  redact: { paths: REDACTED_PATHS, censor: "[REDACTED]" },
  base: undefined,
  // Tests stay quiet unless LOG_LEVEL is set explicitly.
  enabled: !(env.NODE_ENV === "test" && !env.LOG_LEVEL),
});
