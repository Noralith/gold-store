# Gold Store — FT08 UI revision before further motion work

Status: implementation package prepared; verified against a reconstructed local React/Vite project assembled from previously delivered patches. Await installation and acceptance on the customer developer's actual Windows working copy.

## Scope
- Shared Footer in MainLayout: three reference-aligned RTL columns (logo/navigation, contact channels, license preview), responsive stacking, shared data/contact.js and contactLinks.js. Terms route added with explicit pending-final-copy state. Contact destinations remain existing demo values. License collage is user-supplied Figma imagery, with certificate blurred and conspicuous unverified-preview notice; not proof of actual license or certification. Replace with merchant-approved separate actual assets and verify contact destinations before production.
- SearchableSelect and ProvinceCityFields shared by account address creation/edit and checkout delivery form. Independent local snapshot of 31 provinces / 1481 actual city records (1404 SH, upstream v3.1.2); source and license in docs/third-party/iran-locations. Duplicate city names within province are distinguished by county. Normalization supports Arabic/Persian ی and ک, spaces/half-spaces and accents. City options depend on province; previous city resets when changing province. Selection validation in demoAccount and checkout. Existing stored addresses with stale/manual province/city are not silently deleted: update them before resaving/using shipping. Pickup bypasses location checks. Demo autofill now uses فارس / شیراز. Forms keep existing storage and checkout architecture.
- Mega menu: desktop panel content max 320px (viewport limited), mobile max 270px / 42dvh; independent scrolling, no mandatory empty height, sidebar constrained on short desktop screens, scroll reset on switching group. Existing RTL navigation, active state, outside click, Escape and sticky Header retained.
- Home Testimonials no longer read disconnected mock home data or user avatars. Shared product review store (via useSyncExternalStore) + catalog, four newest eligible records. Each includes exact associated product image, product title, review text and author name, links to /product/:slug/reviews. New product review page reuses ProductReviews for existing reactions, pagination and login flow. Product review avatars remain within detailed reviews; only home cards change. A second clearly demo review belongs to sample-bracelet. Reviews still stored locally in browser, not authenticated production data.
- Brand palette from user-provided SVG: #FFF9F4 (background), #B5947C (primary), #E6D4C6 (border), #060606 (text), #FEFEFE (surface). The first three already matched baseline. Approved option 2 button colors retained because new SVG does not define button states. Alias CSS tokens + Tailwind v4 utilities; replaced several hard-coded related shadow and play-button values with color-mix and tokens. Functional error/success colors and photographic assets intentionally retained; no blanket recoloring of fixed SVG artwork.
- No new production NPM dependency. FT08.1 motion files remain untouched.

## Verification
Temporary reconstructed project used same React 19.3.1, react-router-dom 7.18.8, Vite 8.4.6 and Tailwind 4.3.5 versions. Build and reconstructed ESLint checks passed (production JS chunk ~505 kB minified; Vite emitted non-blocking >500 kB warning; recommend route splitting during performance review).
Automated headless Chromium at 1440x900 and 390x844 verified:
- Home cards contain product images; click takes user to correct product-specific review page.
- Review submission (including sign-in redirect back to correct path) updates home and product review store.
- All 31 provinces; city disabled before selection; Arabic/Persian search match; change province clears city; keyboard arrow + enter selection, saved address persists on refresh.
- Checkout validates province/city combination and progresses to payment after valid selection.
- Desktop mega menu content measured 318px client height vs 439px content; mobile 268px vs 772px content. Desktop scroll and Escape tested.
- Footer contact channel count and sample license image load; terms navigation.
- Mobile no horizontal overflow on home/address form, no runtime page errors in tested scenario.
Actual Windows worktree may differ from reconstructed baseline; run npm run lint/build and verify visually before commit. No deployment, backend, payment gateway or actual merchant verification performed.

Data: external third-party dataset is separate GPL-3.0 data, source and license notice included. Confirm distribution requirements with project owner before production.
