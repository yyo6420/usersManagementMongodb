import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = "users";
const COLLECTION_NAME = "details";

let mongoClient = null;
let mongoConnection = null;

export async function makeMongoDataBase() {
  try {
    if (!MONGO_URL) {
      throw new Error("MONGO_URL is not defined");
    }

    if (!mongoClient) {
      mongoClient = new MongoClient(MONGO_URL);
      await mongoClient.connect();
    }

    if (!mongoConnection) {
      mongoConnection = mongoClient.db(DB_NAME);
    }

    const usersCollection = mongoConnection.collection(COLLECTION_NAME);

    await usersCollection.createIndex({ username: 1 }, { unique: true });

    console.log("Database initialized successfully :)");
  } catch (error) {
    console.error("Error in initializing database:", error);
    throw error;
  }
}

export async function makeMongoConnection() {
  if (!MONGO_URL) {
    throw new Error("MONGO_URL is not defined");
  }

  if (!mongoClient) {
    mongoClient = new MongoClient(MONGO_URL);
    await mongoClient.connect();
  }

  if (!mongoConnection) {
    mongoConnection = mongoClient.db(DB_NAME);
  }

  return mongoConnection;
}
