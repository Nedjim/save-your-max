-- CreateEnum
CREATE TYPE "Metric" AS ENUM (
  'WEIGHT',
  'DURATION',
  'DISTANCE',
  'REPS'
);

-- Add new column
ALTER TABLE "Exercise"
ADD COLUMN "metrics" "Metric"[]
DEFAULT ARRAY[]::"Metric"[];

-- Migrate existing data
UPDATE "Exercise"
SET "metrics" = "prCalculations"::text[]::"Metric"[]
WHERE "prCalculations" IS NOT NULL;

-- Drop old column
ALTER TABLE "Exercise"
DROP COLUMN "prCalculations";

-- Drop old enum
DROP TYPE "PRCalculation";