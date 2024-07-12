/*
  Warnings:

  - The primary key for the `service_days` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "service_days" DROP CONSTRAINT "service_days_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "service_days_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "service_days_id_seq";
