import express from "express";
import adminProtect from "../middleware/adminProtect.js"; 
import { getAllUsersForAdmin, deleteUserById } from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/users", adminProtect, getAllUsersForAdmin);
router.delete("/users/:id", adminProtect, deleteUserById);

export default router;