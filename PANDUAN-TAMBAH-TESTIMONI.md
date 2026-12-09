# Panduan Menambahkan & Mengelola Testimoni Pelanggan

Data testimoni pada halaman Beranda dikelola secara terpusat di file:

`js/testimonialsData.js`

## Cara Menambah atau Mengubah Testimoni

1. Buka `js/testimonialsData.js`.
2. Ubah data contoh (`[Nama Pelanggan / Perusahaan ...]`) dengan nama, produk, deskripsi, dan ulasan asli dari pelanggan.
3. Simpan foto produk terkait di `assets/images/` (atau `assets/images/gallery/`) lalu isi path-nya pada field `productImage`.
4. Field `rating` bersifat opsional (isi `5` untuk menampilkan 5 bintang, atau `null` jika tidak ada).
5. Gunakan `isActive: true` untuk menampilkan testimoni, atau `isActive: false` untuk menyembunyikannya.
6. Urutan tampilan mengikuti angka pada field `order`.
