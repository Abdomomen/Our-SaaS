import express from "express";
import cors from "cors";
import CookieParser from "cookie-parser";
import { globalError } from "./middlewares/errors.js";
import dotenv from "dotenv";
import connectDB from "./db/connectDB.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(CookieParser());
app.use(express.json());
connectDB()
// ── Routes go here ────────────────────────────────────────────────────────────

// ── Global error handler (must be last) ──────────────────────────────────────
app.use(globalError);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});