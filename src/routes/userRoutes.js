import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { canCreateUser } from "../middleware/roleMiddleware.js";
import { createUser, getUsers, updateUserAuthorization } from "../controllers/userController.js";

const router = express.Router();

router.post("/", verifyToken, canCreateUser, createUser); // Création sécurisée
router.get("/", verifyToken, getUsers);

// 🔹 Route pour admin : donner ou retirer l'autorisation à un gestionnaire
router.put("/:id/authorize", verifyToken, updateUserAuthorization);

export default router;
