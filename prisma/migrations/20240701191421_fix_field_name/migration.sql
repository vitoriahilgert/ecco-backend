/*
  Warnings:

  - You are about to drop the column `minPriced` on the `services` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "services" DROP COLUMN "minPriced",
ADD COLUMN     "minPrice" DECIMAL;
