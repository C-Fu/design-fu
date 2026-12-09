/* ==========================================================================
   VERSA — Cinema Director Engine ("Modernize" / "Simplify")
   Short-film scroll choreography, typed subtitles, parallax & multi-angle reveal
   ========================================================================== */

(() => {
  "use strict";

  const CINEMA_PROFILES = {
    "minimalism": {
      transition: "crossfade",
      era: "1960S REDUCTION",
      acts: [
        "Form follows intent. Nothing extra remains.",
        "Six quiet pillars. Space does the heavy lifting.",
        "Measured precision. Every number earned.",
        "Three tiers. Revealed without haste.",
        "Built to outlast the noise."
      ]
    },
    "maximalism": {
      transition: "prism-glide",
      era: "BAROQUE POP",
      acts: [
        "More is more. Every frame commands attention.",
        "Color, scale, and rhythm in full chorus.",
        "Abundance quantified. Zero restraint.",
        "Every angle saturated. Choose your stage.",
        "Quietly confident, loudly alive."
      ]
    },
    "swiss-design": {
      transition: "curtain-swipe",
      era: "ZURICH 1957",
      acts: [
        "The grid is the architecture. Clarity above all.",
        "Mathematical proportion. Flush-left discipline.",
        "Objective metrics. Zero ornament.",
        "Three plans. Aligned to the millimeter.",
        "Order endures."
      ]
    },
    "brutalism": {
      transition: "pixel-step",
      era: "RAW CONCRETE 1954",
      acts: [
        "Structure exposed. No polish, no apology.",
        "Honest surfaces. Heavy borders.",
        "Raw telemetry. Pure function.",
        "Plain terms. Direct commitment.",
        "What you see is what stands."
      ]
    },
    "surrealism": {
      transition: "ink-dissolve",
      era: "PARIS 1924",
      acts: [
        "Logic bends. Familiar shapes drift.",
        "Six fragments from a waking dream.",
        "Time and proportion, softly reordered.",
        "Three doorways. Step through any angle.",
        "The dream remembers its structure."
      ]
    },
    "dieter-rams-braun": {
      transition: "curtain-swipe",
      era: "FRANKFURT 1955",
      acts: [
        "Less, but better. Engineered for permanence.",
        "Six instruments. Each switch purposeful.",
        "Calibrated tolerances. Honest output.",
        "Three editions. Built like hardware.",
        "Good design is unobtrusive."
      ]
    },
    "neo-brutalism": {
      transition: "curtain-swipe",
      era: "DIGITAL ZINE",
      acts: [
        "Sharp ink. Unapologetic contrast.",
        "Six bold blocks. Hard shadows.",
        "High-voltage numbers. Zero blur.",
        "Three clear choices. Pick your edge.",
        "Loud form, quiet confidence."
      ]
    },
    "neo-classical": {
      transition: "iris-wipe",
      era: "CLASSICAL REVIVAL",
      acts: [
        "Symmetry in stone. Proportion as law.",
        "Six columns supporting a single hall.",
        "Inscribed figures. Timeless measure.",
        "Three orders. Viewed from every portico.",
        "Crafted for the long century."
      ]
    },
    "neomorphism": {
      transition: "crossfade",
      era: "SOFT EXTRUSION",
      acts: [
        "Sculpted from a single quiet plane.",
        "Light and shadow define the edge.",
        "Softly pressed. Precisely measured.",
        "Three reliefs. Seamless depth.",
        "Calmness you can almost touch."
      ]
    },
    "scrapbook": {
      transition: "ink-dissolve",
      era: "ANALOG ARCHIVE",
      acts: [
        "Cut, pinned, and kept by hand.",
        "Six Polaroids from the studio desk.",
        "Ink notes and real numbers.",
        "Three keepsakes. Turned in the light.",
        "Every imperfection tells a story."
      ]
    },
    "grassmorphism": {
      transition: "prism-glide",
      era: "BOTANICAL GLASS",
      acts: [
        "Light filtered through living frost.",
        "Six panes suspended in emerald mist.",
        "Translucent depth. Organic clarity.",
        "Three prisms. Tilted toward the sun.",
        "Breathe in. Look through."
      ]
    },
    "claymorphism": {
      transition: "prism-glide",
      era: "TACTILE 3D",
      acts: [
        "Soft geometry. Playful volume.",
        "Six sculpted forms with inner light.",
        "Friendly numbers. Zero sharp edges.",
        "Three pillows. Rotated in space.",
        "Serious craft, joyful form."
      ]
    },
    "bento-grid": {
      transition: "curtain-swipe",
      era: "MODULAR STUDIO",
      acts: [
        "Every piece in its exact compartment.",
        "Six tiles. One cohesive mosaic.",
        "Compact telemetry. Instant readability.",
        "Three tiers. Framed for clarity.",
        "Designed like a flagship."
      ]
    },
    "pixel-art": {
      transition: "pixel-step",
      era: "ARCADE 1983",
      acts: [
        "Eight bits. Infinite imagination.",
        "Six cartridges. Zero anti-aliasing.",
        "High scores locked in memory.",
        "Select your class. Press start.",
        "Continue? Always."
      ]
    },
    "conceptual-sketch": {
      transition: "ink-dissolve",
      era: "DRAFTING TABLE",
      acts: [
        "Every landmark begins as a pencil line.",
        "Six studies on blueprint paper.",
        "Rough margins. Exact figures.",
        "Three elevations. Drawn from life.",
        "Ink dries. Ideas stay."
      ]
    },
    "luxury-typography": {
      transition: "iris-wipe",
      era: "ATELIER NOIR",
      acts: [
        "Restraint is the rarest luxury.",
        "Six chapters set in high contrast.",
        "Numbers whispered in gold.",
        "Three invitations. Presented in silhouette.",
        "Elegance needs no explanation."
      ]
    },
    "editorial-design": {
      transition: "curtain-swipe",
      era: "PRINT BROADSHEET",
      acts: [
        "Set in column. Paced for reading.",
        "Six dispatches from the front page.",
        "Verified figures. Crisp rules.",
        "Three editions. Bound to last.",
        "End of issue. Beginning of craft."
      ]
    },
    "y2k-aesthetic": {
      transition: "prism-glide",
      era: "MILLENNIUM 2000",
      acts: [
        "Chrome optimism. Future on arrival.",
        "Six glossy modules. Zero gravity.",
        "Bandwidth rising. Signal clear.",
        "Three passes. Holographic sheen.",
        "Welcome to tomorrow."
      ]
    },
    "ethereal": {
      transition: "ink-dissolve",
      era: "LUMINOUS MIST",
      acts: [
        "Weightless light. Quiet atmosphere.",
        "Six impressions drifting in focus.",
        "Softly counted. Gently held.",
        "Three horizons. Shifting in stillness.",
        "Stay a moment longer."
      ]
    },
    "bohemian": {
      transition: "ink-dissolve",
      era: "EARTH & LOOM",
      acts: [
        "Sun-baked clay and unhurried lines.",
        "Six woven textures. Natural rhythm.",
        "Grounded numbers. Warm cadence.",
        "Three paths. Open to wanderers.",
        "Made with warm hands."
      ]
    },
    "dark-mode-ui": {
      transition: "crossfade",
      era: "LOW-GLARE STUDIO",
      acts: [
        "Focus in the dark. Signal without glare.",
        "Six surfaces lit by a single rim.",
        "Sub-millisecond precision.",
        "Three plans. Engineered for night owls.",
        "Ship quietly."
      ]
    },
    "cyberpunk": {
      transition: "crt-scan-wipe",
      era: "NIGHT CITY 2077",
      acts: [
        "Neon cuts through the rain.",
        "Six augmented modules online.",
        "System telemetry locked.",
        "Three contracts. Choose your allegiance.",
        "End of transmission."
      ]
    },
    "anthromorphic": {
      transition: "crossfade",
      era: "HUMAN SCALE",
      acts: [
        "Shaped for the hand and eye.",
        "Six organic curves. Warm presence.",
        "Natural cadence. Real metrics.",
        "Three companions. Built around people.",
        "Technology that feels human."
      ]
    },
    "victorian": {
      transition: "iris-wipe",
      era: "LONDON 1880",
      acts: [
        "Brass, velvet, and measured ceremony.",
        "Six folios bound in double rule.",
        "Catalogued with quiet precision.",
        "Three patronages. Viewed in the parlor.",
        "Finis."
      ]
    },
    "cybercore": {
      transition: "crt-scan-wipe",
      era: "MAINFRAME 1999",
      acts: [
        "Phosphor green on absolute black.",
        "Six subroutines initialized.",
        "Benchmarks verified. Zero packet loss.",
        "Three access levels. Root ready.",
        "Session remains open."
      ]
    },
    "synthwave": {
      transition: "crt-scan-wipe",
      era: "OUTRUN 1986",
      acts: [
        "Horizon grid. Endless midnight drive.",
        "Six analog synths in lockstep.",
        "Telemetry glowing at eighty-eight.",
        "Three passes under laser light.",
        "Roll the credits."
      ]
    },
    "graffiti": {
      transition: "curtain-swipe",
      era: "STREET WALL",
      acts: [
        "Fresh paint on raw concrete.",
        "Six tags. Unmistakable voice.",
        "Street numbers. Real weight.",
        "Three pieces. Seen from every corner.",
        "Leave your mark."
      ]
    },
    "gothic": {
      transition: "iris-wipe",
      era: "NOCTURNE ARCH",
      acts: [
        "Shadow and stone. Quiet majesty.",
        "Six vaults carved in blackletter.",
        "Ancient count. Modern speed.",
        "Three chambers. Lit by crimson.",
        "Silence endures."
      ]
    },
    "mixed-media": {
      transition: "curtain-swipe",
      era: "COLLAGE LAB",
      acts: [
        "Paper, ink, and sharp scissors.",
        "Six cutouts assembled in motion.",
        "Facts pasted in bold type.",
        "Three editions. Turned by hand.",
        "Art from fragments."
      ]
    },
    "wabi-sabi": {
      transition: "ink-dissolve",
      era: "KYOTO CERAMIC",
      acts: [
        "Nothing lasts. Nothing is finished. Nothing is perfect.",
        "Six quiet stones in moss.",
        "Simple numbers. Unhurried breath.",
        "Three bowls. Turned on the wheel.",
        "Stillness remains."
      ]
    },
    "frutiger-aero": {
      transition: "prism-glide",
      era: "WEB 2004",
      acts: [
        "Clear skies. Glass, water, and optimism.",
        "Six glossy spheres in daylight.",
        "Clean energy. Bright metrics.",
        "Three horizons. Crystal clear.",
        "The future felt like morning."
      ]
    }
  };

  const btnModernize = document.getElementById("btn-modernize");
  const modernizeLabel = document.getElementById("modernize-label");
  const cinemaActEl = document.getElementById("cinema-act");
  const cinemaEraEl = document.getElementById("cinema-era");
  const cinemaSubtitleEl = document.getElementById("cinema-subtitle");
  const cinemaProgressBar = document.getElementById("cinema-progress-bar");
  const root = document.documentElement;

  const sections = [
    { id: "hero", label: "ACT I — PROLOGUE", el: document.getElementById("hero") },
    { id: "features", label: "ACT II — ARCHITECTURE", el: document.getElementById("features") },
    { id: "playground", label: "ACT III — TELEMETRY", el: document.getElementById("playground") },
    { id: "pricing", label: "ACT IV — PLANS", el: document.getElementById("pricing") },
    { id: "faq", label: "ACT V — EPILOGUE", el: document.getElementById("faq") }
  ];

  let isCinema = false;
  let activeActIdx = -1;
  let typeTimer = null;
  let specsCounted = false;
  let rafPending = false;

  function getActiveProfile() {
    const themeId = root.getAttribute("data-theme") || "minimalism";
    return CINEMA_PROFILES[themeId] || CINEMA_PROFILES["minimalism"];
  }

  function typeSubtitle(text) {
    clearInterval(typeTimer);
    cinemaSubtitleEl.textContent = "";
    cinemaSubtitleEl.classList.add("is-typing");
    let i = 0;
    typeTimer = setInterval(() => {
      if (i < text.length) {
        cinemaSubtitleEl.textContent += text.charAt(i);
        i += 1;
      } else {
        clearInterval(typeTimer);
        cinemaSubtitleEl.classList.remove("is-typing");
      }
    }, 26);
  }

  function animateCountUpSpecs() {
    if (specsCounted) return;
    specsCounted = true;
    const nums = document.querySelectorAll("#cinema-specs .spec-num");
    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      nums.forEach((el) => {
        const target = Number(el.dataset.countTarget || 0);
        const suffix = el.dataset.suffix || "";
        el.textContent = `${Math.round(target * eased)}${suffix}`;
      });
      if (t < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  function resetCountUpSpecs() {
    specsCounted = false;
    document.querySelectorAll("#cinema-specs .spec-num").forEach((el) => {
      el.textContent = `0${el.dataset.suffix || ""}`;
    });
  }

  function syncCinemaThemeProfile(retype = true) {
    const profile = getActiveProfile();
    document.body.setAttribute("data-cinema-transition", profile.transition);
    cinemaEraEl.textContent = profile.era;
    if (retype && isCinema) {
      const idx = Math.max(0, activeActIdx);
      cinemaActEl.textContent = sections[idx].label;
      typeSubtitle(profile.acts[idx]);
    }
  }

  function updateCinemaOnScroll() {
    rafPending = false;
    if (!isCinema) return;

    const scrollTop = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const globalProgress = Math.min(1, Math.max(0, scrollTop / maxScroll));
    cinemaProgressBar.style.width = `${(globalProgress * 100).toFixed(1)}%`;

    // Parallax depth layers
    const heroEl = sections[0].el;
    if (heroEl) {
      const rect = heroEl.getBoundingClientRect();
      const offset = Math.max(-120, Math.min(120, -rect.top * 0.12));
      root.style.setProperty("--px-fg", `${(offset * 0.45).toFixed(1)}px`);
      root.style.setProperty("--px-mid", `${(offset * -0.35).toFixed(1)}px`);
      root.style.setProperty("--px-bg", `${(scrollTop * -0.04).toFixed(1)}px`);
    }

    // Multi-angle 3D reveal for Pricing section
    const pricingEl = sections[3].el;
    if (pricingEl) {
      const pRect = pricingEl.getBoundingClientRect();
      const total = Math.max(1, pRect.height - window.innerHeight * 0.45);
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - pRect.top) / total));
      // Sweep from left oblique (-7deg) -> center (0deg) -> right oblique (+5deg)
      const ry = (-7 + p * 12).toFixed(2);
      const rx = (5 - Math.abs(p - 0.5) * 10).toFixed(2);
      const scale = (0.96 + Math.sin(p * Math.PI) * 0.04).toFixed(3);
      root.style.setProperty("--pricing-ry", `${ry}deg`);
      root.style.setProperty("--pricing-rx", `${rx}deg`);
      root.style.setProperty("--pricing-scale", scale);
    }

    // Determine active Act
    const viewportMid = window.innerHeight * 0.42;
    let nextAct = 0;
    sections.forEach((sec, idx) => {
      if (!sec.el) return;
      const r = sec.el.getBoundingClientRect();
      if (r.top <= viewportMid) {
        nextAct = idx;
      }
    });

    sections.forEach((sec, idx) => {
      if (!sec.el) return;
      sec.el.classList.toggle("cinema-active", idx === nextAct);
      sec.el.classList.toggle("cinema-dim", idx !== nextAct);
    });

    if (nextAct !== activeActIdx) {
      activeActIdx = nextAct;
      const profile = getActiveProfile();
      cinemaActEl.textContent = sections[nextAct].label;
      typeSubtitle(profile.acts[nextAct]);
      if (nextAct === 2) {
        animateCountUpSpecs();
      }
    }
  }

  function onScroll() {
    if (!isCinema || rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateCinemaOnScroll);
  }

  // FLIP Morph between Normal Mode and Modernize Cinema Mode
  function toggleCinemaMode() {
    const flipTargets = Array.from(document.querySelectorAll("[data-flip]"));
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const firstRects = new Map();
    if (!prefersReduced) {
      flipTargets.forEach((el) => {
        el.style.transition = "none";
        el.style.transform = "";
        firstRects.set(el, el.getBoundingClientRect());
      });
    }

    isCinema = !isCinema;
    document.body.classList.toggle("cinema-mode", isCinema);
    btnModernize.setAttribute("aria-pressed", String(isCinema));
    modernizeLabel.textContent = isCinema ? "Simplify" : "Modernize";

    if (isCinema) {
      activeActIdx = -1;
      resetCountUpSpecs();
      syncCinemaThemeProfile(false);
      updateCinemaOnScroll();
    } else {
      clearInterval(typeTimer);
      cinemaSubtitleEl.textContent = "";
      root.style.removeProperty("--px-fg");
      root.style.removeProperty("--px-mid");
      root.style.removeProperty("--px-bg");
      root.style.removeProperty("--pricing-rx");
      root.style.removeProperty("--pricing-ry");
      root.style.removeProperty("--pricing-scale");
      sections.forEach((sec) => {
        if (sec.el) {
          sec.el.classList.remove("cinema-active", "cinema-dim");
        }
      });
    }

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

        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || Math.abs(sx - 1) > 0.015 || Math.abs(sy - 1) > 0.015) {
          el.style.willChange = "transform";
          el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
          movingEls.push(el);
        }
      });

      if (movingEls.length > 0) {
        void document.body.offsetHeight;
        requestAnimationFrame(() => {
          movingEls.forEach((el) => {
            el.style.transition = "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)";
            el.style.transform = "";
          });
          setTimeout(() => {
            movingEls.forEach((el) => {
              el.style.transition = "";
              el.style.willChange = "";
            });
          }, 860);
        });
      }
    }
  }

  btnModernize.addEventListener("click", toggleCinemaMode);
  window.addEventListener("scroll", onScroll, { passive: true });

  // Adapt cinema transitions & subtitles whenever data-theme changes
  const themeObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.attributeName === "data-theme" && isCinema) {
        syncCinemaThemeProfile(true);
      }
    }
  });
  themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
})();
