import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MongoDB URI inside .env.local");
}

let cached = global.mongoose || { conn: null, promise: null };

export async function ConnectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, { bufferCommands: false })
      .then((m) => {
        console.log("📡 MongoDB Connected");
        return m;
      });
  }

  cached.conn = await cached.promise;

  global.mongoose = cached;

  return cached.conn;
}
