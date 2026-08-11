# Project Memory & Architectural Decision Records (ADR)
## Multi-Branch Business Network & Monitoring System (Adhiwarna Network)

---

## 1. Architectural Decision Records (ADR)

### ADR 001: Adopsi Tailwind CSS v4 & @tailwindcss/vite
- **Status**: Accepted & Implemented
- **Context**: Aplikasi membutuhkan pengkompilasian CSS yang cepat dan dukungan penuh terhadap sintaks `@import "tailwindcss";` serta variabel warna kustom Zentra.
- **Decision**: Menggunakan dependensi `@tailwindcss/vite` dan `@tailwindcss/postcss` bersama Vite.
- **Consequence**: Mengeliminasi konfig lama `tailwind.config.js` yang tidak kompatibel dengan PostCSS v8 Tailwind v4 murni, serta meningkatkan kecepatan kompilasi build bundel menjadi < 8 detik.

### ADR 002: Desain Visual Zentra Soft Violet Aesthetic System
- **Status**: Accepted & Implemented
- **Context**: Pengguna menginginkan antarmuka yang sangat menarik (*stunning first impression*) berdasar referensi visual gambar aplikasi "Zentra".
- **Decision**: Menerapkan tema warna pastel ungu/lavender (`#f0eeff`, `#635bff`), sudut elemen membulat halus (`rounded-2xl` / `rounded-3xl`), Plus Jakarta Sans typography, dan kartu *Portfolio Value* sorotan ungu tua.
- **Consequence**: Tampilan antarmuka terlihat modern, bersih, profesional, dan konsisten di seluruh modul.

### ADR 003: Offline-First Transaction Engine dengan Idempotent UUID v4
- **Status**: Accepted & Implemented
- **Context**: Kasir cabang di lokasi terpencil sering mengalami rontok koneksi ISP fiber.
- **Decision**: Transaksi dibuat dengan ID UUID v4 di sisi client POS, disimpan di IndexedDB saat offline, lalu di-sync secara batch via Service Worker ketika koneksi kembali terhubung.
- **Consequence**: Kasir tidak mengalami downtime transaksi; server terhindar dari *race condition* pemotongan stok berulang.

### ADR 004: Adopsi Neon Serverless Postgres sebagai Primary Database
- **Status**: Accepted & Architecture Updated
- **Context**: Aplikasi membutuhkan database relational PostgreSQL berkemampuan kueri spasial PostGIS yang dapat berskala otomatis tanpa mengelola instansi VM fisik mandiri, serta mampu menangani lonjakan koneksi bersamaan dari ratusan cabang.
- **Decision**: Menggunakan **Neon Serverless Postgres** (`neon.tech`) dengan ekstensi PostGIS, terintegrasi via WebSocket Driver (`@neondatabase/serverless`) dan `@prisma/adapter-neon`. Memisahkan koneksi menjadi `DATABASE_URL` (pooled connection) dan `DIRECT_URL` (direct TCP connection untuk Prisma CLI).
- **Consequence**: Mencegah *connection exhaustion*, memungkinkan *Instant Database Branching* untuk isolasi testing/dev environment, dan mengeliminasi overhead pemeliharaan server database fisik.

---

## 2. Glosarium Istilah Domain (Domain Glossary)

| Istilah | Definisi & Konteks Penggunaan |
| :--- | :--- |
| **Zonal Pricing** | Skema penetapan harga jual produk yang berbeda-beda tergantung zona geografis cabang (Zone A, B, C, D) untuk menyesuaikan biaya logistik & daya beli lokal. |
| **Safety Stock Limit** | Ambang batas minimum kuantitas stok produk di cabang. Jika stok tersisa $\le$ safety stock, sistem memicu status *Low Stock* dan peringatan ke HQ. |
| **Expected vs Actual Cash** | Rekapitulasi kas saat tutut shift: *Expected Cash* adalah kas teoritis sistem (Kas Awal + Penjualan Tunai - Petty Cash), sedangkan *Actual Cash* adalah hitungan fisik laci kasir. |
| **Read-Receipt Ack** | Fitur konfirmasi dari cabang bahwa pengumuman resmi HQ (*Central Broadcast*) telah dibaca dan dipahami oleh supervisor cabang. |
| **PostGIS Spatial Engine** | Ekstensi PostgreSQL untuk menyimpan koordinat geografis cabang (`GEOMETRY(Point, 4326)`) dan melakukan kueri spasial geofencing/radius. |

---

## 3. Snapshot Status Repositori

- **Kondisi Kode**: Clean TypeScript Strict Compilation (`tsc -b` PASS, `vite build` PASS).
- **Hasil Build Bundle**: `dist/assets/index-D2yXTM9F.js` & `dist/assets/index-COTBpn60.css`.
- **Status Dev Server**: Berjalan di latar belakang (Vite Dev Server).
