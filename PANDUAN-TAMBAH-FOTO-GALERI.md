# Panduan Menambahkan & Mengelola Foto Galeri Saka

Website Saka Souvenir menggunakan sistem data galeri terpusat sehingga Anda dapat menambah, mengganti, atau menghapus foto galeri tanpa mengubah kode desain maupun layout halaman.

---

## 1. Lokasi Folder Foto Galeri

Simpan semua file foto baru ke dalam folder berikut:

`assets/images/gallery/`

Format foto yang didukung: **JPG, JPEG, PNG, dan WebP**.  
*(Disarankan ukuran file di bawah 500 KB agar halaman tetap cepat dimuat di smartphone).*

---

## 2. Cara Memberi Nama File

Gunakan huruf kecil, tanpa spasi, dan pisahkan kata dengan tanda hubung (`-`), misalnya:
- `tumbler-custom-kantor-01.jpg`
- `seminar-kit-malang-02.webp`
- `tote-bag-kanvas-event.png`

---

## 3. Cara Menambahkan Foto ke Data Galeri

Buka file:

`js/galleryData.js`

Lalu tambahkan satu blok objek baru di dalam daftar `window.SAKA_GALLERY_DATA = [ ... ];`.

---

## 4. Contoh Kode Penambahan Satu Foto

```js
  {
    id: 12,
    image: "assets/images/gallery/tumbler-custom-kantor-01.jpg",
    title: "Tumbler Custom Kantor",
    description: "Hasil grafir laser tumbler stainless untuk acara perusahaan",
    category: "Tumbler",
    alt: "Tumbler stainless custom dengan grafir logo perusahaan"
  },
```

Setelah disimpan:
- Foto otomatis muncul pada section **Galeri Saka** di halaman Beranda.
- Layout masonry desktop dan grid 2 kolom mobile otomatis menyesuaikan.
- Foto otomatis bisa diklik dan dibuka di **Lightbox** (termasuk tombol sebelumnya/berikutnya).

---

## 5. Cara Menghapus Foto dari Galeri

1. Buka `js/galleryData.js`.
2. Hapus blok `{ ... }` milik foto yang ingin dihilangkan.
3. Simpan file `js/galleryData.js`.

---

## 6. Cara Mengganti Foto yang Sudah Ada

1. Masukkan file foto pengganti ke folder `assets/images/gallery/`.
2. Buka `js/galleryData.js`, lalu ubah nilai `image` (dan `title` / `description` / `alt` jika perlu) pada item yang ingin diganti.
3. Simpan file `js/galleryData.js`.
