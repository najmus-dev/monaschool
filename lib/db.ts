import "server-only";
import { MongoClient, type Collection, type Document } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: Promise<MongoClient>;
  mongoUri?: string;
};

function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured");

  // A changed MONGODB_URI gets a new connection without a server restart.
  if (!globalForMongo.mongoClient || globalForMongo.mongoUri !== uri) {
    globalForMongo.mongoUri = uri;
    globalForMongo.mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // Let the next request retry instead of caching a failed connection.
        globalForMongo.mongoClient = undefined;
        throw error;
      });
  }
  return globalForMongo.mongoClient;
}

export async function getCollection<T extends Document>(
  name: string,
): Promise<Collection<T>> {
  const client = await connect();
  return client.db(process.env.MONGODB_DB || "monaschool").collection<T>(name);
}
