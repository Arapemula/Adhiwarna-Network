# Product Requirement Document (PRD)
## Multi-Branch Business Network & Monitoring System (Adhiwarna Network)

---

## 1. Executive Summary & Visi Produk

**Adhiwarna Network** adalah sistem pemantauan dan pengelolaan jaringan bisnis multi-cabang terpusat (*Centralized Multi-Branch Enterprise Network & Monitoring System*). Aplikasi ini dirancang untuk menjembatani operasional kasir harian di tingkat cabang (*Branch POS & Daily Ops*) dengan pengawasan strategis di kantor pusat (*HQ Central Management*).

Sistem ini memberikan visibilitas real-time terhadap performa penjualan, ketersediaan stok, pergerakan arus kas (*Cash Flow*), komunikasi antarcabang, serta visualisasi pemetaan spasial berbasis **GIS (Geographic Information System)** dengan estetika antarmuka kelas dunia (*Zentra Soft Violet Design System*).

---

## 2. Problem Statement & Business Goals

### 2.1 Masalah Utama
1. **Fragmentasi Data Cabang**: Data penjualan dan stok di cabang-cabang lokal sering kali terisolasi, mengakibatkan lambatnya konsolidasi laporan finansial di HQ.
2. **Ketergantungan Internet Kasir**: Gangguan koneksi internet di lokasi cabang sering menghentikan operasional kasir (*POS Down*).
3. **Disparitas Harga & Regional Logistics**: Penetapan harga produk di daerah bervariasi tergantung biaya logistik zona wilayah, namun sulit dikelola secara terpusat.
4. **Respon Kendala Lambat**: Pelaporan kerusakan hardware POS atau masalah jaringan dari cabang ke HQ sering tercecer tanpa penanganan terstruktur.

### 2.2 Tujuan Bisnis (Business Goals)
* **Zero Downtime POS**: Kasir cabang tetap dapat memproses transaksi secara *offline-first* saat koneksi internet rontok.
* **Real-time GIS Visibility**: HQ dapat memantau status keaktifan cabang, heatmap omset, dan batas *safety stock* dalam kurun < 30 detik.
* **Zonal Pricing Flexibility**: Kemampuan menetapkan harga produk berbeda berdasarkan zona wilayah (*Multi-Zone Pricing*).
* **Automated Reconciliation**: Rekapitulasi kas fisik laci kasir vs kas sistem per pergantian shift kasir secara otomatis.

---

## 3. User Personas & Target Pengguna

| Persona | Role Code | Deskripsi & Tanggung Jawab Utama |
| :--- | :--- | :--- |
| **Super Admin HQ** | `SUPER_ADMIN` | Memegang akses global penuh: master katalog, penetapan harga zonal, PO supplier, konsolidasi P&L, & RBAC. |
| **Area Manager** | `AREA_MANAGER` | Mengawasi klaster cabang di wilayah tertentu (misal: Jabodetabek / Jawa Barat), memantau KPI & target omset area. |
| **Branch Supervisor** | `BRANCH_SUPERVISOR` | Mengelola operasional harian cabang: verifikasi tutup shift, stock opname fisik, petty cash, & tiket helpdesk. |
| **Kasir Cabang** | `CASHIER` | Eksekusi checkout transaksi harian di terminal POS, cetak e-receipt, registrasi pembukaan shift, & kalkulasi tunai. |

---

## 4. Fitur Utama & Spesifikasi Modul

### 4.1 Modul Kantor Pusat (HQ Central Management)
* **Master Data Central**: Katalog produk master, penetapan harga multi-zona (Zone A, B, C, D), dan promo global.
* **Financial Consolidation**: Rekapitulasi Laporan P&L gabungan, komparasi pendapatan bulanan, serta fitur ekspor data (Excel/PDF).
* **Pengadaan & Distribusi**: Manajemen Purchase Order (PO) ke supplier terpusat, pengajuan *Stock Transfer* antar cabang, dan alert batas *Safety Stock*.
* **RBAC Berjenjang**: Pengaturan peran pengguna dan hak akses terisolasi berdasarkan hirarki organisasi.

### 4.2 Modul Operasional Cabang (Branch POS & Ops)
* **Point of Sales (POS)**: Terminal kasir dengan pencarian barcode/SKU, multi-payment (QRIS, Tunai, Kartu), kalkulator kembalian, dan cetak *e-receipt*.
* **Offline-First Sync Engine**: Penyimpanan transaksi lokal via IndexedDB saat internet *offline* dengan fitur sinkronisasi otomatis/manual ke server HQ.
* **Buka/Tutup Shift**: Form rekapitulasi hitung kas fisik laci vs kas sistem (*Expected Cash*) dengan penanganan selisih kas (*Cash Difference*).
* **Petty Cash & Stock Opname**: Pencatatan kas kecil harian dan penyesuaian stok fisik lokal.

### 4.3 Modul GIS & Analytics Performansi Cabang
* **Interactive Branch Map**: Visualisasi peta GIS dengan indikator warna live status (*Green = Active*, *Yellow = Low Stock*, *Red = Offline*).
* **Revenue Heatmap View**: Mode tampilan peta spasial yang menampilkan densitas pendapatan antar wilayah.
* **Branch Scorecard & KPI**: Visualizer grafik untuk AOV (*Average Order Value*), persentase target omset, dan produk terlaris.
* **Leaderboard & Ranking**: Peringkat performa cabang secara real-time berdasarkan total pendapatan.

### 4.4 Modul Komunikasi Hub & Helpdesk
* **Central Broadcast**: Pengumuman resmi dari HQ dilengkapi bilah pelacak persentase konfirmasi *Read-Receipt* cabang.
* **Inter-Branch & HQ Live Chat**: Pesan cepat koordinasi stok & operasional harian antarcabang & HQ.
* **Helpdesk Ticketing**: Pelaporan kendala alat/teknis dari cabang ke HQ dengan status tracking (*OPEN*, *IN_PROGRESS*, *RESOLVED*, *CLOSED*).

---

## 5. Non-Functional Requirements (NFR)

* **Performance & Speed**: First Contentful Paint (FCP) < 1.2s; waktu respon API checkout POS < 200ms.
* **Availability**: 99.9% Uptime dengan arsitektur *Offline-First Fallback*.
* **Security & Multi-Tenancy**: Otentikasi berbasis JWT dengan *Row-Level Context Control* (`WHERE branch_id = user.branch_id`) dan enkripsi koneksi database Neon Serverless Postgres (`sslmode=require`).
* **Design Standards**: Mengikuti *Zentra Design System* (Soft Violet Palette, Plus Jakarta Sans typography, glassmorphism, micro-animations).

---

## 6. Success Metrics & Key Performance Indicators (KPIs)

1. **Transaction Sync Rate**: 100% transaksi offline kasir berhasil disinkronkan ke server HQ tanpa konflik data.
2. **Shift Reconciliation Accuracy**: 0% selisih kas fisik tanpa catatan penjelasan supervisor.
3. **Broadcast Engagement**: > 95% cabang mengonfirmasi pengumuman HQ dalam kurun 24 jam.
4. **Ticket Resolution Time**: Rata-rata waktu penyelesaian tiket kendala jaringan/POS < 4 jam.
