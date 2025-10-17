-- DropIndex
DROP INDEX `Class_schoolId_fkey` ON `class`;

-- DropIndex
DROP INDEX `Student_classId_fkey` ON `student`;

-- DropIndex
DROP INDEX `Student_schoolId_fkey` ON `student`;

-- DropIndex
DROP INDEX `User_schoolId_fkey` ON `user`;

-- AlterTable
ALTER TABLE `user` ADD COLUMN `canManageUsers` BOOLEAN NOT NULL DEFAULT false;

-- AddForeignKey
ALTER TABLE `User` ADD CONSTRAINT `User_schoolId_fkey` FOREIGN KEY (`schoolId`) REFERENCES `School`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Class` ADD CONSTRAINT `Class_schoolId_fkey` FOREIGN KEY (`schoolId`) REFERENCES `School`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Student` ADD CONSTRAINT `Student_schoolId_fkey` FOREIGN KEY (`schoolId`) REFERENCES `School`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Student` ADD CONSTRAINT `Student_classId_fkey` FOREIGN KEY (`classId`) REFERENCES `Class`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
