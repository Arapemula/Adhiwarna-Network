import type { Branch, PriceZone, Product, InventoryItem, Transaction, Broadcast, ChatMessage, SupportTicket, StockTransfer } from '../types';

export const mockPriceZones: PriceZone[] = [
  { id: 'z-1', code: 'ZONE-A', name: 'Zone A — Jabodetabek', description: 'Metropolitan Tier 1 Zone' },
  { id: 'z-2', code: 'ZONE-B', name: 'Zone B — Jawa Barat & Tengah', description: 'Tier 2 Western & Central Java Zone' },
  { id: 'z-3', code: 'ZONE-C', name: 'Zone C — Jawa Timur & Bali', description: 'Eastern Java & Tourism Destination Zone' },
  { id: 'z-4', code: 'ZONE-D', name: 'Zone D — Sumatra & Sulawesi', description: 'Outer Island Logistics Zone' },
];

export const mockBranches: Branch[] = [
  {
    id: 'br-1',
    code: 'BR-JKT-01',
    name: 'Adhiwarna Grand Indonesia',
    city: 'Jakarta Pusat',
    province: 'DKI Jakarta',
    address: 'Jl. M.H. Thamrin No. 1, Menteng',
    lat: -6.1950,
    lng: 106.8230,
    zoneId: 'z-1',
    zoneName: 'Zone A — Jabodetabek',
    status: 'ACTIVE',
    monthlyRevenue: 182900000,
    dailyTransactions: 420,
    avgOrderValue: 435000,
    managerName: 'Budi Santoso',
    phone: '+62 811-2345-6789',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'br-2',
    code: 'BR-BDG-01',
    name: 'Adhiwarna Dago Central',
    city: 'Bandung',
    province: 'Jawa Barat',
    address: 'Jl. Ir. H. Juanda No. 84, Coblong',
    lat: -6.8900,
    lng: 107.6100,
    zoneId: 'z-2',
    zoneName: 'Zone B — Jawa Barat & Tengah',
    status: 'ACTIVE',
    monthlyRevenue: 131000000,
    dailyTransactions: 310,
    avgOrderValue: 422000,
    managerName: 'Siti Rahmawati',
    phone: '+62 812-3456-7890',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'br-3',
    code: 'BR-SBY-01',
    name: 'Adhiwarna Tunjungan Hub',
    city: 'Surabaya',
    province: 'Jawa Timur',
    address: 'Jl. Tunjungan No. 12, Genteng',
    lat: -7.2575,
    lng: 112.7378,
    zoneId: 'z-3',
    zoneName: 'Zone C — Jawa Timur & Bali',
    status: 'LOW_STOCK',
    monthlyRevenue: 145200000,
    dailyTransactions: 350,
    avgOrderValue: 414000,
    managerName: 'Hendra Setiawan',
    phone: '+62 813-4567-8901',
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'br-4',
    code: 'BR-BALI-01',
    name: 'Adhiwarna Seminyak Point',
    city: 'Badung',
    province: 'Bali',
    address: 'Jl. Kayu Aya No. 45, Seminyak',
    lat: -8.6890,
    lng: 115.1680,
    zoneId: 'z-3',
    zoneName: 'Zone C — Jawa Timur & Bali',
    status: 'ACTIVE',
    monthlyRevenue: 198000000,
    dailyTransactions: 480,
    avgOrderValue: 412500,
    managerName: 'Made Wijaya',
    phone: '+62 814-5678-9012',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'br-5',
    code: 'BR-SMG-01',
    name: 'Adhiwarna Simpang Lima',
    city: 'Semarang',
    province: 'Jawa Tengah',
    address: 'Jl. Pandanaran No. 58',
    lat: -6.9932,
    lng: 110.4203,
    zoneId: 'z-2',
    zoneName: 'Zone B — Jawa Barat & Tengah',
    status: 'ACTIVE',
    monthlyRevenue: 98400000,
    dailyTransactions: 220,
    avgOrderValue: 447000,
    managerName: 'Agus Susanto',
    phone: '+62 815-6789-0123',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'br-6',
    code: 'BR-MDN-01',
    name: 'Adhiwarna Medan Merdeka',
    city: 'Medan',
    province: 'Sumatra Utara',
    address: 'Jl. Balai Kota No. 2',
    lat: 3.5952,
    lng: 98.6722,
    zoneId: 'z-4',
    zoneName: 'Zone D — Sumatra & Sulawesi',
    status: 'OFFLINE',
    monthlyRevenue: 112000000,
    dailyTransactions: 260,
    avgOrderValue: 430000,
    managerName: 'Rahmat Hidayat',
    phone: '+62 816-7890-1234',
    imageUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'br-7',
    code: 'BR-MKS-01',
    name: 'Adhiwarna Losari Bay',
    city: 'Makassar',
    province: 'Sulawesi Selatan',
    address: 'Jl. Somba Opu No. 90',
    lat: -5.1477,
    lng: 119.4327,
    zoneId: 'z-4',
    zoneName: 'Zone D — Sumatra & Sulawesi',
    status: 'ACTIVE',
    monthlyRevenue: 105600000,
    dailyTransactions: 240,
    avgOrderValue: 440000,
    managerName: 'Andi Tenri',
    phone: '+62 817-8901-2345',
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'br-8',
    code: 'BR-YOG-01',
    name: 'Adhiwarna Malioboro Square',
    city: 'Yogyakarta',
    province: 'DI Yogyakarta',
    address: 'Jl. Malioboro No. 102',
    lat: -7.7926,
    lng: 110.3658,
    zoneId: 'z-2',
    zoneName: 'Zone B — Jawa Barat & Tengah',
    status: 'LOW_STOCK',
    monthlyRevenue: 124800000,
    dailyTransactions: 300,
    avgOrderValue: 416000,
    managerName: 'Dwi Prasetyo',
    phone: '+62 818-9012-3456',
    imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=80',
  }
];

