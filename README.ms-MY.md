<p align="center">
  <img src="DFu_animated.gif" alt="Logo Beranimasi D-Fu" width="220" />
</p>

# D-Fu — Studio Bahasa Reka Bentuk Hidup

> **Bahasa:** [English](README.md) | **Bahasa Melayu (ms-MY)**

**Design-Fu by C-Fu** (`D-Fu`) ialah laman pendaratan satu halaman yang hidup, bernafas, dan beranimasi yang dibina menggunakan **HTML, CSS, dan JavaScript vanila statik tanpa binaan (zero-build)** yang berubah bentuk merentasi **31 bahasa reka bentuk** dan **124 gaya pewarnaan pilihan** secara masa nyata—lengkap dengan peralihan susun atur ruang FLIP, latar belakang beranimasi yang hidup, serta mod filem pendek berpandukan skrol **`Modernize`**.

Direka untuk digunakan terus di **GitHub Pages** tanpa sebarang *bundler*, pengkompil, atau kebergantungan masa jalan.

---

## Dokumentasi

- **[Panduan Seni Bina (Bahasa Melayu)](docs/ARCHITECTURE.ms-MY.md)** | **[Architecture Guide (English)](docs/ARCHITECTURE.md)** — Penjelasan terperinci tentang sistem token CSS, algoritma perubahan ruang FLIP, lapisan latar belakang hidup, dan enjin skrol Cinema Mode.
- **[Panduan Pelaksanaan (Bahasa Melayu)](docs/IMPLEMENTATION_GUIDE.ms-MY.md)** | **[Implementation Guide (English)](docs/IMPLEMENTATION_GUIDE.md)** — Langkah demi langkah dan resipi kod untuk membawa perubahan FLIP berbilang estetika, latar belakang beranimasi, dan penceritaan skrol ke dalam projek anda sendiri.

---

## Ciri-Ciri Utama

- **31 Bahasa Reka Bentuk** — Bertukar dengan lancar antara `Minimalism`, `Maximalism`, `Swiss Design`, `Brutalism`, `Surrealism`, `Dieter Rams Braun`, `Neo-Brutalism`, `Neo-Classical`, `Neomorphism`, `Scrapbook`, `Grassmorphism`, `Claymorphism`, `Bento Grid`, `Pixel Art`, `Conceptual Sketch`, `Luxury Typography`, `Editorial Design`, `Y2K Aesthetic`, `Ethereal`, `Bohemian`, `Dark Mode UI`, `Cyberpunk`, `Anthromorphic`, `Victorian`, `Cybercore`, `Synthwave`, `Graffiti`, `Gothic`, `Mixed Media`, `Wabi Sabi`, dan `Frutiger Aero`.
- **124 Gaya Pewarnaan (4 bagi setiap Bahasa Reka Bentuk)** — Setiap bahasa reka bentuk menyertakan 4 palet warna pilihan dalam menu lungsur `#color-select` yang mengubah `--bg`, `--surface`, `--accent`, `--border-color`, dan pencahayaan ambien secara lancar.
- **Perubahan Susun Atur Ruang FLIP** — Elemen (`[data-flip]`) bergerak, mengubah saiz, dan menyusun semula kedudukan merentasi seni bina grid (seperti mozek Bento, grid Swiss, monumen berpusat, dan belahan editorial) menggunakan enjin **First, Last, Invert, Play**.
- **Latar Belakang Beranimasi yang Hidup** — Setiap tema dan palet menampilkan pergerakan latar belakang yang berterusan melalui `.ambient-breath` (peralihan tona `color-mix()`) dan `bgGradientFlow`, ditambah bebola cahaya, grid, garis imbas CRT, dan tekstur kertas mengikut tema.
- **Mod Filem Pendek `Modernize` / `Simplify`** — Mengaktifkan pengalaman sinematik berpandukan skrol dengan babak tersemat (*pinned scenes*), lapisan kedalaman paralaks, sari kata ditaip dalam bar *letterbox*, spesifikasi mengira naik, peralihan khusus mengikut bahasa reka bentuk, dan pendedahan 3D berbilang sudut pada bahagian Harga.
- **Makmal Komponen UI Interaktif** — Uji tab, suis, pelaras julat, bar kemajuan, borang, lencana, suis pengebilan, dan akordion Soalan Lazim di bawah mana-mana estetika.
- **Pautan Terus & Pintasan Papan Kekunci** — Penyegerakan hash URL (`#theme=victorian&palette=emerald-parlor`) serta kekunci `←` / `→` untuk menukar tema dan `R` untuk estetika rawak.

