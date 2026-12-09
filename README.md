<p align="center">
  <img src="DFu_animated.gif" alt="D-Fu Animated Logo" width="220" />
</p>

# D-Fu — Living Design Language Studio

> **Language:** **English** | [Bahasa Melayu (ms-MY)](README.ms-MY.md)

**Design-Fu by C-Fu** (`D-Fu`) is a living, breathing, animated one-page landing site built with **zero-build static HTML, CSS, and vanilla JavaScript** that morphs across **31 distinct design languages** and **124 curated coloring styles** in real time—complete with spatial FLIP layout transitions, living animated backgrounds, and a scroll-driven **`Modernize`** short-film mode.

Designed to deploy directly to **GitHub Pages** with zero bundlers, compilers, or runtime dependencies.

---

## Documentation

- **[Architecture Guide (English)](docs/ARCHITECTURE.md)** | **[Panduan Seni Bina (Bahasa Melayu)](docs/ARCHITECTURE.ms-MY.md)** — Detailed breakdown of the CSS token system, FLIP spatial morphing algorithm, living background layers, and Cinema Mode scroll engine.
- **[Implementation Guide (English)](docs/IMPLEMENTATION_GUIDE.md)** | **[Panduan Pelaksanaan (Bahasa Melayu)](docs/IMPLEMENTATION_GUIDE.ms-MY.md)** — Step-by-step instructions and code recipes for bringing multi-aesthetic FLIP morphing, animated backgrounds, and scroll-driven storytelling into your own sites or frameworks.

---

## Key Features

- **31 Design Languages** — Switch seamlessly between `Minimalism`, `Maximalism`, `Swiss Design`, `Brutalism`, `Surrealism`, `Dieter Rams Braun`, `Neo-Brutalism`, `Neo-Classical`, `Neomorphism`, `Scrapbook`, `Grassmorphism`, `Claymorphism`, `Bento Grid`, `Pixel Art`, `Conceptual Sketch`, `Luxury Typography`, `Editorial Design`, `Y2K Aesthetic`, `Ethereal`, `Bohemian`, `Dark Mode UI`, `Cyberpunk`, `Anthromorphic`, `Victorian`, `Cybercore`, `Synthwave`, `Graffiti`, `Gothic`, `Mixed Media`, `Wabi Sabi`, and `Frutiger Aero`.
- **124 Coloring Styles (4 per Design Language)** — Each design language includes 4 curated palettes in the `#color-select` dropdown, smoothly morphing `--bg`, `--surface`, `--accent`, `--border-color`, and ambient lighting.
- **Spatial FLIP Layout Morphing** — Elements (`[data-flip]`) physically glide, resize, and re-order across grid architectures (e.g., Bento mosaics, Swiss grids, centered monuments, inverted editorial splits) using a custom **First, Last, Invert, Play** engine.
- **Living Animated Backgrounds** — Every theme and palette features continuous, subtle background motion via `.ambient-breath` (`color-mix()` tonal drift) and `bgGradientFlow`, plus theme-specific orbs, grids, CRT scanlines, and grain.
- **`Modernize` / `Simplify` Short-Film Mode** — Toggles a cinematic, scroll-driven experience with pinned scenes, parallax depth layers, letterboxed typed-in subtitles, count-up technical specs, design-language-specific transitions, and a 3D multi-angle reveal of the Pricing section.
- **Interactive UI Component Lab** — Test live tabs, switches, range sliders, progress bars, forms, badges, billing toggles, and FAQ accordions under any aesthetic.
- **Shareable Deep Links & Keyboard Shortcuts** — URL hash synchronization (`#theme=victorian&palette=emerald-parlor`) plus `←` / `→` to step through themes and `R` for a random aesthetic.

---

## Project Structure

```text
design-fu/
├── index.html                 # Semantic one-page landing structure & Google Fonts
├── styles.css                 # Core layout, token defaults, living background & FLIP helpers
├── themes.css                 # 31 [data-theme="..."] definitions & spatial layout rules
├── palettes.js                # 124 coloring styles (4 per design language)
├── app.js                     # FLIP morphing engine, theme/palette switchers & UI lab
├── cinema.css                 # Short-film letterbox HUD, pinned acts, parallax & 3D pricing
├── cinema.js                  # Scroll choreography, 31 film profiles & typed subtitles
├── .nojekyll                  # Bypasses Jekyll processing on GitHub Pages
└── docs/
    ├── ARCHITECTURE.md        # Deep dive into tokens, FLIP math, cinema mode & animations
    ├── ARCHITECTURE.ms-MY.md  # Panduan Seni Bina (Bahasa Melayu)
    ├── IMPLEMENTATION_GUIDE.md# How to adopt these patterns in your own projects
    └── IMPLEMENTATION_GUIDE.ms-MY.md # Panduan Pelaksanaan (Bahasa Melayu)
```

---

## Quick Start

### Run Locally

Because everything uses standard relative paths (`./styles.css`, `./app.js`, etc.), any static HTTP server works:

```bash
# Python 3
python -m http.server 8095

# Or Node.js
npx serve .
```

Then open `http://localhost:8095` in your browser.

### Deploy to GitHub Pages

1. Push this repository to GitHub (e.g., `main` branch).
2. Go to **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
4. Your site will be live at `https://<username>.github.io/<repo>/` (the included `.nojekyll` file ensures all assets serve directly).

---

## Controls & Keyboard Shortcuts

| Control | Action |
| :--- | :--- |
| **Design Language Dropdown** (`#theme-select`) | Jump directly to any of the 31 design languages |
| **Coloring Style Dropdown** (`#color-select`) | Choose from 4 curated palettes for the active design language |
| **Prev / Next** (`←` / `→` keys) | Step backward or forward through all 31 aesthetics |
| **Random** (`R` key) | Jump to a random design language |
| **Design-Fu Source** (`#btn-source`) | Open the GitHub repository (`https://github.com/C-Fu/design-fu`) |
| **Modernize / Simplify** (`#btn-modernize`) | Morph into (or revert from) the scroll-driven short-film mode |
