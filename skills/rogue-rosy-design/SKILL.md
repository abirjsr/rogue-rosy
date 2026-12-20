---
name: "rogue-rosy-design"
description: >-
  Complete design system, typography scale, motion language, and storefront
  architecture for bold, maximalist direct-to-consumer food & beverage sites
  modeled on the Rogue & Rosy aesthetic. Covers the high-chroma red/acid-yellow/
  white palette, Prosa GT + Coolvetica + Quicksand font hierarchy, signature
  offset-shadow CTAs, skewed press quote cards, fixed-background curtain-wipe
  product slides, Locomotive Scroll v5 smooth inertia with layered hero jar
  parallax and tilt, fullscreen menu choreography, and responsive desktop/mobile
  storefront patterns.
---

# Rogue & Rosy Design System & Storefront Skill

Use this skill when building or restyling bold, playful, maximalist direct-to-consumer (DTC) food, beverage, or CPG storefronts that rely on high-chroma flat color blocking, oversized condensed display type, floating product photography, hard-edge offset shadows, and smooth kinetic scrolling.

---

## 1. Visual Philosophy & Identity

- **High-Chroma Flat Canvas**: Commit to one continuous, saturated brand backdrop (`#e01a1a`) from hero through footer—no alternating white/gray stripes, no soft drop shadows, no blurred glassmorphism.
- **Playful Neo-Brutalist Contrast**: Separate UI controls and highlights using crisp `2px` acid-yellow borders (`#ecff00`), hard solid offset backplates (`#f2ff00` / `#ecff00`), and `1px` white hairline dividers instead of gradients or elevation blurs.
- **Editorial Poster Rhythm**: Alternate high-energy kinetic sections (Hero, Flavors wipe, Press skews, Subscription tilt) with breathing space (Story collage, Instagram polaroid grid, minimal 3-column Footer).
- **Single-Page Storefront Architecture**: Keep the landing flow uninterrupted while wiring every button, floating jar, press card, and footer link to brand-matched overlays (fullscreen menu, quick-shop modal, subscription box builder, slide-over cart drawer, and info/contact dialogs).

---

## 2. Color Tokens

| Token | Hex | Role |
| :-- | :-- | :-- |
| `--color-rogue-red` | `#e01a1a` | Primary seamless page canvas, modal surface, button face, card face |
| `--color-rogue-red-dark` | `#c41414` | Recessed surface inside modals, cart footer, inputs, and product showcase frames |
| `--color-rogue-yellow` | `#ecff00` | Primary display accents, borders, active tabs, hover states, cart badge, press shadows |
| `--color-rogue-yellow-bright` | `#f2ff00` | Hard offset backplate on primary `OffsetButton` CTAs |
| White | `#ffffff` | Body prose, navigation links, primary headlines (paired with yellow keywords), hairlines |

### Per-SKU Flavor Accents (used on jar art & labels)
- **Blood Orange & Marmalade**: `#f5c400`
- **Blueberry & Tequila**: `#48c6d8`
- **Strawberry & Lavender Gin**: `#f7a6b3`

### Contrast & Usage Rules
- Never place dark neutral grays on the `#e01a1a` canvas; keep secondary copy at `#ffffff` (`85%–95%` opacity where hierarchy is needed).
- Reserve `#ecff00` for high-intent focal points: highlighted words inside headlines, borders, active selection states, prices, error/success alerts, and primary CTA backplates.
- Keep `brand-logo.png` crisp white over red with `filter: brightness(0) invert(1)`.

---

## 3. Typography System

### Font Stack (2 Display/Accent + 1 Body)
1. **Display (`--font-display`)**: `'Prosa GT', sans-serif` — Ultra-condensed, uppercase, high-impact section headlines and fullscreen menu links (`font-display`, weights `400–700`).
2. **Eyebrow / UI Accent (`--font-cool`)**: `'Coolvetica rg', sans-serif` — Punchy geometric sans for subheads, button labels, tabs, prices, modal headers, and footer headings (`font-cool`, weights `400–700`).
3. **Body (`--font-body`)**: `'Quicksand', sans-serif` — Friendly rounded sans for descriptions, nutrition facts, quotes, form inputs, and cart line items (`font-body`).

