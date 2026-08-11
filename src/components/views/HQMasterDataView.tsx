import React, { useState } from 'react';
import type { Product, PriceZone } from '../../types';
import { Store, Plus, ShieldCheck, Edit3 } from 'lucide-react';

interface HQMasterDataViewProps {
  products: Product[];
  zones: PriceZone[];
  onAddProduct: (newProd: Product) => void;
}

export const HQMasterDataView: React.FC<HQMasterDataViewProps> = ({ products, zones }) => {
  const [activeSubTab, setActiveSubTab] = useState<'CATALOG' | 'ZONAL_PRICING' | 'RBAC'>('CATALOG');

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Store className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              HQ Central Management & Master Data
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Katalog produk terpusat, penetapan harga multi-zona wilayah, promo global, dan manajemen RBAC berjenjang.
          </p>
        </div>

        {/* Subtab Switcher */}
        <div className="bg-slate-100 p-1 rounded-2xl flex items-center gap-1 text-xs font-bold">
          <button
            onClick={() => setActiveSubTab('CATALOG')}
            className={`px-4 py-2 rounded-xl transition-all ${activeSubTab === 'CATALOG' ? 'bg-white text-zentra-primary shadow-sm' : 'text-slate-500'}`}
          >
            Katalog Produk Master
          </button>
          <button
            onClick={() => setActiveSubTab('ZONAL_PRICING')}
            className={`px-4 py-2 rounded-xl transition-all ${activeSubTab === 'ZONAL_PRICING' ? 'bg-white text-zentra-primary shadow-sm' : 'text-slate-500'}`}
          >
            Penetapan Harga Multi-Zona
          </button>
          <button
            onClick={() => setActiveSubTab('RBAC')}
            className={`px-4 py-2 rounded-xl transition-all ${activeSubTab === 'RBAC' ? 'bg-white text-zentra-primary shadow-sm' : 'text-slate-500'}`}
          >
            RBAC & User Access
          </button>
        </div>
      </div>

      {/* Subtab 1: CATALOG */}
      {activeSubTab === 'CATALOG' && (
        <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-extrabold text-base text-slate-900">Master Product Catalog ({products.length} Items)</h3>
            <button className="bg-zentra-primary hover:bg-zentra-primaryHover text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-md shadow-purple-500/25 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>Tambah Produk Baru</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 px-3">Product</th>
                  <th className="pb-3 px-3">SKU / Barcode</th>
                  <th className="pb-3 px-3">Kategori</th>
                  <th className="pb-3 px-3">Modal HPP (Base Cost)</th>
                  <th className="pb-3 px-3">Harga Zone A (Jabodetabek)</th>
                  <th className="pb-3 px-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {products.map((p) => {
                  const zoneAPrice = p.prices.find(zp => zp.zoneId === 'z-1')?.price || 0;
                  const margin = zoneAPrice - p.baseCost;
                  return (
                    <tr key={p.id} className="hover:bg-purple-50/30 transition-colors">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded-xl object-cover" />
                          <div>
                            <p className="font-bold text-slate-900">{p.name}</p>
                            <span className="text-[10px] text-slate-400">Satuan: {p.unit}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-600">
                        <p className="font-bold">{p.sku}</p>
                        <p className="text-[10px] text-slate-400">{p.barcode}</p>
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-700">
                        <span className="bg-purple-50 text-purple-700 px-2.5 py-1 rounded-xl text-[11px] font-bold">
                          {p.category}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-bold text-slate-800">
                        Rp {p.baseCost.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-bold text-emerald-700">Rp {zoneAPrice.toLocaleString('id-ID')}</p>
                        <span className="text-[10px] font-bold text-emerald-600">Margin: +Rp {margin.toLocaleString('id-ID')}</span>
                      </td>
                      <td className="py-3 px-3">
                        <button className="text-purple-600 hover:text-purple-800 font-bold flex items-center gap-1">
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Subtab 2: MULTI-ZONE PRICING */}
      {activeSubTab === 'ZONAL_PRICING' && (
        <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 space-y-6">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 mb-1">Matriks Penetapan Harga Multi-Zona Wilayah</h3>
            <p className="text-xs text-slate-500">
              Menyesuaikan harga jual produk berdasarkan biaya logistik & daya beli di masing-masing zona geografis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {zones.map((z) => (
              <div key={z.id} className="bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-zentra-primary text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                    {z.code}
                  </span>
                  <h4 className="font-extrabold text-xs text-slate-900">{z.name}</h4>
                </div>
                <p className="text-[11px] text-slate-500">{z.description}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 px-3">Product Name</th>
                  <th className="pb-3 px-3">Zone A (Jabodetabek)</th>
                  <th className="pb-3 px-3">Zone B (Jawa Barat/Tengah)</th>
                  <th className="pb-3 px-3">Zone C (Jawa Timur/Bali)</th>
                  <th className="pb-3 px-3">Zone D (Sumatra/Sulawesi)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-purple-50/30 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-900">{p.name}</td>
                    {zones.map((z) => {
                      const zp = p.prices.find(item => item.zoneId === z.id)?.price || 0;
                      return (
                        <td key={z.id} className="py-3 px-3 font-bold text-slate-800">
                          Rp {zp.toLocaleString('id-ID')}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Subtab 3: RBAC MATRIX */}
      {activeSubTab === 'RBAC' && (
        <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 mb-1">Matriks Role-Based Access Control (RBAC) Berjenjang</h3>
              <p className="text-xs text-slate-500">Hak akses keamanan data terisolasi berdasarkan hirarki peran pengguna.</p>
            </div>
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-purple-600" />
              <span>Audit Access Logs</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-purple-900 text-white space-y-2">
              <h4 className="font-extrabold text-sm">Super Admin Pusat</h4>
              <p className="text-[11px] opacity-80">Akses penuh seluruh konsolidasi data, master harga, PO supplier, & P&L.</p>
            </div>
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-2">
              <h4 className="font-extrabold text-sm text-indigo-900">Area Manager</h4>
              <p className="text-[11px] text-indigo-700">Akses terisolasi untuk cabang-cabang dalam zona wilayah pengawasan.</p>
            </div>
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 space-y-2">
              <h4 className="font-extrabold text-sm text-purple-900">Branch Supervisor</h4>
              <p className="text-[11px] text-purple-700">Pengelolaan kasir lokal, stock opname, petty cash, & tiket support.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="font-extrabold text-sm text-slate-800">Kasir Cabang (POS)</h4>
              <p className="text-[11px] text-slate-600">Eksekusi checkout transaksi harian, cetak e-receipt, & buka/tutup shift.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
