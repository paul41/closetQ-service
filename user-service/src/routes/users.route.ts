import { Router } from "express";
import {
  getUsers,
  // getUserById,
  // createUser,
  // updateUser,
//   deleteUser,
} from "../controllers/users.controller";

const router = Router();

router.get("/", getUsers);
// router.get("/:id", getUserById);
// router.post("/add", createUser);
// router.put("/:id", updateUser);
// router.delete("/:id", deleteUser);
console.log("User routes loaded");

export default router;