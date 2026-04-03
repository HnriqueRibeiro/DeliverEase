/*
  Warnings:

  - You are about to drop the column `updated_at ` on the `deliveries` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at ` on the `delivery_logs` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "deliveries" DROP COLUMN "updated_at ",
ADD COLUMN     "updated_at" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "delivery_logs" DROP COLUMN "updated_at ",
ADD COLUMN     "updated_at" TIMESTAMP(3);
