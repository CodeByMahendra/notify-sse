import { MongoClient, Db } from "mongodb";

let client: MongoClient;
let db: Db;

if (!process.env.MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

const uri = process.env.MONGODB_URI;

console.log("Uri==",uri)

export async function connectToDatabase() {
  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
    db = client.db("myNextDB"); // Change 
    console.log("✅ Connected to MongoDB");
  }
  return { client, db };
}
