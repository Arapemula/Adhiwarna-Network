# Developer Workflow & Deployment Guide
## Multi-Branch Business Network & Monitoring System (Adhiwarna Network)

---

## 1. Local Development Setup

### Prasyarat Environment
- **Node.js**: v18.x atau v20.x LTS
- **npm**: v9.x atau v10.x
- **Git**: v2.x

### Langkah-Langkah Memulai Development
1. Clone repositori:
   ```bash
   git clone https://github.com/adhiwarna/adhiwarna-network.git
   cd adhiwarna-network
   ```
2. Install dependensi modul:
   ```bash
   npm install
   ```
3. Jalankan server pengembang lokal (Vite Dev Server):
   ```bash
   npm run dev
   ```
4. Buka peramban di `http://localhost:5173`.

---

## 2. Git Branching Strategy & Commit Conventions

Repositori ini menggunakan strategi **Git Flow Simplified**:

* `main`: Branch produksi yang selalu stabil dan teruji.
* `staging`: Branch integrasi pra-rilis.
* `feature/<fitur-name>`: Branch pengembang untuk fitur baru (misal: `feature/pos-qris-generator`).
* `fix/<bug-name>`: Branch perbaikan bug (misal: `fix/shift-reconciliation-calc`).

### Commit Message Format (Conventional Commits)
Gunakan format commit terstruktur:
* `feat: add zonal price override modal`
* `fix: correct cash difference calculation in shift closure`
* `docs: update system architecture blueprint diagram`
* `style: apply zentra lavender design system tokens`

---

## 3. Workflow Pemrosesan Sinkronisasi Offline POS

```mermaid
stateDiagram-v2
    [*] --> OfflineOrderSubmitted : Kasir Tekan Checkout (Internet Offline)
    OfflineOrderSubmitted --> SavedInIndexedDB : Simpan ke Local IndexedDB (Status: PENDING_SYNC)
    SavedInIndexedDB --> ListenForOnlineEvent : Service Worker Monitoring Koneksi
    ListenForOnlineEvent --> TriggerBatchSync : Internet Terhubung Kemball (Online)
    TriggerBatchSync --> SendSyncBatchAPI : POST /api/v1/branch/pos/sync-batch
    SendSyncBatchAPI --> ServerAtomicCheck : Backend Verification & Idempotency
    ServerAtomicCheck --> UpdateIndexedDBStatus : Response 200 OK (Status: SYNCED)
    UpdateIndexedDBStatus --> [*]
```

---

## 4. CI/CD Pipeline & Production Deployment

### Build Verification & Bundle Inspection
Sebelum melakukan push ke remote repository, wajib menjalankan pemeriksaan kompilasi TypeScript dan bundel produksi:

```bash
# 1. Jalankan Type-Check & Build Produksi
npm run build

# 2. Preview Hasil Build Produksi Secara Lokal
npm run preview
```

### Production Deployment Stack
- **Frontend App**: Deployed ke Cloudflare Pages / Vercel / AWS CloudFront.
- **Backend API**: Deployed ke Docker Container di AWS ECS / DigitalOcean Kubernetes.
- **Database**: Neon Serverless Postgres (`neon.tech`) dengan ekstensi PostGIS & Instant Branching aktif.
