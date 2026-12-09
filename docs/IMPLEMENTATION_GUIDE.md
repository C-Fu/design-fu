# Implementation Guide

> **Language:** **English** | [Bahasa Melayu (ms-MY)](IMPLEMENTATION_GUIDE.ms-MY.md)
>
> **Documentation Index:** [README (EN)](../README.md) · [README (ms-MY)](../README.ms-MY.md) · [Architecture Guide (EN)](ARCHITECTURE.md) · [Panduan Seni Bina (ms-MY)](ARCHITECTURE.ms-MY.md) · **Implementation Guide (EN)** · [Panduan Pelaksanaan (ms-MY)](IMPLEMENTATION_GUIDE.ms-MY.md)

Want to bring **D-Fu's** multi-aesthetic morphing, living backgrounds, or short-film scroll choreography into your own project? This guide walks through each pattern with copy-ready recipes.

---

## 1. Implementing the FLIP Layout Morph in Your Own Project

You can drop the FLIP morphing pattern into any HTML/CSS/JS site—or into a React/Vue component—in under 40 lines of JavaScript.

### Step 1: Mark Morphable Elements

Add `data-flip` to every card, container, or text block that changes position or size when your state/theme changes:

```html
<section class="grid" data-theme="default">
  <article class="card card-a" data-flip="a">Card A</article>
  <article class="card card-b" data-flip="b">Card B</article>
</section>
```

> **Tip:** Always set `transform-origin: top left;` on `[data-flip]` elements in CSS so scale math (`first.width / last.width`) aligns from the exact same origin as `getBoundingClientRect().left/top`.

### Step 2: Run FLIP Around Your State Change

```js
function morphLayout(applyStateChange, durationMs = 750) {
  const targets = Array.from(document.querySelectorAll("[data-flip]"));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. FIRST
  const firstRects = new Map();
  if (!reduced) {
    targets.forEach((el) => {
      el.style.transition = "none";
      el.style.transform = "";
      firstRects.set(el, el.getBoundingClientRect());
    });
  }

  // 2. Mutate DOM / classes / data-theme
  applyStateChange();

  if (reduced) return;

  // 3. LAST & INVERT
  const moving = [];
  targets.forEach((el) => {
    const first = firstRects.get(el);
    const last = el.getBoundingClientRect();
    if (!first || last.width === 0 || last.height === 0) return;

    const dx = first.left - last.left;
    const dy = first.top - last.top;
    const sx = first.width / last.width;
    const sy = first.height / last.height;

    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || Math.abs(sx - 1) > 0.015 || Math.abs(sy - 1) > 0.015) {
      el.style.willChange = "transform";
      el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
      moving.push(el);
    }
  });

  // 4. PLAY
  if (moving.length > 0) {
    void document.body.offsetHeight; // force synchronous reflow
    requestAnimationFrame(() => {
      moving.forEach((el) => {
        el.style.transition = `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        el.style.transform = "";
      });
      setTimeout(() => {
        moving.forEach((el) => {
          el.style.transition = "";
          el.style.willChange = "";
        });
      }, durationMs + 50);
    });
  }
}
```

---

## 2. Adding a Subtle Living Background to Any Design

Even minimalist or monochrome sites feel noticeably more alive when the background shifts by 5–10% over a slow 14-second cycle. Using CSS `color-mix()` lets the effect adapt automatically to any background and accent color:

```css
.ambient-breath {
  position: fixed;
  inset: -15%;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(circle at 22% 28%, color-mix(in srgb, var(--accent) 11%, transparent) 0%, transparent 55%),
    linear-gradient(
      125deg,
      color-mix(in srgb, var(--bg) 92%, var(--text) 8%) 0%,
      transparent 48%,
      color-mix(in srgb, var(--bg) 90%, var(--accent) 10%) 100%
    );
  background-size: 220% 220%;
  animation: bgFluidDrift 14s ease-in-out infinite alternate;
}

@keyframes bgFluidDrift {
  0%   { background-position: 0% 20%;   transform: scale(1);    opacity: 0.72; }
  50%  { background-position: 65% 55%;  transform: scale(1.04); opacity: 0.95; }
  100% { background-position: 100% 85%; transform: scale(1.02); opacity: 0.78; }
}
```

Ensure your main content wrapper has `position: relative; z-index: 1;` so it sits cleanly above `.ambient-breath`.

---

## 3. Adding a New Design Language & Coloring Styles to D-Fu

To add a 32nd design language to this repository:

1. **Define CSS Tokens & Layout Rules in [`themes.css`](../themes.css)**:
   ```css
   [data-theme="art-deco"] {
     --bg: #0f1419;
     --surface: #182026;
     --surface-2: #222d36;
     --text: #f5ebd6;
     --text-muted: #b8ab93;
     --accent: #e0b354;
     --accent-contrast: #0f1419;
     --border-color: rgba(224, 179, 84, 0.4);
     --border-width: 2px;
     --radius: 2px;
     --font-display: "Cinzel", serif;
     --font-body: "DM Sans", sans-serif;
   }
   /* Optional: relocate cards in this theme */
   [data-theme="art-deco"] .hero-visual { order: -1; }
   ```
2. **Add 4 Coloring Styles in [`palettes.js`](../palettes.js)**:
   Add an `"art-deco"` key to `window.DFU_PALETTES` with 4 objects (the first with `vars: {}` as the signature palette, and 3 alternatives).
3. **Register the Theme in [`app.js`](../app.js)**:
   Append the metadata object (`id`, `name`, `font`, `layout`, `effect`, `palette`, `desc`) to the `THEMES` array.
4. **Add a Cinema Profile in [`cinema.js`](../cinema.js)**:
   Add an `"art-deco"` entry to `CINEMA_PROFILES` with `transition`, `era`, and 5 short `acts` captions.

---

## 4. Implementing Scroll-Driven 3D Multi-Angle Reveals

To create the multi-angle reveal used on D-Fu's `#pricing` section:

1. Give the parent grid `perspective: 1400px; transform-style: preserve-3d;`.
2. Drive `--pricing-ry`, `--pricing-rx`, and `--pricing-scale` from scroll progress `p` (`0..1`) inside a `requestAnimationFrame`-throttled scroll listener:
   ```js
   const rect = sectionEl.getBoundingClientRect();
   const total = Math.max(1, rect.height - window.innerHeight * 0.45);
   const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - rect.top) / total));

   const ry = (-7 + p * 12).toFixed(2);
   const rx = (5 - Math.abs(p - 0.5) * 10).toFixed(2);
   const scale = (0.96 + Math.sin(p * Math.PI) * 0.04).toFixed(3);
   ```
3. Apply the variables on each card:
   ```css
   .price-card {
     transform: perspective(1200px) rotateX(var(--pricing-rx, 0deg)) rotateY(var(--pricing-ry, 0deg)) scale(var(--pricing-scale, 1));
   }
   ```

---

## 5. GitHub Pages Deployment Checklist

- Keep all `<link>` and `<script>` paths relative (`./styles.css`, `./app.js`).
- Include `.nojekyll` at the repository root so GitHub Pages serves files directly without Jekyll filtering.
- Use `window.history.replaceState(null, "", "#theme=...&palette=...")` (hash-based routing) rather than path-based routing so deep links never 404 on static hosting.
