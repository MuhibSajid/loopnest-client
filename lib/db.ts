import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set in .env.local");

const g = globalThis as typeof globalThis & { _mongoClient?: MongoClient };

export const client = g._mongoClient ?? new MongoClient(uri);
if (process.env.NODE_ENV !== "production") g._mongoClient = client;

// database name comes from the connection string (loopnest)
export const db = client.db();