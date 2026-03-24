import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';

const monthlyData = [
  { month: 'Jul', sell: 45, donate: 28, dispose: 12, revenue: 18400 },
  { month: 'Aug', sell: 52, donate: 35, dispose: 18, revenue: 21200 },
  { month: 'Sep', sell: 38, donate: 42, dispose: 22, revenue: 15800 },
  { month: 'Oct', sell: 67, donate: 30, dispose: 14, revenue: 27400 },
  { month: 'Nov', sell: 74, donate: 55, dispose: 20, revenue: 30100 },
  { month: 'Dec', sell: 88, donate: 62, dispose: 25, revenue: 36200 },
  { month: 'Jan', sell: 60, donate: 48, dispose: 19, revenue: 24700 },
  { month: 'Feb', sell: 80, donate: 58, dispose: 28, revenue: 33100 },
  { month: 'Mar', sell: 95, donate: 68, dispose: 32, revenue: 42390 },
];

const topCategories = [
  { name: 'Sofas & Sectionals', count: 342, pct: 87, color: 'bg-blue-500' },
  { name: 'Dining Tables', count: 218, pct: 62, color: 'bg-purple-500' },
  { name: 'Bedroom Furniture', count: 196, pct: 55, color: 'bg-emerald-500' },
  { name: 'Chairs & Ottomans', count: 174, pct: 48, color: 'bg-orange-500' },
  { name: 'Storage & Shelving', count: 123, pct: 35, color: 'bg-rose-500' },
];

const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

