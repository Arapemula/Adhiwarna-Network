# System Architecture Specification
## Multi-Branch Business Network & Monitoring System (Adhiwarna Network)

---

## 1. System Topology & Architectural Overview

Arsitektur **Adhiwarna Network** dirancang dengan pendekatan **Modular Monolith / Microservice-Ready Architecture** untuk menjamin skalabilitas horizontal, integritas data finansial, dan keandalan operasional kasir cabang tanpa tergantung 100% pada koneksi internet (*Offline-First*).

```mermaid
graph TD
    subgraph Client Layer
        POS[Branch POS Kasir PWA / IndexedDB]
        HQWeb[HQ Management Dashboard / Next.js]
        MobileApp[Area Manager Mobile Web App]
    end

    subgraph Gateway & Load Balancer
        NGINX[NGINX Reverse Proxy / SSL Termination]
    end

    subgraph Application Server (NestJS Cluster)
        HQService[HQ Central Service Module]
        BranchService[Branch Operations Service Module]
        SyncEngine[Offline Sync Queue Consumer]
        SocketGateway[NestJS WebSocket Gateway]
    end

    subgraph Data & Persistence Layer
        PostgreSQL[(Neon Serverless Postgres + PostGIS)]
        Redis[(Redis 7.x Cache & Pub/Sub Adapter)]
        MinIO[(MinIO / S3 Object Storage)]
    end

    POS <-->|REST API / Offline Sync Batch| NGINX
    HQWeb <-->|REST / GraphQL| NGINX
    MobileApp <-->|REST API| NGINX
    
    NGINX <--> HQService
    NGINX <--> BranchService
    NGINX <--> SocketGateway
    
    HQService <-->|Pooled connection / @neondatabase/serverless| PostgreSQL
    HQService <--> Redis
    BranchService <-->|Pooled connection| PostgreSQL
    SyncEngine <--> BullMQ[(BullMQ Queue)]
    BullMQ <--> Redis
    SocketGateway <--> Redis
    HQService <--> MinIO
```

---

## 2. Technology Stack & Rationale

| Layer | Teknologi Utama | Alasan Penggunaan |
| :--- | :--- | :--- |
| **Frontend Web** | **React 18/19 + Vite + TypeScript** | Client-side rendering ultra-cepat untuk PWA POS Kasir & dashboard interaktif. |
| **Styling & UI** | **Tailwind CSS (v4) + Lucide Icons** | Implementasi Zentra Soft Violet Design System yang konsisten dan responsif. |
| **Backend Core** | **NestJS (Node.js / TypeScript)** | Framework enterprise dengan Dependency Injection, Guards, & Interceptors bawaan. |
| **Database Primary** | **Neon Serverless Postgres (PostGIS)** | Database relational cloud serverless dengan autoscaling cepat, *Instant Database Branching* untuk dev/staging, WebSocket connection pooling bawaan, & dukungan penuh PostGIS. |
| **In-Memory Store** | **Redis 7.x** | Caching katalog/harga, session store, rate limiting, & Pub/Sub adapter WebSockets. |
| **Queue Engine** | **BullMQ (Redis-backed Queue)** | Mengelola sinkronisasi transaksi offline cabang secara asynchronous (background queue worker). |
| **Real-Time** | **WebSockets (Socket.io)** | Heartbeat cabang live, Central Broadcast popup, live chat antarcabang, & helpdesk. |

---

## 3. Database Schema (ERD & Data DDL)

### 3.1 Entity Relationship Diagram (Mermaid)

```mermaid
erDiagram
    USERS ||--o{ TRANSACTIONS : "processes"
    USERS ||--o{ SHIFTS : "operates"
    USERS }|--|| BRANCHES : "assigned_to"
    BRANCHES ||--|{ INVENTORIES : "holds"
    BRANCHES ||--o{ TRANSACTIONS : "records"
    BRANCHES ||--o{ SHIFTS : "hosts"
    BRANCHES }|--|| PRICE_ZONES : "belongs_to"
    
    PRODUCTS ||--o{ PRODUCT_PRICES : "has_zonal"
    PRICE_ZONES ||--o{ PRODUCT_PRICES : "defines"
    PRODUCTS ||--o{ INVENTORIES : "tracked_in"
    
    TRANSACTIONS ||--|{ TRANSACTION_ITEMS : "contains"
    PRODUCTS ||--o{ TRANSACTION_ITEMS : "sold_in"
    SHIFTS ||--o{ TRANSACTIONS : "groups"
    
    BRANCHES ||--o{ STOCK_TRANSFERS : "originates"
    BRANCHES ||--o{ STOCK_TRANSFERS : "receives"
    STOCK_TRANSFERS ||--|{ STOCK_TRANSFER_ITEMS : "includes"
    
    BRANCHES ||--o{ TICKETS : "reported_by"
    BROADCASTS ||--o{ BROADCAST_RECEIPTS : "tracks"
    BRANCHES ||--o{ BROADCAST_RECEIPTS : "receives_ack"
```

