import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/", verifyToken, createStudent);
router.get("/", verifyToken, getStudents);
router.put("/:id", verifyToken, updateStudent);
router.delete("/:id", verifyToken, deleteStudent);

export default router;
