# Database indexes & safe migrations

The site stores contact messages in one MongoDB collection, `messages`, defined in
`src/models/Message.ts`.

## Indexes

| Index | Used by |
| --- | --- |
| `{ createdAt: -1 }` | Dashboard "All" view, newest first |
| `{ status: 1, createdAt: -1 }` | New / Read / Archived filter tabs and status counts |
| `{ email: 1, createdAt: -1 }` | Finding every message from one sender |
| `_id` (automatic) | Mark read / archive / delete by id |

**Development:** Mongoose builds indexes automatically on connect (`autoIndex: true`).

**Production:** `autoIndex` is **off** (see `src/lib/db.ts`). Index builds on a large
collection use CPU and I/O, and an automatic build on every cold start can slow the
live site. Indexes are managed deliberately instead:

```bash
npm run db:indexes                        # 1. dry run: shows what would change
npm run db:indexes:apply                  # 2. creates missing indexes, never drops
npm run db:indexes:apply -- --allow-drop  # only when you mean to remove an old index
```

### Adding or changing an index

1. Add the index in `Message.ts` and run the dry run against **staging** first.
2. Apply on staging; check the dashboard still loads quickly.
3. Apply on production during low traffic. MongoDB 4.2+ builds indexes without
   locking the collection for the whole build, but it still adds load.
4. To *replace* an index: create the new one, deploy code that uses it, and only
   then drop the old one with `--allow-drop`. Never drop first.

### Optional: auto-delete old archived messages

A TTL index can purge archived mail automatically. It's **not** enabled by default
because it deletes data. If you want it, add a field such as `archivedAt` (set it when
status becomes `archived`) and:

```ts
messageSchema.index({ archivedAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 180 }); // 180 days
```

## Schema changes (migrations)

Every document has `schemaVersion` (currently `1`). Follow these rules:

1. **Back up first:** `mongodump --uri="$MONGODB_URI" --out=backup-$(date +%F)`.
2. **Additive first.** Add new fields as optional with defaults. Old documents keep
   working, and the code reads both shapes.
3. **Backfill in batches** with a script, targeting old documents only, so it is safe to re-run:
   ```ts
   await Message.updateMany(
     { schemaVersion: { $lt: 2 } },
     { $set: { newField: "default", schemaVersion: 2 } },
   );
   ```
   For large collections, loop over `_id` ranges in batches of ~1,000.
4. **Never rename or delete a field in one step.** Add the new field → backfill →
   switch code to it → deploy → remove the old field in a later release.
5. **Rollback plan:** because changes are additive, rolling back the code is enough.
   Restore with `mongorestore` only as a last resort.
6. Run every migration on staging (or a restored copy of production) before production.