### 3.2 SQL DDL (Core Tables & PostGIS Geofencing)

```sql
-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- 1. PRICE ZONES
CREATE TABLE price_zones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. BRANCHES (With PostGIS Location)
CREATE TABLE branches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    zone_id UUID NOT NULL REFERENCES price_zones(id),
    address TEXT NOT NULL,
    location GEOMETRY(Point, 4326), -- Spatial Lat/Lng
    phone VARCHAR(20),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_branches_spatial ON branches USING GIST (location);

-- 3. PRODUCTS & ZONAL PRICING
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sku VARCHAR(50) UNIQUE NOT NULL,
    barcode VARCHAR(100) UNIQUE,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    unit VARCHAR(20) NOT NULL DEFAULT 'pcs',
    base_cost NUMERIC(12, 2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE product_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    zone_id UUID NOT NULL REFERENCES price_zones(id) ON DELETE CASCADE,
    price NUMERIC(12, 2) NOT NULL,
    CONSTRAINT unique_product_zone UNIQUE (product_id, zone_id)
);

-- 4. INVENTORIES
CREATE TABLE inventories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    branch_id UUID NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id),
    quantity NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    min_safety_stock NUMERIC(10, 2) DEFAULT 10,
    CONSTRAINT unique_branch_product UNIQUE (branch_id, product_id)
);

-- 5. TRANSACTIONS
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(), -- Generated client-side UUID v4
    invoice_number VARCHAR(60) UNIQUE NOT NULL,
    branch_id UUID NOT NULL REFERENCES branches(id),
    shift_id UUID NOT NULL,
    cashier_id UUID NOT NULL,
    total_gross NUMERIC(12, 2) NOT NULL,
    discount_amount NUMERIC(12, 2) DEFAULT 0,
    tax_amount NUMERIC(12, 2) DEFAULT 0,
    total_net NUMERIC(12, 2) NOT NULL,
    payment_method VARCHAR(30) NOT NULL,
    sync_status VARCHAR(20) DEFAULT 'SYNCED',
    client_created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tx_branch_date ON transactions(branch_id, created_at DESC);
```

### 3.3 Strategi Koneksi Neon Serverless Postgres

Sistem menggunakan arsitektur **Neon Serverless Postgres** dengan pemisahan peran URL koneksi:

1. **`DATABASE_URL` (Pooled Connection via PgBouncer / Neon WebSockets Proxy)**:
   - Digunakan oleh aplikasi backend NestJS untuk kueri runtime harian (`SELECT`, `INSERT`, `UPDATE`).
   - Mencegah kehabisan batas koneksi (*Connection Exhaustion*) saat terjadi lonjakan trafik transaksi bersamaan dari ratusan cabang.
   - Menggunakan driver `@neondatabase/serverless` dengan `@prisma/adapter-neon`.

2. **`DIRECT_URL` (Direct TCP Connection)**:
   - Mengakses langsung *Compute Node* Neon tanpa melalui Connection Pooler.
   - Digunakan khusus oleh CLI Prisma saat menjalankan eksekusi migrasi database DDL (`prisma migrate dev`, `prisma db push`) dan penataan struktur tabel PostGIS.

3. **Instant Database Branching**:
   - Setiap environment pengembang (*Feature Branch*, *Staging*, *Production*) memiliki cabang database terisolasi di Neon Cloud yang dapat di-clone dalam waktu < 2 detik tanpa mengganggu database produksi.

---

## 4. Strategi Offline-First & Synchronization Flow

```mermaid
sequenceDiagram
    autonumber
    actor Kasir
    participant POS as POS Browser (PWA)
    participant IDB as IndexedDB Store
    participant SW as Sync Service Worker
    participant API as HQ Backend API
    participant DB as PostgreSQL DB

    Kasir->>POS: Checkout Orders
    POS->>POS: Generate UUID v4 Transaction ID
    POS->>IDB: Save Local Tx (status: PENDING_SYNC)
    POS->>Kasir: Print E-Receipt (Instant)
    
    alt Internet Online
        SW->>IDB: Read Unsynced Array
        SW->>API: POST /api/v1/branch/pos/sync-batch
        API->>DB: Begin Atomic Transaction & Idempotency Check
        DB-->>API: Atomic Stock Deduction & Save Tx
        API-->>SW: HTTP 200 OK (synced_ids)
        SW->>IDB: Mark Status -> SYNCED
    else Internet Offline
        IDB-->>POS: Retain Tx safely in IndexedDB
        Note over SW,API: Service Worker listens to 'online' event and retries
    end
```

---

## 5. GIS Engine & Real-Time Tracking

1. **Heartbeat Signal**: POS cabang mengirim event WebSocket `shift:heartbeat` setiap 30 detik.
2. **Redis TTL**: Status disimpan pada Redis key `branch:online:<branch_id>` dengan TTL 45 detik.
3. **Status Alert**: Jika TTL terlampaui (offline), WebSocket server memancarkan event `gis:status-changed` ke dashboard HQ, mengubah warna pin cabang menjadi Merah.
