# ANTIGRAVITY BUILD SPEC — 03: POCKET 01 INSTANT-PRINT CAMERA

## Target Stack & Hydrogen-Safe Constraints
- Build a standalone Vite + React + Tailwind CSS (or single-file HTML/CSS/JS) hardware product landing page in `03-pocket01-camera/`.
- **CRITICAL:** Keep the aesthetic joyful, tactile, and inspired by Teenage Engineering / Nintendo industrial pop on a bright chalk-white drafting grid (`#F8F9FA`). No dark mode, no neon purple gradients.
- Load Google Fonts: `Fredoka` (700) for playful rounded geometric headlines and `Space Mono` (400, 700) for technical badges and specs.

## Visual Reference & Assets (`/public/assets/`)
- **Visual Design Reference:** `/public/assets/hero-keyframe-ref.jpg` (match the exact depth layering where giant centered cobalt-blue `SNAP. PRINT. STICK.` sits **behind** the angled yellow POCKET 01 camera while the photo strip prints upward out of the top slot).
- **Transparent Parallax Layers (Generate these 4 RGBA PNGs in Antigravity):**
  1. `camera-body.png` — Marigold-yellow & white POCKET 01 camera with empty top slot isolated on transparent background.
  2. `photo-strip-curling.png` — Curling 3-frame glossy mini photo strip isolated on transparent background.
  3. `sticker-polaroid-dog.png` — Peeling mini instant-photo sticker of a happy dog isolated on transparent background.
  4. `sticker-polaroid-friends.png` — Peeling mini instant-photo sticker of friends isolated on transparent background.

## Color Tokens
- Chalk White Grid Canvas: `#F8F9FA`
- Cobalt Blue Primary: `#2563EB`
- Marigold Yellow Body: `#FFB800`
- Grid Hairline: `rgba(37, 99, 235, 0.12)`

## Page Sections & Interactive Mechanics
1. **Minimal Top Header:** Left cobalt-blue camera icon + `POCKET 01` wordmark; right monospace links `SPECS / FILM / PRE-ORDER` with an active status dot.
2. **240vh Scroll-Driven Print-Out Hero Stage:**
   - **Layer 1 (Grid Canvas):** `#F8F9FA` background with dashed `1px` architectural grid intersections.
   - **Layer 2 (Centered Background Headline, `z-index: 10`):** Giant 3-line centered `Fredoka` headline `SNAP. PRINT. STICK.` (`clamp(4.5rem, 11vw, 10.5rem)`, `line-height: 0.9`, `#2563EB`).
   - **Layer 3 (Printing Photo Strip, `z-index: 15`):** `photo-strip-curling.png` aligned directly with the camera's top slot—as the user scrolls down (or clicks a tactile **TEST SHUTTER** button), `translateY` slides the photo strip further upward out of the slot as if physically printing in real time!
   - **Layer 4 (Foreground Camera & Floating Stickers, `z-index: 20`):** `camera-body.png` positioned dead-center **in front of** `SNAP. PRINT. STICK.` with 3D mouse-tilt parallax, flanked by `sticker-polaroid-dog.png` and `sticker-polaroid-friends.png` drifting at independent parallax speeds.
   - **Layer 5 (Bottom-Right Action Cluster):** Pill spec tag `ZERO INK // 2-SEC PRINT` above a chunky tactile 3D cobalt-blue button `PRE-ORDER — $149`.
3. **Interactive Colorway & Film Cartridge Section:** Switch between **Marigold Yellow**, **Cobalt Blue**, and **Chalk White** editions, plus a ZINK sticky-back paper pack add-on selector wired to a slide-out Pre-Order Cart.
