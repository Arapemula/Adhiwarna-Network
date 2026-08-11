import React, { useState } from 'react';
import type { Branch } from '../../types';
import { TrendingUp, Lock, Unlock, AlertTriangle, FileText } from 'lucide-react';

interface BranchOpsViewProps {
  currentBranch: Branch;
}

export const BranchOpsView: React.FC<BranchOpsViewProps> = ({ currentBranch }) => {
  const [shiftStatus, setShiftStatus] = useState<'OPEN' | 'CLOSED'>('OPEN');
  const [startingCash] = useState<number>(500000);
  const [systemCashExpected] = useState<number>(2450000);
  const [physicalCashActual, setPhysicalCashActual] = useState<string>('2450000');
  const [pettyNotes, setPettyNotes] = useState<string>('');

  const actualNum = parseFloat(physicalCashActual) || 0;
  const difference = actualNum - systemCashExpected;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Rekapitulasi Shift Kasir & Petty Cash — {currentBranch.name}
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Pencatatan kas fisik vs sistem per pergantian kasir dan laporan operasional harian.
          </p>
        </div>

        <div className={`px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 border ${
          shiftStatus === 'OPEN' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
        }`}>
          {shiftStatus === 'OPEN' ? <Unlock className="w-4 h-4 text-emerald-600" /> : <Lock className="w-4 h-4 text-rose-600" />}
          <span>Status Shift: {shiftStatus === 'OPEN' ? 'Shift Aktif Berjalan' : 'Shift Ditutup'}</span>
        </div>
      </div>

      {/* Grid: Shift Reconciliation (2 Cols) + Petty Cash Ledger (1 Col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Shift Reconciliation Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-zentra-primary" />
              <span>Formulir Rekapitulasi Kas Tutup Shift</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">ID Shift: #SH-2026-0810-01</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100">
              <p className="text-xs font-semibold text-slate-500 mb-1">Kas Awal Shift</p>
              <h4 className="font-extrabold text-lg text-slate-900">
                Rp {startingCash.toLocaleString('id-ID')}
              </h4>
            </div>

            <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100">
              <p className="text-xs font-semibold text-slate-500 mb-1">Kas Sistem (Expected)</p>
              <h4 className="font-extrabold text-lg text-slate-900">
                Rp {systemCashExpected.toLocaleString('id-ID')}
              </h4>
            </div>

            <div className={`p-4 rounded-2xl border ${
              difference === 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'
            }`}>
              <p className="text-xs font-semibold text-slate-500 mb-1">Selisih Kas Fisik</p>
              <h4 className={`font-extrabold text-lg ${difference === 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {difference === 0 ? 'Rp 0 (Sesuai)' : `Rp ${difference.toLocaleString('id-ID')}`}
              </h4>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">Hitung Kas Fisik Laci (Actual Cash)</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-xs text-slate-400">Rp</span>
              <input
                type="number"
                value={physicalCashActual}
                onChange={(e) => setPhysicalCashActual(e.target.value)}
                className="w-full bg-slate-50 text-sm font-extrabold pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-400 text-slate-900"
              />
            </div>
          </div>

          {difference !== 0 && (
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-amber-800 text-xs font-semibold flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Terdapat selisih kas fisik. Mohon cantumkan catatan penjelasan untuk supervisor sebelum melakukan Tutup Shift.</span>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            {shiftStatus === 'OPEN' ? (
              <button
                onClick={() => setShiftStatus('CLOSED')}
                className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Submit & Tutup Shift Sekarang</span>
              </button>
            ) : (
              <button
                onClick={() => setShiftStatus('OPEN')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <Unlock className="w-4 h-4" />
                <span>Buka Shift Baru Kasir</span>
              </button>
            )}
          </div>
        </div>

        {/* Petty Cash Ledger Right */}
        <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 space-y-4">
          <h3 className="font-extrabold text-base text-slate-900">Petty Cash Operasional</h3>
          
          <div className="bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
            <p className="text-xs font-semibold text-slate-500">Saldo Petty Cash Cabang</p>
            <h4 className="font-extrabold text-xl text-slate-900">Rp 1.250.000</h4>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">Catat Pengeluaran Kecil</label>
            <input
              type="text"
              placeholder="Keterangan (e.g., Beli Es Batu / ATK)..."
              value={pettyNotes}
              onChange={(e) => setPettyNotes(e.target.value)}
              className="w-full bg-slate-50 text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none"
            />
            <button className="w-full bg-zentra-primary hover:bg-zentra-primaryHover text-white py-2 rounded-xl font-bold text-xs shadow-sm transition-all">
              Input Pengeluaran Kas Kecil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
