# Portofolio Defarel Permana (Tailwind CSS Statis)

Website portofolio interaktif yang sudah dipisahkan per file (HTML, CSS, JS, dan aset gambar) serta dikonfigurasi menggunakan **Tailwind CSS CLI statis (v3.4.17)** agar siap di-build dan di-hosting tanpa CDN.

## Struktur Folder
```
portofolio/
├── assets/
│   └── images/          # Seluruh gambar hero & kartu proyek
├── dist/
│   └── output.css       # Hasil compile Tailwind CSS (otomatis dibuat saat build)
├── src/
│   ├── input.css        # Directive Tailwind + seluruh animasi & gaya kustom
│   └── js/
│       ├── data.js      # Data proyek, sertifikasi, dan keahlian
│       └── main.js      # Logika filter, modal, toast, 3D tilt, particle canvas, dll.
├── index.html           # Halaman utama (memuat ./dist/output.css & JS lokal)
├── package.json         # Script dev & build Tailwind CSS
├── tailwind.config.js   # Konfigurasi tema, warna, & font Inter
└── .gitignore
```

## Cara Instalasi & Menjalankan

1. **Pastikan Node.js sudah terpasang** (cek dengan `node -v` dan `npm -v`).
2. **Ekstrak ZIP** lalu buka terminal di dalam folder `portofolio-defarel/`.
3. **Install Tailwind CSS:**
   ```bash
   npm install
   ```
4. **Compile Tailwind CSS statis:**
   - Untuk mode pengembangan (otomatis rebuild saat mengedit):
     ```bash
     npm run dev
     ```
   - Untuk produksi (file CSS di-minify agar ringan & cepat):
     ```bash
     npm run build
     ```
5. **Jalankan website:** buka `index.html` menggunakan ekstensi **Live Server** di VS Code (atau buka langsung di browser setelah `dist/output.css` terbentuk).

## Tips Mengubah Konten
- **Tambah/ubah proyek, sertifikasi, atau keahlian:** edit `src/js/data.js`.
- **Ubah animasi atau efek kaca (glassmorphism):** edit `src/input.css`, lalu jalankan ulang `npm run build` (atau biarkan `npm run dev` menyala).
- **Ubah teks profil, pengalaman kerja, atau kontak:** edit langsung di `index.html`.
