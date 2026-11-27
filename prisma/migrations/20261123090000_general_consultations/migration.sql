CREATE TYPE "ConsultationNotificationType" AS ENUM ('OWNER_CONTACT', 'CONTACT_RECEIPT');

CREATE TABLE "ConsultationRequest" (
    "id" UUID NOT NULL,
    "reference" TEXT NOT NULL,
    "idempotencyKey" UUID NOT NULL,
    "requestHash" TEXT NOT NULL,
    "sessionTokenHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "privacyVersion" TEXT NOT NULL,
    "consentedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ConsultationRequest_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "ConsultationRequest_reference_key" ON "ConsultationRequest"("reference");
CREATE UNIQUE INDEX "ConsultationRequest_idempotencyKey_key" ON "ConsultationRequest"("idempotencyKey");
CREATE INDEX "ConsultationRequest_createdAt_id_idx" ON "ConsultationRequest"("createdAt", "id");

CREATE TABLE "ConsultationEmailOutbox" (
    "id" UUID NOT NULL,
    "consultationId" UUID NOT NULL,
    "notificationType" "ConsultationNotificationType" NOT NULL,
    "deliveryStatus" "DeliveryStatus" NOT NULL DEFAULT 'PENDING',
    "retryCount" INTEGER NOT NULL DEFAULT 0,
    "lastErrorCategory" TEXT,
    "nextAttemptAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lockedAt" TIMESTAMP(3),
    "sentAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "ConsultationEmailOutbox_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "ConsultationEmailOutbox_consultationId_notificationType_key" ON "ConsultationEmailOutbox"("consultationId", "notificationType");
CREATE INDEX "ConsultationEmailOutbox_deliveryStatus_nextAttemptAt_idx" ON "ConsultationEmailOutbox"("deliveryStatus", "nextAttemptAt");
ALTER TABLE "ConsultationEmailOutbox" ADD CONSTRAINT "ConsultationEmailOutbox_consultationId_fkey" FOREIGN KEY ("consultationId") REFERENCES "ConsultationRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
