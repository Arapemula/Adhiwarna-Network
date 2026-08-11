import type { Branch } from '../types';
import { Search, Download, Plus, UserCheck, ShieldCheck, Wifi, WifiOff, RefreshCw } from 'lucide-react';

interface HeaderBannerProps {
  selectedRole: string;
  setSelectedRole: (role: string) => void;
  selectedBranch: Branch;
  setSelectedBranch: (branch: Branch) => void;
  branches: Branch[];
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;
  pendingSyncCount: number;
  onSync: () => void;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({
  selectedRole,
  setSelectedRole,
  selectedBranch,
  setSelectedBranch,
  branches,
  isOnline,
  setIsOnline,
  pendingSyncCount,
  onSync,
}) => {
  return (
    <div className="relative rounded-3xl bg-white p-4 sm:p-5 border border-slate-200/80 shadow-zentra mb-5 overflow-hidden">
      {/* Subtle Sky Illustration Header Background Accent matching Zentra screenshot */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-50/40 via-sky-50/30 to-indigo-50/40 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
        {/* Left Side: Context & Role Switchers (Clean inline flex alignment) */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Role Pill Switcher */}
          <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors px-2.5 py-1.5 rounded-2xl border border-slate-200/80 flex items-center gap-1.5 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-zentra-primary shrink-0" />
            <span className="text-xs font-medium text-slate-500">Role:</span>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="bg-transparent font-bold text-xs text-slate-800 focus:outline-none cursor-pointer pr-1"
            >
              <option value="SUPER_ADMIN">HQ Super Admin Pusat</option>
              <option value="AREA_MANAGER">Area Manager (Jabodetabek)</option>
              <option value="BRANCH_SUPERVISOR">Branch Supervisor</option>
              <option value="CASHIER">Kasir Cabang (POS)</option>
            </select>
          </div>

          {/* Active Branch Selector */}
          <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors px-2.5 py-1.5 rounded-2xl border border-slate-200/80 flex items-center gap-1.5 shrink-0 max-w-[280px] sm:max-w-none">
            <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="text-xs font-medium text-slate-500 shrink-0">Cabang:</span>
            <select
              value={selectedBranch.id}
              onChange={(e) => {
                const b = branches.find(item => item.id === e.target.value);
                if (b) setSelectedBranch(b);
              }}
              className="bg-transparent font-bold text-xs text-slate-800 focus:outline-none cursor-pointer pr-1 truncate"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id}>{b.name} ({b.city})</option>
              ))}
            </select>
          </div>

          {/* Offline Sync Toggle Indicator */}
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl text-xs font-bold transition-all shrink-0 ${
              isOnline
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                : 'bg-amber-50 text-amber-800 border border-amber-300 animate-pulse'
            }`}
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span>{isOnline ? 'Online Sync' : 'Offline Mode'}</span>
          </button>

          {pendingSyncCount > 0 && (
            <button
              onClick={onSync}
              className="bg-zentra-primary hover:bg-zentra-primaryHover text-white px-3 py-1.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 shadow-2xs active:scale-95 transition-all shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Sync {pendingSyncCount} Tx</span>
            </button>
          )}
        </div>

        {/* Right Side: Search Input & Primary Buttons */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
          {/* Search Input with ⌘ + L Pill */}
          <div className="relative hidden xl:block">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search property, branch..."
              className="w-52 bg-slate-50 pl-8 pr-12 py-1.5 rounded-2xl text-xs font-medium text-slate-800 placeholder-slate-400 border border-slate-200/80 focus:outline-none focus:bg-white focus:ring-2 focus:ring-purple-400/40 focus:border-purple-300 transition-all"
            />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] font-bold text-slate-400 bg-white px-1.5 py-0.5 rounded-md border border-slate-200 shadow-2xs">
              ⌘ + L
            </span>
          </div>

          {/* Export Report Button */}
          <button className="bg-white hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-2xl text-xs font-bold border border-slate-200/80 shadow-2xs flex items-center gap-1.5 transition-all active:scale-95 shrink-0">
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export Report</span>
          </button>

          {/* Add New Branch Button for Enterprise Network */}
          <button className="bg-zentra-primary hover:bg-zentra-primaryHover text-white px-3.5 py-1.5 rounded-2xl text-xs font-bold shadow-2xs shadow-purple-500/20 flex items-center gap-1.5 transition-all active:scale-95 shrink-0">
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Cabang Baru</span>
          </button>
        </div>
      </div>
    </div>
  );
};
