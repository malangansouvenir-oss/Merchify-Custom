# DESIGN SYSTEM

# WEBSITE MERCHANDISE CUSTOM

## 1. DESIGN CONCEPT

**Nama konsep:** Soft Pink Pastel Modern.

Gaya desain: - Modern. - Minimalis. - Elegant. - Feminine. -
Professional. - Clean layout. - Premium product presentation.

Website harus terlihat seperti brand merchandise profesional, bukan
sekadar website katalog biasa.

Fokus utama: 1. Menampilkan produk secara menarik. 2. Meningkatkan
kepercayaan pengunjung. 3. Memudahkan pelanggan menemukan produk. 4.
Mendorong konsultasi melalui WhatsApp. 5. Mempermudah mesin pencari dan
AI memahami konten.

## 2. COLOR PALETTE

### Primary Colors

  Nama          HEX         Penggunaan
  ------------- ----------- ------------
  Soft Pink     `#F8DDE8`   Background
  Pastel Pink   `#F4C6D7`   Section
  Rose Pink     `#E9A8C0`   Aksen
  Deep Rose     `#C96F91`   CTA
  White         `#FFFFFF`   Card

### Secondary Colors

  Nama         HEX         Penggunaan
  ------------ ----------- -----------------------
  Cream        `#FFF9F7`   Background alternatif
  Light Gray   `#F5F3F4`   Section
  Dark Text    `#39313A`   Heading
  Gray Text    `#817680`   Paragraph
  Border       `#F0DCE5`   Border

### CSS Variables

``` css
:root {
  --primary: #F8DDE8;
  --secondary: #F4C6D7;
  --accent: #E9A8C0;
  --accent-dark: #C96F91;

  --white: #FFFFFF;
  --cream: #FFF9F7;

  --text-dark: #39313A;
  --text-gray: #817680;

  --border: #F0DCE5;

  --radius-sm: 10px;
  --radius-md: 18px;
  --radius-lg: 28px;
  --radius-full: 999px;

  --shadow: 0 8px 30px rgba(201, 111, 145, 0.10);
  --transition: 0.3s ease;
}
```

## 3. TYPOGRAPHY

Gunakan Google Fonts: - Heading: Playfair Display. - Body: Poppins.

Alternatif: - DM Serif Display. - Inter.

Ukuran typography:

  Elemen       Desktop     Mobile
  --------- ---------- ----------
  H1          52--60px   34--40px
  H2          38--44px   28--32px
  H3          22--26px   19--22px
  Body            16px   14--15px
  Caption         14px       12px

Font weight: - Heading: 600--700. - Body: 400. - Button: 500--600.

## 4. LAYOUT SYSTEM

-   Max width: 1200px.
-   Container:
    `width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 24px`.
-   Section spacing desktop: 80--100px.
-   Section spacing tablet: 65px.
-   Section spacing mobile: 50--60px.
-   Grid katalog desktop: 4 kolom.
-   Grid katalog tablet: 2--3 kolom.
-   Grid mobile: 1--2 kolom sesuai kebutuhan kartu.

Gunakan whitespace yang cukup agar halaman tidak terlihat padat.

## 5. HEADER & NAVIGATION

Header: - Sticky. - Background putih. - Border bawah tipis. - Logo di
kiri. - Navigation di tengah. - CTA WhatsApp di kanan.

Menu: Beranda \| Catalog \| Blog \| Koleksi \| Contact.

CTA: **Konsultasi Sekarang**.

Ukuran: - Header desktop: 80px. - Header mobile: 68px.

Mobile: - Logo di kiri. - Hamburger menu di kanan. - Navigation
menggunakan dropdown atau slide menu.

JavaScript: - Toggle mobile menu. - Close menu ketika link dipilih. -
Close menu ketika Escape ditekan. - Active navigation berdasarkan
halaman.

## 6. BERANDA DESIGN

### 6.1 Hero Section

Layout dua kolom pada desktop.

**Kolom kiri:** - Eyebrow: CUSTOM MERCHANDISE. - H1. - Deskripsi. - CTA
utama dan sekunder. - Trust indicator hanya jika memiliki bukti.

