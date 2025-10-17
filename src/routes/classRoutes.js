import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
  createClass,
  getClasses,
  updateClass,
  deleteClass
} from "../controllers/classController.js";

const router = express.Router();

router.post("/", verifyToken, createClass);
router.get("/", verifyToken, getClasses);
router.put("/:id", verifyToken, updateClass);
router.delete("/:id", verifyToken, deleteClass);

export default router;
