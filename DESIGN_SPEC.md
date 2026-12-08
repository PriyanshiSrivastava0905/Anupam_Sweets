# Design Specification — Inspired by Henrietta (`henrietta.wearetattoodigital.com`)
## Adapted for: Anupam Sweets, Sector 11, Panchkula

---

### 1. Layout Architecture & Spatial Scale
- **Viewport & Container Width**: Full-bleed edge-to-edge editorial canvas (`100%` width) with floating inset header (`98%` width, `margin-top: 1vw`) and full-bleed sticky scroll scenes. Content cards and split bands use `70%`–`92%` centered containers or `50/50` split layers.
- **Spacing Scale**: `vw`-proportional fluid spacing (`1vw`, `2vw`, `3vw`, `5vw`, `12vw`, `18vw`) paired with crisp `1px`–`2px` hairline dividers (`#2d2a26`) and `5px` / `1.2vw` rounded radii.
- **Header & Navigation Behavior**:
  - **Fixed floating rounded bar** (`position: fixed; top: 0; width: 98%; height: 65px; border-radius: 5px; margin: 1vw auto 0`) with warm off-white frosted backdrop (`#eae6e3` with `backdrop-filter: blur(5px)`).
  - **3-Zone Grid (`1fr 1fr 1fr` / `5-column` desktop grid)**:
    - Left: Single-line nav links (`Home`, `Menu`, `Our Story`, `Gallery`, `Contact`) with `1px` vertical dividers (`1.5em` tall, hidden below `1400px`) and staggered character-lift hover animation.
    - Center: **Handwritten brush/inked SVG brand wordmark** ("Anupam Sweets" in a custom calligraphic SVG + `Caveat` handwritten script).
    - Right: Single dark CTA button (`#2d2a26` pill/rounded `5px` rectangle with `#eae6e3` text — "Order & Menu" / expandable 4-tile Dish Preview Drawer `.subheader-container` on hover/click, plus mobile burger menu drawer `.menu-wrapper`).
