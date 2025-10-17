import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// ➕ Ajouter un élève
export const createStudent = async (req, res) => {
  try {
    const { name, gender, birthDate, classId } = req.body;
    const schoolId = req.user.schoolId;

    const newStudent = await prisma.student.create({
      data: {
        name,
        gender,
        birthDate: new Date(birthDate),
        classId: Number(classId),
        schoolId,
      },
    });

    res.status(201).json(newStudent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de l'ajout de l'élève" });
  }
};

// 📋 Liste des élèves d’une école
export const getStudents = async (req, res) => {
  try {
    const schoolId = req.user.schoolId;

    const students = await prisma.student.findMany({
      where: { schoolId },
      include: { class: true },
      orderBy: { id: "asc" },
    });

    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des élèves" });
  }
};

// ✏️ Modifier un élève
export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, gender, birthDate, classId } = req.body;
    const schoolId = req.user.schoolId;

    const updated = await prisma.student.updateMany({
      where: { id: Number(id), schoolId },
      data: {
        name,
        gender,
        birthDate: new Date(birthDate),
        classId: Number(classId),
      },
    });

    if (updated.count === 0)
      return res.status(404).json({ message: "Élève introuvable" });

    res.json({ message: "Élève mis à jour avec succès" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour" });
  }
};

// 🗑️ Supprimer un élève
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const schoolId = req.user.schoolId;

    const deleted = await prisma.student.deleteMany({
      where: { id: Number(id), schoolId },
    });

    if (deleted.count === 0)
      return res.status(404).json({ message: "Élève introuvable" });

    res.json({ message: "Élève supprimé avec succès" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression" });
  }
};
