# Gold Store — FT08.2 Micro-interactions + Home scroll motion

Status: implemented and verified on a reconstructed frontend; pending acceptance on the user's actual Windows project.
Baseline: FT08.1 motion foundation + FT08 UI revisions/follow-up + shared backdrop.

## Implemented
- Same-page Home navigation and logo: smooth, distance-aware ease-in-out scroll (480–1100 ms); cancel on wheel, touch, pointer, scroll keys, another request or path change. A different page still starts at the top after path navigation. Wait one animation frame after closing the menu before starting. OS reduced-motion preference uses instant scroll.
- Home section marker: one reusable SectionMarker, retaining original dot/line geometry. The active section is the one containing a reading line 30% down the viewport area below the fixed header. Active dot inherits --color-primary (#B5947C), inactive inherits --color-border (#E6D4C6). Only one active section at a time; when the reading line is outside any section, none is active. The original source geometry is retained, with a matching marker added to the newest/bestselling product tabs. Sections that previously had no heading marker are not otherwise redesigned.
- Home reveal: initially off-screen sections get one subtle 250 ms enter animation, fading from .84 to 1 and translating 12 px to zero. Content never depends on JS to be visible. No repeated entrance on reverse scroll. Reduced motion disables entrance.
- Shared interaction style: supported home, shop, blog, category, review cards get a subtle border/shadow on fine-pointer hover. Supported image frames clip a 1.02 image zoom; product card geometry stays fixed. Selected favorites get a subtle icon scale; supported enabled/non-loading controls compress to .98 while pressed.
- Collection cards: retain Figma artwork/frame and fade, use a soft darker photo overlay and brand background/white text on hover or keyboard focus; text scales 1.02; obsolete underline rule removed in its owning CSS file.
- No new packages, no palette changes, no route/data/auth/checkout logic changes, no RTL arrow changes. Keep shared backdrop behavior.
- Motion durations/easing/distances/scales inherit motion.css; section colors inherit tokens.css. A single animation-frame-coalesced passive scroll listener and optional IntersectionObserver/ResizeObserver are cleaned up on unmount. Avoid layout shifts and transition:all.

## Files
- src/components/layout/Header.jsx, MainLayout.jsx
- src/pages/HomePage.jsx
- src/components/home/SectionMarker.jsx, SectionHeading.jsx, ProductSection.jsx, Categories.jsx, BlogPreview.jsx
- src/components/ui/ProductCard.jsx
- src/hooks/useHomeSectionMotion.js
- src/utils/motion.js
- src/styles/home-motion.css, micro-interactions.css, collection-card.css

## Verification
- ESLint and production build passed (Vite 8.4.6, 170 modules).
- Chromium desktop 1440x900: active dot exclusivity and brand colors on downward/upward scroll; reveal; eased return to top; manual wheel interruption; image hover without card dimension change; favorite toggle; press feedback; collection text zoom/white/no underline; return after closing mega menu.
- Reduced-motion preference: instant return, 0s marker transition, no zoom.
- Chromium mobile viewport 390x844: marker, mobile menu return, no horizontal overflow; shop navigation and no runtime JS exceptions.
- Existing chunk warning remains: minified JS 510.66 kB (gzip 152.58 kB). Nonblocking; address code splitting during performance review, not by suppressing warning.
- Tests used the assembled source from prior delivered patches, not the actual Windows working tree. Run lint, build and acceptance tests in that tree.

## Next
- Obtain user feedback and fine-tune timings/active-marker threshold if necessary.
- Complete remaining motion scope separately: deeper section/page transitions if needed, coordinated menu/cart panel open/close motion, carousel and navigation transitions, reduced-motion and performance regression audit.
- City data review and any backend integrations are outside this patch.
- Update PROJECT_STATE.md and ROADMAP.md in HQ only after user acceptance; do not mark the entire FT08 complete yet.