- **Section Order (Homepage `index.html`)**:
  1. **Preloader Curtain** (`.preloader`, `#e3a898`, animated percentage counter `0% → 100%` flanked by rotating mithai/spice accents, shrinks cleanly into the `65px` top bar).
  2. **Section 1 — Hero (`200vh` sticky `100vh` stage)**:
     - Centered monumental condensed display headline (`12vw` uppercase) with character-mask reveal.
     - Centered floating hero centerpiece (`70%` width, `80vh` height) featuring the hammered brass platter of freshly fried Jalebi, Kaju Katli, Gulab Jamun & Kalakand (`hero-mithai.jpg`) framed with organic floating spice/pistachio/cardamom/rose-petal parallax elements (`data-parallax="scene"` with cursor repulsion and gentle sine breathing).
     - Bottom dual-divider **Infinite Marquee** (`14s linear infinite` track separated by `7px` charcoal dots): *"Pure Desi Ghee · Fresh Chole Bhature · Crisp Masala Dosa · Sector 11 Panchkula · Est. Local Legacy · 100% Pure Veg"*.
  3. **Section 2 — Sticky 4-Dish Menu Showcase (`480vh` scroll stage, `100vh` sticky stage)**:
     - Dynamic full-bleed background color transitions across the 4 signature dishes as user scrolls (or clicks dish selector dots/tabs):
       - Dish 1: **Chole Bhature** (`₹160`) — Crimson Red (`#d32929`)
       - Dish 2: **Masala Dosa** (`₹180`) — Deep Earthy Maroon (`#8b231a`)
       - Dish 3: **Desi Ghee Jalebi** (`₹140`) — Tandoori Saffron Orange (`#f45016`)
       - Dish 4: **Royal Veg Thali** (`₹280`) — Turmeric Gold (`#efc415`)
     - Massive `24vw` condensed background display word (`BHATURE`, `DOSA`, `JALEBI`, `THALI`), tilted handwritten category stamps (`Punjabi Classic`, `South Indian`, `Live Halwai`, `House Special`), centered rotating/levitating dish plate photo (`rounded-[1.2vw]`), circular rotated `7vw` (`15deg`) **"View Menu" / Price stamp button**, and bottom centered handwritten dish description + price.
  4. **Section 3 — Sticky Craftsmanship & Heritage Stack (`520vh` scroll stage, `100vh` sticky stage)**:
     - Left `50%` visual stage with curved SVG scroll-driven text path (`"PURE DESI GHEE · HANDCRAFTED DAILY · SECTOR 11 PANCHKULA · "` driven by wheel/scroll velocity with `0.96` friction) + floating visual preview.
     - Right `50%` stacked sliding color panels (`is-6` `#e3a898`, `is-5` `#8b231a`, `is-4` `#f45016`, `is-3` `#d32929`, `is-2` `#efc415`) sliding horizontally from right (`margin-right: -109%` → `0%`) on scroll to highlight 5 core pillars: *07:00 AM Fresh Halwai*, *100% Pure Desi Ghee*, *Live Chaat & Bhature*, *South & North Indian Kitchen*, *Festive Mithai Hampers*.
  5. **Section 4 & 5 — Local Testimonials Stack + Interactive 3D Flip into Gallery & Hours (`100vh` stage)**:
     - Header: `"DON'T JUST TAKE OUR WORD FOR IT"` + handwritten tilted subheader `"local voices"`.
     - Stacked color-coded testimonial cards (`#f45016`, `#efc415`, `#d32929`, `#8b231a`) with circular monogram badges (`RS`, `AK`, `PG`, `MS`), Panchkula neighborhood tags, and 5-star ratings, rotating and stacking in depth.
     - Final card flips `rotateY(180deg)` into full-bleed warm off-white (`#eae6e3`) **Gallery & Quick Info Showcase**: `"INSIDE OUR KITCHEN & MITHAI COUNTER"` with a 4-column interactive magnetic gallery & menu highlights grid (`Chole Bhature ₹160`, `Masala Dosa ₹180`, `Kesar Jalebi ₹140`, `Sector 11 Counter`).
  6. **Section 6 — Earthy Visit Us, Opening Hours, Embedded Map & Footer (`#eae6e3` band + `#e3a898` rounded footer)**:
     - Top showcase with tilted dark **"OPEN DAILY · 7 AM – 10:30 PM"** charcoal banner (`rotate(5deg)`) over mithai/counter photography, giant `#8b231a` display headline `"VISIT US IN SECTOR 11"`, opening hours strip, top-selling menu price ledger, and interactive Google Map embed for `SCO 25, Amartex Road, Sector 11, Panchkula`.
     - Rounded `#e3a898` footer card with centered handwritten Anupam Sweets logo, `"CRAFTED WITH DESI GHEE"` display title, 5-column navigation + social links (`Instagram`, `Maps`, `Phone`) + `"© Anupam Sweets · Sector 11, Panchkula"`.

---

### 2. Typography Pairing (Google Fonts)
- **Condensed Uppercase Display** (`Sink` equivalent): **`Anton`** (400), uppercase, `line-height: 0.9`, tight/controlled tracking (`0.02em`–`0.04em`), sizes: `24vw` (section 2), `12vw` (hero), `10vw–13vw` (section 6 callout), `5.5vw` (section titles), `2.8vw` (card headings).
- **Handwritten / Inked Script** (`Thedodgerinky` equivalent + handwritten logo): **`Caveat`** (600, 700), organic brush-pen rhythm for the **Anupam Sweets** logo wordmark, nav links (`1.35rem`), marquee items (`1.35rem`), tilted category stamps (`2.4vw`), and handwritten callouts.
- **Readable Body & Tabular Pricing**: **`Plus Jakarta Sans`** (400, 500, 600, 700) with `font-variant-numeric: tabular-nums` for crisp ₹ prices, opening hours, addresses, and dish descriptions (`15px–17px`, `line-height: 1.55`).

---

