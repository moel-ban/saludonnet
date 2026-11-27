-- Preserve first name and surname independently for new orders.
-- Nullable columns keep existing orders unchanged; legacy combined names are
-- not split heuristically because doing so could invent customer information.
ALTER TABLE "Order"
  ADD COLUMN "customerFirstName" TEXT,
  ADD COLUMN "customerLastName" TEXT;
