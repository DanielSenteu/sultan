# 01 — Remove sync-images route & update Car type for updated_at

**What to build:** Delete the `/api/sync-images` endpoint entirely — it is unauthenticated, brittle (folder-name matching), and will be replaced by direct image upload in the admin panel. Also update the `Car` TypeScript interface to include the `updated_at` column that was added to the database schema.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] Delete `src/app/api/sync-images/route.ts` and its containing directory
- [ ] Add `updated_at: string` field to the `Car` interface in `src/lib/supabase/types.ts`
- [ ] Add `updated_at` to the `Database.public.Tables.cars.Row` type to match
- [ ] Confirm no other file imports from the deleted route
