/*
  Warnings:

  - You are about to drop the column `companyName` on the `company` table. All the data in the column will be lost.
  - Added the required column `name` to the `Company` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `company` DROP FOREIGN KEY `Company_userId_fkey`;

-- DropIndex
DROP INDEX `Company_nif_key` ON `company`;

-- AlterTable
ALTER TABLE `company` DROP COLUMN `companyName`,
    ADD COLUMN `name` VARCHAR(191) NOT NULL,
    MODIFY `nif` VARCHAR(191) NULL,
    MODIFY `phone` VARCHAR(191) NULL,
    MODIFY `email` VARCHAR(191) NULL,
    MODIFY `province` VARCHAR(191) NULL,
    MODIFY `municipality` VARCHAR(191) NULL,
    MODIFY `address` VARCHAR(191) NULL,
    MODIFY `description` TEXT NULL;

-- AddForeignKey
ALTER TABLE `Company` ADD CONSTRAINT `Company_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
