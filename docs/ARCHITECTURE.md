# Architecture Guide

> **Language:** **English** | [Bahasa Melayu (ms-MY)](ARCHITECTURE.ms-MY.md)
>
> **Documentation Index:** [README (EN)](../README.md) · [README (ms-MY)](../README.ms-MY.md) · **Architecture Guide (EN)** · [Panduan Seni Bina (ms-MY)](ARCHITECTURE.ms-MY.md) · [Implementation Guide (EN)](IMPLEMENTATION_GUIDE.md) · [Panduan Pelaksanaan (ms-MY)](IMPLEMENTATION_GUIDE.ms-MY.md)

This document explains how **D-Fu (Design-Fu by C-Fu)** achieves real-time morphing across 31 design languages, 124 coloring styles, living background animations, and the scroll-driven `Modernize` short-film mode—without any build step or external JS dependencies.

---

## 1. Layered Design Token System

All visual properties are driven by CSS Custom Properties declared on `:root` in [`styles.css`](../styles.css) and overridden per aesthetic via `[data-theme="..."]` selectors on `<html>` in [`themes.css`](../themes.css).

### Token Categories

| Category | CSS Variables | Purpose |
| :--- | :--- | :--- |
| **Palette** | `--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--accent`, `--accent-contrast`, `--topbar-bg` | Controls canvas, card surfaces, typography contrast, and interactive accents |
| **Typography** | `--font-display`, `--font-body`, `--font-mono`, `--letter-spacing-display`, `--text-transform-display` | Pairs 22 Google Fonts across grotesques, serifs, blackletter, pixel, and handwritten faces |
| **Borders & Radii** | `--border-color`, `--border-width`, `--border-style`, `--radius`, `--radius-sm`, `--radius-pill` | Morphs from `0px` brutalist/Swiss corners to `32px` Claymorphism or `36px 8px` Surrealist curves |
| **Elevation & Glass** | `--shadow`, `--shadow-hover`, `--backdrop-blur` | Switches between flat print hairlines, hard offset shadows, dual neomorphic shadows, and frosted glass |
| **Ambient Layer** | `--orb-1-color`, `--orb-2-color`, `--orb-3-color`, `--orb-opacity`, `--grid-opacity`, `--grid-color`, `--grid-size`, `--scanline-opacity`, `--grain-opacity` | Controls background orbs, blueprint/retro grids, CRT scanlines, and paper grain |
| **Motion** | `--morph-duration`, `--morph-ease` | Synchronizes CSS property transitions with the FLIP engine (adjustable live via `#morph-speed`) |

---

## 2. How Coloring Styles Override Themes (`palettes.js` + `app.js`)

Each of the 31 design languages has 4 curated coloring styles in `window.DFU_PALETTES` ([`palettes.js`](../palettes.js)):

1. **Index `0` (Signature Palette)** sets `vars: {}` so the base `[data-theme="..."]` CSS rules in `themes.css` apply untouched.
2. **Indices `1–3` (Alternative Palettes)** provide targeted CSS variable overrides (e.g., `--bg`, `--surface`, `--accent`, `--border-color`, `--topbar-bg`).
3. When `applyPalette()` runs in [`app.js`](../app.js), it first clears any previously applied inline properties (`appliedPaletteVars`) from `document.documentElement.style`, then applies the new palette's `vars`. Because `styles.css` defines smooth CSS transitions on `background`, `color`, `border-color`, and `box-shadow`, colors morph fluidly without layout jumps.

---

## 3. Spatial FLIP Layout Morphing Engine

Changing CSS variables alone only changes *style*. To make elements **physically relocate and resize** between design languages (and when toggling `Modernize` / `Simplify`), D-Fu uses the **FLIP** (**F**irst, **L**ast, **I**nvert, **P**lay) technique on every element tagged with `data-flip`.

### Step-by-Step Execution (`applyThemeWithFlip` in `app.js`)

1. **FIRST**: Before changing `data-theme`, record `el.getBoundingClientRect()` for every `[data-flip]` element (after clearing any active inline `transform` / `transition`).
2. **APPLY**: Set `document.documentElement.setAttribute("data-theme", theme.id)` and apply the active palette. CSS Grid rules in `themes.css` immediately reflow elements into their new positions (e.g., `.hero-visual { order: -1; }`, `.features-grid { grid-template-columns: repeat(4, 1fr); }`, `.feat-1 { grid-column: span 2; grid-row: span 2; }`).
3. **LAST & INVERT**: Measure each element's new `getBoundingClientRect()`. Compute the spatial delta:
   - `dx = first.left - last.left`
   - `dy = first.top - last.top`
   - `sx = first.width / last.width`
   - `sy = first.height / last.height`
   If the element moved or resized beyond a small threshold (`0.5px` / `0.015` scale), apply the inverse transform (`translate(dx, dy) scale(sx, sy)`) with `transition: none` so it visually stays at its *old* position.
