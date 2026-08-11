import type { Branch } from '../../types';
import { RealLeafletMap } from '../RealLeafletMap';
import { ArrowUpRight, Search, Filter, MapPin, Building, Activity, DollarSign, ChevronDown } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface DashboardOverviewProps {
  branches: Branch[];
  onSelectBranch: (branch: Branch) => void;
  onNavigateToGIS: () => void;
}

const cashflowData = [
  { month: 'Jan', income: 8200, expense: 3100, net: 5100 },
  { month: 'Feb', income: 9100, expense: 3400, net: 5700 },
  { month: 'Mar', income: 8700, expense: 3200, net: 5500 },
  { month: 'Apr', income: 10400, expense: 4100, net: 6300 },
  { month: 'May', income: 9800, expense: 3800, net: 6000 },
  { month: 'Jun', income: 11200, expense: 4200, net: 7000 },
  { month: 'Jul', income: 11800, expense: 4300, net: 7500 },
  { month: 'Aug', income: 12320, expense: 4540, net: 7780 }, // Highlighted Active Month
  { month: 'Sep', income: 9500, expense: 3600, net: 5900 },
  { month: 'Oct', income: 10100, expense: 3900, net: 6200 },
  { month: 'Nov', income: 10800, expense: 4000, net: 6800 },
  { month: 'Dec', income: 12900, expense: 4600, net: 8300 },
];

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  branches,
  onSelectBranch,
  onNavigateToGIS,
}) => {
  const featuredBranch = branches[0]; // Greenlake Residence / Grand Indonesia

  return (
    <div className="space-y-6">
      {/* 1. Top 4 Stat Cards matching Zentra Reference Screenshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Dark Violet Highlight Card (Portfolio Value) */}
        <div className="bg-[#1e143b] text-white p-5 rounded-3xl shadow-zentra hover:shadow-zentra-hover transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-purple-200/70 mb-1">Portfolio Value</p>
            <h3 className="text-2xl font-extrabold text-white tracking-tight mb-4">
              $1,482,900
            </h3>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-xl text-[11px] font-bold w-fit border border-emerald-500/30">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+12% driven by 2 new units added</span>
          </div>
        </div>

        {/* Card 2: Total Properties */}
        <div className="bg-white p-5 rounded-3xl shadow-zentra hover:shadow-zentra-hover border border-slate-200/80 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-bold text-slate-500">Total Properties</p>
              <div className="w-7 h-7 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Building className="w-3.5 h-3.5" />
              </div>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-4">{branches.length} Units</h3>
          </div>
          <p className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-lg w-fit">
            +2 New assets added
          </p>
        </div>

        {/* Card 3: Occupancy Rate */}
        <div className="bg-white p-5 rounded-3xl shadow-zentra hover:shadow-zentra-hover border border-slate-200/80 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-bold text-slate-500">Occupancy Rate</p>
              <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Activity className="w-3.5 h-3.5" />
              </div>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-4">91%</h3>
          </div>
          <p className="text-[11px] font-bold text-slate-400">
            5 units currently occupied
          </p>
        </div>

        {/* Card 4: Rental Income */}
        <div className="bg-white p-5 rounded-3xl shadow-zentra hover:shadow-zentra-hover border border-slate-200/80 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-bold text-slate-500">Rental Income</p>
              <div className="w-7 h-7 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                <DollarSign className="w-3.5 h-3.5" />
              </div>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-4">$18,240</h3>
          </div>
          <p className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg w-fit">
            +8% Compared to last month
          </p>
        </div>
      </div>

      {/* 2. Middle Section: Cash Flow Chart + August Breakdown Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left (2 Cols): Cash flow Bar Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-zentra border border-slate-200/80">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h3 className="font-extrabold text-sm text-slate-900">Cash flow</h3>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-xs font-bold">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-zentra-primary" /> Income
                </span>
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-300" /> Expense
                </span>
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-200" /> Net
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-1 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer hover:bg-slate-100">
                <span>1 Year</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashflowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}
                  formatter={(val: any) => [`$${(val || 0).toLocaleString()}`, 'Amount']}
                />
                <Bar dataKey="income" fill="#635bff" radius={[6, 6, 0, 0]} barSize={16} />
                <Bar dataKey="expense" fill="#cbd5e1" radius={[6, 6, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right (1 Col): August Breakdown matching Zentra reference */}
        <div className="bg-white p-6 rounded-3xl shadow-zentra border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-sm text-slate-900">August</h3>
              <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-lg text-[11px] font-bold">
                +8% Compared to last month
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-500">Income</span>
                  <span className="text-slate-900">$12,320</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-zentra-primary h-full rounded-full w-[85%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-500">Expense</span>
                  <span className="text-slate-900">$4,540</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-purple-300 h-full rounded-full w-[40%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-500">Net</span>
                  <span className="text-slate-900">$7,780</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-indigo-200 h-full rounded-full w-[65%]" />
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={onNavigateToGIS}
            className="w-full mt-4 bg-slate-50 hover:bg-slate-100 text-slate-700 py-2 rounded-xl text-xs font-bold border border-slate-200 transition-all flex items-center justify-center gap-1.5"
          >
            <span>View Full Financial Ledger</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* 3. Bottom Grid: "Properties by location" Map Widget + "Your Recent Properties" List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Properties by location Map Widget matching Zentra screenshot */}
        <div className="bg-white p-6 rounded-3xl shadow-zentra border border-slate-200/80">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="font-extrabold text-sm text-slate-900">Properties by location</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-slate-50 text-xs pl-8 pr-3 py-1 rounded-xl border border-slate-200/80 w-32 focus:outline-none focus:ring-1 focus:ring-purple-400"
                />
              </div>
              <button className="bg-slate-50 border border-slate-200/80 p-1 rounded-xl text-slate-500 hover:text-slate-800">
                <Filter className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Active Featured Property Item */}
          <div className="flex items-center justify-between bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200/80 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-extrabold text-xs text-slate-900">Greenlake Residence</h4>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-md">
                  Occupied
                </span>
              </div>
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-purple-500" />
                <span>Sukabumi, Indonesia</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-extrabold text-slate-900">
                $182,900
              </p>
              <button
                onClick={() => onSelectBranch(featuredBranch)}
                className="mt-1 bg-[#1e143b] hover:bg-slate-900 text-white px-3 py-1 rounded-xl text-[11px] font-bold shadow-2xs transition-all"
              >
                See Details
              </button>
            </div>
          </div>

          {/* Real Leaflet OpenStreetMap Container */}
          <div 
            onClick={onNavigateToGIS}
            className="w-full h-44 rounded-2xl overflow-hidden relative cursor-pointer border border-slate-200/80 z-0"
          >
            <RealLeafletMap
              branches={branches}
              height="100%"
              zoom={4}
              interactive={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex items-end p-3 pointer-events-none z-10">
              <div className="flex items-center justify-between w-full text-white">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-bold">11 Branches Real OpenStreetMap Live</span>
                </div>
                <span className="text-[10px] font-bold bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-lg">
                  Expand Map →
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Your Recent Properties List matching Zentra screenshot */}
        <div className="bg-white p-6 rounded-3xl shadow-zentra border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-extrabold text-sm text-slate-900">Your Recent Properties</h3>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="bg-slate-50 text-xs pl-8 pr-3 py-1 rounded-xl border border-slate-200/80 w-32 focus:outline-none focus:ring-1 focus:ring-purple-400"
                  />
                </div>
                <button className="bg-slate-50 border border-slate-200/80 p-1 rounded-xl text-slate-500 hover:text-slate-800">
                  <Filter className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {branches.slice(0, 2).map((branch, idx) => (
                <div
                  key={branch.id}
                  onClick={() => onSelectBranch(branch)}
                  className="flex items-center justify-between p-3 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={branch.imageUrl}
                      alt={branch.name}
                      className="w-14 h-14 rounded-xl object-cover shadow-2xs group-hover:scale-105 transition-transform"
                    />
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 group-hover:text-zentra-primary transition-colors">
                        {idx === 0 ? 'Greenlake Residence' : 'Bluerack Residence'}
                      </h4>
                      <p className="text-xs font-extrabold text-slate-900 mt-0.5">
                        {idx === 0 ? '$182,900' : '$131,000'}
                      </p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                        <span>Monthly rent: <b>{idx === 0 ? '$1,240' : '$1,080'}</b></span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 mb-0.5">Status</p>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md ${
                      idx === 0 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {idx === 0 ? 'Occupied' : 'Idle'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onNavigateToGIS}
            className="w-full mt-4 text-center text-xs font-bold text-zentra-primary hover:text-purple-700 transition-colors"
          >
            View All Properties Directory →
          </button>
        </div>
      </div>
    </div>
  );
};
