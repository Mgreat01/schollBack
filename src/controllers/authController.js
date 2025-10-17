import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const registerSchool = async (req, res) => {
  try {
    const { schoolName, schoolEmail, adminName, adminEmail, password } = req.body;

    // Vérifier si école existe déjà
    const existingSchool = await prisma.school.findUnique({
      where: { email: schoolEmail },
    });
    if (existingSchool) {
      return res.status(400).json({ message: "Cette école existe déjà." });
    }

    // Créer école
    const school = await prisma.school.create({
      data: {
        name: schoolName,
        email: schoolEmail,
      },
    });

    // Hachage mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer admin école
    const user = await prisma.user.create({
      data: {
        name: adminName,
        email: adminEmail,
        password: hashedPassword,
        role: "admin",
        schoolId: school.id,
      },
    });

    res.status(201).json({ message: "École enregistrée avec succès", school, user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Mot de passe incorrect" });

    const token = jwt.sign(
      { userId: user.id, role: user.role, schoolId: user.schoolId },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ message: "Connexion réussie", token, user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
