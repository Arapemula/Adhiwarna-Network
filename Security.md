# Keamanan & Multi-Tenant Security Policy
## Multi-Branch Business Network & Monitoring System (Adhiwarna Network)

---

## 1. Multi-Tenant & Row-Level Context Security Matrix

Sistem ini menerapkan hirarki otorisasi berjenjang untuk mencegah kebocoran data antar cabang (*Cross-Branch Data Leakage*):

```mermaid
graph TD
    UserRequest[Incoming Client Request + Bearer JWT] --> JwtGuard[NestJS JwtAuthGuard Validation]
    JwtGuard --> ExtractClaims[Extract Claims: role, branch_id, zone_id]
    ExtractClaims --> RoleCheck{User Role Check}
    
    RoleCheck -->|SUPER_ADMIN| GlobalAccess[Unrestricted Global Access]
    RoleCheck -->|AREA_MANAGER| ZoneAccess[Filter Data: WHERE zone_id = JWT.zone_id]
    RoleCheck -->|BRANCH_SUPERVISOR / CASHIER| BranchAccess[Strict Row Filter: WHERE branch_id = JWT.branch_id]
```

### 1.1 RBAC Permission Matrix

| Modul / Fitur | Super Admin HQ | Area Manager | Branch Supervisor | Kasir Cabang (POS) |
| :--- | :---: | :---: | :---: | :---: |
| **Katalog Master & Modifikasi HPP** | ✅ Full Access | 👁️ Read-Only | 👁️ Read-Only | ❌ No Access |
| **Penetapan Harga Multi-Zona** | ✅ Full Access | 👁️ Read-Only | ❌ No Access | ❌ No Access |
| **Konsolidasi Laporan P&L Gabungan** | ✅ Full Access | 👁️ Area Branches | ❌ No Access | ❌ No Access |
| **Peta GIS Live Monitoring & Heatmap** | ✅ Global Map | 👁️ Area Map | 👁️ Own Branch Pin | ❌ No Access |
| **Terminal Checkout Kasir POS** | ✅ Global Sim | 👁️ Area Sim | ✅ Branch POS | ✅ Branch POS |
| **Rekapitulasi Shift & Tutup Kas** | ✅ Audit Logs | 👁️ Audit Area | ✅ Submit & Close | ✅ Input Actual Cash |
| **Stock Transfer Request** | ✅ Approve All | ✅ Approve Area | ✅ Request Local | ❌ No Access |
| **Helpdesk Support Ticket** | ✅ Assign & Fix | 👁️ Area Tickets | ✅ Submit Ticket | ✅ Submit Ticket |

---

## 2. JWT Token Payload & Claims Structure

Otentikasi pengguna menggunakan standar JSON Web Token (JWT) yang di-sign menggunakan algoritma **RS256** (Asymmetric Key Pair).

```json
{
  "sub": "usr-uuid-8899-2211",
  "email": "supervisor.surabaya@adhiwarna.co.id",
  "full_name": "Hendra Setiawan",
  "role": "BRANCH_SUPERVISOR",
  "branch_id": "br-3",
  "branch_code": "BR-SBY-01",
  "zone_id": "z-3",
  "permissions": [
    "pos:checkout",
    "shift:reconcile",
    "inventory:opname",
    "ticket:create"
  ],
  "iat": 1723280000,
  "exp": 1723366400
}
```

---

## 3. Keamanan Transaksi Offline-First Kasir

1. **Client-Side UUID v4 & Idempotency Key**:
   - Setiap transaksi yang dibuat di kasir saat koneksi offline diberi identifier unik `transaction.id` (UUID v4) dan `invoice_number`.
   - Backend memverifikasi keberadaan ID sebelum memproses data. Jika transaksi dengan ID tersebut sudah tersimpan, server mengembalikan `HTTP 200 OK` tanpa memotong stok ganda (*Double Deduction Protection*).
2. **Local Storage & IndexedDB Protection**:
   - Transaksi yang mengantre di IndexedDB peramban kasir disandikan (*Encrypted at rest*) menggunakan algoritma **AES-GCM-256** dengan kunci lokal turunan dari sesi kasir aktif.

---

## 4. Protection Against Common Web Vulnerabilities

* **Cross-Site Scripting (XSS)**: Seluruh render teks menggunakan pengkodean entitas otomatis React (JSX Escaping).
* **Cross-Site Request Forgery (CSRF)**: Header `SameSite=Strict` pada Cookie otentikasi + `X-CSRF-Token` header.
* **SQL Injection & Database TLS**: Penggunaan Prisma ORM / Query Parameterized murni di tingkat database Neon Serverless Postgres dengan enkripsi wajib TLS/SSL (`sslmode=require`).
* **Rate Limiting**: Endpoint publik seperti `POST /auth/login` dan `POST /pos/sync-batch` dilindungi oleh Redis Throttler Limit (maksimal 10 request/detik per IP).
