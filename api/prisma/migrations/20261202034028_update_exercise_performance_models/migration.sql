/*
  Warnings:

  - You are about to alter the column `weight` on the `Performance` table. The data in that column could be lost. The data in that column will be cast from `Integer` to `Decimal(7,2)`.

*/
-- CreateEnum
CREATE TYPE "PRCalculation" AS ENUM ('MAX_WEIGHT', 'ESTIMATED_1RM', 'MAX_REPS', 'MAX_VOLUME', 'MAX_DURATION', 'MAX_DISTANCE', 'BEST_TIME');

-- AlterTable
ALTER TABLE "Exercise" ADD COLUMN     "prCalculations" "PRCalculation"[] DEFAULT ARRAY[]::"PRCalculation"[];

-- AlterTable
ALTER TABLE "Performance" ADD COLUMN     "distance" DECIMAL(10,2),
ADD COLUMN     "duration" INTEGER,
ALTER COLUMN "weight" SET DATA TYPE DECIMAL(7,2);

-- CreateTable
CREATE TABLE "ExerciseRecord" (
    "id" UUID NOT NULL,
    "type" "PRCalculation" NOT NULL,
    "value" DECIMAL(12,2) NOT NULL,
    "comparisonKey" TEXT NOT NULL DEFAULT 'GLOBAL',
    "comparisonDistance" DECIMAL(10,2),
    "achievedAt" TIMESTAMP(3) NOT NULL,
    "exerciseId" UUID NOT NULL,
    "performanceId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExerciseRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ExerciseRecord_performanceId_idx" ON "ExerciseRecord"("performanceId");

-- CreateIndex
CREATE INDEX "ExerciseRecord_exerciseId_type_idx" ON "ExerciseRecord"("exerciseId", "type");

-- CreateIndex
CREATE UNIQUE INDEX "ExerciseRecord_exerciseId_type_comparisonKey_key" ON "ExerciseRecord"("exerciseId", "type", "comparisonKey");

-- CreateIndex
CREATE INDEX "Performance_exerciseId_date_idx" ON "Performance"("exerciseId", "date");

-- AddForeignKey
ALTER TABLE "ExerciseRecord" ADD CONSTRAINT "ExerciseRecord_exerciseId_fkey" FOREIGN KEY ("exerciseId") REFERENCES "Exercise"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseRecord" ADD CONSTRAINT "ExerciseRecord_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;
