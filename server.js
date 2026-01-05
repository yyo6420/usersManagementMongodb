import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import users from "./routes/usersRoutes.js";
import { makeMongoDataBase, makeMongoConnection } from "./utils/mongodb.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.use(async (request, response, next) => {
  request.mongoConnection = await makeMongoConnection();
  next();
});

app.use(morgan("tiny"));

app.get("/", async (req, res) => {
  res.json({
    message: "Welcome to MongoDB Users Management List API",
    version: "1.0.0",
  });
});

app.use("/api", users);

app.listen(PORT, async () => {
  await makeMongoDataBase();
  console.log(`Server is running on port ${PORT}...`);
});
