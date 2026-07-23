# 03 — Remove all `supabaseAdmin as any` casts

**What to build:** Replace every `const db = supabaseAdmin as any` pattern with direct typed usage of `supabaseAdmin`. The client is already typed as `SupabaseClient<Database>` — the casts were added to silence TypeScript but they disable all type protection on database queries. Cast only query results where needed (`data as Car[]`), never the client itself.

**Blocked by:** 01 (Car type must include `updated_at` before queries are re-typed).

**Status:** ready-for-agent

- [ ] Remove `const db = supabaseAdmin as any` from `src/app/page.tsx`, replace `db.from(...)` with `supabaseAdmin.from(...)`
- [ ] Remove `const db = supabaseAdmin as any` from `src/app/cars/page.tsx`
- [ ] Remove `const db = supabaseAdmin as any` from `src/app/cars/[id]/page.tsx`
- [ ] Ensure all query results are typed as `Car` or `Car[]` via type assertion on the result, not the client
- [ ] Run `npx tsc --noEmit` and fix any remaining type errors