export const mockProducts: Product[] = [
  {
    id: 'p-1',
    sku: 'SKU-COF-001',
    barcode: '89910010001',
    name: 'Adhiwarna Specialty Arabica Blend 1Kg',
    category: 'Beverages',
    unit: 'bag',
    baseCost: 150000,
    prices: [
      { zoneId: 'z-1', zoneName: 'Zone A — Jabodetabek', price: 245000 },
      { zoneId: 'z-2', zoneName: 'Zone B — Jawa Barat & Tengah', price: 235000 },
      { zoneId: 'z-3', zoneName: 'Zone C — Jawa Timur & Bali', price: 250000 },
      { zoneId: 'z-4', zoneName: 'Zone D — Sumatra & Sulawesi', price: 260000 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'p-2',
    sku: 'SKU-EQU-002',
    barcode: '89910010002',
    name: 'Smart POS Thermal Receipt Printer Wireless',
    category: 'Hardware',
    unit: 'pcs',
    baseCost: 850000,
    prices: [
      { zoneId: 'z-1', zoneName: 'Zone A — Jabodetabek', price: 1250000 },
      { zoneId: 'z-2', zoneName: 'Zone B — Jawa Barat & Tengah', price: 1290000 },
      { zoneId: 'z-3', zoneName: 'Zone C — Jawa Timur & Bali', price: 1320000 },
      { zoneId: 'z-4', zoneName: 'Zone D — Sumatra & Sulawesi', price: 1350000 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'p-3',
    sku: 'SKU-MAT-003',
    barcode: '89910010003',
    name: 'Eco-Friendly Bio Paper Cup 12oz (Box 500)',
    category: 'Packaging',
    unit: 'box',
    baseCost: 220000,
    prices: [
      { zoneId: 'z-1', zoneName: 'Zone A — Jabodetabek', price: 340000 },
      { zoneId: 'z-2', zoneName: 'Zone B — Jawa Barat & Tengah', price: 330000 },
      { zoneId: 'z-3', zoneName: 'Zone C — Jawa Timur & Bali', price: 350000 },
      { zoneId: 'z-4', zoneName: 'Zone D — Sumatra & Sulawesi', price: 365000 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'p-4',
    sku: 'SKU-SYR-004',
    barcode: '89910010004',
    name: 'Artisan Salted Caramel Syrup 750ml',
    category: 'Beverages',
    unit: 'bottle',
    baseCost: 95000,
    prices: [
      { zoneId: 'z-1', zoneName: 'Zone A — Jabodetabek', price: 165000 },
      { zoneId: 'z-2', zoneName: 'Zone B — Jawa Barat & Tengah', price: 160000 },
      { zoneId: 'z-3', zoneName: 'Zone C — Jawa Timur & Bali', price: 170000 },
      { zoneId: 'z-4', zoneName: 'Zone D — Sumatra & Sulawesi', price: 175000 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'p-5',
    sku: 'SKU-TEA-005',
    barcode: '89910010005',
    name: 'Organic Matcha Green Tea Powder 500g',
    category: 'Beverages',
    unit: 'bag',
    baseCost: 280000,
    prices: [
      { zoneId: 'z-1', zoneName: 'Zone A — Jabodetabek', price: 420000 },
      { zoneId: 'z-2', zoneName: 'Zone B — Jawa Barat & Tengah', price: 410000 },
      { zoneId: 'z-3', zoneName: 'Zone C — Jawa Timur & Bali', price: 430000 },
      { zoneId: 'z-4', zoneName: 'Zone D — Sumatra & Sulawesi', price: 445000 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=300&q=80',
  }
];

export const mockInventories: InventoryItem[] = [
  { branchId: 'br-1', branchName: 'Adhiwarna Grand Indonesia', productId: 'p-1', productName: 'Adhiwarna Specialty Arabica Blend 1Kg', sku: 'SKU-COF-001', category: 'Beverages', stockQty: 85, minSafetyStock: 20, unit: 'bag' },
  { branchId: 'br-1', branchName: 'Adhiwarna Grand Indonesia', productId: 'p-3', productName: 'Eco-Friendly Bio Paper Cup 12oz', sku: 'SKU-MAT-003', category: 'Packaging', stockQty: 120, minSafetyStock: 30, unit: 'box' },
  { branchId: 'br-2', branchName: 'Adhiwarna Dago Central', productId: 'p-1', productName: 'Adhiwarna Specialty Arabica Blend 1Kg', sku: 'SKU-COF-001', category: 'Beverages', stockQty: 42, minSafetyStock: 15, unit: 'bag' },
  { branchId: 'br-3', branchName: 'Adhiwarna Tunjungan Hub', productId: 'p-1', productName: 'Adhiwarna Specialty Arabica Blend 1Kg', sku: 'SKU-COF-001', category: 'Beverages', stockQty: 8, minSafetyStock: 20, unit: 'bag' }, // LOW STOCK!
  { branchId: 'br-3', branchName: 'Adhiwarna Tunjungan Hub', productId: 'p-4', productName: 'Artisan Salted Caramel Syrup 750ml', sku: 'SKU-SYR-004', category: 'Beverages', stockQty: 5, minSafetyStock: 10, unit: 'bottle' }, // LOW STOCK!
  { branchId: 'br-4', branchName: 'Adhiwarna Seminyak Point', productId: 'p-5', productName: 'Organic Matcha Green Tea Powder 500g', sku: 'SKU-TEA-005', category: 'Beverages', stockQty: 60, minSafetyStock: 15, unit: 'bag' },
];

export const mockTransactions: Transaction[] = [
  {
    id: 'tx-1001',
    invoiceNumber: 'INV/20260810/JKT/0089',
    branchId: 'br-1',
    branchName: 'Adhiwarna Grand Indonesia',
    shiftId: 'sh-55',
    cashierName: 'Ahmad Rizky',
    totalGross: 490000,
    discount: 0,
    totalNet: 490000,
    paymentMethod: 'QRIS',
    syncStatus: 'SYNCED',
    timestamp: '2026-08-10 12:45:10',
    items: [
      { productId: 'p-1', productName: 'Adhiwarna Specialty Arabica Blend 1Kg', sku: 'SKU-COF-001', qty: 2, unitPrice: 245000, subtotal: 490000 }
    ]
  },
  {
    id: 'tx-1002',
    invoiceNumber: 'INV/20260810/BDG/0042',
    branchId: 'br-2',
    branchName: 'Adhiwarna Dago Central',
    shiftId: 'sh-56',
    cashierName: 'Nia Kurnia',
    totalGross: 330000,
    discount: 30000,
    totalNet: 300000,
    paymentMethod: 'CASH',
    syncStatus: 'SYNCED',
    timestamp: '2026-08-10 13:02:44',
    items: [
      { productId: 'p-3', productName: 'Eco-Friendly Bio Paper Cup 12oz', sku: 'SKU-MAT-003', qty: 1, unitPrice: 330000, subtotal: 330000 }
    ]
  }
];

export const mockBroadcasts: Broadcast[] = [
  {
    id: 'bc-1',
    title: '📢 SOP Promo Kemerdekaan 81th — Zonal Pricing Adjustments',
    content: 'Seluruh cabang diwajibkan mengaktifkan banner promo khusus diskon 17% untuk produk beverages via POS per 15 Agustus 2026.',
    author: 'HQ Operations Team',
    createdAt: '2026-08-10 09:00',
    targetRole: 'All Branches',
    acknowledgedBranches: ['br-1', 'br-2', 'br-4', 'br-5'],
    totalBranchesCount: 8
  },
  {
    id: 'bc-2',
    title: '⚠️ Jadwal Maintenance Server POS Sync & Cloud Database',
    content: 'Pemeliharaan server berkala akan dilakukan pada Sabtu jam 02:00-04:00 WIB. POS cabang akan otomatis beralih ke Offline Sync Mode.',
    author: 'HQ IT Infrastructure',
    createdAt: '2026-08-09 16:30',
    targetRole: 'All Branches',
    acknowledgedBranches: ['br-1', 'br-2', 'br-3', 'br-4', 'br-5', 'br-7', 'br-8'],
    totalBranchesCount: 8
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'c-1',
    senderId: 'u-hq-1',
    senderName: 'Central Ops (HQ)',
    senderRole: 'Super Admin',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    message: 'Halo Supervisor @Tunjungan Hub Surabaya, mohon cek stok Arabica Blend. Sistem menunjukkan sisa 8 bag (di bawah safety stock 20).',
    timestamp: '13:10',
    isHQ: true
  },
  {
    id: 'c-2',
    senderId: 'u-br-3',
    senderName: 'Hendra Setiawan',
    senderRole: 'Branch Supervisor',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    branchName: 'Surabaya Tunjungan',
    message: 'Siap min HQ! Kami sudah mengajukan Stock Transfer dari cabang Dago Bandung sebanyak 15 bag. Mohon approval-nya.',
    timestamp: '13:12',
    isHQ: false
  }
];

export const mockTickets: SupportTicket[] = [
  {
    id: 't-101',
    ticketNumber: 'TCK-2026-0041',
    branchId: 'br-3',
    branchName: 'Adhiwarna Tunjungan Hub',
    reporterName: 'Hendra Setiawan',
    category: 'POS Hardware',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    subject: 'Printer Thermal POS Kasir 2 Macet & Paper Jam',
    description: 'Printer thermal merk Smart POS tidak merespon saat cetak e-receipt transaksi tunai.',
    createdAt: '2026-08-10 11:30'
  },
  {
    id: 't-102',
    ticketNumber: 'TCK-2026-0039',
    branchId: 'br-6',
    branchName: 'Adhiwarna Medan Merdeka',
    reporterName: 'Rahmat Hidayat',
    category: 'Jaringan Network',
    priority: 'URGENT',
    status: 'OPEN',
    subject: 'Koneksi ISP Fiber Cabang Rontok (Offline Sync Mode Active)',
    description: 'Red light modem fiber optic menyala sejak pukul 10:00 WIB. Transaksi kasir saat ini dialihkan ke offline mode.',
    createdAt: '2026-08-10 10:15'
  }
];

export const mockStockTransfers: StockTransfer[] = [
  {
    id: 'st-01',
    transferNumber: 'TRF/2026/08/0012',
    sourceBranchName: 'Adhiwarna Dago Central (Bandung)',
    targetBranchName: 'Adhiwarna Tunjungan Hub (Surabaya)',
    productName: 'Adhiwarna Specialty Arabica Blend 1Kg',
    qty: 15,
    status: 'IN_TRANSIT',
    createdAt: '2026-08-10 12:00'
  }
];
