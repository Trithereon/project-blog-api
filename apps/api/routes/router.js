import { Router } from "express";
import controller from "../controllers/controller.js";
import { ensureAuth } from "../validators/auth.js";

const router = Router();

// GET
router.get("/profile/:id", ensureAuth, controller.profileGet);

// POST
router.post("/login", controller.loginPost);
router.post("/signup", controller.signupPost);

// PATCH (update part of a resource)
// router.patch("/file/:id/rename", controller.fileRenamePatch);

// PUT
// router.put();

// DELETE
// router.delete("/file/:id/delete", controller.fileDelete);

// Fallback
router.all("{*splat}", (req, res) => {
  console.log("404 triggered by:", req.method, req.originalUrl);
  res.sendStatus(404);
});

export default router;
