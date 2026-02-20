import { Router } from "express";
import {
  getAllUsers,
  deleteUser,
  updateUserRole
} from "../controllers/admin.controllers";

const router = Router();

router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.put("/users/:id", updateUserRole);

export default router;
