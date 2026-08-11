import React, { useState } from 'react';
import type { InventoryItem, StockTransfer } from '../../types';
import { Truck, AlertTriangle, Plus, ArrowRightLeft } from 'lucide-react';

interface SupplyChainViewProps {
  inventories: InventoryItem[];
  stockTransfers: StockTransfer[];
  onAddStockTransfer: (transfer: StockTransfer) => void;
}

export const SupplyChainView: React.FC<SupplyChainViewProps> = ({
  inventories,
  stockTransfers,
  onAddStockTransfer,
}) => {
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(inventories[0]?.productName || '');
  const [transferQty, setTransferQty] = useState('15');

  const lowStockItems = inventories.filter((i) => i.stockQty <= i.minSafetyStock);

  const handleCreateTransfer = () => {
    const newTrf: StockTransfer = {
      id: `st-${Date.now()}`,
      transferNumber: `TRF/2026/08/${Math.floor(1000 + Math.random() * 9000)}`,
      sourceBranchName: 'Adhiwarna Dago Central (Bandung)',
      targetBranchName: 'Adhiwarna Tunjungan Hub (Surabaya)',
      productName: selectedProduct,
      qty: parseInt(transferQty) || 10,
      status: 'PENDING',
      createdAt: new Date().toLocaleTimeString('id-ID'),
    };
    onAddStockTransfer(newTrf);
    setShowTransferModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Truck className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Pengadaan & Distribusi Stok Antar Cabang
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Monitoring batas Safety Stock, permintaan Stock Transfer antar cabang lokal, dan Purchase Order (PO) ke Supplier.
          </p>
        </div>

        <button
          onClick={() => setShowTransferModal(true)}
          className="bg-zentra-primary hover:bg-zentra-primaryHover text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-md shadow-purple-500/25 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Permintaan Stock Transfer</span>
        </button>
      </div>

      {/* Safety Stock Alerts Bar */}
      {lowStockItems.length > 0 && (
        <div className="bg-amber-50 p-4 rounded-3xl border border-amber-200 space-y-3">
          <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>Peringatan Safety Stock Menipis ({lowStockItems.length} Item)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {lowStockItems.map((item, idx) => (
              <div key={idx} className="bg-white p-3 rounded-2xl border border-amber-200 flex items-center justify-between">
                <div>
                  <h5 className="font-extrabold text-xs text-slate-900">{item.productName}</h5>
                  <p className="text-[11px] text-slate-500">{item.branchName}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
                    Sisa: {item.stockQty} {item.unit}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Safety Min: {item.minSafetyStock}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stock Transfer Tracker List */}
      <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 space-y-4">
        <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
          <ArrowRightLeft className="w-5 h-5 text-zentra-primary" />
          <span>Daftar Stock Transfer Aktif</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3 px-3">No. Transfer</th>
                <th className="pb-3 px-3">Cabang Asal</th>
                <th className="pb-3 px-3">Cabang Tujuan</th>
                <th className="pb-3 px-3">Item Produk & Qty</th>
                <th className="pb-3 px-3">Status Logistik</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stockTransfers.map((st) => (
                <tr key={st.id} className="hover:bg-purple-50/30 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-slate-800">{st.transferNumber}</td>
                  <td className="py-3 px-3 font-semibold text-slate-700">{st.sourceBranchName}</td>
                  <td className="py-3 px-3 font-semibold text-slate-700">{st.targetBranchName}</td>
                  <td className="py-3 px-3 font-bold text-slate-900">
                    {st.productName} ({st.qty} pcs)
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-xl ${
                      st.status === 'IN_TRANSIT'
                        ? 'bg-purple-50 text-purple-700 border border-purple-200'
                        : st.status === 'COMPLETED'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {st.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Transfer Modal */}
      {showTransferModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-purple-100">
            <h3 className="font-extrabold text-base text-slate-900">Permintaan Transfer Stok Antar Cabang</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Produk</label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full bg-slate-50 text-xs font-bold p-2.5 rounded-xl border border-slate-200 focus:outline-none"
                >
                  {inventories.map((i, idx) => (
                    <option key={idx} value={i.productName}>{i.productName}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Jumlah Qty Transfer</label>
                <input
                  type="number"
                  value={transferQty}
                  onChange={(e) => setTransferQty(e.target.value)}
                  className="w-full bg-slate-50 text-xs font-bold p-2.5 rounded-xl border border-slate-200 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowTransferModal(false)}
                className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-xs"
              >
                Batal
              </button>
              <button
                onClick={handleCreateTransfer}
                className="w-1/2 bg-zentra-primary hover:bg-zentra-primaryHover text-white py-2.5 rounded-xl font-bold text-xs shadow-md"
              >
                Kirim Permintaan Transfer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
