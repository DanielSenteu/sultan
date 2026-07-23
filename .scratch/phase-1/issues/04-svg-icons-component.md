# 04 — SVG icons component library

**What to build:** Create `src/components/ui/Icons.tsx` with named React components for every icon used across the site. Replace all inline SVG copy-paste across 6+ files with imports from this file. Icons used: Car/truck icon, Dollar/finance icon, Shield/verify icon, Location pin, Phone, WhatsApp logo, Arrow right, Arrow left, Chevron down, Check.

**Blocked by:** 02 (constants must be centralised first so icon components don't reference hardcoded values).

**Status:** ready-for-agent

- [ ] Create `src/components/ui/Icons.tsx` with typed props (`className?: string`)
- [ ] Export: `CarIcon`, `FinanceIcon`, `ShieldIcon`, `LocationIcon`, `PhoneIcon`, `WhatsAppIcon`, `ArrowRightIcon`, `ArrowLeftIcon`, `ChevronDownIcon`, `CheckIcon`
- [ ] Replace inline SVGs in `src/app/page.tsx`
- [ ] Replace inline SVGs in `src/app/about/page.tsx`
- [ ] Replace inline SVGs in `src/app/cars/page.tsx`
- [ ] Replace inline SVGs in `src/app/cars/[id]/page.tsx`
- [ ] Replace inline SVGs in `src/components/Navbar.tsx`
- [ ] Replace inline SVGs in `src/components/Footer.tsx`
- [ ] Replace inline SVGs in `src/app/contact/page.tsx`
