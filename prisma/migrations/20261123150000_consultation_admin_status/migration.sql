CREATE TYPE "ConsultationStatus" AS ENUM (
  'NEW',
  'CONTACTED',
  'APPOINTMENT_PENDING',
  'APPOINTMENT_SCHEDULED',
  'CLOSED'
);

ALTER TABLE "ConsultationRequest"
  ADD COLUMN "status" "ConsultationStatus" NOT NULL DEFAULT 'NEW',
  ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "ConsultationRequest"
  ALTER COLUMN "updatedAt" DROP DEFAULT;

CREATE INDEX "ConsultationRequest_status_createdAt_idx"
  ON "ConsultationRequest"("status", "createdAt");

CREATE TABLE "ConsultationStatusEvent" (
  "id" UUID NOT NULL,
  "consultationId" UUID NOT NULL,
  "actorId" UUID NOT NULL,
  "from" "ConsultationStatus" NOT NULL,
  "to" "ConsultationStatus" NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ConsultationStatusEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ConsultationStatusEvent_consultationId_createdAt_idx"
  ON "ConsultationStatusEvent"("consultationId", "createdAt");

ALTER TABLE "ConsultationStatusEvent"
  ADD CONSTRAINT "ConsultationStatusEvent_consultationId_fkey"
  FOREIGN KEY ("consultationId") REFERENCES "ConsultationRequest"("id")
  ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "ConsultationStatusEvent"
  ADD CONSTRAINT "ConsultationStatusEvent_actorId_fkey"
  FOREIGN KEY ("actorId") REFERENCES "AdminUser"("id")
  ON DELETE RESTRICT ON UPDATE CASCADE;
