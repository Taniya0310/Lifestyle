import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { uploads } = useApp();
  const navigate = useNavigate();
  const [showNewOrder, setShowNewOrder] = useState(false);
  const [orderForm, setOrderForm] = useState({ name: '', category: 'Sofa', service: 'Sell', price: '', address: '', notes: '' });

  const handleLogout = () => {
    logout();
    toast.success('Admin logged out successfully');
    navigate('/login');
  };

  const handleNewOrder = (e) => {
    e.preventDefault();
    if (!orderForm.name || !orderForm.price || !orderForm.address) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success(`Order for "${orderForm.name}" created!`);
    setShowNewOrder(false);
    setOrderForm({ name: '', category: 'Sofa', service: 'Sell', price: '', address: '', notes: '' });
  };

  return (
    <div className="bg-surface text-on-surface flex min-h-screen antialiased">
      {/* SideNavBar Component */}
      <aside className="hidden md:flex flex-col h-screen w-64 border-r-0 bg-slate-50 dark:bg-slate-900 font-['Plus_Jakarta_Sans'] text-sm font-medium tracking-wide sticky top-0 py-8 px-4 flex-shrink-0 shadow-sm z-40">
        <div className="mb-10 px-2">
          <h1 className="text-xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">Lifecycle Admin</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.15em] mt-1 font-bold">Curated Management</p>
        </div>
        <nav className="flex-1 space-y-2">
          {/* Active: Dashboard */}
          <Link to="/admin" className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-blue-600 dark:text-blue-400 font-bold border-r-4 border-blue-600 dark:border-blue-400 bg-slate-100 dark:bg-slate-800/50 shadow-sm">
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
          <Link to="/admin/analytics" className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100">
            <span className="material-symbols-outlined">monitoring</span>
            <span>Analytics</span>
          </Link>
        </nav>
        <div className="mt-auto space-y-6">
          <button
            onClick={() => setShowNewOrder(true)}
            className="w-full bg-primary flex items-center justify-center gap-2 text-white py-3.5 rounded-xl font-bold font-['Plus_Jakarta_Sans'] shadow-lg shadow-primary/30 hover:-translate-y-0.5 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-sm font-bold">add</span>
            New Order
          </button>
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <button onClick={handleLogout} className="w-full flex items-center justify-center gap-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 font-bold transition-colors">
              <span className="material-symbols-outlined">logout</span>
              <span>Logout Admin</span>
            </button>
          </div>
        </div>
      </aside>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-surface">
        {/* TopAppBar Component */}
        <header className="flex justify-between items-center w-full px-6 md:px-10 h-20 sticky top-0 z-50 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl font-['Plus_Jakarta_Sans'] text-base border-b border-surface-container/50">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-extrabold text-on-surface tracking-tight">Overview</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
              <input className="bg-surface-container-low border border-outline-variant/20 rounded-full pl-12 pr-4 py-2.5 text-sm w-72 focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:font-medium placeholder:text-outline/60" placeholder="Search furniture or IDs..." type="text"/>
            </div>
            <div className="flex items-center gap-5 text-on-surface-variant">
              <button className="relative material-symbols-outlined hover:text-blue-500 transition-colors">
                notifications
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold font-headline shadow-md shadow-primary/20 border-2 border-primary-container/20">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
            </div>
          </div>
        </header>

        {/* Canvas Area */}
        <div className="p-6 md:p-10 space-y-12 max-w-[1400px] w-full mx-auto">
          {/* Statistics Bento Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Stat Card 1 */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col gap-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>chair</span>
                </div>
                <span className="text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-lg tracking-wide">+12%</span>
              </div>
              <div>
                <p className="font-['Plus_Jakarta_Sans'] text-on-surface-variant uppercase tracking-[0.15em] text-[10px] font-bold mb-1">Total Active Items</p>
                <h3 className="text-3xl font-black text-on-surface tracking-tight">{1284 + uploads.length}</h3>
              </div>
            </div>
            {/* Stat Card 2 */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col gap-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-tertiary/10 rounded-xl text-tertiary">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                </div>
                <span className="text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-lg tracking-wide">+8.4%</span>
              </div>
              <div>
                <p className="font-['Plus_Jakarta_Sans'] text-on-surface-variant uppercase tracking-[0.15em] text-[10px] font-bold mb-1">Monthly Revenue</p>
                <h3 className="text-3xl font-black text-on-surface tracking-tight">$42,390</h3>
              </div>
            </div>
            {/* Stat Card 3 */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col gap-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>pending_actions</span>
                </div>
                <span className="text-xs font-bold text-orange-700 bg-orange-100 px-2.5 py-1 rounded-lg tracking-wide">High</span>
              </div>
              <div>
                <p className="font-['Plus_Jakarta_Sans'] text-on-surface-variant uppercase tracking-[0.15em] text-[10px] font-bold mb-1">Pending Pickups</p>
                <h3 className="text-3xl font-black text-on-surface tracking-tight">24</h3>
              </div>
            </div>
            {/* Stat Card 4 (Sustainability Tracker) */}
            <div className="bg-gradient-to-br from-primary to-blue-600 p-6 rounded-2xl text-white flex flex-col gap-4 relative overflow-hidden shadow-lg shadow-primary/20 hover:shadow-xl transition-shadow">
              <div className="relative z-10 h-full flex flex-col justify-end">
                <p className="font-['Plus_Jakarta_Sans'] text-white/80 uppercase tracking-[0.15em] text-[10px] font-bold mb-1">Carbon Offset Impact</p>
                <h3 className="text-3xl font-black tracking-tight">12.4 Tons</h3>
                <div className="mt-5 h-2 w-full bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
                  <div className="h-full bg-accent w-[75%] rounded-full relative">
                    <div className="absolute inset-0 bg-white/30 rounded-full"></div>
                  </div>
                </div>
                <p className="text-[11px] mt-2 font-medium opacity-90 tracking-wide">75% of annual goal achieved</p>
              </div>
              <div className="absolute -right-6 -bottom-6 opacity-20 transform -rotate-12">
                <span className="material-symbols-outlined text-[140px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
              </div>
            </div>
          </section>

          {/* Middle Section: Charts & User Signups */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Volume Chart Placeholder */}
            <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h4 className="text-xl font-bold text-on-surface font-headline mb-1">Trends Analytics</h4>
                  <p className="text-sm font-medium text-on-surface-variant">Sell vs Donate vs Dispose activity</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-on-surface">
                    <span className="w-3 h-3 rounded-full bg-primary shadow-sm"></span> Sell
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-on-surface">
                    <span className="w-3 h-3 rounded-full bg-tertiary shadow-sm"></span> Donate
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-on-surface">
                    <span className="w-3 h-3 rounded-full bg-error shadow-sm"></span> Dispose
                  </div>
                </div>
              </div>
              <div className="h-64 flex items-end justify-between gap-6 px-4">
                {/* Mockup bars */}
                {[
                  { m: 'Jan', s: 'h-[40%]', d: 'h-[30%]', r: 'h-[20%]', alpha: 'bg-primary/20' },
                  { m: 'Feb', s: 'h-[60%]', d: 'h-[40%]', r: 'h-[20%]', alpha: 'bg-primary/40' },
                  { m: 'Mar', s: 'h-[85%]', d: 'h-[50%]', r: 'h-[30%]', alpha: 'bg-primary' },
                  { m: 'Apr', s: 'h-[50%]', d: 'h-[60%]', r: 'h-[25%]', alpha: 'bg-primary/20' },
                  { m: 'May', s: 'h-[75%]', d: 'h-[35%]', r: 'h-[50%]', alpha: 'bg-primary/20' }
                ].map((col, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-4 h-full relative group">
                    <div className="w-full flex items-end gap-1.5 h-full opacity-90 group-hover:opacity-100 transition-opacity">
                      <div className={`flex-1 ${col.alpha} ${idx === 2 ? 'bg-primary' : ''} ${col.s} rounded-t-xl transition-all duration-500`}></div>
                      <div className={`flex-1 bg-tertiary/${idx === 2 ? '100' : '30'} ${col.d} rounded-t-xl transition-all duration-500 delay-75`}></div>
                      <div className={`flex-1 bg-error/${idx === 2 ? '100' : '30'} ${col.r} rounded-t-xl transition-all duration-500 delay-150`}></div>
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-widest ${idx === 2 ? 'text-primary' : 'text-outline'}`}>
                      {col.m}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* User Management Sidebar */}
            <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-0"></div>
              <div className="flex justify-between items-center mb-8 relative z-10">
                <h4 className="text-xl font-bold text-on-surface font-headline">New Users</h4>
                <button className="text-primary text-xs font-bold uppercase tracking-wider hover:underline underline-offset-4 active:scale-95 transition-all">View All</button>
              </div>
              <div className="space-y-6 flex-1 relative z-10">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <img alt="" className="w-12 h-12 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUjC9UvqW-7v1To6dsBZrNGqYeRqOdgNu44Xo4ayJgmvWk4liKj7xJNZ1SA1E-ZETycu_H72qMaHyhm6_69cpGZ8f-Ke1-voiJ1-v6D0o0ydtG7ZQWZfwaQ-CkyasxiaqaHgfXAT1uTh-vmPW78aUtKFOxkwqIWEVNQjBmOp4KiE8n2LQExDlIqIzDem8xQ-A3jdzrKlOnJaL8VthCoYlVSxNiOAj83ATP7BxzFJ35JlkfU8SO491Y1_VjOj9Gwk6eu4pUHu_m8mbV"/>
                  <div>
                    <p className="text-sm font-bold text-on-surface font-headline mb-0.5 group-hover:text-primary transition-colors">Marcus Thorne</p>
                    <p className="text-[11px] text-on-surface-variant font-medium tracking-wide">2 mins ago • Residential</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group cursor-pointer">
                  <img alt="" className="w-12 h-12 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG7Up_lPFTHqLrr6rVhUDLtBhKgFla5llPxUTr5aHYVrFSeDM5UeQlpcv3bGH7W-SjECuMEKnH0lXAU9-BK2O7cEGHgDQXv_cLDSVOdZjp-ziYXeNApX-3Prr8SXV66RJ13DnizopEV1PNGW1qGaF-o-bcMwP4QYU1pPguS3fjz9C1UakuE6BnrdmhJIbdeRfm9nZRmOE_U5FMkc5QT-pHFD_2HTKD_zJlCABA2P75tdpdKWZQev-dAXjkvAWeL79ezZtWzJ2ibzMD"/>
                  <div>
                    <p className="text-sm font-bold text-on-surface font-headline mb-0.5 group-hover:text-primary transition-colors">Elena Rodriguez</p>
                    <p className="text-[11px] text-on-surface-variant font-medium tracking-wide">15 mins ago • Corporate</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group cursor-pointer">
                  <img alt="" className="w-12 h-12 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_azY5p_Un7TDVhMu_i41VerKuyMNwICcehvSV8sA3WD-33JHQpmcdFcSR88YqZ_ttTIsImHnCVQGAKzsLnxPBf_TY-zKmfcg7AEpHIQkEknsEbuD61YDz0XbLMx1jsj_LdyRZYEu_tjIYw4tZHb37K6xRnnLX1L411UWl9FcyCQ7va9DXvUEuXRW_fGdqEszo3589kuXVngq0mkIBC3GKhOhHzWM5orqR0sKL1g-B1xLb_ugyjpLgNnXoxvb2GLnkEkYfVm13tDwk"/>
                  <div>
                    <p className="text-sm font-bold text-on-surface font-headline mb-0.5 group-hover:text-primary transition-colors">David Chen</p>
                    <p className="text-[11px] text-on-surface-variant font-medium tracking-wide">1 hour ago • Residential</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-surface-container-low text-center">
                <p className="text-4xl font-black text-primary font-headline tracking-tighter hover:scale-[1.02] transition-transform cursor-pointer">+124</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold mt-2">This Week</p>
              </div>
            </div>
          </section>

          {/* Activity Table */}
          <section className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/10 overflow-hidden">
            <div className="p-8 pb-6 border-b border-surface-container-low flex justify-between items-center">
              <h4 className="text-xl font-bold text-on-surface font-headline">Recent Furniture Uploads</h4>
              <button className="text-primary text-xs font-bold uppercase tracking-wider hover:bg-primary/5 px-4 py-2 rounded-xl transition-colors active:scale-95">Filter</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-body whitespace-nowrap">
                <thead className="bg-surface-container-low/50 text-[10px] uppercase tracking-[0.1em] font-bold text-outline">
                  <tr>
                    <th className="px-8 py-4">Item Details</th>
                    <th className="px-8 py-4">Owner</th>
                    <th className="px-8 py-4">Type</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Value</th>
                    <th className="px-8 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  {uploads.map((upload, idx) => (
                    <tr key={idx} className="hover:bg-primary/5 transition-colors group cursor-pointer">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 bg-surface-container-high rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                            <img alt={upload.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={upload.image} />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-on-surface font-headline mb-0.5">{upload.name}</p>
                            <p className="text-[11px] font-medium text-outline">ID: {upload.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm font-medium text-on-surface-variant">{upload.owner}</td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wide ${upload.typeColor}`}>
                          {upload.type}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full ${upload.statusColor} shadow-sm`}></span>
                          <span className="text-xs font-bold text-on-surface-variant">{upload.status}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm font-extrabold font-headline">{upload.value}</td>
                      <td className="px-8 py-5 text-right">
                        <button className="material-symbols-outlined text-outline hover:text-primary transition-colors p-2 hover:bg-surface-container rounded-full">more_vert</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-surface-container-lowest border-t border-surface-container-low flex justify-between items-center text-xs text-on-surface-variant px-8 pb-5">
              <span className="font-medium tracking-wide">Showing {uploads.length} of {152 + (uploads.length - 3)} uploads</span>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-outline-variant/30 rounded-xl hover:bg-surface-container-low font-semibold transition-colors active:scale-95">Previous</button>
                <button className="px-4 py-2 border border-outline-variant/30 rounded-xl hover:bg-surface-container-low font-semibold transition-colors active:scale-95">Next</button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex flex-col items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-2xl px-5 py-2 active:scale-90 duration-200 cursor-pointer">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Admin</span>
        </div>
        <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200 cursor-pointer">
          <span className="material-symbols-outlined">chair</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Stock</span>
        </div>
        <button onClick={handleLogout} className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-red-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Logout</span>
        </button>
      </nav>
      {/* New Order Modal */}
      {showNewOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-headline">Create New Order</h3>
              <button onClick={() => setShowNewOrder(false)} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-500">close</span>
              </button>
            </div>
            <form onSubmit={handleNewOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Item Name *</label>
                <input value={orderForm.name} onChange={e => setOrderForm({...orderForm, name: e.target.value})}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-slate-800"
                  placeholder="e.g. Oak Dining Table" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Category</label>
                  <select value={orderForm.category} onChange={e => setOrderForm({...orderForm, category: e.target.value})}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-slate-800">
                    {['Sofa','Dining Table','Chair','Wardrobe','Bed','Coffee Table','Shelf','Other'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Service</label>
                  <select value={orderForm.service} onChange={e => setOrderForm({...orderForm, service: e.target.value})}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-slate-800">
                    {['Sell','Donate','Dispose'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Estimated Price (₹) *</label>
                <input type="number" value={orderForm.price} onChange={e => setOrderForm({...orderForm, price: e.target.value})}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-slate-800"
                  placeholder="e.g. 8500" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Pickup Address *</label>
                <input value={orderForm.address} onChange={e => setOrderForm({...orderForm, address: e.target.value})}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-slate-800"
                  placeholder="Full pickup address" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Notes (optional)</label>
                <textarea value={orderForm.notes} onChange={e => setOrderForm({...orderForm, notes: e.target.value})}
                  rows={2}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-slate-800 resize-none"
                  placeholder="Any special instructions..." />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowNewOrder(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 active:scale-95 transition-all">
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