### 3. Exact Color Palette
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--body` | `#e3a898` | Primary warm terracotta-blush canvas (Hero, Footer, Preloader) |
| `--light-grey` | `#eae6e3` | Warm bone off-white (Header, Gallery flip surface, Visit band, Light text) |
| `--dark` | `#2d2a26` | Deep charcoal espresso ink (Primary text, dividers, dark CTA buttons) |
| `--kimchi-red` | `#d32929` | Spiced crimson accent (Chole Bhature showcase, testimonial/pillar card) |
| `--brown-chicken` | `#8b231a` | Earthy burnt maroon (Masala Dosa showcase, hero callouts, pillar card) |
| `--orange` | `#f45016` | Tandoori saffron orange (Desi Ghee Jalebi showcase, testimonial/pillar card) |
| `--lemon` | `#efc415` | Turmeric marigold gold (Royal Veg Thali showcase, testimonial/pillar card) |

---

### 4. Imagery Style & Composition
- **Editorial Food Photography**: Natural warm sunlight, hammered brass & copper tableware, banana leaves, clay kulhads, warm terracotta & linen backdrops.
- **Framing**: `object-fit: cover`, `border-radius: 1.2vw` on gallery cards, subtle ambient drop-shadows (`0 24px 60px rgba(45, 42, 38, 0.22)`), measured dark gradient scrims (`linear-gradient(to top, rgba(45,42,38,0.82), rgba(45,42,38,0.18), transparent)`) where text overlays photography.

---

### 5. Animations & Interactions (Pure Vanilla JS + CSS)
- **Preloader Curtain**: Counter animation (`0%` to `100%`) with rotating spice/sweet emblems, sliding smoothly into the fixed `65px` header.
- **Page-Load Character Reveal**: Hero `<h1>` splits into characters (`overflow: hidden` line/word masks) animating up with `cubic-bezier(0.34, 1.56, 0.64, 1)` overshoot stagger.
- **Mouse Parallax & Repulsion**: Floating spice/pistachio/saffron/cardamom vector cutouts (`data-parallax="scene"`) drift with gentle sine-wave breathing, depth parallax on `mousemove`, and smooth radial repulsion within `280px` of the cursor.
- **Infinite Horizontal Marquee**: Seamless CSS `@keyframes` loop (`14s linear infinite`) with pause-on-hover option.
- **Sticky Scroll-Scrubbed 4-Dish Showcase**: `requestAnimationFrame` scroll-progress listener interpolating background colors, sliding `24vw` display headlines, flipping tilted handwritten stamps, and cross-fading dish photography + prices (plus clickable dish-tabs for instant jump).
- **Sticky Stacked Pillar Cards & Curved Scroll Text**: Scroll-velocity-driven SVG `<textPath>` offset with `0.96` inertia friction + horizontal sliding pillar cards (`is-6` → `is-2`).
- **Staggered Nav Link Hover & Magnetic Cards**: Characters lift vertically (`-100%`) on hover with `10ms` stagger; gallery & CTA elements softly pull toward cursor (`magnetic` damping).
- **3D Flip Gallery Reveal & Tabular Menu Filtering**: Interactive category filters on `pages/menu.html`, lightbox on `pages/gallery.html`, and validated inquiry/table-booking form on `pages/contact.html`.
- **Accessibility**: Full `@media (prefers-reduced-motion: reduce)` fallbacks and instant DOM availability.

---

### 6. Responsive Breakpoints
- **Desktop (`> 991px`)**: Full `1fr 1fr 1fr` header with 5 single-line links, sticky `100vh` scroll choreography, 4-column gallery grid, 5-column footer grid, split `50/50` map & contact bands.
- **Tablet (`<= 991px`)**: Hamburger button replaces inline nav links, full-screen animated mobile menu drawer (`100dvh`), dish showcase adapts to stacked layout (`30vw` display titles), gallery shifts to 2-column grid, footer stacks cleanly.
- **Mobile (`<= 767px` / `<= 479px`)**: Fluid `dvh` sticky stages, single-column stacked cards, `>= 44px` touch targets, `<= 15%` sticky header height (`65px`), legible `16px+` body text and tabular ₹ pricing.
