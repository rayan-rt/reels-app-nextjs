import mongoose from "mongoose";

const mongoDBURI: string = process.env.MONGODB_URI!;

let cache = global.mongoose;

if (!cache) cache = global.mongoose = { connection: null, promise: null };

async function connectToDatabase() {
  if (cache.connection) {
    console.log("Already have a connection!");

    return cache.connection;
  }

  if (!cache.promise) {
    console.log("You're Creating new connection!");

    cache.promise = mongoose
      .connect(mongoDBURI, { bufferCommands: true, maxPoolSize: 10 })
      .then(() => mongoose.connection);
  }

  try {
    console.log("Wait for requested connection...");
    cache.connection = await cache.promise;
  } catch (error) {
    console.log(error);
    throw error;
  }

  return cache.connection;
}

export { connectToDatabase };
