import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// ➕ Créer un utilisateur (admin ou gestionnaire autorisé)
export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const schoolId = req.user.schoolId;

    // Vérifier si email existe déjà
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ message: "Cet utilisateur existe déjà" });

    const hashed = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        role: role || "teacher", // par défaut
        schoolId,
      },
    });

    res.status(201).json({ message: "Utilisateur créé avec succès", user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création du user" });
  }
};

// 🔹 Récupérer tous les utilisateurs d’une école
export const getUsers = async (req, res) => {
  try {
    const schoolId = req.user.schoolId;
    const users = await prisma.user.findMany({
      where: { schoolId },
      select: { id: true, name: true, email: true, role: true, canManageUsers: true, createdAt: true },
      orderBy: { id: "asc" },
    });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des utilisateurs" });
  }
};

// 🔹 Modifier l'autorisation d'un gestionnaire (admin seulement)
export const updateUserAuthorization = async (req, res) => {
  try {
    const { id } = req.params;
    const { canManageUsers } = req.body;

    // Seul l'admin peut modifier cette autorisation
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Seul l'admin peut modifier cette autorisation" });
    }

    const updated = await prisma.user.update({
      where: { id: Number(id) },
      data: { canManageUsers: canManageUsers },
    });

    res.json({ message: `Autorisation mise à jour pour ${updated.name}`, user: updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour de l'autorisation" });
  }
};
