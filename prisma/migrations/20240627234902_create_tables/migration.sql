-- CreateEnum
CREATE TYPE "UserDocumentType" AS ENUM ('RG', 'CNH', 'Passport');

-- CreateEnum
CREATE TYPE "ReservationRejectionReason" AS ENUM ('DISTANCE_TOO_LARGE', 'NEGATIVE_HISTORY', 'UNAVAILABLE_TIME');

-- CreateEnum
CREATE TYPE "ReservationStatus" AS ENUM ('REQUESTED', 'CANCELLED', 'REJECTED', 'ACCEPTED', 'COMPLETED');

-- CreateEnum
CREATE TYPE "ServiceDayPeriod" AS ENUM ('FULL_DAY', 'MORNING', 'AFTERNOON');

-- CreateEnum
CREATE TYPE "SubCategoryName" AS ENUM ('PAINTING', 'ELECTRICAL', 'HYDRAULIC', 'MINOR_REPAIRS', 'INSTALLATIONS', 'HOUSE_CLEANING', 'WINDOW_CLEANING', 'POOL_CLEANING', 'GARDEN_CLEANING');

-- CreateEnum
CREATE TYPE "CategoryName" AS ENUM ('MAINTENANCE', 'CLEANING');

-- CreateTable
CREATE TABLE "users" (
    "email" VARCHAR(255) NOT NULL,
    "profilePicture" TEXT,
    "phoneNumber" TEXT NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "fullName" VARCHAR(255) NOT NULL,
    "documentFront" TEXT,
    "documentBack" TEXT,
    "documentType" "UserDocumentType",
    "verified" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "users_pkey" PRIMARY KEY ("email")
);

-- CreateTable
CREATE TABLE "messages" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "message" VARCHAR(255) NOT NULL,
    "userEmail" TEXT NOT NULL,
    "reservationID" TEXT NOT NULL,

    CONSTRAINT "messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reservations" (
    "id" TEXT NOT NULL,
    "rejectionReason" "ReservationRejectionReason",
    "startingTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "addressNumber" INTEGER NOT NULL,
    "adressStreet" VARCHAR(255) NOT NULL,
    "adressNeighborhood" VARCHAR(255) NOT NULL,
    "adressCity" VARCHAR(255) NOT NULL,
    "adressState" VARCHAR(255) NOT NULL,
    "adressCEP" INTEGER NOT NULL,
    "comment" VARCHAR(255),
    "solicitationDate" TIMESTAMP(3) NOT NULL,
    "commentReviewForProvider" VARCHAR(255) NOT NULL,
    "ratingReviewForProvider" INTEGER NOT NULL,
    "commentReviewForClient" VARCHAR(255) NOT NULL,
    "ratingReviewForClient" INTEGER NOT NULL,
    "status" "ReservationStatus" NOT NULL DEFAULT 'REQUESTED',
    "userEmail" TEXT NOT NULL,
    "serviceId" TEXT NOT NULL,

    CONSTRAINT "reservations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "services" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "maxPrice" DECIMAL,
    "minPriced" DECIMAL,
    "fixedPrice" DECIMAL,
    "subCategoryId" TEXT NOT NULL,
    "userEmail" TEXT NOT NULL,

    CONSTRAINT "services_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_days" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "period" "ServiceDayPeriod" NOT NULL DEFAULT 'FULL_DAY',
    "serviceId" TEXT,

    CONSTRAINT "service_days_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sub_categories" (
    "id" TEXT NOT NULL,
    "name" "SubCategoryName" NOT NULL,
    "categoryId" TEXT NOT NULL,

    CONSTRAINT "sub_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" TEXT NOT NULL,
    "name" "CategoryName" NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_phoneNumber_key" ON "users"("phoneNumber");

-- CreateIndex
CREATE UNIQUE INDEX "messages_id_key" ON "messages"("id");

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_userEmail_fkey" FOREIGN KEY ("userEmail") REFERENCES "users"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_reservationID_fkey" FOREIGN KEY ("reservationID") REFERENCES "reservations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_userEmail_fkey" FOREIGN KEY ("userEmail") REFERENCES "users"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "services" ADD CONSTRAINT "services_subCategoryId_fkey" FOREIGN KEY ("subCategoryId") REFERENCES "sub_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "services" ADD CONSTRAINT "services_userEmail_fkey" FOREIGN KEY ("userEmail") REFERENCES "users"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_days" ADD CONSTRAINT "service_days_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sub_categories" ADD CONSTRAINT "sub_categories_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
