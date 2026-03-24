import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function AdminDonations() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    toast.success("Admin logged out successfully");
    navigate('/login');
  };

  const donationsItems = [
    {
      id: "LCY-84321",
      name: "Oak Dining Table",
      category: "Table",
      type: "Donate",
      typeColor: "bg-purple-50 text-purple-700 border-purple-100",
      dot: "bg-purple-500",
      condition: "Good",
      condColor: "bg-surface-container-high text-secondary",
      value: "Tax Receipt: pending",
      status: "Awaiting Pickup",
      statusColor: "bg-secondary-container/50 text-secondary",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGHBpgYaOAatGS3-1nRAz-fLBO4hE7Le3i16zAsNe-8DdcsYueETKzpxoC69Gzl4owl00mIbC9IrgRH1l6CvhpWRWbvJZ-Fa-NdlshPjVcEcePjYN07l5NGIp4mGTXTYJ4UgEU-pQSYHS4LMa3GeP7eCapi4c_xxSyixET8pJqZ53ygIZjK7nYUSfVXbMXnx2YScKGTu4Y8RHTEG1_DLddMRZFUirPOOeJleqibfQ2tOb6xa4Nq2_AFCMwPLVymVdGqqSK1AYbdPCb"
    },
    {
      id: "LCY-77123",
      name: "Teak Sideboard",
      category: "Cabinet",
      type: "Donate",
      typeColor: "bg-purple-50 text-purple-700 border-purple-100",
      dot: "bg-purple-500",
      condition: "Vintage",
      condColor: "bg-tertiary-container/10 text-purple-700",
      value: "Tax Receipt: $850",
      status: "Completed",
      statusColor: "bg-green-100 text-green-700",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBXD3806IhzN8sJJgxKUk_nB4xBCkkXAvnh9gK2nD4e_kzGQuw4--PPwZxGSnclfHVEIeZGLTUM8Ebbi0xul8BxwHz6ypUP3JAMdr8wmIad5fpvho-8HcXuBHMmhIvJ3vcoivm8hF8SQSHuTZl9bJvXQ_Vhua-5ZloGg4Gl5UDAg2jY8FeFBSYRYfUeHkxH1Jyg_JoR5ERKrJuu5o2vEecCjR5W58R3cgZybicTzm-JHev9S9sVfjiIKIaYtceljeQyJDmiJTzhyNm"
    }
  ];

  return (
    <div className="text-on-surface antialiased bg-background min-h-screen flex">
      {/* Side Navigation Shell */}
      <aside className="h-screen w-64 fixed left-0 top-0 overflow-y-auto no-scrollbar bg-slate-50 dark:bg-slate-900 flex flex-col border-r-0 font-['Plus_Jakarta_Sans'] text-sm z-50">
        <div className="p-8">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 font-headline">Curated Lifecycle</h1>
          <p className="font-headline text-[10px] uppercase tracking-[0.1em] text-secondary mt-1">Admin Console</p>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 active:scale-[0.98]">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-headline font-bold">Dashboard</span>
          </Link>
          <Link to="/admin/inventory" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 active:scale-[0.98]">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-headline font-bold">Inventory</span>
          </Link>
          <Link to="/admin/pickups" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 active:scale-[0.98]">
            <span className="material-symbols-outlined">local_shipping</span>
            <span className="font-headline font-bold">Pickups</span>
          </Link>
          <Link to="/admin/donations" className="flex items-center gap-3 px-4 py-3 text-blue-600 dark:text-blue-400 font-semibold border-r-4 border-blue-600 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-900/20 active:scale-[0.98] transition-transform">
            <span className="material-symbols-outlined">volunteer_activism</span>
            <span className="font-headline font-bold">Donations</span>
          </Link>
          <Link to="/admin/resale" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 active:scale-[0.98]">
            <span className="material-symbols-outlined">storefront</span>
            <span className="font-headline font-bold">Resale Gallery</span>
          </Link>
          <Link to="/admin/analytics" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 active:scale-[0.98]">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-headline font-bold">Analytics</span>
          </Link>
        </nav>
        <div className="mt-auto px-4 py-8 space-y-1">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 dark:hover:text-red-500 hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-headline font-bold">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Canvas */}
      <main className="ml-64 flex-1 min-h-screen">
        {/* Top Navigation */}
        <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl flex justify-between items-center h-16 px-8 border-b border-outline-variant/10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-sm placeholder:text-outline transition-all outline-none" placeholder="Search Donors or Item IDs..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="h-8 w-8 rounded-full overflow-hidden bg-surface-container-high border-2 border-white flex items-center justify-center">
               <span className="font-bold text-xs text-primary">A</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-10 max-w-7xl mx-auto">
          {/* Header Section: Summary */}
          <div className="mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-on-surface font-headline mb-2">Donations Management</h2>
            <p className="text-secondary font-body">Review, manage, and distribute incoming donations.</p>
          </div>

          {/* Filter & Search Bar */}
          <div className="bg-surface-container-lowest rounded-2xl p-4 mb-8 flex flex-wrap items-center gap-4 border border-outline-variant/10 shadow-sm">
            <div className="flex flex-1 items-center gap-3 min-w-[300px]">
              <span className="text-xs font-bold tracking-widest text-secondary uppercase px-2 font-headline">Filters</span>
              <div className="h-8 w-[1px] bg-outline-variant/30"></div>
              <select className="bg-surface-container-low border-none rounded-xl text-sm font-medium focus:ring-primary-container/20 py-2 px-4 cursor-pointer appearance-none">
                <option>Partner Charity: All</option>
              </select>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/10 overflow-hidden">
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/50">
                    <th className="px-8 py-5 text-xs font-bold tracking-widest text-secondary uppercase font-headline">Item</th>
                    <th className="px-6 py-5 text-xs font-bold tracking-widest text-secondary uppercase font-headline">Category</th>
                    <th className="px-6 py-5 text-xs font-bold tracking-widest text-secondary uppercase font-headline">Service Type</th>
                    <th className="px-6 py-5 text-xs font-bold tracking-widest text-secondary uppercase font-headline">Condition</th>
                    <th className="px-6 py-5 text-xs font-bold tracking-widest text-secondary uppercase font-headline">Appraisal</th>
                    <th className="px-6 py-5 text-xs font-bold tracking-widest text-secondary uppercase font-headline">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {donationsItems.map((item, idx) => (
                    <tr key={idx} className="hover:bg-surface-container-low/30 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-surface-container-high overflow-hidden flex-shrink-0">
                            <img alt={item.name} className="w-full h-full object-cover" src={item.image}/>
                          </div>
                          <div>
                            <p className="font-bold text-on-surface font-headline">{item.name}</p>
                            <p className="text-[11px] text-secondary font-medium uppercase tracking-tighter">ID: {item.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6"><span className="text-sm font-medium">{item.category}</span></td>
                      <td className="px-6 py-6">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${item.typeColor}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`}></span>
                          {item.type}
                        </span>
                      </td>
                      <td className="px-6 py-6"><span className={`px-2 py-1 text-xs font-bold rounded-lg uppercase tracking-tight ${item.condColor}`}>{item.condition}</span></td>
                      <td className="px-6 py-6 text-sm font-bold font-headline">{item.value}</td>
                      <td className="px-6 py-6">
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${item.statusColor}`}>{item.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
