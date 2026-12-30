# Gold Store — FT08 UI follow-up

Status: patch prepared after user confirmed previous UI revisions (except possible excess city entries). No city removed pending user confirmation; current Fars source contains 127 options, including the anomalous spelling "شیراز6".

## Customer reviews
- Home section uses existing SectionHeading and its shared "بیشتر" CTA. It navigates to /reviews, a product-grouped customer reviews listing rather than the regular shop grid.
- Every group displays the actual product image/title, average rating, up to three recent associated reviews (with the original branded reactions), links to the product and complete review page. Individual homepage cards still link directly to /product/:slug/reviews. Only products with eligible actual/demo reviews appear.
- Shared useReviewEntries hook and groupReviewEntries function use the existing product review store; no duplicate review data. New ReviewPreview component reused on home and archive.
- Shared StarRating component is used in homepage product cards, shop/product cards, detailed ProductReviews average and archive product summary. Shows five outlined/filled geometric stars with proportional partial fill, numeric average and review count. No-rating state has five empty stars and distinct no-rating text. Existing six-reaction scoring formula and stored reaction IDs are unchanged. Individual submitted reviews and review form retain branded reaction stickers (including "نظرات من"); removed reaction distribution icons from aggregate product review score.
- No new NPM dependency or modification of design palette.

## Mega menu backdrop
- Fixed body portal below the sticky header, above page content. 15% brand-text tint and 3px backdrop blur; tint remains fallback where blur unsupported.
- Light/dark color palette, menu size and inner scroll limits unchanged. Background scrolling locked with root scrollbar gutter, and pointer outside content blocked. Backdrop click and Escape dismiss; keyboard focus outside header closes it; category selection, viewport breakpoint change, cart and header controls preserve normal routing. Sticky header and popup remain clear.
- No animation introduced beyond existing foundations.

## Verification
Reconstructed code baseline from the earlier delivered patches with original dependencies. Lint and Vite build succeeded. Chromium browser tests verify /reviews navigation, product groups, individual reaction icons (no sticker in aggregate rating), correct 4.2/5 fractional fill, average updating after submitted review (2.5/5), empty-star state on shop, tint/blur backdrop, body scroll lock and preserved scroll position, click outside and Escape close, and 390px mobile route/menu without overflow/runtime error. User's actual working copy still needs local test.
Vite chunk size warning remains (~508 KB uncompressed); defer route-level splitting to planned performance pass.
