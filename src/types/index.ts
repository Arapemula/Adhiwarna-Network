export type UserRole = 'SUPER_ADMIN' | 'AREA_MANAGER' | 'BRANCH_SUPERVISOR' | 'CASHIER';

export type BranchStatus = 'ACTIVE' | 'LOW_STOCK' | 'OFFLINE';

export type PaymentMethod = 'QRIS' | 'CASH' | 'CREDIT_CARD' | 'DEBIT_CARD';

export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface PriceZone {
  id: string;
  code: string;
  name: string;
  description: string;
}

export interface Branch {
  id: string;
  code: string;
  name: string;
  city: string;
  province: string;
  address: string;
  lat: number;
  lng: number;
  zoneId: string;
  zoneName: string;
  status: BranchStatus;
  monthlyRevenue: number;
  dailyTransactions: number;
  avgOrderValue: number;
  managerName: string;
  phone: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  unit: string;
  baseCost: number;
  prices: {
    zoneId: string;
    zoneName: string;
    price: number;
  }[];
  imageUrl: string;
}

export interface InventoryItem {
  branchId: string;
  branchName: string;
  productId: string;
  productName: string;
  sku: string;
  category: string;
  stockQty: number;
  minSafetyStock: number;
  unit: string;
}

export interface TransactionItem {
  productId: string;
  productName: string;
  sku: string;
  qty: number;
  unitPrice: number;
  subtotal: number;
}

export interface Transaction {
  id: string;
  invoiceNumber: string;
  branchId: string;
  branchName: string;
  shiftId: string;
  cashierName: string;
  totalGross: number;
  discount: number;
  totalNet: number;
  paymentMethod: PaymentMethod;
  syncStatus: 'SYNCED' | 'PENDING_SYNC';
  timestamp: string;
  items: TransactionItem[];
}

export interface Shift {
  id: string;
  branchId: string;
  cashierName: string;
  startTime: string;
  endTime?: string;
  cashStarting: number;
  cashExpected: number;
  cashActual: number;
  difference: number;
  status: 'OPEN' | 'CLOSED';
}

export interface Broadcast {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  targetRole: string;
  acknowledgedBranches: string[];
  totalBranchesCount: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  senderAvatar: string;
  branchName?: string;
  message: string;
  timestamp: string;
  isHQ: boolean;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  branchId: string;
  branchName: string;
  reporterName: string;
  category: 'POS Hardware' | 'Jaringan Network' | 'Inventory Discrepancy' | 'Lainnya';
  priority: TicketPriority;
  status: TicketStatus;
  subject: string;
  description: string;
  createdAt: string;
}

export interface StockTransfer {
  id: string;
  transferNumber: string;
  sourceBranchName: string;
  targetBranchName: string;
  productName: string;
  qty: number;
  status: 'PENDING' | 'IN_TRANSIT' | 'COMPLETED' | 'REJECTED';
  createdAt: string;
}
