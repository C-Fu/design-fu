/* ==========================================================================
   D-Fu — FLIP Morphing Engine, 31 Design Languages & Interactive Controls
   ========================================================================== */

(() => {
  "use strict";

  const THEMES = [
    {
      id: "minimalism",
      name: "Minimalism",
      font: "Inter",
      layout: "Centered Airy",
      effect: "Whisper Hairline",
      palette: "Monochrome Slate",
      desc: "Generous negative space, hairline dividers, quiet monochrome restraint, and effortless typographic clarity."
    },
    {
      id: "maximalism",
      name: "Maximalism",
      font: "Syne",
      layout: "4-Col Saturated",
      effect: "Gold Offset & Glow",
      palette: "Royal Plum & Magenta",
      desc: "Abundant color, layered gradients, bold multi-column spans, and unapologetic visual energy."
    },
    {
      id: "swiss-design",
      name: "Swiss Design",
      font: "Inter Tight",
      layout: "Asymmetric Modular",
      effect: "Hard Grid Rules",
      palette: "Signal Red & Paper",
      desc: "International Typographic Style built on mathematical grids, flush-left hierarchy, and sharp 0px corners."
    },
    {
      id: "brutalism",
      name: "Brutalism",
      font: "JetBrains Mono",
      layout: "Raw 2-Col Stack",
      effect: "Exposed Borders",
      palette: "Concrete & Cobalt",
      desc: "Unvarnished structural honesty with raw monospace type, stark 3px borders, and zero ornamentation."
    },
    {
      id: "surrealism",
      name: "Surrealism",
      font: "Cormorant Garamond",
      layout: "Inverted Dream",
      effect: "Warped Organic Radii",
      palette: "Twilight & Amber",
      desc: "Dreamlike twilight gradients, unexpected element ordering, and sculptural asymmetric corners."
    },
    {
      id: "dieter-rams-braun",
      name: "Dieter Rams Braun",
      font: "Space Grotesk",
      layout: "Precision 50/50",
      effect: "Tactile Bevel",
      palette: "Warm Stone & Orange",
      desc: "Less, but better: functional industrial clarity, matte stone surfaces, and a single signal-orange accent."
    },
    {
      id: "neo-brutalism",
      name: "Neo-Brutalism",
      font: "Space Grotesk",
      layout: "Candy Grid",
      effect: "Hard 6px Shadow",
      palette: "Pastel Pop & Ink",
      desc: "High-contrast 3px ink outlines paired with crisp offset drop shadows and playful pastel card fills."
    },
    {
      id: "neo-classical",
      name: "Neo-Classical",
      font: "Cinzel",
      layout: "Symmetrical Monument",
      effect: "Classical Relief",
      palette: "Marble & Bronze",
      desc: "Architectural symmetry, engraved Roman capitals, warm marble tones, and timeless proportion."
    },
    {
      id: "neomorphism",
      name: "Neomorphism",
      font: "Plus Jakarta Sans",
      layout: "Extruded Soft UI",
      effect: "Dual Light/Dark Shadow",
      palette: "Cool Alabaster",
      desc: "Borderless surfaces that appear gently pressed or extruded from a single continuous matte plane."
    },
    {
      id: "scrapbook",
      name: "Scrapbook",
      font: "Caveat",
      layout: "Tilted Polaroid",
      effect: "Dashed Paper & Grain",
      palette: "Kraft & Terracotta",
      desc: "Tactile kraft paper, slightly tilted cards, dashed stitching, and warm handwritten personality."
    },
    {
      id: "grassmorphism",
      name: "Grassmorphism",
      font: "Outfit",
      layout: "Botanical Frosted",
      effect: "Backdrop Blur 18px",
      palette: "Emerald & Mint Glass",
      desc: "Translucent frosted glass panels floating over lush, living botanical emerald and sage light orbs."
    },
    {
      id: "claymorphism",
      name: "Claymorphism",
      font: "Outfit",
      layout: "Puffy 3D Cards",
      effect: "Inner + Outer Pillow",
      palette: "Periwinkle & Coral",
      desc: "Playful, inflated 3D clay surfaces with ultra-rounded corners and soft inner specular highlights."
    },
    {
      id: "bento-grid",
      name: "Bento Grid",
      font: "Plus Jakarta Sans",
      layout: "4-Col Bento Mosaic",
      effect: "Soft Elevation",
      palette: "Studio White & Azure",
      desc: "Modular, tightly packed multi-span tiles inspired by Japanese bento boxes and modern product showcases."
    },
    {
      id: "pixel-art",
      name: "Pixel Art",
      font: "Press Start 2P",
      layout: "8-Bit Console",
      effect: "Stepped Pixel Shadow",
      palette: "Retro Cartridge",
      desc: "Crisp 0px corners, stepped 8-bit shadows, pixel gridlines, and nostalgic arcade typography."
    },
    {
      id: "conceptual-sketch",
      name: "Conceptual Sketch",
      font: "Architects Daughter",
      layout: "Drafting Blueprint",
      effect: "Hand-Inked Outlines",
      palette: "Drafting Paper & Ink",
      desc: "An architectural notebook come to life with blueprint gridlines, organic ink borders, and red-pen highlights."
    },
    {
      id: "luxury-typography",
      name: "Luxury Typography",
      font: "Playfair Display",
      layout: "Centered Atelier",
      effect: "Champagne Glow",
      palette: "Obsidian & Gold",
      desc: "High-contrast editorial serifs set against deep obsidian black with restrained champagne-gold accents."
    },
    {
      id: "editorial-design",
      name: "Editorial Design",
      font: "Instrument Serif",
      layout: "2-Col Magazine",
      effect: "Print Hairlines",
      palette: "Newsprint & Crimson",
      desc: "Classic print publication pacing with crisp 1px rules, generous serif headlines, and asymmetric columns."
    },
    {
      id: "y2k-aesthetic",
      name: "Y2K Aesthetic",
      font: "Audiowide",
      layout: "Chrome Gloss",
      effect: "Specular Bevel",
      palette: "Ice Blue & Hot Pink",
      desc: "Turn-of-the-millennium optimism with metallic gradients, pill-shaped buttons, and playful cyber-pop."
    },
    {
      id: "ethereal",
      name: "Ethereal",
      font: "Cormorant Garamond",
      layout: "Floating Mist",
      effect: "Translucent Aura",
      palette: "Lavender & Pearl",
      desc: "Weightless translucent cards drifting through pastel aurora mist with delicate serif elegance."
    },
    {
      id: "bohemian",
      name: "Bohemian",
      font: "Playfair Display",
      layout: "Organic Flow",
      effect: "Warm Earth Shadow",
      palette: "Terracotta & Sand",
      desc: "Sun-baked clay, natural linen, asymmetrical leaf-like radii, and relaxed artistic warmth."
    },
    {
      id: "dark-mode-ui",
      name: "Dark Mode UI",
      font: "Inter",
      layout: "Precision Dark",
      effect: "Subtle 1px Rim",
      palette: "Zinc & Indigo",
      desc: "Crisp low-glare developer interface with deep zinc surfaces, subtle rim lighting, and focused contrast."
    },
    {
      id: "cyberpunk",
      name: "Cyberpunk",
      font: "Orbitron",
      layout: "2-Col Angled HUD",
      effect: "Neon Cyan & Scanlines",
      palette: "Acid Yellow & Void",
      desc: "High-tech dystopian HUD with chamfered corners, CRT scanlines, and electric neon cyan/crimson."
    },
    {
      id: "anthromorphic",
      name: "Anthromorphic",
      font: "Outfit",
      layout: "Human-Centered Curve",
      effect: "Warm Pebble Shadow",
      palette: "Sienna & Warm Linen",
      desc: "Biomimetic, human-scale proportions with soft organic 40px curves and comforting skin-and-clay tones."
    },
    {
      id: "victorian",
      name: "Victorian",
      font: "Cinzel",
      layout: "Centered Parlor",
      effect: "Double Brass Frame",
      palette: "Burgundy & Antique Gold",
      desc: "Ornate parlor sophistication featuring double-lined brass borders, deep burgundy velvet, and formal symmetry."
    },
    {
      id: "cybercore",
      name: "Cybercore",
      font: "Share Tech Mono",
      layout: "Terminal Matrix",
      effect: "Phosphor Glow & Grid",
      palette: "Phosphor Green",
      desc: "Raw terminal telemetry with phosphor-green monospace type, coordinate grids, and CRT scanline texture."
    },
    {
      id: "synthwave",
      name: "Synthwave",
      font: "Audiowide",
      layout: "Outrun Horizon",
      effect: "Dual Neon Glow",
      palette: "Ultraviolet & Laser",
      desc: "1980s retro-futurism bathed in magenta laser grids, ultraviolet depth, and electric cyan borders."
    },
    {
      id: "graffiti",
      name: "Graffiti",
      font: "Rubik Spray Paint",
      layout: "Street Stagger",
      effect: "Neon Pink Drop",
      palette: "Asphalt & Lime Spray",
      desc: "Urban street-art energy with spray-painted display type, marker copy, and punchy neon-lime accents."
    },
    {
      id: "gothic",
      name: "Gothic",
      font: "UnifrakturMaguntia",
      layout: "Cathedral Nocturne",
      effect: "Deep Velvet Shadow",
      palette: "Obsidian & Crimson",
      desc: "Dramatic blackletter display typography paired with cathedral obsidian and deep crimson velvet."
    },
    {
      id: "mixed-media",
      name: "Mixed Media",
      font: "Syne",
      layout: "Collage Cutout",
      effect: "Multi-Texture Pop",
      palette: "Zine Yellow & Coral",
      desc: "An eclectic studio collage combining zine cutouts, varied border styles, and unexpected color blocks."
    },
    {
      id: "wabi-sabi",
      name: "Wabi Sabi",
      font: "Instrument Serif",
      layout: "Imperfect Calm",
      effect: "Ceramic Grain",
      palette: "Moss & Raw Clay",
      desc: "Finding beauty in imperfection through organic asymmetric radii, muted moss tones, and quiet calm."
    },
    {
      id: "frutiger-aero",
      name: "Frutiger Aero",
      font: "Outfit",
      layout: "Aqua Sky Gloss",
      effect: "Glossy Glass & Specular",
      palette: "Sky Cyan & Eco Lime",
      desc: "Mid-2000s humanist futurism with glossy aqua gradients, specular glass highlights, and optimistic sky tones."
    }
  ];

  // DOM References
  const root = document.documentElement;
  const selectEl = document.getElementById("theme-select");
  const colorSelectEl = document.getElementById("color-select");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnRandom = document.getElementById("btn-random");
  const btnPrevInline = document.getElementById("btn-prev-inline");
  const btnNextInline = document.getElementById("btn-next-inline");
  const footerRandom = document.getElementById("footer-random");
  const footerTop = document.getElementById("footer-top");

  const metaName = document.getElementById("meta-name");
  const metaIndex = document.getElementById("meta-index");
  const metaFont = document.getElementById("meta-font");
  const metaLayout = document.getElementById("meta-layout");
  const metaEffect = document.getElementById("meta-effect");

  const dnaTitle = document.getElementById("dna-title");
  const dnaDesc = document.getElementById("dna-desc");
  const dnaDisplayFont = document.getElementById("dna-display-font");
  const dnaLayoutMode = document.getElementById("dna-layout-mode");
  const dnaSurfaceFx = document.getElementById("dna-surface-fx");
  const dnaPalette = document.getElementById("dna-palette");
  const footerThemeBadge = document.getElementById("footer-theme-badge");

  const toastEl = document.getElementById("ui-toast");
  const toastMsg = document.getElementById("toast-msg");

  let currentIndex = 0;
  let currentPaletteIndex = 0;
  let appliedPaletteVars = [];
  let morphDurationMs = 750;
  let toastTimer = null;

  function getPalettesForTheme(themeId) {
    const map = window.DFU_PALETTES || window.VERSA_PALETTES || {};
    return map[themeId] || [{ id: "default", name: "Signature Palette", vars: {} }];
  }

  function clearPaletteVars() {
    appliedPaletteVars.forEach((prop) => root.style.removeProperty(prop));
    appliedPaletteVars = [];
  }

  function populateColorSelect(themeId, activeIdx = 0) {
    const palettes = getPalettesForTheme(themeId);
    colorSelectEl.innerHTML = "";
    palettes.forEach((pal, idx) => {
      const opt = document.createElement("option");
      opt.value = pal.id;
      opt.textContent = pal.name;
      colorSelectEl.appendChild(opt);
    });
    const safePalIdx = Math.min(Math.max(0, activeIdx), palettes.length - 1);
    colorSelectEl.value = palettes[safePalIdx].id;
    return safePalIdx;
  }

  function applyPalette(paletteIdx, announce = true) {
    const theme = THEMES[currentIndex];
    const palettes = getPalettesForTheme(theme.id);
    const safeIdx = Math.min(Math.max(0, paletteIdx), palettes.length - 1);
    const palette = palettes[safeIdx];
    currentPaletteIndex = safeIdx;

    clearPaletteVars();
    if (palette.vars) {
      Object.entries(palette.vars).forEach(([prop, val]) => {
        root.style.setProperty(prop, val);
        appliedPaletteVars.push(prop);
      });
    }

    colorSelectEl.value = palette.id;
    dnaPalette.textContent = palette.name;
    footerThemeBadge.textContent = `Active: ${theme.name} (${palette.name})`;

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", `#theme=${theme.id}&palette=${palette.id}`);
    }

    if (announce) {
      showToast(`Coloring: ${palette.name}`);
    }
  }

  // Populate Dropdown
  THEMES.forEach((theme, idx) => {
    const opt = document.createElement("option");
    opt.value = theme.id;
    opt.textContent = `${String(idx + 1).padStart(2, "0")}. ${theme.name}`;
    selectEl.appendChild(opt);
  });

  // Show Toast
  function showToast(message) {
    toastMsg.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  // FLIP (First, Last, Invert, Play) Layout Morphing Engine
  function applyThemeWithFlip(index, announce = true, paletteIndex = 0) {
    const safeIndex = ((index % THEMES.length) + THEMES.length) % THEMES.length;
    const theme = THEMES[safeIndex];
    currentIndex = safeIndex;

    const flipTargets = Array.from(document.querySelectorAll("[data-flip]"));
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. FIRST: Record bounding boxes before theme change
    const firstRects = new Map();
    if (!prefersReduced) {
      flipTargets.forEach((el) => {
        el.style.transition = "none";
        el.style.transform = "";
        firstRects.set(el, el.getBoundingClientRect());
      });
    }

    // 2. Apply new theme & palette
    clearPaletteVars();
    root.setAttribute("data-theme", theme.id);
    selectEl.value = theme.id;
    const resolvedPalIdx = populateColorSelect(theme.id, paletteIndex);
    applyPalette(resolvedPalIdx, false);

    // Update UI metadata
    metaName.textContent = theme.name;
    metaIndex.textContent = `${String(safeIndex + 1).padStart(2, "0")} / ${THEMES.length}`;
    metaFont.textContent = theme.font;
    metaLayout.textContent = theme.layout;
    metaEffect.textContent = theme.effect;

    dnaTitle.textContent = theme.name;
    dnaDesc.textContent = theme.desc;
    dnaDisplayFont.textContent = theme.font;
    dnaLayoutMode.textContent = theme.layout;
    dnaSurfaceFx.textContent = theme.effect;

    // 3. LAST & INVERT: Measure new boxes and invert delta
    if (!prefersReduced) {
      const movingEls = [];
      flipTargets.forEach((el) => {
        const first = firstRects.get(el);
        const last = el.getBoundingClientRect();
        if (!first || last.width === 0 || last.height === 0) return;

        const dx = first.left - last.left;
        const dy = first.top - last.top;
        const sx = first.width / last.width;
        const sy = first.height / last.height;

        const moved = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5;
        const resized = Math.abs(sx - 1) > 0.015 || Math.abs(sy - 1) > 0.015;

        if (moved || resized) {
          el.style.willChange = "transform";
          el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
          movingEls.push(el);
        } else {
          el.style.transition = "";
          el.style.transform = "";
        }
      });

      // Force synchronous reflow so browser registers inverted state
      if (movingEls.length > 0) {
        void document.body.offsetHeight;

        // 4. PLAY: Animate to natural final location
        requestAnimationFrame(() => {
          movingEls.forEach((el) => {
            el.style.transition = `transform ${morphDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
            el.style.transform = "";
          });

          setTimeout(() => {
            movingEls.forEach((el) => {
              el.style.transition = "";
              el.style.willChange = "";
            });
          }, morphDurationMs + 60);
        });
      }
    }

    if (announce) {
      showToast(`Morphed to ${theme.name}`);
    }
  }

  function stepTheme(delta) {
    applyThemeWithFlip(currentIndex + delta, true);
  }

  function randomTheme() {
    let next = Math.floor(Math.random() * THEMES.length);
    if (next === currentIndex && THEMES.length > 1) {
      next = (next + 1) % THEMES.length;
    }
    applyThemeWithFlip(next, true);
  }

  // Event Listeners: Topbar & Inline Navigation
  selectEl.addEventListener("change", (e) => {
    const idx = THEMES.findIndex((t) => t.id === e.target.value);
    if (idx !== -1) applyThemeWithFlip(idx, true, 0);
  });

  colorSelectEl.addEventListener("change", (e) => {
    const palettes = getPalettesForTheme(THEMES[currentIndex].id);
    const pIdx = palettes.findIndex((p) => p.id === e.target.value);
    if (pIdx !== -1) applyPalette(pIdx, true);
  });

  btnPrev.addEventListener("click", () => stepTheme(-1));
  btnNext.addEventListener("click", () => stepTheme(1));
  btnRandom.addEventListener("click", randomTheme);

  btnPrevInline.addEventListener("click", () => stepTheme(-1));
  btnNextInline.addEventListener("click", () => stepTheme(1));
  footerRandom.addEventListener("click", () => {
    randomTheme();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  footerTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Keyboard Shortcuts
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowLeft") {
      stepTheme(-1);
    } else if (e.key === "ArrowRight") {
      stepTheme(1);
    } else if (e.key === "r" || e.key === "R") {
      randomTheme();
    }
  });

  // Hero Demo Toast Button
  document.getElementById("btn-demo-toast").addEventListener("click", () => {
    showToast(`Live notification in ${THEMES[currentIndex].name} style`);
  });

  // Component Playground: Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((p) => {
        p.classList.toggle("active", p.id === `tab-${target}`);
      });
    });
  });

  // Component Playground: Ambient Toggle
  const toggleAmbient = document.getElementById("toggle-ambient");
  toggleAmbient.addEventListener("click", () => {
    const isOn = toggleAmbient.classList.toggle("on");
    toggleAmbient.setAttribute("aria-checked", String(isOn));
    document.body.classList.toggle("ambient-paused", !isOn);
    showToast(isOn ? "Ambient breathing enabled" : "Ambient breathing paused");
  });

  // Component Playground: Morph Speed Slider
  const speedSlider = document.getElementById("morph-speed");
  const speedReadout = document.getElementById("speed-readout");
  speedSlider.addEventListener("input", (e) => {
    morphDurationMs = Number(e.target.value);
    speedReadout.textContent = `${morphDurationMs}ms`;
    root.style.setProperty("--morph-duration", `${morphDurationMs}ms`);
  });

  // Component Playground: Progress Boost
  const btnBoost = document.getElementById("btn-boost");
  const labProgress = document.getElementById("lab-progress");
  let progressVal = 65;
  btnBoost.addEventListener("click", () => {
    progressVal = progressVal >= 100 ? 25 : Math.min(100, progressVal + 10);
    labProgress.style.width = `${progressVal}%`;
  });

  // Component Playground: Form Submit
  document.getElementById("sample-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("demo-email").value.trim() || "teammate";
    showToast(`Invitation queued for ${email}`);
    e.target.reset();
  });

  // Pricing: Monthly / Annual Toggle
  const toggleBilling = document.getElementById("toggle-billing");
  const lblMonthly = document.getElementById("lbl-monthly");
  const lblAnnual = document.getElementById("lbl-annual");
  const priceVals = document.querySelectorAll(".price-amount .val");

  toggleBilling.addEventListener("click", () => {
    const annual = toggleBilling.classList.toggle("on");
    toggleBilling.setAttribute("aria-checked", String(annual));
    lblMonthly.classList.toggle("active", !annual);
    lblAnnual.classList.toggle("active", annual);

    priceVals.forEach((el) => {
      el.textContent = annual ? el.dataset.annual : el.dataset.monthly;
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Living Telemetry Pulse
  const liveVelocity = document.getElementById("live-velocity");
  const harmonyPct = document.getElementById("harmony-pct");
  const harmonyBar = document.getElementById("harmony-bar");
  setInterval(() => {
    if (document.body.classList.contains("ambient-paused")) return;
    const vel = (96.5 + Math.random() * 3.3).toFixed(1);
    const harm = Math.floor(88 + Math.random() * 11);
    liveVelocity.textContent = `${vel}%`;
    harmonyPct.textContent = `${harm}%`;
    harmonyBar.style.width = `${harm}%`;
  }, 3400);

  // Initialize from URL hash if present
  const hashMatch = window.location.hash.match(/theme=([a-z0-9-]+)/);
  const palMatch = window.location.hash.match(/palette=([a-z0-9-]+)/);
  if (hashMatch) {
    const foundIdx = THEMES.findIndex((t) => t.id === hashMatch[1]);
    if (foundIdx !== -1) {
      let palIdx = 0;
      if (palMatch) {
        const pals = getPalettesForTheme(THEMES[foundIdx].id);
        const foundPal = pals.findIndex((p) => p.id === palMatch[1]);
        if (foundPal !== -1) palIdx = foundPal;
      }
      applyThemeWithFlip(foundIdx, false, palIdx);
      return;
    }
  }
  applyThemeWithFlip(0, false, 0);
})();
