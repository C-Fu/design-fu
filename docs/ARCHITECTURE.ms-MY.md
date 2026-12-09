# Panduan Seni Bina

> **Bahasa:** [English](ARCHITECTURE.md) | **Bahasa Melayu (ms-MY)**
>
> **Indeks Dokumentasi:** [README (EN)](../README.md) · [README (ms-MY)](../README.ms-MY.md) · [Architecture Guide (EN)](ARCHITECTURE.md) · **Panduan Seni Bina (ms-MY)** · [Implementation Guide (EN)](IMPLEMENTATION_GUIDE.md) · [Panduan Pelaksanaan (ms-MY)](IMPLEMENTATION_GUIDE.ms-MY.md)

Dokumen ini menerangkan bagaimana **D-Fu (Design-Fu by C-Fu)** mencapai perubahan bentuk masa nyata merentasi 31 bahasa reka bentuk, 124 gaya pewarnaan, animasi latar belakang yang hidup, dan mod filem pendek berpandukan skrol `Modernize`—tanpa sebarang langkah binaan atau kebergantungan JavaScript luaran.

---

## 1. Sistem Token Reka Bentuk Berlapis

Semua sifat visual dipacu oleh Pemboleh Ubah Tersuai CSS (*CSS Custom Properties*) yang diisytiharkan pada `:root` dalam [`styles.css`](../styles.css) dan ditindih mengikut estetika melalui pemilih `[data-theme="..."]` pada `<html>` dalam [`themes.css`](../themes.css).

### Kategori Token

| Kategori | Pemboleh Ubah CSS | Tujuan |
| :--- | :--- | :--- |
| **Palet** | `--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--accent`, `--accent-contrast`, `--topbar-bg` | Mengawal kanvas, permukaan kad, kontras tipografi, dan aksen interaktif |
| **Tipografi** | `--font-display`, `--font-body`, `--font-mono`, `--letter-spacing-display`, `--text-transform-display` | Memadankan 22 Google Fonts merentasi muka taip *grotesque*, serif, *blackletter*, piksel, dan tulisan tangan |
| **Sempadan & Jejari** | `--border-color`, `--border-width`, `--border-style`, `--radius`, `--radius-sm`, `--radius-pill` | Berubah daripada bucu `0px` brutalis/Swiss kepada lengkung `32px` Claymorphism atau `36px 8px` Surrealism |
| **Elevasi & Kaca** | `--shadow`, `--shadow-hover`, `--backdrop-blur` | Bertukar antara garis halus cetak, bayang keras mengimbangi, bayang dwi-neomorfik, dan kaca kabur |
| **Lapisan Ambien** | `--orb-1-color`, `--orb-2-color`, `--orb-3-color`, `--orb-opacity`, `--grid-opacity`, `--grid-color`, `--grid-size`, `--scanline-opacity`, `--grain-opacity` | Mengawal bebola cahaya, grid pelan induk/retro, garis imbas CRT, dan tekstur kertas |
| **Pergerakan** | `--morph-duration`, `--morph-ease` | Menyelaraskan peralihan sifat CSS dengan enjin FLIP (boleh dilaras terus melalui `#morph-speed`) |

---

## 2. Bagaimana Gaya Pewarnaan Menindih Tema (`palettes.js` + `app.js`)

Setiap satu daripada 31 bahasa reka bentuk mempunyai 4 gaya pewarnaan pilihan dalam `window.DFU_PALETTES` ([`palettes.js`](../palettes.js)):

1. **Indeks `0` (Palet Tandatangan)** menetapkan `vars: {}` supaya peraturan CSS asas `[data-theme="..."]` dalam `themes.css` kekal digunakan.
2. **Indeks `1–3` (Palet Alternatif)** menyediakan tindihan pemboleh ubah CSS khusus (contohnya `--bg`, `--surface`, `--accent`, `--border-color`, `--topbar-bg`).
3. Apabila `applyPalette()` dijalankan dalam [`app.js`](../app.js), ia terlebih dahulu membersihkan sifat sebaris terdahulu (`appliedPaletteVars`) daripada `document.documentElement.style`, kemudian mengenakan `vars` palet baharu. Oleh kerana `styles.css` mentakrifkan peralihan CSS yang lancar pada `background`, `color`, `border-color`, dan `box-shadow`, warna berubah dengan halus tanpa lompatan susun atur.

---

## 3. Enjin Perubahan Susun Atur Ruang FLIP

Menukar pemboleh ubah CSS sahaja hanya menukar *gaya*. Untuk menjadikan elemen **berpindah lokasi dan berubah saiz secara fizikal** antara bahasa reka bentuk (serta apabila menogol `Modernize` / `Simplify`), D-Fu menggunakan teknik **FLIP** (**F**irst, **L**ast, **I**nvert, **P**lay) pada setiap elemen bertanda `data-flip`.

### Pelaksanaan Langkah demi Langkah (`applyThemeWithFlip` dalam `app.js`)

1. **FIRST**: Sebelum menukar `data-theme`, rekodkan `el.getBoundingClientRect()` bagi setiap elemen `[data-flip]` (selepas mengosongkan `transform` / `transition` sebaris yang aktif).
2. **APPLY**: Tetapkan `document.documentElement.setAttribute("data-theme", theme.id)` dan kenakan palet aktif. Peraturan CSS Grid dalam `themes.css` serta-merta menyusun semula elemen ke kedudukan baharunya.
3. **LAST & INVERT**: Ukur `getBoundingClientRect()` baharu setiap elemen. Kira perbezaan ruang:
   - `dx = first.left - last.left`
   - `dy = first.top - last.top`
   - `sx = first.width / last.width`
   - `sy = first.height / last.height`
   Jika elemen berpindah atau berubah saiz melebihi ambang kecil (`0.5px` / skala `0.015`), kenakan transformasi songsang (`translate(dx, dy) scale(sx, sy)`) dengan `transition: none` supaya ia kekal secara visual di kedudukan *lama*.
