import { z } from "zod";

/**
 * Environment configuration.
 *
 * Design rule: importing this module never throws. Each integration has its own
 * getter that validates only the variables it needs, at the moment it is first
 * used. This lets `npm run dev` and `npm run build` work with an empty `.env`.
 */

const emptyToUndefined = (value: unknown) => (value === "" ? undefined : value);
const required = <T extends z.ZodType>(schema: T) => z.preprocess(emptyToUndefined, schema);

function parse<T extends z.ZodType>(label: string, schema: T): z.infer<T> {
  const result = schema.safeParse(process.env);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    // Names only, never values.
    throw new Error(`Invalid ${label} configuration (${problems}). See .env.example.`);
  }
  return result.data;
}

const appSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  APP_URL: z.preprocess(emptyToUndefined, z.url().default("http://localhost:3000")),
  LOG_LEVEL: z.preprocess(
    emptyToUndefined,
    z.enum(["debug", "info", "warn", "error", "silent"]).optional(),
  ),
});

const mongoSchema = z.object({
  MONGODB_URI: required(z.string().regex(/^mongodb(\+srv)?:\/\//, "must be a MongoDB URI")),
  MONGODB_DB_NAME: required(z.string().min(1)),
});

const secretsSchema = z.object({
  TOKEN_HMAC_SECRET: required(z.string().min(32)),
  TOKEN_ENCRYPTION_KEY: required(z.string().min(32)),
  INTERNAL_JOB_SECRET: required(z.string().min(32)),
});

const r2Schema = z.object({
  R2_ACCOUNT_ID: required(z.string().min(1)),
  R2_ACCESS_KEY_ID: required(z.string().min(1)),
  R2_SECRET_ACCESS_KEY: required(z.string().min(1)),
  R2_BUCKET_NAME: required(z.string().min(1)),
});

const resendSchema = z.object({
  RESEND_API_KEY: required(z.string().min(1)),
  EMAIL_FROM: required(z.string().min(3)),
});

const placesSchema = z.object({
  GOOGLE_PLACES_API_KEY: required(z.string().min(1)),
});

export const getAppEnv = () => parse("application", appSchema);
export const getMongoEnv = () => parse("MongoDB", mongoSchema);
export const getSecretsEnv = () => parse("secrets", secretsSchema);
export const getR2Env = () => parse("Cloudflare R2", r2Schema);
export const getResendEnv = () => parse("Resend", resendSchema);
export const getPlacesEnv = () => parse("Google Places", placesSchema);
