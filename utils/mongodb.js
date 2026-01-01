import { MongoClient } from "mongodb";

const MONGO_URL =
  process.env.MONGO_URL ||
  "mongodb://admin:password123@localhost:27018/users?authSource=admin";
const DB_NAME = "users";
const COLLECTION_NAME = "details";

let mongoClient = null;
let mongoConnection = null;

export async function makeMognoDataBase() {
  try {
    mongoClient = new MongoClient(MONGO_URL);
    await mongoClient.connect();
    mongoConnection = mongoClient.db(DB_NAME);

    const usersCollection = mongoConnection.collection(COLLECTION_NAME);

    await usersCollection.createIndex({ username: 1 }, { unique: true });

    console.log("Database initialized successfully :)");
  } catch (error) {
    console.error("Error in initializing database:", error);
    throw error;
  }
}

export async function makeMognoConnection() {
  if (!mongoConnection) {
    if (!mongoClient) {
      mongoClient = new MongoClient(MONGO_URL);
      await mongoClient.connect();
    }
    mongoConnection = mongoClient.db(DB_NAME);
  }
  return mongoConnection;
}
