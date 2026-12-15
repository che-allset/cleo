# Changelog

## 0.3.7 (2026-12-15)
- Share-preview tags now use the real live domain (cleo-gamma-ochre.vercel.app).

## 0.3.6 (2026-12-15)
- Link preview fixed: canonical and Open Graph image now point at the live domain (cleo-che-4bb4.vercel.app); added og:url, image size and Twitter image tags. If a custom domain is added, update these in `index.html`.

## 0.3.5 (2026-12-15)
- Tighter, even spacing between sections (page about 14% shorter on desktop); fixed the About photo rendering too tall; smaller map on desktop.

## 0.3.3 (2026-12-14)
- CSS/JS links carry a version (`?v=`) so browsers that cached the old files load the new ones. Bump the number on each release.

## 0.3.2 (2026-12-14)
- Language switch is now a visible EN / ES toggle; page title and description follow the language.
- Spanish copy proofread and corrected (naturalness, agreement, image descriptions).
- Cache headers relaxed: CSS/JS always revalidate, assets cache for 1 day, so updates show up quickly.

## 0.3.1 (2026-12-14)
- New hero headline: "Style, sun-kissed." (ES: "Estilo, bañado de sol."); share image updated.

## 0.3.0 (2026-12-14)
- WhatsApp logo moved to the bottom-right corner of the footer.
- Address, phone and Instagram added from public listings (Calle Terraza 59, 29680 Estepona; +34 951 974 509; @cleocolecciones). Single directory source, owner must confirm. The phone is a landline, so confirm it is on WhatsApp.
- Opening hours row stays hidden until real hours are added in `js/config.js`.
- Polish: About section with arched photo, hero text entrance animation, softer band mark, map query fix, gallery reordered.

## 0.2.0 (2026-12-14)
- Hero video is now full-bleed on desktop too (was an arch frame at the side); sharper 1080 px file for large screens, poster upgraded.
- WhatsApp now appears only as the logo button at the bottom of the footer. Removed the header button, hero button, collection links, chat section, visit-page button, floating button and mobile bottom bar. Copy that mentioned WhatsApp was reworded.
- Footer gets the same arched top edge as the sections.

## 0.1.0 (2026-12-14)
- First full build from the approved plan (PLAN.md).
- Hero: cropped and compressed portrait video (MP4 1.6 MB, WebM 3.0 MB) in an arch frame on desktop, full-bleed on mobile, arch-opening reveal, poster fallback for reduced motion and save-data.
- Sections: about, collection (4 categories with prefilled WhatsApp messages), parallax band, gallery with lightbox, visit (map, address, hours), WhatsApp chat section, footer with WhatsApp logo.
- WhatsApp-first contact: header button, hero, collection links, chat chips, floating button (desktop), sticky bottom bar (mobile), footer logo.
- EN/ES switcher (browser language detected, choice remembered).
- New CLEO logo (SVG, outlined text), favicon, Open Graph image.
- SEO: title, description, Open Graph, JSON-LD ClothingStore built from config, alt text on all images.
- Tested at 375, 768 and 1440 px; local Lighthouse: mobile 97/100/100/100, desktop 100/100/100/100 (performance/accessibility/best practices/SEO).

### Still needed
- WhatsApp number, phone, address, opening hours, Instagram in `js/config.js`
- Real reviews (reviews section not built yet)
- Confirm which of the supplied interior photos are Cleo (3 left out); confirm rights for the watermarked storefront photo
- Final domain, then update canonical and og:image URLs in `index.html`
- Not verified: Google Maps embed (blocked in the build sandbox), hero video playback on real iPhone/Safari
