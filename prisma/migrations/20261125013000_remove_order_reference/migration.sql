-- Order.id is the canonical identifier used by every relation and operation.
-- Removing this redundant display-only column preserves all order rows.
ALTER TABLE "Order" DROP CONSTRAINT IF EXISTS "Order_reference_key";
ALTER TABLE "Order" DROP COLUMN IF EXISTS "reference";
