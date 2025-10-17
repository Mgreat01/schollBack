import express from "express";
import { registerSchool, loginUser } from "../controllers/authController.js";

const router = express.Router();

router.post("/register-school", registerSchool);
router.post("/login", loginUser);

export default router;
