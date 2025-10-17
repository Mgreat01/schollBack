import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// ➕ Créer une classe
export const createClass = async (req, res) => {
  try {
    const { name, level } = req.body;
    const schoolId = req.user.schoolId;

    const newClass = await prisma.class.create({
      data: {
        name,
        level,
        schoolId,
      },
    });

    res.status(201).json(newClass);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création de la classe" });
  }
};

// 📋 Lister les classes de l'école
export const getClasses = async (req, res) => {
  try {
    const schoolId = req.user.schoolId;

    const classes = await prisma.class.findMany({
      where: { schoolId },
      orderBy: { id: "asc" },
    });

    res.json(classes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des classes" });
  }
};

// ✏️ Modifier une classe
export const updateClass = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, level } = req.body;
    const schoolId = req.user.schoolId;

    const updatedClass = await prisma.class.updateMany({
      where: { id: Number(id), schoolId },
      data: { name, level },
    });

    if (updatedClass.count === 0)
      return res.status(404).json({ message: "Classe introuvable" });

    res.json({ message: "Classe mise à jour avec succès" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour" });
  }
};

// 🗑️ Supprimer une classe
export const deleteClass = async (req, res) => {
  try {
    const { id } = req.params;
    const schoolId = req.user.schoolId;

    const deleted = await prisma.class.deleteMany({
      where: { id: Number(id), schoolId },
    });

    if (deleted.count === 0)
      return res.status(404).json({ message: "Classe introuvable" });

    res.json({ message: "Classe supprimée avec succès" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression" });
  }
};
