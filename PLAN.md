# CLEO Estepona: Website Proposal (Phase 1)

Status: waiting for approval. No site code has been written.

## 1. What I found

**Supplied**
- Hero video: iPhone screen recording (`RPReplay_Final…mov`), portrait 1284x2778, 12.1 s, HEVC, 23 MB, with audio track. Shows mannequin window displays with golden Christmas decoration and the CLEO sign.
- 6 photos: storefront with CLEO sign, two window displays (floral wallpaper, gold sunburst mirror, white lace), and three interior shots.

**Problems with the assets**
- The video has black bars and rounded corners from the screen recording. Usable area is about 1250x2462 after cropping, so I will crop and re-encode it.
- The video is winter/Christmas styled. The photos are summer. I will lead with warm gold and brown so both feel like one brand.
- Photo 5 (`IMG_5655`, Tenerife bags, 30 EUR tag) very likely belongs to a different shop. Photos 1 and 6 (marble floor, partial sign "Cio") also don't clearly match the Cleo storefront. I will use only photos you confirm are Cleo.
- Photo 4 (storefront) carries a "PHOTOGRAPHREAK" watermark, so it was taken by a third party. It needs the owner's or the photographer's OK, or a retake.
- Several photos are low resolution (about 600 px). They will work in a gallery grid but not as full-bleed heroes.

**Research**
- No official website, verified address, hours or reviews found. One directory listing ("Cleo Moda, Estepona") exists but could not be opened. Nothing is invented; unknowns are placeholders.
- Missing: WhatsApp/phone number and address (not in your message), opening hours, Instagram, brands stocked, real reviews, original logo file.

## 2. The business and the visitor
Cleo is a women's fashion boutique in Estepona (dresses, lace, knitwear, bags, hats, jewellery, shoes). Visitors are locals, residents and holiday visitors on the Costa del Sol, mostly on a phone, often already nearby.

## 3. Goal and visitor path
Goal: WhatsApp conversations and store visits.
Path: land on hero, tap **Chat on WhatsApp** (prefilled message) or **Directions**, or browse collection and gallery, then tap WhatsApp from the sticky bar or the contact section. No checkout, no forms to a backend.

## 4. Visual direction
- **Creative world:** the shop doorway arch. The storefront has a distinctive arched window; arches frame the hero, gallery tiles and section edges.
- **Mood:** sunlit, bohemian, effortless.
- **Palette (3 + neutrals):** ivory `#F7F1E8`, espresso `#2B1E18`, antique gold `#B8893B`. Neutral: warm grey `#6B5E55`. All from the video and the gold mirror.
- **Fonts:** Cormorant Garamond (display, close to the serif on the real sign) + Jost (body).
- **Photo treatment:** warm, slightly lifted, rounded arch crops, soft espresso gradient under text.
- **Logo (new, original):** wordmark "CLEO" in tracked serif capitals with a small gold sunburst-leaf mark (echoing the gold mirror) and "ESTEPONA" beneath. SVG, usable in header, footer, favicon and Open Graph image. Swappable if the owner has a real logo.

## 5. Hero
- Portrait video, which suits phones. Mobile: full screen, cropped to fill.
- Desktop: headline on the left, video in a tall arch frame on the right, with a blurred copy of the video behind it, so the portrait clip never looks stretched.
- Headline (EN): "Dressed for Estepona." ES: "Vestida para Estepona."
- Subtext: "Easy, colourful pieces for the Costa del Sol. Ask us anything on WhatsApp."
- Buttons: **Chat on WhatsApp** (primary), **Get directions** (secondary).
- Motion: muted, looping, autoplay inline. Reduced-motion or slow connection shows the poster frame only.

## 6. Transitions
Sections alternate ivory and espresso. Edges are arch-shaped curves instead of straight lines. Content fades up as it enters; the gallery has a gentle parallax.

## 7. Page structure
1. Hero
2. Intro: 2 to 3 sentences, only facts you confirm
3. The Collection: Dresses & lace, Knits & layers, Bags, hats & jewellery, Shoes (visible in your media; no prices or brands invented)
4. Gallery "Window shopping": confirmed photos in arch tiles with lightbox
5. Visit: map embed, address, hours, directions button
6. Chat with us: WhatsApp card with quick-start chips ("Ask about a piece", "Sizes", "Opening hours")
7. Footer: logo, links, Instagram, address, WhatsApp logo button

**Dropped for now:** Reviews and "Why choose us". Both need real facts; I will add them when you send real reviews or real selling points. Also left out: online shop, booking system, blog.

## 8. Interaction map
- Header: transparent over hero, turns cream with blur on scroll.
- Hover/tap: cards lift, gallery tiles zoom slightly, buttons have clear focus states.
- WhatsApp button: floating on desktop, pulses once after load.
- **Standout moment:** the hero arch opens from a small doorway shape to full size on load, revealing the video.
- Language switcher EN / ES (Estepona has many international visitors). Please confirm languages.

## 9. Mobile and performance
- Mobile first. 44 px tap targets. Sticky bottom bar: WhatsApp / Directions / Call.
- Video: cropped, no audio, H.264 MP4 + WebM, about 720x1280, target under 2.5 MB, plus WebP poster. Original untouched.
- Images: WebP at 2 sizes, lazy loaded, originals untouched. Fonts self-hosted subsets or preconnected.
- Stack: clean HTML/CSS/JS, no framework, CSS variables. Static deploy on Vercel. Target Lighthouse 90+.
- Local business JSON-LD, Open Graph image, alt text on every image.

## 10. Open questions and placeholders
- [ADD WHATSAPP NUMBER] in international format, e.g. +34…
- [ADD ADDRESS] and [ADD OPENING HOURS]
- [ADD INSTAGRAM / FACEBOOK]
- [ADD 3-5 REAL REVIEWS] (optional, enables the section)
- Which photos are really Cleo? (see section 1)
- Photo rights for the watermarked storefront shot
- Site languages: EN + ES okay?
- Does the owner already have a logo file?
- Do not claim brands, years in business or awards unless supplied.

## 11. Readiness
Ready for approval of direction. Content gaps do not block the build, because they become marked placeholders, but WhatsApp number and address are needed before launch.

**Next action:** reply "approved" (plus the WhatsApp number, address and photo answers if you have them) and I start Phase 2.
