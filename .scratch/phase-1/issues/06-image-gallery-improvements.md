# 06 — ImageGallery: keyboard navigation, fullscreen, zoom

**What to build:** Enhance `src/app/cars/[id]/ImageGallery.tsx` with three improvements: (1) keyboard arrow key navigation between images, (2) a fullscreen button using the native browser Fullscreen API, (3) zoom on hover via CSS transform scale. All three are client-side only — no schema or API changes needed.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] Add `useEffect` with `keydown` listener: left arrow → prev, right arrow → next, Escape → exit fullscreen
- [ ] Add fullscreen button (expand icon) in top-left of main image; clicking calls `element.requestFullscreen()` on the gallery container
- [ ] Add exit fullscreen button (or rely on browser Escape) — listen to `fullscreenchange` event to sync state
- [ ] Add `group-hover:scale-110 transition-transform duration-300` to main image for zoom effect
- [ ] Ensure keyboard listener is cleaned up on unmount (`return () => window.removeEventListener(...)`)
- [ ] Test: arrow keys cycle through images, fullscreen button works, zoom visible on hover
