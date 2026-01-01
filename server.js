import express from "express";
import morgan from "morgan";
import users from "./routes/usersRoutes.js";
import { makeMognoDataBase, makeMognoConnection } from "./utils/mongodb.js";

const app = express();
const PORT = process.env.PORT || 8004;

app.use(express.json());

app.use(async (request, response, next) => {
  request.mongoConnection = await makeMognoConnection();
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
  await makeMognoDataBase();
  console.log(`Server is running on port ${PORT}...`);
});
