import mongoose from "mongoose";
import { getMongoEnv } from "@/server/config/env";
import { logger } from "@/server/logger";

/**
 * Cached Mongoose connection. Nothing connects at import time or at startup;
 * call `connectToDatabase()` from a service when it first needs the database.
 *
 * The cache lives on `globalThis` so hot reloads in development and warm
 * serverless invocations reuse one connection pool instead of opening new ones.
 */
type Cache = { promise: Promise<typeof mongoose> | null };
const globalCache = globalThis as typeof globalThis & { __mmmMongo?: Cache };
const cache: Cache = (globalCache.__mmmMongo ??= { promise: null });

export async function connectToDatabase(override?: {
  uri: string;
  dbName: string;
}): Promise<typeof mongoose> {
  if (!cache.promise) {
    const { uri, dbName } = override ?? {
      uri: getMongoEnv().MONGODB_URI,
      dbName: getMongoEnv().MONGODB_DB_NAME,
    };
    cache.promise = mongoose
      .connect(uri, { dbName, maxPoolSize: 10, serverSelectionTimeoutMS: 5000 })
      .then((instance) => {
        logger.info({ dbName }, "MongoDB connected");
        return instance;
      })
      .catch((error: unknown) => {
        cache.promise = null; // allow a later retry
        throw error;
      });
  }
  return cache.promise;
}

export async function disconnectFromDatabase(): Promise<void> {
  if (cache.promise) {
    await mongoose.disconnect();
    cache.promise = null;
  }
}