---

## Struktur Projek

```text
design-fu/
├── index.html                      # Struktur halaman pendaratan semantik & Google Fonts
├── styles.css                      # Susun atur teras, token lalai, latar hidup & pembantu FLIP
├── themes.css                      # 31 takrifan [data-theme="..."] & peraturan susun atur ruang
├── palettes.js                     # 124 gaya pewarnaan (4 bagi setiap bahasa reka bentuk)
├── app.js                          # Enjin FLIP, penukar tema/palet & makmal UI
├── cinema.css                      # Bar letterbox filem pendek, babak tersemat, paralaks & harga 3D
├── cinema.js                       # Koreografi skrol, 31 profil filem & sari kata ditaip
├── .nojekyll                       # Memintas pemprosesan Jekyll di GitHub Pages
├── README.md                       # Dokumentasi utama (Bahasa Inggeris)
├── README.ms-MY.md                 # Dokumentasi utama (Bahasa Melayu)
└── docs/
    ├── ARCHITECTURE.md             # Panduan Seni Bina (Bahasa Inggeris)
    ├── ARCHITECTURE.ms-MY.md       # Panduan Seni Bina (Bahasa Melayu)
    ├── IMPLEMENTATION_GUIDE.md     # Panduan Pelaksanaan (Bahasa Inggeris)
    └── IMPLEMENTATION_GUIDE.ms-MY.md # Panduan Pelaksanaan (Bahasa Melayu)
```

---

## Mula Pantas

### Jalankan Secara Tempatan

Oleh kerana semua aset menggunakan laluan relatif (`./styles.css`, `./app.js`, dsb.), mana-mana pelayan HTTP statik boleh digunakan:

```bash
# Python 3
python -m http.server 8095

# Atau Node.js
npx serve .
```

Kemudian buka `http://localhost:8095` di pelayar anda.

### Terbitkan ke GitHub Pages

1. Tolak (*push*) repositori ini ke GitHub (contohnya cabang `main`).
2. Pergi ke **Settings → Pages** di repositori GitHub anda.
3. Di bawah **Build and deployment**, tetapkan **Source** kepada **Deploy from a branch**, pilih **`main`** dan **`/ (root)`**, kemudian klik **Save**.
4. Laman anda akan tersedia di `https://<username>.github.io/<repo>/` (fail `.nojekyll` memastikan semua aset dimuatkan terus).

---

## Kawalan & Pintasan Papan Kekunci

| Kawalan | Tindakan |
| :--- | :--- |
| **Menu Lungsur Bahasa Reka Bentuk** (`#theme-select`) | Pilih terus mana-mana daripada 31 bahasa reka bentuk |
| **Menu Lungsur Gaya Pewarnaan** (`#color-select`) | Pilih daripada 4 palet warna untuk bahasa reka bentuk aktif |
| **Prev / Next** (kekunci `←` / `→`) | Langkah ke belakang atau ke hadapan merentasi semua 31 estetika |
| **Random** (kekunci `R`) | Lompat ke bahasa reka bentuk secara rawak |
| **Design-Fu Source** (`#btn-source`) | Buka repositori GitHub (`https://github.com/C-Fu/design-fu`) |
| **Modernize / Simplify** (`#btn-modernize`) | Tukar ke (atau kembali daripada) mod filem pendek berpandukan skrol |
