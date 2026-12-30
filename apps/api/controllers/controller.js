import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db/queries.js";

const profileGet = async (req, res) => {
  const { id, username, posts, comments } = await db.getUserById({
    id: Number(req.params.id),
  });
  res.json({ id, username, posts, comments });
};

const loginPost =
  // TODO: add validation
  async (req, res) => {
    const { username, password } = req.body || {};
    const user = await db.getUser({ username });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "60m",
    });

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: { username, admin: user.admin },
    });
  };

const signupPost = async (req, res, next) => {
  // Add validation to route.

  // Hash password and assemble fully processed credentials.
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const credentials = { username, hashedPassword };

  // Add new user to database and return that user.
  const user = await db.createUser(credentials);

  return res.json({ user });
};

export default { profileGet, loginPost, signupPost };
