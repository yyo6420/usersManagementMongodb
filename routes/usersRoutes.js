import express from "express";
import { createUser } from "../controllers/usersFunctions.js";

const usersRouter = express.Router();

usersRouter.route("/auth/register").post(createUser);

export default usersRouter;
