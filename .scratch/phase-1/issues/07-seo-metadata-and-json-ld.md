# 07 — SEO: generateMetadata + JSON-LD on car detail

**What to build:** Add a `generateMetadata()` export to every page for proper Open Graph tags (title, description, image, url). Add JSON-LD structured data (`Product` schema) to the car detail page so Google can show price, availability, and images directly in search results. This is high ROI for a car listing business.

**Blocked by:** 03 (typed queries needed to fetch car data in generateMetadata).

**Status:** ready-for-agent

- [ ] Add `generateMetadata()` to `src/app/page.tsx` with site-level OG title, description, image (logo)
- [ ] Add `generateMetadata()` to `src/app/cars/page.tsx` with "Browse Cars — Sultan Autohub" title
- [ ] Add `generateMetadata({ params })` to `src/app/cars/[id]/page.tsx` — fetch car, return title as car name, description from car fields, OG image as first car image
- [ ] Add `generateMetadata()` to `src/app/about/page.tsx` and `src/app/contact/page.tsx`
- [ ] Add JSON-LD `<script type="application/ld+json">` block to car detail page with `@type: "Product"`, name, description, image, offers (price, currency KES, availability)
- [ ] Add `<link rel="canonical">` to layout or per-page metadata
- [ ] Verify with Next.js `<head>` inspection that tags render correctly
