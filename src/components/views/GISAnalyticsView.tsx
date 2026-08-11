import React, { useState } from 'react';
import type { Branch } from '../../types';
import { RealLeafletMap } from '../RealLeafletMap';
import { MapPin, Trophy, Signal, Search, ArrowUpRight, Navigation } from 'lucide-react';

interface GISAnalyticsViewProps {
  branches: Branch[];
  onSelectBranch: (branch: Branch) => void;
}

export const GISAnalyticsView: React.FC<GISAnalyticsViewProps> = ({ branches, onSelectBranch }) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPin, setSelectedPin] = useState<Branch | null>(branches[0]);
  const [viewMode, setViewMode] = useState<'MAP' | 'HEATMAP'>('MAP');

  const filteredBranches = branches.filter((b) => {
    const matchesStatus = filterStatus === 'ALL' || b.status === filterStatus;
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || b.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Sort branches by monthly revenue for Leaderboard
  const leaderboard = [...branches].sort((a, b) => b.monthlyRevenue - a.monthlyRevenue);

  return (
    <div className="space-y-5">
      {/* Top Header Card */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl shadow-zentra border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-xl bg-purple-50 text-zentra-primary flex items-center justify-center font-bold">
              <MapPin className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              GIS Interactive Branch Monitoring (Real OpenStreetMap Engine)
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Peta spasial interaktif geofencing status live cabang, koordinat GPS Indonesia, dan omset real-time.
          </p>
        </div>

        {/* Clean Controls Bar (Single row alignment) */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
          {/* Map vs Heatmap Switcher */}
          <div className="bg-slate-100/90 p-1 rounded-2xl flex items-center gap-1 text-xs font-bold shrink-0">
            <button
              onClick={() => setViewMode('MAP')}
              className={`px-3 py-1.5 rounded-xl transition-all ${viewMode === 'MAP' ? 'bg-white text-zentra-primary shadow-2xs' : 'text-slate-500'}`}
            >
              Pin Nodes Map
            </button>
            <button
              onClick={() => setViewMode('HEATMAP')}
              className={`px-3 py-1.5 rounded-xl transition-all ${viewMode === 'HEATMAP' ? 'bg-white text-zentra-primary shadow-2xs' : 'text-slate-500'}`}
            >
              Revenue Heatmap
            </button>
          </div>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-50 text-xs font-bold text-slate-700 border border-slate-200/80 rounded-2xl px-3 py-2 focus:outline-none cursor-pointer shrink-0"
          >
            <option value="ALL">All Status ({branches.length})</option>
            <option value="ACTIVE">Active Live ({branches.filter(b => b.status === 'ACTIVE').length})</option>
            <option value="LOW_STOCK">Low Stock ({branches.filter(b => b.status === 'LOW_STOCK').length})</option>
            <option value="OFFLINE">Offline ({branches.filter(b => b.status === 'OFFLINE').length})</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Equal Height Map + Scrollable Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {/* Map Container (2 Cols, Fixed Height 560px) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-4 shadow-zentra border border-slate-200/80 flex flex-col justify-between h-[560px] relative">
          {/* Search Header Bar Overlay */}
          <div className="flex items-center justify-between bg-white/90 backdrop-blur-md p-2.5 rounded-2xl border border-slate-200/80 shadow-2xs mb-2 z-10">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama cabang atau kota..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none w-44 sm:w-56"
              />
            </div>
            <div className="hidden sm:flex items-center gap-3 text-[11px] font-bold">
              <span className="flex items-center gap-1.5 text-emerald-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> Active ({branches.filter(b => b.status === 'ACTIVE').length})
              </span>
              <span className="flex items-center gap-1.5 text-amber-600">
                <span className="w-2 h-2 rounded-full bg-amber-500" /> Low Stock ({branches.filter(b => b.status === 'LOW_STOCK').length})
              </span>
              <span className="flex items-center gap-1.5 text-rose-600">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> Offline ({branches.filter(b => b.status === 'OFFLINE').length})
              </span>
            </div>
          </div>

          {/* Real Leaflet Map Component */}
          <div className="flex-1 rounded-2xl overflow-hidden relative z-0">
            <RealLeafletMap
              branches={filteredBranches}
              selectedBranch={selectedPin}
              onSelectBranch={(b) => {
                setSelectedPin(b);
              }}
              height="100%"
              zoom={5}
            />
          </div>

          {/* Selected Pin Overlay Footer */}
          {selectedPin && (
            <div className="mt-2.5 bg-slate-50/90 backdrop-blur-md p-3 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-3 z-10 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={selectedPin.imageUrl}
                  alt={selectedPin.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-xs text-slate-900 truncate">{selectedPin.name}</h4>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                      selectedPin.status === 'ACTIVE'
                        ? 'bg-emerald-100 text-emerald-800'
                        : selectedPin.status === 'LOW_STOCK'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}>
                      {selectedPin.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                    <Navigation className="w-3 h-3 text-zentra-primary shrink-0" />
                    <span className="truncate">{selectedPin.address}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right hidden sm:block">
                  <p className="text-[9px] text-slate-400 font-semibold">Omset Bulan Ini</p>
                  <p className="text-xs font-extrabold text-slate-900">
                    Rp {selectedPin.monthlyRevenue.toLocaleString('id-ID')}
                  </p>
                </div>
                <button
                  onClick={() => onSelectBranch(selectedPin)}
                  className="bg-zentra-primary hover:bg-zentra-primaryHover text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-2xs transition-all whitespace-nowrap"
                >
                  Detail Scorecard & POS →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Leaderboard Column (Matching Height 560px with Scrollable List) */}
        <div className="bg-white p-5 rounded-3xl shadow-zentra border border-slate-200/80 flex flex-col justify-between h-[560px]">
          <div className="flex flex-col min-h-0 flex-1">
            <div className="flex items-center justify-between mb-3 shrink-0">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <h3 className="font-extrabold text-sm text-slate-900">Leaderboard Performance</h3>
              </div>
              <span className="text-[10px] font-bold text-slate-400">Real-time Rank</span>
            </div>

            {/* Scrollable Leaderboard List (Prevents blank space & layout overflow) */}
            <div className="space-y-2 overflow-y-auto flex-1 pr-1.5 scrollbar-thin">
              {leaderboard.map((b, idx) => (
                <div
                  key={b.id}
                  onClick={() => {
                    setSelectedPin(b);
                  }}
                  className={`flex items-center justify-between p-2.5 rounded-2xl border transition-all cursor-pointer ${
                    selectedPin?.id === b.id
                      ? 'border-purple-300 bg-purple-50/60 shadow-2xs'
                      : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <div className={`w-6 h-6 rounded-xl flex items-center justify-center font-extrabold text-[11px] shrink-0 ${
                      idx === 0 ? 'bg-amber-100 text-amber-800' : idx === 1 ? 'bg-slate-200 text-slate-700' : idx === 2 ? 'bg-amber-700/20 text-amber-900' : 'bg-slate-100 text-slate-500'
                    }`}>
                      #{idx + 1}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs text-slate-900 truncate">{b.name}</h4>
                      <p className="text-[10px] text-slate-500 truncate">{b.city} • AOV: Rp {b.avgOrderValue.toLocaleString('id-ID')}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-extrabold text-slate-900">
                      Rp {(b.monthlyRevenue / 1000000).toFixed(1)}M
                    </p>
                    <span className="text-[9px] font-bold text-emerald-600 flex items-center justify-end gap-0.5">
                      <ArrowUpRight className="w-3 h-3" /> Target 105%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Note (Stays cleanly pinned at the bottom) */}
          <div className="bg-slate-50 p-2.5 rounded-2xl border border-slate-200/80 mt-3 text-[10px] font-semibold text-slate-600 flex items-center gap-2 shrink-0">
            <Signal className="w-3.5 h-3.5 text-zentra-primary shrink-0" />
            <span>Peta OpenStreetMap ini melakukan streaming status live cabang setiap 30 detik.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
