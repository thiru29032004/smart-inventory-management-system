# Database

_Status: Phase 1 - no entities yet. Filled in as Phase 3/4/5 add tables._

Engine: PostgreSQL 16 (see architecture.md for why not MySQL).

## Planned entities
User, Role, Product, Category, Supplier, Purchase, PurchaseItem, Sale, SaleItem, StockTransaction

## Conventions
- All monetary columns: `NUMERIC(12,2)` (mapped to `BigDecimal`)
- `created_at` / `updated_at` on every table
- Soft status (ACTIVE/INACTIVE) instead of hard deletes on Product, Category, Supplier, User
- Foreign keys enforced at the DB level, not just in application code
- `ddl-auto: update` is used for this project's scope instead of a migration tool — acceptable
  for a portfolio-sized app, called out here rather than hidden
