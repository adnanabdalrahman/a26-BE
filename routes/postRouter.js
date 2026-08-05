import { Router } from "express";
import upload from "../middleware/upload.js";

import {
  getPost,
  getPosts,
  createPost,
  updatePost,
  deletePost,
} from "../controllers/postController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const postRoutes = Router();

postRoutes.get("/", getPosts);
postRoutes.get("/:id", getPost);
postRoutes.post("/", auth, admin, upload.single("image"), createPost);
postRoutes.put("/:id", auth, admin, upload.single("image"), updatePost);
postRoutes.delete("/:id", auth, admin, deletePost);

export default postRoutes;
