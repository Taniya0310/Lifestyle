import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function AdminResale() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    toast.success("Admin logged out successfully");
    navigate('/login');
  };

  const resaleItems = [
    {
      id: "SKU-29440",
      name: "Emerald Velvet Sofa",
      listedDate: "Listed 2d ago",
      category: "Sofa",
      condition: "Mint Condition",
      price: "$1,250.00",
      status: "Listed",
      statusColor: "text-green-600",
      statusDot: "bg-green-600",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWTyFoEo8QXBa33JFm0QqsDTOAC2WonDP__X2Fs3kHUPmoxwSOuW7en3oDJfE7HI7zaIRwCgy-0zvN8X4qvNyRRzlnyHt6kkxWWChnX4hlemwbhNHcIpC3Rk80_RuKwm53iJJytHV9B9qsI8CpRzWXSpHUOdgpMgKdJWzvZMpoiEweL0zmp9f1o-sGJxTvA_3boQbvASbpRxkFZgmgytd2iqphw9yFYHf0tSZ8CCe4CxKR9bAlMfGMgB7FMFfpDW9qX6QTek1nGUAd"
    },
    {
      id: "SKU-11203",
      name: "Eames Style Lounge",
      listedDate: "Listed 5d ago",
      category: "Chair",
      condition: "Vintage",
      price: "$850.00",
      status: "Sold",
      statusColor: "text-primary",
      statusDot: "bg-primary",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXjCzx0ItTHbNmAoEucqWwAyjCWXgUSCWu5_ew4EU2NLkIqUOPS6-QPjQUdyj05lcAjn7tIB1KcuHoYp-4CTGSeVlAvHFoZ0jHxAQVw_gc13Mv61mRBw8qGzMmKVZTq7iJ9_6m4RsABaVdz-zAQTHov8-ouxu_wp4xyraEgF6sphn9HGLeJHZR5Oe_byPw4KmfwPngkttZ1C2qfHN7tmjrwgCO25nXV0T2Waf1kOVlGlaPN8vxOGb9V7juRry1TMWyJaKjdxksT1-O"
    },
    {
      id: "SKU-88291",
      name: "Carrara Marble Table",
      listedDate: "Entry today",
      category: "Table",
      condition: "Good",
      price: "$420.00",
      status: "In Prep",
      statusColor: "text-secondary",
      statusDot: "bg-secondary",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBD8qQ5K3WeE6WAknNbsM8A63ZWPRxfueEL8pIas7FfXEDZpt5bIOkcHOHB3ezYP9wZiB-tVVZUDy0y7wzS4kR7MHWzWgi2Qk29oDvUaCbmYG4M-FuXI_8rVoZIK65YLxfK3mWJPAFV-pVcLcUN__G4Napa7M_ghVLLik80LiPaWG6k1lm1ZWtLaVwynkzx95a4DWaqgrY0XwOQOwjiAnuWse_6_Kk0bA1b8wzjvOoVhEV1TzNUlU0KIKoQB9X38TojZu6BZ2xwnOU9"
    }
  ];

  return (
    <div className="bg-background text-on-surface min-h-screen">
      <aside className="h-screen w-64 fixed left-0 top-0 overflow-y-auto bg-slate-50 dark:bg-slate-950 flex flex-col py-8 gap-y-2 z-50">
        <div className="px-6 mb-10">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-sm">storefront</span>
            </div>
            <span className="text-lg font-black text-slate-900 dark:text-white font-[Plus_Jakarta_Sans]">Lifecycle</span>
          </div>
          <span className="font-[Plus_Jakarta_Sans] text-[13px] uppercase tracking-widest font-bold text-slate-500">Admin Console</span>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Link to="/admin" className="flex items-center px-4 py-3 gap-3 rounded-xl transition-all duration-300 ease-in-out text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-[Plus_Jakarta_Sans] text-[13px] uppercase tracking-widest font-bold">Dashboard</span>
          </Link>
          <Link to="/admin/inventory" className="flex items-center px-4 py-3 gap-3 rounded-xl transition-all duration-300 ease-in-out text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-[Plus_Jakarta_Sans] text-[13px] uppercase tracking-widest font-bold">Inventory</span>
          </Link>
          <Link to="/admin/pickups" className="flex items-center px-4 py-3 gap-3 rounded-xl transition-all duration-300 ease-in-out text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white">
            <span className="material-symbols-outlined">local_shipping</span>
            <span className="font-[Plus_Jakarta_Sans] text-[13px] uppercase tracking-widest font-bold">Pickups</span>
          </Link>
          <Link to="/admin/donations" className="flex items-center px-4 py-3 gap-3 rounded-xl transition-all duration-300 ease-in-out text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white">
            <span className="material-symbols-outlined">volunteer_activism</span>
            <span className="font-[Plus_Jakarta_Sans] text-[13px] uppercase tracking-widest font-bold">Donations</span>
          </Link>
          <Link to="/admin/resale" className="flex items-center px-4 py-3 gap-3 rounded-xl transition-all duration-300 ease-in-out text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-900/10">
            <span className="material-symbols-outlined">storefront</span>
            <span className="font-[Plus_Jakarta_Sans] text-[13px] uppercase tracking-widest font-bold">Resale Gallery</span>
          </Link>
          <Link to="/admin/analytics" className="flex items-center px-4 py-3 gap-3 rounded-xl transition-all duration-300 ease-in-out text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white">
            <span className="material-symbols-outlined">monitoring</span>
            <span className="font-[Plus_Jakarta_Sans] text-[13px] uppercase tracking-widest font-bold">Analytics</span>
          </Link>
        </nav>
        <div className="px-4 mt-auto pt-8 border-t border-slate-100/50 dark:border-slate-800">
          <button onClick={handleLogout} className="w-full flex items-center px-4 py-3 gap-3 rounded-xl transition-all duration-300 text-slate-500 hover:bg-red-50 hover:text-red-600">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-[Plus_Jakarta_Sans] text-[13px] uppercase tracking-widest font-bold">Logout</span>
          </button>
        </div>
      </aside>

      <header className="w-full sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm shadow-blue-900/5 ml-64 max-w-[calc(100%-16rem)] border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between px-8 py-4 w-full">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-sm outline-none bg-slate-100 dark:bg-slate-800" placeholder="Search by item name or SKU..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">Alex Chen</p>
                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Senior Curator</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white bg-primary text-white flex justify-center items-center shadow-sm">
                 <span className="font-bold">A</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="ml-64 p-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-[Plus_Jakarta_Sans]">Resale Gallery Management</h1>
            <p className="text-secondary font-medium">Curate, track, and optimize your high-end furniture resale lifecycle.</p>
          </div>
          <button className="px-6 py-3 bg-primary-container text-white bg-blue-600 rounded-xl font-bold flex items-center gap-2 hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95">
            <span className="material-symbols-outlined">add</span>
            New Listing
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-xl shadow-sm hover:shadow-md flex flex-col justify-between h-40 transition-all">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/40 rounded-xl flex items-center justify-center text-blue-600">
                <span className="material-symbols-outlined">list_alt</span>
              </div>
              <span className="text-xs font-bold text-blue-600 px-2 py-1 bg-blue-50 dark:bg-blue-900/40 rounded-full">+12%</span>
            </div>
            <div>
              <p className="text-3xl font-[Plus_Jakarta_Sans] font-extrabold text-slate-900 dark:text-white">142</p>
              <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Active Listings</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-xl shadow-sm hover:shadow-md flex flex-col justify-between h-40 transition-all">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/40 rounded-xl flex items-center justify-center text-purple-600">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <span className="text-xs font-bold text-purple-600 px-2 py-1 bg-purple-50 dark:bg-purple-900/40 rounded-full">Stable</span>
            </div>
            <div>
              <p className="text-3xl font-[Plus_Jakarta_Sans] font-extrabold text-slate-900 dark:text-white">$385</p>
              <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Avg. Resale Price</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-xl shadow-sm hover:shadow-md flex flex-col justify-between h-40 transition-all">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined">inventory</span>
              </div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-full">Processing</span>
            </div>
            <div>
              <p className="text-3xl font-[Plus_Jakarta_Sans] font-extrabold text-slate-900 dark:text-white">28</p>
              <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Items in Prep</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 border-l-4 border-l-blue-600 p-6 rounded-xl shadow-sm hover:shadow-md flex flex-col justify-between h-40 transition-all">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/40 rounded-xl flex items-center justify-center text-blue-600">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <span className="text-xs font-bold text-blue-600 px-2 py-1 bg-blue-50 dark:bg-blue-900/40 rounded-full">Target Met</span>
            </div>
            <div>
              <p className="text-3xl font-[Plus_Jakarta_Sans] font-extrabold text-slate-900 dark:text-white">$18,400</p>
              <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Monthly Sales</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="px-6 py-4 text-[10px] uppercase tracking-[0.15em] font-extrabold text-slate-500">Item Detail</th>
                <th className="px-6 py-4 text-[10px] uppercase tracking-[0.15em] font-extrabold text-slate-500">Category &amp; Condition</th>
                <th className="px-6 py-4 text-[10px] uppercase tracking-[0.15em] font-extrabold text-slate-500">Pricing</th>
                <th className="px-6 py-4 text-[10px] uppercase tracking-[0.15em] font-extrabold text-slate-500">Platforms</th>
                <th className="px-6 py-4 text-[10px] uppercase tracking-[0.15em] font-extrabold text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {resaleItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                        <img alt={item.name} className="w-full h-full object-cover" src={item.image}/>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                        <p className="text-xs text-slate-500 font-[Plus_Jakarta_Sans]"><span className="uppercase">{item.id}</span> • {item.listedDate}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{item.category}</span>
                      <span className="w-fit px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-black uppercase tracking-wider rounded">{item.condition}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="font-[Plus_Jakarta_Sans] font-extrabold text-slate-900 dark:text-white">{item.price}</span>
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold ${item.statusColor}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${item.statusDot}`}></span> {item.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                        <span className="material-symbols-outlined text-[14px]">language</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 rounded-lg transition-colors"><span className="material-symbols-outlined">edit</span></button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 rounded-lg transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-500">Showing 1-3 of 142 items</p>
            <div className="flex gap-2">
              <button className="p-2 rounded-lg bg-white dark:bg-slate-800 text-slate-500 shadow-sm transition-colors border border-slate-200 dark:border-slate-700">
                <span className="material-symbols-outlined text-[16px]">chevron_left</span>
              </button>
              <button className="p-2 rounded-lg bg-white dark:bg-slate-800 text-slate-500 shadow-sm transition-colors border border-slate-200 dark:border-slate-700">
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
