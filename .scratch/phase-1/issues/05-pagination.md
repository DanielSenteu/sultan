# 05 — Pagination on /cars (12 per page)

**What to build:** Add page-based pagination to the `/cars` listing. Currently all published cars are fetched in one query with no limit — this will break under real inventory load. Show 12 cars per page. Page number lives in the URL (`?page=2`) so links are shareable. Replace the two separate DB queries (cars + filter options) with a single query that uses Supabase's `{ count: "exact" }` option to get total count and results together.

**Blocked by:** 03 (typed Supabase queries must be in place first).

**Status:** ready-for-agent

- [ ] Add `page` to the `searchParams` type in `src/app/cars/page.tsx`
- [ ] Replace the two separate queries with one query using `.range(offset, offset + 11)` and `{ count: "exact" }`
- [ ] Calculate `totalPages = Math.ceil(count / 12)` and pass to UI
- [ ] Add a `Pagination` UI component at `src/components/ui/Pagination.tsx` with prev/next and page number buttons
- [ ] Render `Pagination` below the cars grid, hidden if only one page
- [ ] Preserve existing filter and sort params when navigating between pages
- [ ] Show "Showing X–Y of Z cars" label above the grid
