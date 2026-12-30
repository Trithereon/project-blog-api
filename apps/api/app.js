import "dotenv/config";
import express from "express";
import router from "./routes/router.js";
import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import bcrypt from "bcryptjs";
import db from "./db/queries.js";

// Environment Variables
const { PORT, HOST, JWT_SECRET } = process.env;
for (const [key, value] of Object.entries({ PORT, HOST, JWT_SECRET })) {
  if (!value) {
    throw new Error(`${key} is not set. Fix your .env file.`);
  }
}

// Authentication by JWT
passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: JWT_SECRET,
      algorithms: ["HS256"],
    },
    async (payload, done) => {
      try {
        const user = await db.getUserById({ id: payload.sub });
        return done(null, user || false);
      } catch (err) {
        return done(err, false);
      }
    },
  ),
);

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(passport.initialize());
app.use("/", router);

// Error middleware
app.use((err, req, res) => {
  console.error(err);
  res
    .status(err.statusCode || 500)
    .json({ success: false, message: err.message });
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Listening on http://${HOST}:${PORT}`);
});
