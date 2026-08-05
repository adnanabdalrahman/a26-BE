import {
  createUser,
  deleteUser,
  getUser,
  getUsers,
  updateUser,
} from "../controllers/userControllers.js";
import { Router } from "express";
import {
  createUserSchema,
  deleteUserSchema,
  getUserSchema,
  updateUserSchema,
} from "../validators/userSchema.js";
import validate from "../middleware/validate.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = Router();

router.get("/", getUsers);
router.get("/:id", validate(getUserSchema), getUser);
router.post("/", validate(createUserSchema), auth, admin, createUser);
router.put("/:id", validate(updateUserSchema), auth, admin, updateUser);
router.delete("/:id", validate(deleteUserSchema), auth, admin, deleteUser);

export default router;