4. **PLAY**: Trigger a synchronous reflow (`void document.body.offsetHeight`), then inside `requestAnimationFrame`, set `el.style.transition = "transform <duration> cubic-bezier(0.22, 1, 0.36, 1)"` and clear `el.style.transform = ""`. The browser GPU-animates every card, header, and widget smoothly to its new home.

All FLIP animations respect `@media (prefers-reduced-motion: reduce)`.

---

## 4. Living Animated Background Architecture

Every single design language and coloring style has a living background composed of four stacked layers inside `.ambient-layer` (`position: fixed; inset: 0; pointer-events: none; z-index: 0;`):

1. **`.ambient-breath` (Universal Tonal Drift)**:
   Uses CSS `color-mix(in srgb, ...)` to blend `var(--bg)` with `8%–12%` of `var(--accent)`, `var(--surface-2)`, and `var(--text)` across a `220% × 220%` canvas animated by `@keyframes bgFluidDrift` (`14s ease-in-out infinite alternate`). Even strictly monochrome themes (Minimalism, Swiss Design, Brutalism, Dark Mode UI) exhibit a subtle, organic 5–10% tonal breath.
2. **`body` Gradient Flow (`bgGradientFlow`)**:
   `body` uses `background: var(--bg); background-size: 200% 200%;` animated over `18s`, so multi-stop gradient themes like `Frutiger Aero` flow continuously.
3. **`.ambient-orb` (`orb-1`, `orb-2`, `orb-3`)**:
   Blurred radial orbs animated with `floatOrb1`–`floatOrb3`, whose colors and opacity (`--orb-opacity`) adapt per theme.
4. **Atmospheric Overlays**:
   `.ambient-grid` (Swiss, Sketch, Cybercore, Synthwave), `.ambient-scanlines` (Cyberpunk, Cybercore), and `.ambient-grain` (Scrapbook, Graffiti, Mixed Media, Wabi Sabi).

Toggling **Ambient Breathing** (`#toggle-ambient`) adds `body.ambient-paused`, which sets `animation-play-state: paused !important` across `body`, `.ambient-breath`, `.ambient-orb`, `.pulse-dot`, and `.spark-bars span`.

---

## 5. Cinema Mode (`Modernize` / `Simplify`)

Clicking `#btn-modernize` invokes `toggleCinemaMode()` in [`cinema.js`](../cinema.js), which runs a FLIP transition while toggling `body.cinema-mode`:

- **Per-Theme Film Profiles (`CINEMA_PROFILES`)**: Each of the 31 design languages defines a historical era tag (`era`), a scene transition style (`crossfade`, `curtain-swipe`, `iris-wipe`, `crt-scan-wipe`, `pixel-step`, `ink-dissolve`, or `prism-glide` via `data-cinema-transition` on `<body>`), and 5 short, declarative act subtitles.
- **Pinned Scroll Stages**: On viewports `>= 900px`, `.hero-section`, `.features-section`, and `.pricing-section` expand to `122vh–145vh` while their inner wrappers (`.hero-layout`, `.features-pin-wrap`, `.pricing-pin-wrap`) stick to the viewport (`position: sticky`).
- **Parallax Depth Layers**: `updateCinemaOnScroll()` computes scroll offsets inside `requestAnimationFrame` and updates `--px-fg`, `--px-mid`, and `--px-bg` on `:root`.
- **Typed-In Letterbox Subtitles**: Entering a new Act triggers `typeSubtitle()`, which types the active language's caption character-by-character into `#cinema-subtitle` inside `.cinema-letterbox-bottom`.
- **Count-Up Specs**: Reaching Act III (`#playground`) triggers `animateCountUpSpecs()` with an ease-out cubic curve on `#cinema-specs .spec-num` (`31`, `124`, `60fps`, `100%`).
- **3D Multi-Angle Pricing Reveal**: Scrolling through Act IV (`#pricing`) sweeps `--pricing-ry` (`-7deg` → `+5deg`), `--pricing-rx`, and `--pricing-scale` across `.pricing-grid` (`perspective: 1400px`).
- **Live Theme Adaptation**: A `MutationObserver` on `<html data-theme>` automatically updates `data-cinema-transition`, `#cinema-era`, and re-types the active subtitle if the user switches design languages while in Cinema Mode.
