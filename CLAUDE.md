# CLAUDE.md: Cleo Estepona website

Static marketing site for Cleo, a women's fashion boutique in Estepona. Plain HTML/CSS/JS, no build step. Deploys as a static site on Vercel.

## Run locally
`python3 -m http.server 8080` in the project root, then open http://localhost:8080 (paths are root-absolute, so use a server, not file://).

## Structure
- `index.html`: all sections (hero, about, collection, band, gallery, visit, footer), lightbox
- `css/styles.css`: design tokens in `:root`, mobile first, breakpoints 640 / 900
- `js/config.js`: the ONLY place for business details (WhatsApp, phone, address, hours, Instagram)
- `js/main.js`: EN/ES copy, WhatsApp/maps links, JSON-LD, reveal, parallax, lightbox, hero video
- `assets/`: logo SVGs, fonts (self-hosted woff2), `img/` (WebP), `video/hero.mp4` (mobile), `hero-hd.mp4` (desktop), `hero.webm` (fallback)
- `vercel.json`: clean URLs and cache headers

## Design rules
- Palette: ivory `#F7F1E8`, espresso `#2B1E18`, antique gold `#B8893B` (+ `--gold-light` on dark, `--gold-deep` for text on light). WhatsApp appears ONLY as the logo button at the bottom of the footer (owner's request). Do not add WhatsApp buttons elsewhere.
- Fonts: Cormorant Garamond (display), Jost (body).
- Signature shape: the shop's arched doorway (gallery tiles, section edges). The hero video is full-bleed on all screen sizes.
- Respect `prefers-reduced-motion` (video paused, no reveal animation).

## Content rules
- Never invent facts about the shop. Unknown details stay as `[ADD ...]` markers driven by `js/config.js`.
- All copy lives in the `T` dictionary in `main.js` (EN + ES). Keep both languages in sync.
- Only photos confirmed as Cleo go in the gallery. Originals are kept outside the repo.

## Open items (see CHANGELOG)
confirm address/phone/Instagram (single public listing) and that the phone is on WhatsApp, opening hours, reviews, photo confirmations/rights, canonical domain (currently `cleo-gamma-ochre.vercel.app` in `index.html` meta tags).

## Releasing
Bump the `?v=` number on the CSS/JS links in `index.html` with every change to those files, so visitors never see stale copies.