4. **PLAY**: Cetuskan *reflow* segerak (`void document.body.offsetHeight`), kemudian di dalam `requestAnimationFrame`, tetapkan `el.style.transition = "transform <duration> cubic-bezier(0.22, 1, 0.36, 1)"` dan kosongkan `el.style.transform = ""`. Pelayar akan menganimasikan setiap kad, pengepala, dan widget ke kedudukan baharu pada kadar GPU yang lancar.

Semua animasi FLIP mematuhi `@media (prefers-reduced-motion: reduce)`.

---

## 4. Seni Bina Latar Belakang Beranimasi yang Hidup

Setiap bahasa reka bentuk dan gaya pewarnaan mempunyai latar belakang hidup yang terdiri daripada empat lapisan bertindan di dalam `.ambient-layer` (`position: fixed; inset: 0; pointer-events: none; z-index: 0;`):

1. **`.ambient-breath` (Anjakan Tona Sejagat)**:
   Menggunakan `color-mix(in srgb, ...)` CSS untuk mengadun `var(--bg)` dengan `8%–12%` daripada `var(--accent)`, `var(--surface-2)`, dan `var(--text)` merentasi kanvas `220% × 220%` yang dianimasikan oleh `@keyframes bgFluidDrift` (`14s ease-in-out infinite alternate`). Tema monokrom seperti Minimalism, Swiss Design, Brutalism, dan Dark Mode UI turut mempamerkan pernafasan tona 5–10% yang organik.
2. **Aliran Gradien `body` (`bgGradientFlow`)**:
   `body` menggunakan `background: var(--bg); background-size: 200% 200%;` yang dianimasikan selama `18s`, supaya tema gradien berbilang hentian seperti `Frutiger Aero` mengalir secara berterusan.
3. **`.ambient-orb` (`orb-1`, `orb-2`, `orb-3`)**:
   Bebola radial kabur yang dianimasikan dengan `floatOrb1`–`floatOrb3`, dengan warna dan kelegapan (`--orb-opacity`) disesuaikan mengikut tema.
4. **Lapisan Atmosfera**:
   `.ambient-grid` (Swiss, Sketch, Cybercore, Synthwave), `.ambient-scanlines` (Cyberpunk, Cybercore), dan `.ambient-grain` (Scrapbook, Graffiti, Mixed Media, Wabi Sabi).

Menogol **Ambient Breathing** (`#toggle-ambient`) menambah `body.ambient-paused`, yang menghentikan animasi dengan `animation-play-state: paused !important`.

---

## 5. Mod Cinema (`Modernize` / `Simplify`)

Mengklik `#btn-modernize` memanggil `toggleCinemaMode()` dalam [`cinema.js`](../cinema.js), yang menjalankan peralihan FLIP sambil menogol `body.cinema-mode`:

- **Profil Filem Mengikut Tema (`CINEMA_PROFILES`)**: Setiap daripada 31 bahasa reka bentuk mempunyai tag era sejarah (`era`), gaya peralihan babak (`crossfade`, `curtain-swipe`, `iris-wipe`, `crt-scan-wipe`, `pixel-step`, `ink-dissolve`, atau `prism-glide` melalui `data-cinema-transition` pada `<body>`), dan 5 sari kata babak yang ringkas dan yakin.
- **Babak Tersemat (*Pinned Scroll Stages*)**: Pada paparan `>= 900px`, `.hero-section`, `.features-section`, dan `.pricing-section` memanjang ke `122vh–145vh` manakala pembalut dalamannya (`.hero-layout`, `.features-pin-wrap`, `.pricing-pin-wrap`) tersemat pada viewport (`position: sticky`).
- **Lapisan Kedalaman Paralaks**: `updateCinemaOnScroll()` mengira ofset skrol di dalam `requestAnimationFrame` dan mengemas kini `--px-fg`, `--px-mid`, dan `--px-bg` pada `:root`.
- **Sari Kata Letterbox Ditaip**: Memasuki Babak baharu mencetuskan `typeSubtitle()`, yang menaip kapsyen bahasa aktif huruf demi huruf ke dalam `#cinema-subtitle` di dalam `.cinema-letterbox-bottom`.
- **Spesifikasi Mengira Naik**: Memasuki Babak III (`#playground`) mencetuskan `animateCountUpSpecs()` pada `#cinema-specs .spec-num` (`31`, `124`, `60fps`, `100%`).
- **Pendedahan 3D Berbilang Sudut pada Harga**: Menatal melalui Babak IV (`#pricing`) mengayunkan `--pricing-ry` (`-7deg` → `+5deg`), `--pricing-rx`, dan `--pricing-scale` merentasi `.pricing-grid` (`perspective: 1400px`).
- **Penyesuaian Tema Langsung**: `MutationObserver` pada `<html data-theme>` mengemas kini `data-cinema-transition`, `#cinema-era`, dan menaip semula sari kata aktif secara automatik jika pengguna menukar bahasa reka bentuk semasa dalam Mod Cinema.
