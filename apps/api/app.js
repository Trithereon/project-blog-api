import "dotenv/config";
import express from "express";
import { prisma } from "./lib/prisma.js";
import db from "./db/queries.js";
import router from "./routes/router.js";
import passport from "passport";
import bcrypt from "bcryptjs";

const app = express();
const PORT = process.env.PORT;
const HOST = process.env.HOST;
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/", router);

// Error middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Listening on http://${HOST}:${PORT}`);
});