**Kolom kanan:** - Foto merchandise custom: tumbler, tote bag, notebook,
mug, dan gift box.

Headline:

**"Merchandise Custom untuk Setiap Momen Berkesan"**

Subheadline:

"Wujudkan merchandise custom dengan desain menarik untuk kebutuhan
perusahaan, seminar, komunitas, promosi, dan berbagai acara spesial."

CTA: - Jelajahi Catalog. - Konsultasi WhatsApp.

Visual: background pink pastel dengan dekorasi lembut dan product
photography.

### 6.2 About / Introduction

Judul: **"Solusi Merchandise Custom untuk Kebutuhan Anda"**.

Isi: deskripsi bisnis, jenis layanan, dan keunggulan. Gunakan foto
produk di kiri dan konten di kanan.

### 6.3 Advantages Section

Judul: **"Mengapa Memilih Merchandise Custom Kami?"**

Empat card: 1. Custom Design. 2. Pilihan Produk Beragam. 3. Proses
Pemesanan Mudah. 4. Konsultasi Responsif.

Gunakan icon minimalis dengan warna rose pink. Jangan menampilkan klaim
kualitas, kapasitas, atau pengalaman yang belum terbukti.

### 6.4 Category Section

Judul: **"Temukan Produk Merchandise Favorit"**.

Kategori: Tumbler, Tote Bag, Mug, Kaos, Lanyard, Notebook, dan Gift Set.

Setiap kategori memiliki foto, nama, deskripsi singkat, dan link ke
katalog terkait.

### 6.5 Featured Products

Judul: **"Produk Merchandise Pilihan"**.

Layout grid empat kolom. Setiap card menampilkan foto, kategori, nama
produk, deskripsi, tombol Detail Produk, dan tombol Pesan.

### 6.6 Ordering Process

Judul: **"Bagaimana Cara Memesan?"**.

Empat tahapan: 1. Pilih Produk. 2. Konsultasi Desain. 3. Konfirmasi
Pesanan. 4. Produksi dan Pengiriman.

### 6.7 Collection Preview

Judul: **"Explore Our Collection"**.

Tampilkan enam gambar koleksi terbaik dan CTA **Lihat Semua Koleksi**.

### 6.8 Testimonial

Judul: **"Apa Kata Pelanggan Kami?"**.

Card menampilkan nama pelanggan, foto/avatar jika diizinkan, isi
testimoni, dan rating jika berasal dari ulasan nyata. Jangan membuat
testimoni fiktif.

### 6.9 FAQ Section

Judul: **"Pertanyaan yang Sering Diajukan"**.

Pertanyaan: - Apa itu merchandise custom? - Produk apa saja yang
tersedia? - Apakah desain bisa disesuaikan? - Bagaimana cara melakukan
pemesanan? - Apakah tersedia merchandise untuk seminar? - Bagaimana cara
mengetahui harga produk?

Jawaban harus faktual dan sesuai layanan bisnis.

### 6.10 Latest Blog

Judul: **"Tips dan Inspirasi Merchandise"**.

Tampilkan tiga artikel terbaru.

### 6.11 Final CTA

Judul: **"Siap Membuat Merchandise Custom Anda?"**.

Deskripsi: "Konsultasikan kebutuhan merchandise Anda bersama kami."

CTA: **Hubungi Kami via WhatsApp**.

## 7. CATALOG DESIGN

Hero: - Judul: Catalog Merchandise Custom. - Deskripsi: Jelajahi pilihan
merchandise custom untuk berbagai kebutuhan.

Komponen: - Search bar. - Category filter. - Product grid. - Sorting. -
Pagination atau load more.

Filter kategori: - Semua. - Tumbler. - Tote Bag. - Mug. - Kaos. -
Lanyard. - Notebook. - Pulpen. - Gift Set. - Corporate. - Seminar.

Product card: - Image. - Category. - Product name. - Short
description. - Button Detail Produk. - Button Konsultasi.

Gunakan gambar rasio 1:1.

Untuk SEO, halaman katalog utama harus dapat dirayapi. Setiap produk
prioritas mempunyai URL detail tersendiri yang dapat diindeks.

## 8. BLOG DESIGN

