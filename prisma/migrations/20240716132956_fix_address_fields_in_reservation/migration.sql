/*
  Warnings:

  - You are about to drop the column `adressCEP` on the `reservations` table. All the data in the column will be lost.
  - You are about to drop the column `adressCity` on the `reservations` table. All the data in the column will be lost.
  - You are about to drop the column `adressNeighborhood` on the `reservations` table. All the data in the column will be lost.
  - You are about to drop the column `adressState` on the `reservations` table. All the data in the column will be lost.
  - You are about to drop the column `adressStreet` on the `reservations` table. All the data in the column will be lost.
  - Added the required column `addressCEP` to the `reservations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `addressCity` to the `reservations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `addressNeighborhood` to the `reservations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `addressState` to the `reservations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `addressStreet` to the `reservations` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "reservations" DROP COLUMN "adressCEP",
DROP COLUMN "adressCity",
DROP COLUMN "adressNeighborhood",
DROP COLUMN "adressState",
DROP COLUMN "adressStreet",
ADD COLUMN     "addressCEP" INTEGER NOT NULL,
ADD COLUMN     "addressCity" VARCHAR(255) NOT NULL,
ADD COLUMN     "addressNeighborhood" VARCHAR(255) NOT NULL,
ADD COLUMN     "addressState" VARCHAR(255) NOT NULL,
ADD COLUMN     "addressStreet" VARCHAR(255) NOT NULL;
