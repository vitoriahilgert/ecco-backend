-- AlterTable
ALTER TABLE "reservations" ALTER COLUMN "commentReviewForProvider" DROP NOT NULL,
ALTER COLUMN "ratingReviewForProvider" DROP NOT NULL,
ALTER COLUMN "commentReviewForClient" DROP NOT NULL,
ALTER COLUMN "ratingReviewForClient" DROP NOT NULL;
