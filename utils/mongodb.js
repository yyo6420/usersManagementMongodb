import { MongoClient } from "mongodb";

const MONGO_URL =
  process.env.MONGO_URL ||
  "mongodb://admin:password123@localhost:27018/ecommerce?authSource=admin";
const DB_NAME = "users";
const COLLECTION_NAME = "details";

let mongoClient = null;
let mongoConnection = null
