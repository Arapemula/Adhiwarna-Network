import React, { useState } from 'react';
import type { Product, Branch, Transaction } from '../../types';
import { ShoppingCart, QrCode, Banknote, CreditCard, Printer, CheckCircle2, Search, Trash2, WifiOff } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BranchPOSViewProps {
  currentBranch: Branch;
  products: Product[];
  isOnline: boolean;
  onNewTransaction: (tx: Transaction) => void;
}

export const BranchPOSView: React.FC<BranchPOSViewProps> = ({
  currentBranch,
  products,
  isOnline,
  onNewTransaction,
}) => {
  const [cart, setCart] = useState<{ product: Product; qty: number; unitPrice: number }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'CASH' | 'CREDIT_CARD'>('QRIS');
  const [cashGiven, setCashGiven] = useState<string>('');
  const [showReceiptModal, setShowReceiptModal] = useState<boolean>(false);
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(null);

  // Filter prices for current branch zone
  const getBranchPrice = (p: Product) => {
    return p.prices.find((zp) => zp.zoneId === currentBranch.zoneId)?.price || p.prices[0].price;
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    const price = getBranchPrice(product);
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1, unitPrice: price }];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as { product: Product; qty: number; unitPrice: number }[]
    );
  };

  const subtotal = cart.reduce((acc, item) => acc + item.qty * item.unitPrice, 0);
  const tax = subtotal * 0.1; // 10% tax
  const grandTotal = subtotal + tax;

  const cashAmountNum = parseFloat(cashGiven) || 0;
  const changeDue = Math.max(0, cashAmountNum - grandTotal);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      invoiceNumber: `INV/${new Date().toISOString().slice(0,10).replace(/-/g,'')}/${currentBranch.code}/${Math.floor(1000 + Math.random() * 9000)}`,
      branchId: currentBranch.id,
      branchName: currentBranch.name,
      shiftId: 'shift-current',
      cashierName: 'Kasir Active POS',
      totalGross: subtotal,
      discount: 0,
      totalNet: grandTotal,
      paymentMethod: paymentMethod,
      syncStatus: isOnline ? 'SYNCED' : 'PENDING_SYNC',
      timestamp: new Date().toLocaleTimeString('id-ID'),
      items: cart.map((c) => ({
        productId: c.product.id,
        productName: c.product.name,
        sku: c.product.sku,
        qty: c.qty,
        unitPrice: c.unitPrice,
        subtotal: c.qty * c.unitPrice,
      })),
    };

    setLastTransaction(newTx);
    onNewTransaction(newTx);
    setShowReceiptModal(true);
    setCart([]);

    // Trigger visual confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-5 rounded-3xl shadow-zentra border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-xl bg-purple-50 text-zentra-primary flex items-center justify-center font-bold">
              <ShoppingCart className="w-3.5 h-3.5" />
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
              Terminal POS Kasir — {currentBranch.name}
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Zona Harga: <span className="font-bold text-zentra-primary">{currentBranch.zoneName}</span> • Kasir Operasional Shift Live
          </p>
        </div>

        {/* Offline Sync State Badge */}
        <div className={`px-3 py-1.5 rounded-2xl text-xs font-bold flex items-center gap-2 border shadow-2xs ${
          isOnline ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80' : 'bg-amber-50 text-amber-800 border-amber-300 animate-pulse'
        }`}>
          {isOnline ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <WifiOff className="w-3.5 h-3.5 text-amber-600" />}
          <span>{isOnline ? 'Direct Online Sync Active' : 'Offline Queue Active (Saved Locally)'}</span>
        </div>
      </div>

      {/* POS Grid: Catalog Left (2 Cols) + Order Cart Right (1 Col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left Column: Product Grid */}
        <div className="lg:col-span-2 space-y-4">
          {/* Search & Category Tabs */}
          <div className="bg-white p-3.5 rounded-3xl shadow-zentra border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Scan barcode / cari nama produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 text-xs pl-9 pr-3 py-1.5 rounded-xl border border-slate-200/80 focus:outline-none focus:bg-white focus:ring-2 focus:ring-purple-400/40"
              />
            </div>

            <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl text-xs font-bold overflow-x-auto w-full sm:w-auto">
              {['ALL', 'Beverages', 'Packaging', 'Hardware'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-xl transition-all whitespace-nowrap ${
                    selectedCategory === cat ? 'bg-white text-zentra-primary shadow-2xs' : 'text-slate-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {filteredProducts.map((product) => {
              const price = getBranchPrice(product);
              return (
                <div
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="bg-white p-4 rounded-3xl shadow-zentra border border-slate-200/80 hover:border-purple-300 hover:shadow-zentra-hover transition-all duration-200 cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-full h-28 rounded-2xl overflow-hidden mb-3 bg-slate-50 border border-slate-100">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      {product.sku}
                    </span>
                    <h4 className="font-bold text-xs text-slate-900 mt-1.5 line-clamp-2">{product.name}</h4>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <p className="font-extrabold text-xs text-slate-900">
                      Rp {price.toLocaleString('id-ID')}
                    </p>
                    <span className="w-6 h-6 rounded-xl bg-zentra-primary text-white flex items-center justify-center text-xs font-bold shadow-2xs group-hover:scale-110 transition-transform">
                      +
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Order Cart & Payment */}
        <div className="bg-white p-6 rounded-3xl shadow-zentra border border-slate-200/80 flex flex-col justify-between h-fit">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-zentra-primary" />
                <span>Keranjang Transaksi</span>
              </h3>
              {cart.length > 0 && (
                <button
                  onClick={() => setCart([])}
                  className="text-rose-500 hover:text-rose-700 text-xs font-bold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear
                </button>
              )}
            </div>

            {/* Cart Items List */}
            {cart.length === 0 ? (
              <div className="text-center py-10 text-slate-400 space-y-2">
                <ShoppingCart className="w-8 h-8 mx-auto opacity-30" />
                <p className="text-xs font-semibold">Keranjang masih kosong</p>
                <p className="text-[11px]">Klik produk di sebelah kiri untuk menambah pesanan</p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex-1 pr-2">
                      <p className="font-bold text-xs text-slate-900 truncate">{item.product.name}</p>
                      <p className="text-[10px] text-slate-500">Rp {item.unitPrice.toLocaleString('id-ID')}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.product.id, -1)}
                        className="w-5 h-5 rounded-lg bg-white border border-slate-200 font-bold text-xs text-slate-600 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="font-extrabold text-xs text-slate-900 w-4 text-center">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.product.id, 1)}
                        className="w-5 h-5 rounded-lg bg-white border border-slate-200 font-bold text-xs text-slate-600 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payment Summary & Checkout Section */}
          <div className="mt-6 pt-4 border-t border-slate-100 space-y-4">
            <div className="space-y-1 text-xs font-medium">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Pajak (PB1 10%)</span>
                <span>Rp {tax.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-100">
                <span>Total Bayar</span>
                <span className="text-zentra-primary">Rp {grandTotal.toLocaleString('id-ID')}</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Metode Pembayaran</p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setPaymentMethod('QRIS')}
                  className={`py-2 rounded-xl text-xs font-bold border flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === 'QRIS' ? 'bg-purple-50 text-zentra-primary border-purple-200 shadow-2xs' : 'bg-slate-50 text-slate-600 border-slate-200/80'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>QRIS</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('CASH')}
                  className={`py-2 rounded-xl text-xs font-bold border flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === 'CASH' ? 'bg-purple-50 text-zentra-primary border-purple-200 shadow-2xs' : 'bg-slate-50 text-slate-600 border-slate-200/80'
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  <span>Tunai</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('CREDIT_CARD')}
                  className={`py-2 rounded-xl text-xs font-bold border flex flex-col items-center gap-1 transition-all ${
                    paymentMethod === 'CREDIT_CARD' ? 'bg-purple-50 text-zentra-primary border-purple-200 shadow-2xs' : 'bg-slate-50 text-slate-600 border-slate-200/80'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Kartu</span>
                </button>
              </div>
            </div>

            {/* Cash Input Field if Tunai */}
            {paymentMethod === 'CASH' && (
              <div className="space-y-1">
                <input
                  type="number"
                  placeholder="Uang diterima (Rp)..."
                  value={cashGiven}
                  onChange={(e) => setCashGiven(e.target.value)}
                  className="w-full bg-slate-50 text-xs font-bold p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                {cashAmountNum > 0 && (
                  <p className="text-xs font-bold text-emerald-600 text-right">
                    Kembalian: Rp {changeDue.toLocaleString('id-ID')}
                  </p>
                )}
              </div>
            )}

            {/* Submit Checkout Button */}
            <button
              disabled={cart.length === 0}
              onClick={handleCheckout}
              className="w-full bg-zentra-primary hover:bg-zentra-primaryHover disabled:opacity-50 text-white py-3 rounded-2xl font-bold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>Proses Pembayaran & Cetak Struk</span>
            </button>
          </div>
        </div>
      </div>

      {/* E-Receipt Printer Modal */}
      {showReceiptModal && lastTransaction && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4 border border-slate-200 animate-in fade-in zoom-in duration-200">
            <div className="text-center space-y-1">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-2">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-slate-900">Transaksi Berhasil!</h3>
              <p className="text-xs font-mono text-zentra-primary font-bold">{lastTransaction.invoiceNumber}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 font-mono text-xs space-y-2">
              <div className="text-between flex justify-between border-b border-slate-200 pb-2">
                <span>Cabang:</span>
                <span className="font-bold">{lastTransaction.branchName}</span>
              </div>
              <div className="space-y-1">
                {lastTransaction.items.map((it) => (
                  <div key={it.productId} className="flex justify-between">
                    <span>{it.qty}x {it.productName.slice(0, 18)}</span>
                    <span>Rp {it.subtotal.toLocaleString('id-ID')}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-sm">
                <span>TOTAL:</span>
                <span>Rp {lastTransaction.totalNet.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <button
              onClick={() => setShowReceiptModal(false)}
              className="w-full bg-zentra-primary hover:bg-zentra-primaryHover text-white py-2.5 rounded-xl font-bold text-xs shadow-sm transition-all"
            >
              Tutup & Transaksi Baru
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
