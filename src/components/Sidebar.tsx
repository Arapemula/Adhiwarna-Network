import React from 'react';
import type { Branch } from '../types';
import { 
  LayoutDashboard, 
  MapPin, 
  Store, 
  ShoppingCart, 
  TrendingUp, 
  Truck, 
  MessageSquare, 
  LifeBuoy, 
  Building2,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedRole: string;
  selectedBranch: Branch;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, selectedRole, selectedBranch }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard, category: 'Menu', roles: ['SUPER_ADMIN', 'AREA_MANAGER', 'BRANCH_SUPERVISOR', 'CASHIER'] },
    { id: 'gis', label: 'Nodes & Peta GIS', icon: MapPin, category: 'Menu', roles: ['SUPER_ADMIN', 'AREA_MANAGER', 'BRANCH_SUPERVISOR'] },
    { id: 'pos', label: 'Terminal Kasir (POS)', icon: ShoppingCart, category: 'Menu', roles: ['SUPER_ADMIN', 'BRANCH_SUPERVISOR', 'CASHIER'] },
    { id: 'master', label: 'Master Katalog & Zone', icon: Store, category: 'Menu', roles: ['SUPER_ADMIN', 'AREA_MANAGER'] },
    { id: 'supply', label: 'Pengadaan & Transfer', icon: Truck, category: 'Menu', roles: ['SUPER_ADMIN', 'AREA_MANAGER', 'BRANCH_SUPERVISOR'] },
    { id: 'ops', label: 'Rekonsiliasi Shift & Kas', icon: TrendingUp, category: 'Menu', roles: ['SUPER_ADMIN', 'BRANCH_SUPERVISOR', 'CASHIER'] },
    { id: 'communication', label: 'Inbox Broadcast & Chat', icon: MessageSquare, category: 'Settings', roles: ['SUPER_ADMIN', 'AREA_MANAGER', 'BRANCH_SUPERVISOR', 'CASHIER'] },
    { id: 'tickets', label: 'Helpdesk & Ticket', icon: LifeBuoy, category: 'Settings', roles: ['SUPER_ADMIN', 'AREA_MANAGER', 'BRANCH_SUPERVISOR', 'CASHIER'] },
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(selectedRole));

  const roleLabelMap: Record<string, string> = {
    SUPER_ADMIN: 'Central HQ Admin',
    AREA_MANAGER: 'Area Manager',
    BRANCH_SUPERVISOR: 'Branch Supervisor',
    CASHIER: 'Kasir Cabang',
  };

  return (
    <aside className="w-64 bg-white rounded-3xl p-5 shadow-zentra flex flex-col justify-between border border-slate-200/80 transition-all duration-300">
      <div>
        {/* Brand Logo for Adhiwarna Enterprise Network */}
        <div className="flex items-center gap-3 px-2 py-1.5 mb-6">
          <div className="w-9 h-9 rounded-2xl bg-zentra-primary flex items-center justify-center text-white shadow-sm shadow-purple-500/20">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-base text-slate-900 tracking-tight leading-none">Adhiwarna</h1>
            <span className="text-[10px] font-bold text-zentra-primary tracking-wider">Enterprise Network</span>
          </div>
        </div>

        {/* Menu Section */}
        <div className="space-y-5">
          <div>
            <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Jaringan & Operasional</p>
            <nav className="space-y-1">
              {filteredMenuItems.filter(i => i.category === 'Menu').map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl font-bold text-xs transition-all duration-200 ${
                      isActive
                        ? 'bg-zentra-pillBg text-zentra-primary shadow-2xs'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-zentra-primary' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div>
            <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Komunikasi & Support</p>
            <nav className="space-y-1">
              {filteredMenuItems.filter(i => i.category === 'Settings').map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl font-bold text-xs transition-all duration-200 ${
                      isActive
                        ? 'bg-zentra-pillBg text-zentra-primary shadow-2xs'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-zentra-primary' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* User Profile & Active Branch Card (Replaces old Upgrade Plan promo card) */}
      <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 mt-6 space-y-3">
        {/* User Info Header */}
        <div className="flex items-center gap-2.5">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
            alt="User Avatar"
            className="w-9 h-9 rounded-xl object-cover border border-purple-200/80 shadow-2xs shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h4 className="font-extrabold text-xs text-slate-900 truncate">Hendra Setiawan</h4>
            <div className="flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3 h-3 text-zentra-primary shrink-0" />
              <span className="text-[10px] font-bold text-slate-500 truncate">
                {roleLabelMap[selectedRole] || selectedRole}
              </span>
            </div>
          </div>
        </div>

        {/* Active Node Branch Pill */}
        <div className="bg-white p-2 rounded-xl border border-slate-200/60 flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-zentra-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-[9px] font-bold text-slate-400 uppercase leading-none">Cabang Aktif</p>
              <p className="text-xs font-bold text-slate-800 truncate leading-tight">{selectedBranch.name}</p>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" title="Connected Node" />
        </div>
      </div>
    </aside>
  );
};