Hero: - Judul: Blog & Inspirasi Merchandise Custom. - Deskripsi:
Informasi, panduan, dan ide kreatif untuk kebutuhan merchandise Anda.

Layout: - Featured article. - Article grid. - Category navigation. -
Search bar. - Related articles.

Article card: - Thumbnail 16:9. - Category. - Title. - Date. -
Excerpt. - Read More.

Detail artikel: - Breadcrumb. - H1. - Featured image. - Penulis. -
Tanggal publikasi. - Daftar isi jika artikel panjang. - Konten
artikel. - FAQ jika relevan. - Related articles. - CTA WhatsApp.

Konten menggunakan semantic HTML: `article`, `header`, `main`,
`section`, `aside`, dan `footer`.

## 9. KOLEKSI DESIGN

Hero: - Judul: Creative Merchandise Collection. - Deskripsi: Temukan
berbagai inspirasi merchandise custom untuk kebutuhan brand, perusahaan,
seminar, dan event.

Gallery: - Masonry layout atau responsive grid. - Gambar berkualitas
tinggi. - Hover effect. - Lightbox. - Filter kategori.

Kategori: - Corporate. - Seminar. - Event. - Promotional. - Gift Set. -
Community.

Ketika gambar diklik: - Tampilkan gambar lebih besar. - Tampilkan nama
koleksi. - Tampilkan deskripsi. - Sediakan tombol konsultasi.

Setiap gambar wajib mempunyai alt text deskriptif.

## 10. CONTACT DESIGN

Hero: - Judul: Let's Talk About Your Custom Merchandise. - Deskripsi:
Hubungi kami untuk konsultasi kebutuhan merchandise custom Anda.

Layout dua kolom.

**Kolom kiri:** - WhatsApp. - Informasi bisnis. - Jam operasional jika
tersedia. - Alamat jika tersedia.

**Kolom kanan --- Contact Form:** - Nama. - Email. - Nomor WhatsApp. -
Kebutuhan produk. - Jumlah pesanan. - Pesan.

Button: **Kirim Pesan WhatsApp**.

Gunakan validasi JavaScript.

## 11. FOOTER DESIGN

Footer menggunakan background dark text atau soft pink.

Kolom: 1. Logo dan deskripsi. 2. Navigasi. 3. Kategori produk. 4.
Kontak.

Bagian bawah: - Copyright. - Privacy Policy jika tersedia. - Terms &
Conditions jika tersedia. - Social media jika tersedia.

Nomor WhatsApp: **6282131087971**.

## 12. BUTTON DESIGN

**Primary Button** - Background: `#C96F91`. - Text: `#FFFFFF`. - Border
radius: `999px`. - Padding: `14px 28px`.

**Secondary Button** - Background: transparent. - Border: `#C96F91`. -
Text: `#C96F91`.

Hover: - Transform translateY(-2px). - Shadow ringan. - Transition 0.3s.

Pastikan kontras warna memenuhi kebutuhan aksesibilitas.

## 13. CARD DESIGN

Semua card menggunakan: - White background. - Border radius 18px. -
Border tipis. - Shadow lembut. - Padding konsisten.

Hover: - Translate Y -5px. - Shadow sedikit meningkat. - Image scale
1.04.

Jangan menggunakan terlalu banyak efek visual sekaligus.

## 14. ANIMATION

Gunakan: - Fade in. - Slide up. - Image zoom. - Hover transition. -
Smooth scrolling.

Gunakan Intersection Observer. Hormati `prefers-reduced-motion` untuk
pengunjung yang membatasi animasi.

Animasi harus ringan dan tidak mengganggu Core Web Vitals.

## 15. RESPONSIVE DESIGN

**Desktop:** 1200px ke atas, hero dua kolom, grid empat kolom, navigasi
horizontal.

**Tablet:** 768--1199px, hero menyesuaikan lebar, grid dua hingga tiga
kolom.

**Mobile:** di bawah 768px, hero satu kolom, mobile navigation, grid
satu hingga dua kolom, CTA mudah dijangkau, input form full width, dan
tidak ada horizontal overflow.

Gunakan pendekatan mobile-first.

## 16. SEO DESIGN REQUIREMENTS

