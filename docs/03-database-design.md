# ProdHub Database Design

## 1. Entity-Relationship (ER) Diagram

```text
+-------------+       +-------------------+       +---------------+
|    Brand    |       |      Product      |       |   Category    |
+-------------+       +-------------------+       +---------------+
| Id (PK)     |<---1--| BrandId (FK)      |---N-->| Id (PK)       |
| Name        |       | CategoryId (FK)   |       | ParentId (FK) |
+-------------+       | Id (PK)           |       | Name          |
                      | Name              |       +---------------+
                      | Description       |
                      | Price (18,2)      |
                      | Status            |
                      | CreatedAt         |
                      | IsDeleted         |
                      +-------------------+
                                |
                                1
                                |
                                N
                      +-------------------+
                      |      Variant      |
                      +-------------------+
                      | Id (PK)           |
                      | ProductId (FK)    |
                      | Sku (UNIQUE)      |
                      | Option            |
                      +-------------------+
```

## 2. Indexing Strategy

- **`Variant(Sku)` (Unique Index):**
  - Ensures no duplicate SKUs exist across the catalog.
  - Makes exact SKU lookups (`WHERE Sku = '...'`) an instant B-Tree Index Seek instead of a table scan.
- **`Product(CategoryId, Status)` (Composite Index):**
  - Matches our most common dashboard query: filtering products by category and status (e.g. *Electronics + Published*).
  - **Trade-off:** We avoid adding indexes to every column because every extra index slows down `INSERT`/`UPDATE`/`DELETE` operations and consumes extra storage.

## 3. SQL vs NoSQL Decision

- **Choice:** **Azure SQL Database** (Relational SQL) for ProdHub's core catalog.
- **Why SQL?**
  - Strong relationships and JOINs between `Product`, `Brand`, `Category`, and `Variant`.
  - ACID transactions ensure consistency during product updates, variant creation, and approval workflows.
  - At ~1 GB DB size and ~100 req/sec peak, a single Azure SQL Database handles the load cleanly without NoSQL complexity.
- **Flexible Category Attributes (e.g., Screen Size for TVs, Sole Type for Shoes):**
  - Instead of an EAV (Entity-Attribute-Value) table (which requires heavy self-joins) or a separate NoSQL DB, we will store dynamic attributes in a **SQL JSON column** validated against `AttributeDefinition`.

