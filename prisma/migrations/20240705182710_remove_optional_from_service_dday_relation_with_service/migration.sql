/*
  Warnings:

  - Made the column `serviceId` on table `service_days` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "service_days" DROP CONSTRAINT "service_days_serviceId_fkey";

-- AlterTable
ALTER TABLE "service_days" ALTER COLUMN "serviceId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "service_days" ADD CONSTRAINT "service_days_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
