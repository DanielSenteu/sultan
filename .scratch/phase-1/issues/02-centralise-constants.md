# 02 — Centralise shared constants

**What to build:** Create a single `src/lib/constants.ts` file that holds the WhatsApp number, phone number, and business address. Replace every hardcoded instance across the codebase with an import from this file. Currently the WhatsApp number `254702235519` appears in 8+ files — changing it requires hunting across the whole codebase.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] Create `src/lib/constants.ts` with `WA_NUMBER`, `PHONE_DISPLAY`, `PHONE_TEL`, `BUSINESS_ADDRESS`, `BUSINESS_NAME`
- [ ] Replace all hardcoded instances in `src/app/page.tsx`
- [ ] Replace all hardcoded instances in `src/app/about/page.tsx`
- [ ] Replace all hardcoded instances in `src/app/cars/page.tsx`
- [ ] Replace all hardcoded instances in `src/app/cars/[id]/page.tsx`
- [ ] Replace all hardcoded instances in `src/app/contact/page.tsx`
- [ ] Replace all hardcoded instances in `src/app/contact/ContactForm.tsx`
- [ ] Replace all hardcoded instances in `src/components/Navbar.tsx`
- [ ] Replace all hardcoded instances in `src/components/Footer.tsx`