export default function AdminAnalytics() {
  const { user, logout } = useAuth();
  const { uploads } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('revenue');

  const handleLogout = () => {
    logout();
    toast.success("Admin logged out successfully");
    navigate('/login');
  };

  return (
    <div className="bg-surface text-on-surface flex min-h-screen antialiased">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col h-screen w-64 border-r-0 bg-slate-50 dark:bg-slate-900 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-wide sticky top-0 py-8 px-4 flex-shrink-0 shadow-sm z-40">
        <div className="mb-10 px-2">
          <h1 className="text-xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">Lifecycle Admin</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.15em] mt-1 font-bold">Curated Management</p>
        </div>
        <nav className="flex-1 space-y-2">
          <Link to="/admin" className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </Link>
          <Link to="/admin/inventory" className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100">
            <span className="material-symbols-outlined">inventory_2</span>
            <span>Inventory</span>
          </Link>
          <Link to="/admin/pickups" className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100">
            <span className="material-symbols-outlined">local_shipping</span>
            <span>Pickups</span>
          </Link>
          <Link to="/admin/donations" className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100">
            <span className="material-symbols-outlined">volunteer_activism</span>
            <span>Donations</span>
          </Link>
          <Link to="/admin/resale" className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100">
            <span className="material-symbols-outlined">storefront</span>
            <span>Resale Gallery</span>
          </Link>
          <Link to="/admin/analytics" className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-blue-600 dark:text-blue-400 font-bold border-r-4 border-blue-600 dark:border-blue-400 bg-slate-100 dark:bg-slate-800/50 shadow-sm">
            <span className="material-symbols-outlined">monitoring</span>
            <span>Analytics</span>
          </Link>
        </nav>
        <div className="mt-auto space-y-6">
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <button onClick={handleLogout} className="w-full flex items-center justify-center gap-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 font-bold transition-colors">
              <span className="material-symbols-outlined">logout</span>
              <span>Logout Admin</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex justify-between items-center w-full px-6 md:px-10 h-20 sticky top-0 z-50 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl font-['Plus_Jakarta_Sans'] border-b border-surface-container/50">
          <div>
            <h2 className="text-2xl font-extrabold text-on-surface tracking-tight">Analytics</h2>
            <p className="text-xs text-slate-500 font-medium">Performance overview · Last 9 months</p>
          </div>
          <div className="flex items-center gap-4">
            <select className="bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-200 outline-none cursor-pointer">
              <option>Last 9 Months</option>
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold shadow-md">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
          </div>
        </header>

        <div className="p-6 md:p-10 space-y-8 max-w-[1400px] w-full mx-auto">

          {/* KPI Cards */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: 'Total Revenue', value: '$269,280', change: '+18.4%', up: true, icon: 'payments', color: 'text-blue-600 bg-blue-50' },
              { label: 'Items Processed', value: `${1284 + uploads.length}`, change: '+12%', up: true, icon: 'inventory_2', color: 'text-purple-600 bg-purple-50' },
              { label: 'Avg. Turnaround', value: '4.2 days', change: '-0.8d', up: true, icon: 'schedule', color: 'text-emerald-600 bg-emerald-50' },
              { label: 'CO₂ Saved', value: '12.4 Tons', change: '+5.1%', up: true, icon: 'eco', color: 'text-green-600 bg-green-50' },
            ].map((kpi, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2.5 rounded-xl ${kpi.color}`}>
                    <span className="material-symbols-outlined text-[20px]">{kpi.icon}</span>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${kpi.up ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'}`}>
                    {kpi.change}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-500 mb-1">{kpi.label}</p>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{kpi.value}</h3>
              </div>
            ))}
          </section>

          {/* Main Chart + Breakdown */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Revenue Bar Chart */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-7 rounded-2xl shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans']">Monthly Revenue</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Resale earnings per month</p>
                </div>
                <div className="flex gap-2 text-xs">
                  {['revenue', 'volume'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1.5 rounded-lg font-bold capitalize transition-all ${activeTab === tab ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-56 flex items-end gap-3">
                {monthlyData.map((d, i) => {
                  const isLast = i === monthlyData.length - 1;
                  const val = activeTab === 'revenue' ? d.revenue : (d.sell + d.donate + d.dispose);
                  const max = activeTab === 'revenue' ? maxRevenue : 185;
                  const pct = Math.round((val / max) * 100);
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end group">
                      <span className={`text-[10px] font-bold transition-opacity ${isLast ? 'opacity-100 text-blue-600' : 'opacity-0 group-hover:opacity-100 text-slate-500'}`}>
                        {activeTab === 'revenue' ? `$${Math.round(val / 1000)}k` : val}
                      </span>
                      <div
                        className={`w-full rounded-t-xl transition-all duration-500 ${isLast ? 'bg-blue-600 shadow-lg shadow-blue-500/30' : 'bg-blue-200 dark:bg-blue-900/40 group-hover:bg-blue-400'}`}
                        style={{ height: `${pct}%` }}
                      />
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isLast ? 'text-blue-600' : 'text-slate-400'}`}>{d.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Service Breakdown Donut-style */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-7 rounded-2xl shadow-sm">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans'] mb-1">Service Mix</h4>
              <p className="text-xs text-slate-500 mb-6">Mar 2025 distribution</p>
              {/* Visual rings */}
              <div className="flex justify-center mb-6">
                <div className="relative w-36 h-36">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3.2"/>
                    {/* Sell: 49% */}
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#3b82f6" strokeWidth="3.2"
                      strokeDasharray="49 51" strokeDashoffset="0" strokeLinecap="round"/>
                    {/* Donate: 35% */}
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#8b5cf6" strokeWidth="3.2"
                      strokeDasharray="35 65" strokeDashoffset="-49" strokeLinecap="round"/>
                    {/* Dispose: 16% */}
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f97316" strokeWidth="3.2"
                      strokeDasharray="16 84" strokeDashoffset="-84" strokeLinecap="round"/>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-slate-900 dark:text-white">215</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Items</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Sell', pct: '49%', count: 105, color: 'bg-blue-500' },
                  { label: 'Donate', pct: '35%', count: 75, color: 'bg-purple-500' },
                  { label: 'Dispose', pct: '16%', count: 35, color: 'bg-orange-500' },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${s.color}`}></span>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{s.label}</span>
                    </div>
                    <div className="flex items-center gap-3 text-right">
                      <span className="text-xs text-slate-400">{s.count} items</span>
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{s.pct}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Bottom Row: Categories + Activity Trend */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Top Categories */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-7 rounded-2xl shadow-sm">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans'] mb-1">Top Categories</h4>
              <p className="text-xs text-slate-500 mb-6">By volume processed this quarter</p>
              <div className="space-y-5">
                {topCategories.map((cat, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{cat.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">{cat.count}</span>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{cat.pct}%</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${cat.color} transition-all duration-700`} style={{ width: `${cat.pct}%` }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Activity Table */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-7 rounded-2xl shadow-sm overflow-hidden">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white font-['Plus_Jakarta_Sans'] mb-1">Monthly Activity</h4>
              <p className="text-xs text-slate-500 mb-5">Sell · Donate · Dispose breakdown</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800">
                      <th className="pb-3 text-left text-[10px] uppercase tracking-widest font-bold text-slate-400">Month</th>
                      <th className="pb-3 text-right text-[10px] uppercase tracking-widest font-bold text-blue-500">Sell</th>
                      <th className="pb-3 text-right text-[10px] uppercase tracking-widest font-bold text-purple-500">Donate</th>
                      <th className="pb-3 text-right text-[10px] uppercase tracking-widest font-bold text-orange-500">Dispose</th>
                      <th className="pb-3 text-right text-[10px] uppercase tracking-widest font-bold text-slate-400">Revenue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                    {monthlyData.slice(-5).map((d, i) => (
                      <tr key={i} className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${i === 4 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                        <td className="py-3 font-semibold">{d.month}</td>
                        <td className="py-3 text-right text-blue-600">{d.sell}</td>
                        <td className="py-3 text-right text-purple-600">{d.donate}</td>
                        <td className="py-3 text-right text-orange-600">{d.dispose}</td>
                        <td className="py-3 text-right">${d.revenue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Quick insight */}
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800/50 flex items-start gap-3">
                <span className="material-symbols-outlined text-blue-600 text-[20px] mt-0.5">auto_awesome</span>
                <div>
                  <p className="text-xs font-bold text-blue-700 dark:text-blue-300">Best Month Ever 🎉</p>
                  <p className="text-xs text-blue-600/80 dark:text-blue-400/80 mt-0.5">March hit $42,390 in revenue — up 28% from February.</p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
