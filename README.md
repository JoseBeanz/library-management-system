# Library Management System

## Schema Decisions

### Why `Book` references `Genre` via `genreId` instead of embedding it

**1. Single source of truth for genres.**
A genre is a first-class entity shared by many books. If genres were embedded inside each
`Book` document (the document-database approach), renaming "Sci-Fi" to "Science Fiction"
would require updating every book that carries a copy of that string. With a foreign key,
there is exactly one `Genre` row and every `Book` points at it — one update propagates
everywhere.

**2. Referential integrity is enforced by the database.**
The `@relation(fields: [genreId], references: [id])` constraint means PostgreSQL itself
rejects a `Book` whose `genreId` doesn't exist. An embedded genre is just a string with no
guarantee it matches anything.

**3. Efficient querying and listing.**
`prisma.genre.findMany({ include: { books: true } })` walks the relation in one query.
Filtering books by genre is a cheap indexed lookup on `genreId`, not a scan-and-match
against embedded text.

**4. Schema evolution.**
Adding a field to `Genre` (e.g. `description`, `parentGenreId`) means changing one model.
With embedding you'd either duplicate that field across every book or run a data migration
over the whole collection.

### How this differs from a document database

In a document store (e.g. MongoDB), the idiomatic choice is often to embed a genre object
directly inside each book document, because reads are document-local and there are no joins.
Prisma + PostgreSQL pushes you toward *normalization*: you declare the relation once and let
the database enforce it. The trade-off is that you must think in terms of relations and
migrations up front, but you gain type-safe joins, referential integrity, and no risk of
your embedded copies drifting out of sync.
