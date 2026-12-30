# Gold Store — FT08 shared backdrop correction

- Introduced src/styles/overlay.css, imported once in MainLayout. Mega menu element and native cart dialog ::backdrop share exactly the same brand-text tint (15%) and 3px blur, with two CSS custom properties. Removed conflicting cart-only 13% tint and duplicated mega-menu backdrop styling.
- Both overlays share root scroll lock and stable scrollbar gutter. Removed the cart's previous body overflow mutation so the sticky header remains in its correct position when cart opens at a scrolled position.
- Existing cart dialog top-layer semantics, focus management, close behavior and dimensions are retained. The whole page (including header) sits behind the native cart modal; the category menu keeps the header clear and interactive above its backdrop.
- Existing mega-menu height, layout, brand palette, cart animation, and all unrelated screens remain unchanged. No new dependency.
- Verified on reconstructed source, Vite 8.4.6 and test Chromium desktop 1440x900 / mobile 390x844: computed background color identical (brand #060606 with alpha .15), blur exactly 3px, root overflow hidden, sticky header position retained, previous scroll offset restored, Escape and backdrop dismissal, no runtime errors or mobile overflow. Lint and production build succeeded. Existing chunk-size warning ~508 kB deferred to planned performance pass.
- User's Windows worktree still requires installation and visual acceptance. Fars city data remains unchanged, awaiting user confirmation of extra entries.