Setiap halaman harus memiliki: - Semantic HTML5. - Unique title. - Meta
description. - Canonical. - Open Graph. - H1. - Hierarki heading. -
Breadcrumb jika relevan. - Internal linking. - Alt image.

Gunakan struktur: `header`, `nav`, `main`, `section`, `article`,
`aside`, dan `footer`.

Jangan mengandalkan konten yang hanya muncul setelah interaksi
JavaScript. Konten utama harus tersedia dalam HTML awal agar lebih mudah
dirayapi.

## 17. AEO DESIGN REQUIREMENTS

Buat struktur informasi yang mudah dipahami: - Pertanyaan sebagai
H2/H3. - Jawaban langsung di awal paragraf. - FAQ yang terlihat oleh
pengunjung. - Definisi produk. - Langkah pemesanan. - Tabel
spesifikasi. - Daftar produk. - Informasi kontak yang jelas.

Contoh:

**H2: Apa Itu Merchandise Custom?**

Paragraf pertama harus memberikan definisi langsung, bukan pembukaan
yang terlalu panjang.

FAQ harus terlihat oleh pengunjung dan konsisten dengan structured data
jika digunakan.

## 18. GEO DESIGN REQUIREMENTS

Agar konten mudah dipahami sistem AI: - Gunakan nama bisnis secara
konsisten. - Jelaskan produk dan layanan secara spesifik. - Tampilkan
informasi kontak yang benar. - Cantumkan penulis dan identitas
penerbit. - Gunakan informasi yang dapat diverifikasi. - Berikan jawaban
informatif. - Gunakan heading deskriptif. - Gunakan Schema JSON-LD. -
Cantumkan tanggal pembaruan yang benar. - Hindari konten otomatis yang
tidak memberikan nilai tambah.

## 19. TECHNICAL SEO FILES

### `robots.txt`

Lokasi: root directory.

Contoh:

``` text
User-agent: *
Allow: /

Sitemap: https://domainanda.com/sitemap.xml
```

### `sitemap.xml`

Lokasi: root directory.

Wajib berisi: - Beranda. - Catalog. - Blog. - Contact. - Koleksi. -
Halaman detail produk. - Halaman detail artikel.

Gunakan URL canonical yang sebenarnya.

### `sitemap.xsl`

Opsional, untuk membuat sitemap XML lebih mudah dibaca manusia.

### `404.html`

Halaman khusus untuk URL yang tidak ditemukan.

### `manifest.webmanifest`

Konfigurasi metadata aplikasi web jika fitur instalasi PWA dibutuhkan.

## 20. PERFORMANCE DESIGN

Target: - LCP \<= 2.5 detik. - INP \<= 200 ms. - CLS \<= 0.1.

Teknik: - WebP atau AVIF. - Lazy loading. - Responsive image. - Preload
font penting secara selektif. - Defer JavaScript. - Minifikasi asset. -
Hindari gambar berukuran berlebihan. - Gunakan width dan height
gambar. - Hindari animasi layout yang berat.

## 21. WHATSAPP DESIGN & INTEGRATION

Nomor: **6282131087971**\
URL: https://wa.me/6282131087971

Contoh JavaScript:

``` javascript
function contactWhatsApp(productName = "") {
  const message = productName
    ? `Halo, saya tertarik dengan ${productName}. Saya ingin konsultasi mengenai produk ini.`
    : "Halo, saya ingin konsultasi mengenai merchandise custom.";

  const url =
    `https://wa.me/6282131087971?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}
```

## 22. FINAL DESIGN GOAL

Website harus mempunyai identitas visual: - Soft pink pastel. -
Modern. - Premium. - Minimalis. - Professional. - Responsive. -
SEO-friendly. - AEO-ready. - GEO-oriented.

Prioritas utama: 1. Pengalaman pengguna. 2. Kualitas visual. 3.
Kecepatan website. 4. Kemudahan menemukan produk. 5. Kemudahan
konsultasi WhatsApp. 6. Kualitas konten dan struktur informasi.

Hasil akhir harus terlihat seperti website bisnis merchandise custom
yang profesional dan siap dikembangkan menjadi platform pemasaran
digital.
