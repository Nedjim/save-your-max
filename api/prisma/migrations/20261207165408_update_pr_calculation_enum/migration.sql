/*
  Warnings:

  - The values [MAX_WEIGHT,ESTIMATED_1RM,MAX_REPS,MAX_VOLUME,MAX_DURATION,MAX_DISTANCE,BEST_TIME] on the enum `PRCalculation` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "PRCalculation_new" AS ENUM ('CHARGE', 'DURATION', 'DISTANCE');
ALTER TABLE "public"."Exercise" ALTER COLUMN "prCalculations" DROP DEFAULT;
ALTER TABLE "Exercise" ALTER COLUMN "prCalculations" TYPE "PRCalculation_new"[] USING ("prCalculations"::text::"PRCalculation_new"[]);
ALTER TABLE "ExerciseRecord" ALTER COLUMN "type" TYPE "PRCalculation_new" USING ("type"::text::"PRCalculation_new");
ALTER TYPE "PRCalculation" RENAME TO "PRCalculation_old";
ALTER TYPE "PRCalculation_new" RENAME TO "PRCalculation";
DROP TYPE "public"."PRCalculation_old";
ALTER TABLE "Exercise" ALTER COLUMN "prCalculations" SET DEFAULT ARRAY[]::"PRCalculation"[];
COMMIT;
