import mongoose from "mongoose";
import { MongoMemoryReplSet } from "mongodb-memory-server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { connectToDatabase, disconnectFromDatabase } from "./connection";

let replSet: MongoMemoryReplSet;

beforeAll(async () => {
  replSet = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
}, 120_000);

afterAll(async () => {
  await disconnectFromDatabase();
  await replSet?.stop();
});

describe("connectToDatabase (in-memory replica set)", () => {
  it("connects and supports transactions", async () => {
    await connectToDatabase({ uri: replSet.getUri(), dbName: "test" });

    const Thing = mongoose.model("Thing", new mongoose.Schema({ name: String }));
    await Thing.createCollection();

    const session = await mongoose.startSession();
    await session.withTransaction(async () => {
      await Thing.create([{ name: "a" }], { session });
    });
    await session.endSession();

    expect(await Thing.countDocuments()).toBe(1);
  });

  it("reuses a single connection", async () => {
    const first = await connectToDatabase();
    const second = await connectToDatabase();
    expect(first).toBe(second);
  });
});
