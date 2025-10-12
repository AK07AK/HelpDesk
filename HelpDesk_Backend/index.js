import express from "express";
import { connectToDB } from "./db/db.js";
import dotenv from "dotenv";
const app = express();

app.use(express.json());
dotenv.config();

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
  connectToDB();
});

export default app;

