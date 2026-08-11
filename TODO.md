# TODO & Project Roadmap
## Multi-Branch Business Network & Monitoring System (Adhiwarna Network)

---

## 🎯 Phase 1: MVP Core Architecture & POS (Completed ✅)

- [x] **Project Setup & Zentra Design Tokens**
  - [x] Inisialisasi Vite + React + TypeScript + Tailwind CSS (v4)
  - [x] Import Google Font Plus Jakarta Sans & kustomisasi warna Zentra Soft Violet
  - [x] Struktur folder modular (`src/components/views`, `src/types`, `src/data`)
- [x] **HQ Central Management**
  - [x] Master Product Catalog dengan SKU, barcode, unit, HPP, & margin
  - [x] Multi-Zone Pricing Matrix (Zone A, Zone B, Zone C, Zone D)
  - [x] Laporan P&L Konsolidasi & Rekap Financial Income/Expense/Net
  - [x] Matriks RBAC Berjenjang (Super Admin, Area Manager, Supervisor, Kasir)
- [x] **Branch POS & Operations**
  - [x] Terminal Kasir POS (Pencarian produk, filter kategori, keranjang belanja)
  - [x] Multi-Payment Simulator (QRIS, Tunai dengan kalkulator kembalian, Kartu)
  - [x] Pop-up E-Receipt Printer dengan selebrasi Confetti
  - [x] Mode Offline-First Sync Simulator (Toggle Online/Offline & antrean sync)
  - [x] Formulir Buka/Tutup Shift dengan kalkulator selisih kas fisik laci
  - [x] Pencatatan Petty Cash operasional cabang
- [x] **GIS & Branch Analytics**
  - [x] Visualisasi Peta GIS Interaktif node cabang seluruh Indonesia
  - [x] Mode Switcher Pin Nodes vs Revenue Heatmap
  - [x] Real-time Leaderboard & Ranking Performa Cabang
- [x] **Communication Hub & Helpdesk**
  - [x] Central Broadcast HQ dengan fitur pelacak konfirmasi *Read-Receipt*
  - [x] Stream Live Chat Koordinasi Cabang & HQ
  - [x] Helpdesk Support Ticketing System untuk pelaporan kendala alat/teknis

---

## 🚀 Phase 2: Regional Logistics & Automated Supply Chain (Planned ⏳)

- [ ] **Automated PO Auto-Reorder Trigger**
  - [ ] Integrasi pemicu otomatis pembuatan Purchase Order (PO) saat stok mencapai `min_safety_stock`.
  - [ ] Approval workflow bertingkat (Branch Supervisor -> Area Manager -> HQ Admin).
- [ ] **Stock Transfer Route Optimization**
  - [ ] Algoritma penentuan cabang pengirim terdekat menggunakan kueri PostGIS `ST_Distance`.
  - [ ] Digital Proof of Delivery (PoD) dengan barcode scanner penerimaan barang di cabang tujuan.

---

## 🛡️ Phase 3: Enterprise Security & Advanced GIS (Planned ⏳)

- [ ] **Neon Serverless Postgres + PostGIS Production Migration**
  - [ ] Migrasi dataset mock ke Neon Serverless Postgres cloud menggunakan Prisma ORM + `@prisma/adapter-neon` dan WebSocket connection driver (`@neondatabase/serverless`).
  - [ ] Pengujian kueri spasial PostGIS koordinat lokasi cabang & GeoJSON.
- [ ] **Service Worker PWA Offline Persistence**
  - [ ] Implementasi Service Worker murni untuk caching static assets dan toko transaksi IndexedDB browser murni.
- [ ] **WebSockets Redis Pub/Sub Adapter Backend**
  - [ ] Pembangunan NestJS Gateway backend dengan Redis Pub/Sub untuk scaling horisontal multi-instance node server.

---

## 📌 Backlog & Technical Debt
- [ ] Implementasi dynamic code-splitting via `import()` untuk mengoptimalkan ukuran bundle JavaScript produksi (`dist/assets/`).
- [ ] Penambahan pengujian otomatis (*Automated E2E Tests*) menggunakan Playwright/Cypress untuk flow checkout kasir POS.