### Type Scale & Clearance Rules
- **Mega Section Headings (`Prosa GT`)**: `text-[64px] sm:text-[96px] lg:text-[126px] xl:text-[154px]`, `leading-[1.04–1.15]`, `uppercase`.
- **Fullscreen Menu Links (`Prosa GT`)**: `text-[54px] sm:text-[72px] md:text-[10vmin]`, `leading-[1.12]`, `uppercase`, hover expands `letter-spacing: 3px` and shifts color to `#ecff00`.
- **Eyebrow Over Mega Heading (`Coolvetica rg`)**: `34px–50px`. Because `Prosa GT` glyphs sit flush against the top of their line box, **always add `mb-4 lg:mb-5` (`16px–20px`)** below `Coolvetica rg` eyebrows (e.g., *Boozy Jam* above *FLAVORS*, *Rogue&Rosy's* above *OUR STORY*) so descenders (`y`, `g`) never collide with the uppercase heading below.
- **Body Copy (`Quicksand`)**: `15px–24px`, `leading-[1.35–1.55]`.
- **Numeric Discipline**: Always apply `tabular-nums` to prices, subtotals, quantities, shipping thresholds, and box counters.

---

## 4. Signature Components & Visual Motifs

### A. `OffsetButton` (Primary CTA)
Signature layered button/link used across Hero, Flavors (mobile), Subscription, Modals, and Cart Drawer:
- **Backplate**: `absolute top-[16%] left-[5%] w-[99.5%] h-full rounded-[20px] bg-[#f2ff00] border-2 border-[#ecff00]`
- **Face**: `relative z-10 rounded-[20px] bg-[#e01a1a] border-2 border-[#ecff00] px-[52px] py-[14px] font-cool text-[17px] font-bold uppercase tracking-[1px] text-[#ecff00] whitespace-nowrap`
- **Press Feedback**: `group-hover:translate-x-[3px] group-hover:translate-y-[3px]`, `group-active:translate-x-[6px] group-active:translate-y-[6px]` (settle in `150ms`).
- **Anchor Links**: When `href` and `onClick` are both passed, call `e.preventDefault()` so smooth-scroll controllers never fight instant browser anchor jumps.

### B. Minimal 3-Zone Top Bar
- Fixed/absolute transparent header spanning `104px` (mobile) / `118px` (desktop):
  - **Left**: Custom 3-vertical-bar hamburger icon (`22×30`) morphing cleanly into an `X` (`26×26`) when open.
  - **Center**: Inverted-white stacked brand wordmark (`88px` mobile / `100px` desktop).
  - **Right**: Minimal white shopping cart icon with conditional numeric badge (`bg-[#ecff00] text-[#e01a1a] rounded-full`).

### C. Fullscreen Navigation Curtain
- Red full-viewport overlay (`bg-[#e01a1a]`, `origin-top scale-y-0 → scale-y-100`, `500ms cubic-bezier(0.76, 0, 0.24, 1)`).
- Left half: 4 oversized `Prosa GT` links revealing upward in staggered sequence (`80 + idx * 55ms`) + bottom social links.
- Right half (desktop): 3 tilted floating product jars reacting subtly to mouse parallax (`±16px–28px`), each clickable to open its matching flavor quick-shop modal.
- **Pointer-Safety Rule**: When closed, set `invisible pointer-events-none` on `<nav>` **and** toggle `pointer-events-auto` / `pointer-events-none` conditionally on every floating jar button (never hardcode `pointer-events-auto` inside a hidden overlay, or it intercepts hero clicks).

### D. Skewed Press Quote Cards
- 4-column desktop grid (`gap-x-[48px] xl:gap-x-[57px]`), `2-col` tablet, `1-col` mobile.
- Alternating vertical stagger (`lg:-top-[44px]` on cards 2 and 4).
- Alternating solid yellow offset shadow sides (`right` on odd cards: `left-[5%]`; `left` on even cards: `-left-[4%]`), `rounded-[12px]`, `border-2 border-[#ecff00]`, `top-[7%]`.
- Unique per-card skew angles for collage energy:
  - Card 1: `skew(0deg, -5deg)` | Logo: `skew(0deg, -5deg)`
  - Card 2: `skew(0deg, 3deg)` | Logo: `skew(0deg, 3deg)`
  - Card 3: `skew(-4deg, 0deg) rotate(-3deg)` | Logo: `skew(0deg, -4deg)`
  - Card 4: `skew(0deg, 3deg)` | Logo: `skew(0deg, 3deg)`

### E. Flavor Curtain-Wipe Showcase
- **Desktop**: Sticky left headline block (`sticky top-[10px] z-30 h-screen pointer-events-none`) overlapping three stacked `100vh` slides (`-mt-[100vh]`). Each slide holds a `background-attachment: fixed` centered jar (`background-position: 60% 50%`, `background-size: 490px / 588px@1440 / 770px@1920`) clipped by `overflow-hidden` and `border-bottom: 1px solid #fff`, creating a razor-sharp wipe swap as you scroll between flavors.
- Right column: 3 nutrition rows (`0 Calories`, `0g Fat`, `0g Carbs`) + underlined `Coolvetica` CTA (`Shop <Flavor> →`).
- **Mobile**: Sticky red header (`border-b-2 border-white`) + vertically stacked centered jar buttons with clean generous padding (`py-16`, no cramped divider clutter).

### F. Overlays, Modals & Cart Drawer
- Shared chrome: `bg-[#e01a1a] border-2 border-[#ecff00] rounded-[20px]` (left border `border-l-2` on full-height slide-over Cart Drawer), dark backdrop (`bg-black/65–70`), circular white-outlined close button inverting to yellow on hover, `Escape` key closes, and body scroll locks cleanly while open.
- Always place `data-lenis-prevent` on scrollable dialog/drawer interiors so internal scrolling works natively when Locomotive Scroll is active.

---

## 5. Page Section Blueprint (Top → Bottom)

1. **Hero (`#Hero`)**: Artwork headline + concise subtitle + `Shop Now` `OffsetButton` on left; 3 floating clickable splash jars around the frame with layered Locomotive Scroll parallax and gentle tilt.
2. **Benefits**: Two opposing horizontal-drift mega lines (*THE FIRST / OF ITS KIND*), hand-drawn white curved arrow SVG drawing on scroll, rotating smiley badge, and responsive benefits graphic GIF.
3. **Flavors (`#Products`)**: Sticky *Boozy Jam / FLAVORS* headline + 3 full-viewport fixed-background curtain-wipe slides + right-aligned nutrition facts & shop trigger.
4. **Press**: *AS SEEN IN* mega heading + 4 staggered, skewed quote cards opening article preview modals.
5. **Subscription (`#Subscribe`)**: *DELIVERED / EVERY MONTH / TO YOUR DOOR STEP* with scroll-settle tilt + `Subscribe` button + floating 3-jar gift box opening the interactive 3-jar mix-and-match builder.
6. **Story (`#Story`)**: *Rogue&Rosy's / OUR STORY / Started by two jam lovers.* + 3 staggered editorial photos (spoons, founders, toast) revealing via `IntersectionObserver` with opposing vertical scroll parallax.
7. **Instagram**: *OUR INSTA* mega heading + clickable `@rogueandrosy` handle + responsive 5-polaroid collage.
8. **Footer**: 3-column grid (logo, Menu, Company) + validated bottom-bordered newsletter form persisted in `localStorage` + `100px` circular scroll-to-top arrow button.

---

## 6. Motion & Locomotive Scroll v5 Architecture

Use **Locomotive Scroll v5** (built on Lenis) rather than legacy v4 so native `position: sticky` and `background-attachment: fixed` in the Flavors curtain wipe remain completely intact.

### Initialization Rules
- Import `'locomotive-scroll/locomotive-scroll.css'` once in the app root.
- **Remove `scroll-behavior: smooth` from `html`** in global CSS so native smooth scroll never fights Lenis easing.
- Configure smooth desktop wheel inertia while keeping mobile touch scrolling native and snappy:
  ```ts
  const scroll = new LocomotiveScroll({
    lenisOptions: {
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
    },
    scrollCallback: ({ scroll: currentScroll }) => {
      if (!heroEl || prefersReducedMotion) return;
      const vh = Math.max(window.innerHeight || 900, 1);
      const progress = Math.min(1, Math.max(0, currentScroll / vh));
      heroEl.style.setProperty('--hero-progress', progress.toFixed(4));
    },
  });
  ```
- Route all programmatic jumps (`Shop Now`, nav links, logo, footer back-to-top) through `scroll.scrollTo(target, { duration: 1.1, force: true })`.
- Pause/resume scrolling cleanly whenever **any** overlay/drawer is open via `scroll.stop()` / `scroll.start()`, and call `scroll.destroy()` on unmount.

### Layered Hero Jar Parallax & Tilt Pattern
Keep **vertical parallax**, **entrance animation**, and **tilt/hover** on **separate nested DOM layers** so CSS transforms never overwrite each other:
1. **Outer wrapper** (`data-scroll`, `data-scroll-speed`, `data-scroll-delay`): owned exclusively by Locomotive Scroll vertical `translate3d`.
2. **Middle wrapper**: entrance keyframe (`animate-hero-jars`) so initial `getBoundingClientRect()` measurement stays accurate.
3. **Inner `<button>`**: scroll-coupled rotation via `--hero-progress` CSS custom property (zero React re-renders per frame).
4. **`<img>`**: smooth hover scale (`group-hover:scale-105`).

| Jar | Resting Tilt | Desktop `speed` | Desktop `delay` | Scroll Rotation | Mobile `speed` (`touch`) |
| :-- | :-- | :-- | :-- | :-- | :-- |
| Strawberry (top-right) | `-10deg` | `0.28` | `0.14` | `+10deg` | `0.12` |
| Blood Orange (bottom-left) | `0deg` | `0.2` | `0.11` | `+9deg` | `0.08` |
| Blueberry (bottom-center-right) | `-3deg` | `0.12` | `0.09` | `-8deg` | `0.05` |

- On **mobile (`< 768px`)**, attach `data-scroll-enable-touch-speed` to jar wrappers with the gentler speed multipliers above and keep resting tilts static for crisp touch performance.
- On **hero headline overlay**, set `pointer-events-none` on the full-width wrapper and `pointer-events-auto` only on text/CTA elements so empty space never blocks clicks on the floating top-right jar.
- Always honor `prefers-reduced-motion: reduce`: neutralize entrance keyframes, skip `--hero-progress` updates, and lock jars to their resting tilt angles.

---

## 7. Interactive Storefront State & Data Conventions

- **Client Persistence**: Store cart items (`rogue_rosy_cart_v1`) and newsletter subscription (`rogue_rosy_newsletter_email`) in `localStorage` for instant demo persistence.
- **Pricing & Shipping Rules**: Single jar `$14`, 3-pack bundle `$36` (`Save $6`), Monthly Box `$32` (`3 jars / month`), Quarterly Box `$35` (`3 jars / 3 months`). Standard shipping is `$6`, unlocked **Free** at `$40+` or with any subscription box.
- **Box Builder**: Enforce `0..3` per flavor and exact total of `3` jars before enabling `Add Box to Cart`.
- **Checkout & Contact Validation**: Validate required fields, email format, message length, and explicit **21+ age confirmation** checkbox (`5% ABV` product); display inline `#ecff00` `role="alert"` messages and a clear demo confirmation screen (resetting step state when closing via either button or `Escape`).

---

## 8. Quality & Verification Checklist

- **Typography**: All 3 font families (`Prosa GT`, `Coolvetica rg`, `Quicksand`) loaded with zero fallback swaps; eyebrows clear `Prosa GT` uppercase tops cleanly (`mb-4`+).
- **Zero Overflow**: `document.documentElement.scrollWidth === window.innerWidth` at both `1440×900` desktop and `390×844` mobile.
- **Zero Dead Clicks & Click Interception**: Every hero jar, nav item, flavor CTA, press card, Instagram trigger, footer link, and modal/cart control executes its action without `{ force: true }`.
- **Scroll Verification**: `html.lenis` active, hero jars displace at distinct `translate3d` Y values and tilt angles while scrolling, `lenis-stopped` engages while overlays are open, `Shop Now` and `Back to top` land precisely on target, and Flavors curtain-wipe borders stay aligned.
- **Accessibility**: Single semantic `<h1>` (visually hidden `sr-only` if artwork headline is rendered), visible `2px solid #ecff00` `:focus-visible` outlines, descriptive `alt` text on all assets, `Escape` closes all overlays, and `prefers-reduced-motion` respected.
- **Clean Assets**: Self-hosted fonts (`/public/fonts`) and verified local images (`/public/assets`) with zero broken URLs or runtime console errors.
