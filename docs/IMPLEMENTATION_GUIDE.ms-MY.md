# Panduan Pelaksanaan

> **Bahasa:** [English](IMPLEMENTATION_GUIDE.md) | **Bahasa Melayu (ms-MY)**
>
> **Indeks Dokumentasi:** [README (EN)](../README.md) · [README (ms-MY)](../README.ms-MY.md) · [Architecture Guide (EN)](ARCHITECTURE.md) · [Panduan Seni Bina (ms-MY)](ARCHITECTURE.ms-MY.md) · [Implementation Guide (EN)](IMPLEMENTATION_GUIDE.md) · **Panduan Pelaksanaan (ms-MY)**

Ingin membawa perubahan bentuk berbilang estetika **D-Fu**, latar belakang hidup, atau koreografi skrol filem pendek ke dalam projek anda sendiri? Panduan ini menerangkan setiap corak dengan resipi kod sedia guna.

---

## 1. Melaksanakan Perubahan Susun Atur FLIP dalam Projek Anda

Anda boleh memasukkan corak perubahan FLIP ke dalam mana-mana laman HTML/CSS/JS—atau ke dalam komponen React/Vue—dengan kurang daripada 40 baris JavaScript.

### Langkah 1: Tandakan Elemen yang Boleh Berubah

Tambah `data-flip` pada setiap kad, bekas, atau blok teks yang berubah kedudukan atau saiz apabila keadaan/tema berubah:

```html
<section class="grid" data-theme="default">
  <article class="card card-a" data-flip="a">Kad A</article>
  <article class="card card-b" data-flip="b">Kad B</article>
</section>
```

> **Tip:** Sentiasa tetapkan `transform-origin: top left;` pada elemen `[data-flip]` dalam CSS supaya pengiraan skala (`first.width / last.width`) sejajar tepat dari titik asal `getBoundingClientRect().left/top`.

### Langkah 2: Jalankan FLIP Semasa Perubahan Keadaan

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

  // 2. Ubah DOM / kelas / data-theme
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
    void document.body.offsetHeight; // paksa reflow segerak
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

## 2. Menambah Latar Belakang Hidup yang Halus pada Mana-Mana Rekaan

Laman minimalis atau monokrom sekalipun terasa jauh lebih hidup apabila latar belakangnya beralih sebanyak 5–10% dalam kitaran perlahan 14 saat. Penggunaan `color-mix()` CSS membolehkan kesan ini menyesuaikan diri secara automatik dengan sebarang warna latar dan aksen:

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

Pastikan pembalut kandungan utama anda mempunyai `position: relative; z-index: 1;` supaya ia berada kemas di atas `.ambient-breath`.

---

## 3. Menambah Bahasa Reka Bentuk & Gaya Pewarnaan Baharu ke D-Fu

Untuk menambah bahasa reka bentuk ke-32 ke dalam repositori ini:

1. **Takrifkan Token CSS & Peraturan Susun Atur dalam [`themes.css`](../themes.css)**:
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
   /* Pilihan: alihkan kedudukan kad dalam tema ini */
   [data-theme="art-deco"] .hero-visual { order: -1; }
   ```
2. **Tambah 4 Gaya Pewarnaan dalam [`palettes.js`](../palettes.js)**:
   Tambah kunci `"art-deco"` ke dalam `window.DFU_PALETTES` dengan 4 objek (yang pertama dengan `vars: {}` sebagai palet tandatangan, diikuti 3 alternatif).
3. **Daftarkan Tema dalam [`app.js`](../app.js)**:
   Tambah objek metadata (`id`, `name`, `font`, `layout`, `effect`, `palette`, `desc`) ke dalam tatasusunan `THEMES`.
4. **Tambah Profil Cinema dalam [`cinema.js`](../cinema.js)**:
   Tambah entri `"art-deco"` ke dalam `CINEMA_PROFILES` dengan `transition`, `era`, dan 5 kapsyen `acts` ringkas.

---

## 4. Melaksanakan Pendedahan 3D Berbilang Sudut Berpandukan Skrol

Untuk menghasilkan pendedahan berbilang sudut seperti pada bahagian `#pricing` di D-Fu:

1. Berikan `perspective: 1400px; transform-style: preserve-3d;` pada grid induk.
2. Pacu `--pricing-ry`, `--pricing-rx`, dan `--pricing-scale` daripada kemajuan skrol `p` (`0..1`) di dalam pendengar skrol yang dihadkan oleh `requestAnimationFrame`:
   ```js
   const rect = sectionEl.getBoundingClientRect();
   const total = Math.max(1, rect.height - window.innerHeight * 0.45);
   const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - rect.top) / total));

   const ry = (-7 + p * 12).toFixed(2);
   const rx = (5 - Math.abs(p - 0.5) * 10).toFixed(2);
   const scale = (0.96 + Math.sin(p * Math.PI) * 0.04).toFixed(3);
   ```
3. Kenakan pemboleh ubah tersebut pada setiap kad:
   ```css
   .price-card {
     transform: perspective(1200px) rotateX(var(--pricing-rx, 0deg)) rotateY(var(--pricing-ry, 0deg)) scale(var(--pricing-scale, 1));
   }
   ```

---

## 5. Senarai Semak Penerbitan GitHub Pages

- Pastikan semua laluan `<link>` dan `<script>` menggunakan laluan relatif (`./styles.css`, `./app.js`).
- Sertakan fail `.nojekyll` di akar repositori supaya GitHub Pages menyajikan fail terus tanpa penapisan Jekyll.
- Gunakan `window.history.replaceState(null, "", "#theme=...&palette=...")` (penghalaan berasaskan hash) dan bukannya penghalaan berasaskan laluan supaya pautan terus tidak mengembalikan ralat 404 pada pengehosan statik.
