/*
  Warnings:

  - You are about to drop the column `distance` on the `Performance` table. All the data in the column will be lost.
  - You are about to drop the column `duration` on the `Performance` table. All the data in the column will be lost.
  - You are about to drop the column `reps` on the `Performance` table. All the data in the column will be lost.
  - You are about to drop the column `weight` on the `Performance` table. All the data in the column will be lost.
  - You are about to drop the `ExerciseRecord` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ExerciseRecord" DROP CONSTRAINT "ExerciseRecord_exerciseId_fkey";

-- DropForeignKey
ALTER TABLE "ExerciseRecord" DROP CONSTRAINT "ExerciseRecord_performanceId_fkey";

-- AlterTable
ALTER TABLE "Performance" DROP COLUMN "distance",
DROP COLUMN "duration",
DROP COLUMN "reps",
DROP COLUMN "weight";

-- DropTable
DROP TABLE "ExerciseRecord";

-- CreateTable
CREATE TABLE "PerformanceSet" (
    "id" UUID NOT NULL,
    "weight" DECIMAL(7,2),
    "reps" INTEGER,
    "duration" INTEGER,
    "distance" DECIMAL(10,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "performanceId" UUID NOT NULL,

    CONSTRAINT "PerformanceSet_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PerformanceSet_performanceId_idx" ON "PerformanceSet"("performanceId");

-- AddForeignKey
ALTER TABLE "PerformanceSet" ADD CONSTRAINT "PerformanceSet_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;
