import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function AdminPickups() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    toast.success("Admin logged out successfully");
    navigate('/login');
  };

  return (
    <div className="bg-background text-on-surface min-h-screen font-body flex">
      {/* SideNavBar Component */}
      <aside className="h-screen w-64 fixed left-0 top-0 border-r-0 bg-slate-50 dark:bg-slate-950 flex flex-col p-6 gap-y-2 z-50 overflow-y-auto no-scrollbar">
        <div className="mb-10 px-2">
          <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tighter font-headline">Renew &amp; Revive</h1>
          <p className="font-headline text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 mt-1">Admin Console</p>
        </div>
        <nav className="flex-1 space-y-1">
          {/* Navigation Items Mapping */}
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-slate-900 transition-all duration-300 rounded-xl group">
            <span className="material-symbols-outlined text-[20px]">dashboard</span>
            <span className="font-headline text-xs uppercase tracking-widest font-bold">Dashboard</span>
          </Link>
          <Link to="/admin/inventory" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-slate-900 transition-all duration-300 rounded-xl">
            <span className="material-symbols-outlined text-[20px]">inventory_2</span>
            <span className="font-headline text-xs uppercase tracking-widest font-bold">Inventory</span>
          </Link>
          <Link to="/admin/pickups" className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm rounded-xl">
            <span className="material-symbols-outlined text-[20px]">local_shipping</span>
            <span className="font-headline text-xs uppercase tracking-widest font-bold">Pickups</span>
          </Link>
          <Link to="/admin/donations" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-slate-900 transition-all duration-300 rounded-xl">
            <span className="material-symbols-outlined text-[20px]">volunteer_activism</span>
            <span className="font-headline text-xs uppercase tracking-widest font-bold">Donations</span>
          </Link>
          <Link to="/admin/resale" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-slate-900 transition-all duration-300 rounded-xl">
            <span className="material-symbols-outlined text-[20px]">storefront</span>
            <span className="font-headline text-xs uppercase tracking-widest font-bold">Resale Gallery</span>
          </Link>
          <Link to="/admin/analytics" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-slate-900 transition-all duration-300 rounded-xl">
            <span className="material-symbols-outlined text-[20px]">analytics</span>
            <span className="font-headline text-xs uppercase tracking-widest font-bold">Analytics</span>
          </Link>
        </nav>
        <div className="mt-auto space-y-1">
          <button className="w-full mb-6 bg-primary-container text-on-primary py-3 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-500/20 active:scale-95 transition-all">
            Schedule Pickup
          </button>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-900 transition-all rounded-xl" href="#">
            <span className="material-symbols-outlined text-[20px]">help_center</span>
            <span className="font-headline text-xs uppercase tracking-widest font-bold">Help Center</span>
          </a>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-500 transition-all rounded-xl">
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="font-headline text-xs uppercase tracking-widest font-bold">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="ml-64 flex-1 min-h-screen">
        {/* TopAppBar Component */}
        <header className="w-full sticky top-0 z-40 bg-white/80 backdrop-blur-2xl shadow-sm shadow-blue-900/5 flex justify-between items-center px-8 h-16">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
              <input className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm w-80 focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="Search pickups, drivers, or IDs..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-slate-50 text-slate-500 relative transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 rounded-full hover:bg-slate-50 text-slate-500 transition-colors">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 leading-none">Admin Profile</p>
                <p className="text-[10px] text-slate-500 font-medium">Logistics Lead</p>
              </div>
              <img className="w-10 h-10 rounded-full object-cover shadow-sm" alt="Admin user profile picture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDT9vfRppPSMpfA86Rm-Krk__UDGYs09uBUYuhqocghOISn1MVOUo7-ou-FGIfYSyAf9gBKY-EXXr5trdGIiwd_WGoWQR_DbGg_rrqLJI43fsetwjKmND_GBLqIfrWMHfB7OOCAIpmYYxPXqst3ol1ZMORfDpJlTiRmy2ddC2VNWE-ajihJy2koVT0zDTPnoo1ux-8brJqfzxcxPobH0xkdeFX1dkVVZDKcgcrMS2RwuvCP_2DQSXcxhItOyY9uyKFWJS0x0fAYvliy"/>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Page Header */}
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-on-surface font-headline">Pickups Management</h2>
              <p className="text-on-surface-variant mt-1">Real-time logistics and scheduling overview</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2.5 bg-surface-container-high text-on-surface rounded-xl font-semibold text-sm transition-all hover:translate-y-[-1px]">
                <span className="material-symbols-outlined text-lg">calendar_today</span>
                June 14, 2024
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl font-semibold text-sm transition-all hover:shadow-lg hover:shadow-primary/20 active:scale-95">
                <span className="material-symbols-outlined text-lg">add</span>
                Manual Entry
              </button>
            </div>
          </div>

          {/* Summary Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/10 group hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                  <span className="material-symbols-outlined">today</span>
                </div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">+12%</span>
              </div>
              <p className="text-on-surface-variant text-sm font-medium">Today's Pickups</p>
              <h3 className="text-3xl font-black mt-1 font-headline">24</h3>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/10 group hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-tertiary/10 text-tertiary rounded-2xl">
                  <span className="material-symbols-outlined">task_alt</span>
                </div>
                <span className="text-xs font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-lg">Target: 30</span>
              </div>
              <p className="text-on-surface-variant text-sm font-medium">Completed</p>
              <h3 className="text-3xl font-black mt-1 font-headline">18</h3>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/10 group hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-secondary-container text-on-secondary-container rounded-2xl">
                  <span className="material-symbols-outlined">person_pin_circle</span>
                </div>
                <span className="flex items-center gap-1 text-xs font-bold text-primary">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                  Live
                </span>
              </div>
              <p className="text-on-surface-variant text-sm font-medium">Drivers Active</p>
              <h3 className="text-3xl font-black mt-1 font-headline">08</h3>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-outline-variant/10 group hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-primary-container text-white rounded-2xl">
                  <span className="material-symbols-outlined">conversion_path</span>
                </div>
              </div>
              <p className="text-on-surface-variant text-sm font-medium">Route Efficiency</p>
              <h3 className="text-3xl font-black mt-1 font-headline">94.2%</h3>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
                <div className="bg-primary h-full w-[94%]"></div>
              </div>
            </div>
          </div>

          {/* Main Logistics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Schedule Table (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface-container-lowest rounded-3xl shadow-sm overflow-hidden">
                <div className="p-6 border-b-0 flex justify-between items-center bg-white">
                  <h4 className="font-bold text-lg font-headline">Active Schedule</h4>
                  <div className="flex gap-2">
                    <select className="text-xs font-bold border-none bg-surface-container-low rounded-xl px-4 py-2 focus:ring-0 appearance-none cursor-pointer">
                      <option>Status: All</option>
                      <option>In Progress</option>
                      <option>Delayed</option>
                    </select>
                    <button className="p-2 bg-surface-container-low rounded-xl hover:bg-slate-200 transition-colors">
                      <span className="material-symbols-outlined text-lg">filter_list</span>
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low/50">
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-slate-500 font-headline">ID</th>
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-slate-500 font-headline">Item &amp; Customer</th>
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-slate-500 font-headline">Slot</th>
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-slate-500 font-headline">Driver</th>
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-black text-slate-500 font-headline">Status</th>
                        <th className="px-6 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {/* Row 1 */}
                      <tr className="hover:bg-slate-50/50 transition-colors cursor-pointer">
                        <td className="px-6 py-5 font-headline font-bold text-sm">#PK-2841</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                              <span className="material-symbols-outlined text-slate-500">chair</span>
                            </div>
                            <div>
                              <p className="font-bold text-sm text-slate-900 leading-tight">Velvet Sofa</p>
                              <p className="text-xs text-slate-500">Sarah Jenkins</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-sm font-medium text-slate-700">09:00 - 11:00</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <img className="w-6 h-6 rounded-full grayscale object-cover" alt="Driver profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjcnEPKb1e72e6ckFCjnNBGKvOS2hmhI0aBrpADdnGnLrchijaE0-Ku5wHKPXo2nBmw6Hr2kttQp9DWU-C427PqM1r0ihj0w_Sn4ZBO11wf9zPqTqYoccjVbO0aDkiaNyezIOgpEVXMZxqlJUeOIGNT7pS-9GUOwBLqtyM7YIP1XbRSV0lZ5I5RXfCgpZY1Z2VGndIteOERsSAQGRKqlomXYjrpIiS4aYobKIYw8gf7K6jy1hnTikgUX1xsFCdS3Od0uVWvsv3JE9O"/>
                            <span className="text-xs font-semibold">Marcus R.</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-wider">In Progress</span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">more_horiz</span>
                          </button>
                        </td>
                      </tr>
                      {/* Row 2 */}
                      <tr className="hover:bg-slate-50/50 transition-colors cursor-pointer">
                        <td className="px-6 py-5 font-headline font-bold text-sm">#PK-2842</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                              <span className="material-symbols-outlined text-slate-500">table_restaurant</span>
                            </div>
                            <div>
                              <p className="font-bold text-sm text-slate-900 leading-tight">Dining Set</p>
                              <p className="text-xs text-slate-500">David Chen</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-sm font-medium text-slate-700">11:30 - 13:00</td>
                        <td className="px-6 py-5">
                          <select className="text-xs font-bold border-none bg-primary/5 text-primary rounded-lg px-2 py-1 focus:ring-0 appearance-none cursor-pointer">
                            <option>Assign Driver</option>
                            <option>Marcus R.</option>
                            <option>Elena S.</option>
                          </select>
                        </td>
                        <td className="px-6 py-5">
                          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-wider">Scheduled</span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">more_horiz</span>
                          </button>
                        </td>
                      </tr>
                      {/* Row 3 */}
                      <tr className="hover:bg-slate-50/50 transition-colors cursor-pointer">
                        <td className="px-6 py-5 font-headline font-bold text-sm">#PK-2839</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                              <span className="material-symbols-outlined text-slate-500">bed</span>
                            </div>
                            <div>
                              <p className="font-bold text-sm text-slate-900 leading-tight">King Frame</p>
                              <p className="text-xs text-slate-500">Lisa Thompson</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-sm font-medium text-slate-700">08:00 - 10:00</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <img className="w-6 h-6 rounded-full grayscale object-cover" alt="Driver profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpmV1wLYoemG-A3qkjCIw8N0cNaoQvX61fjCaQkd-s_1AnThpMLHDE5DJthGjxAw75fjvuAqJ-9_ew2SGpw9j62AIPUnDhcFBgG4QQvV0PRnIWoK5Om2nkc9nFG6mrqWikT7uW5QjIg_2FG3GmLtyf9MwTJNG3WjByDOUOwY_JNz6M8UUxZnsyw8qf50KydLU2hxkMWLTOK1cg08XqHp11FKFW2P6J9KXjJqbHkm1pBsw0KTDA0kt0ykAIZQIiMtSifGjYtkpi0WgO"/>
                            <span className="text-xs font-semibold">Elena S.</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="px-3 py-1 bg-error-container text-on-error-container rounded-full text-[10px] font-bold uppercase tracking-wider">Delayed</span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">more_horiz</span>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Live Map & Driver Fleet (1/3 width) */}
            <div className="lg:col-span-1 space-y-6">
              {/* Visual Map Integration */}
              <div className="bg-surface-container-lowest rounded-3xl shadow-sm p-4 h-64 relative overflow-hidden group">
                <div className="absolute inset-0 bg-slate-200">
                  <img className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" alt="Abstract map of city with logistics routes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtIDgthvZqaJK-zLAryBpfFDSmSl_tHKrk84h8WeORZ8x7mZXd6DWmQMQrQhlxAq1O7pFjI696-nVRYD35GVFT6JkLuZxT5C9l3FQWk7FoYEQ8AQOWEF0isvQVcnCLY_nJWYddEBFwje7sG_lcC32Wl0_s4tZKjP9SCxybkVm0SGVnP5c9hYldvohDFfDahwhVGRiL9k7p5Xe2ZajTbaYvb3mfffk9dCdH_K-AnVvO4f-NlfHixAofRpGzGJdcXUWR7264YzjVdvWB"/>
                  {/* Faux Map Markers */}
                  <div className="absolute top-1/4 left-1/3 w-6 h-6 bg-primary border-4 border-white rounded-full shadow-lg"></div>
                  <div className="absolute top-1/2 left-2/3 w-6 h-6 bg-tertiary border-4 border-white rounded-full shadow-lg"></div>
                  <div className="absolute bottom-1/4 left-1/2 w-4 h-4 bg-slate-400 border-2 border-white rounded-full shadow-lg"></div>
                </div>
                <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">Live Routing</span>
                  <button className="bg-primary text-white p-2 rounded-full shadow-lg pointer-events-auto active:scale-95 transition-all">
                    <span className="material-symbols-outlined text-sm">fullscreen</span>
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl flex items-center justify-between pointer-events-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-lg">navigation</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase">Nearest Driver</p>
                      <p className="text-xs font-black">2.4 miles away</p>
                    </div>
                  </div>
                  <button className="text-xs font-bold text-primary underline">Details</button>
                </div>
              </div>

              {/* Fleet Quick View */}
              <div className="bg-surface-container-lowest rounded-3xl shadow-sm p-6">
                <h4 className="font-bold text-lg mb-4 font-headline">Driver Status</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-outline-variant/10 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img className="w-10 h-10 rounded-full object-cover" alt="Driver portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBarym6RGCJrjj7UN274_9c35Ts3Ybr00zWqHLKnWuf01ELsKdX6wSMYn5Y9RWisEe9x-WbIDeDZH59v3UNv0z-GHkS7eIsF3-Lt8LQ-dnxZB1nKUQ_HBGTM5u4k8w6uGRj-ow5MiHGGUxgqSX27S5B2kqAJM64n0aAeJAUQpSH2HqNzbwz8UA9DyF7tyl5jHw9edLdM8_0Dhut8BfgVShOTqcSJZJHuzINEsm2-Fc_2gIeJdIUwwEkbbbg5_tTwPR7jc-mZPNm9XXq"/>
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      </div>
                      <div>
                        <p className="text-sm font-bold">Marcus Reed</p>
                        <p className="text-[10px] text-slate-500 font-medium">Route #42 - 3 Left</p>
                      </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">call</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-outline-variant/10 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img className="w-10 h-10 rounded-full object-cover" alt="Driver portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7rspDIO5SNKcoeOVsyCPPycliYcxwy7fAdmrgp9q0nZUNBe6jZhgJ2o9W-L1jmteeO6PIdVv4hpzPrH_5jbRfwHFfw1if0-XZpnwoWQCTnfv9eNjjNqwkGsTTW_YjtBOyipJelpONjG6s7S4zQLXTADmV3a4xKrsgI4Y39rN1sclm9rIqGh1Z0tT35rvukeA5GQHLTPvhUMRaNIzT25MClUnfH9UBHHB0oLHh852TS7jtLk5Zb6uiFpYdrl0Cl2QO7SZoTGA7bfFp"/>
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-error border-2 border-white rounded-full"></div>
                      </div>
                      <div>
                        <p className="text-sm font-bold">Elena Smith</p>
                        <p className="text-[10px] text-slate-500 font-medium">Break - 12m left</p>
                      </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">chat_bubble</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-outline-variant/10 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                          <span className="material-symbols-outlined text-slate-400">person</span>
                        </div>
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-slate-300 border-2 border-white rounded-full"></div>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-400 italic">Unassigned Slot</p>
                        <p className="text-[10px] text-slate-400">Emergency Backup</p>
                      </div>
                    </div>
                    <button className="text-[10px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-lg">Assign</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contextual FAB (Only on main dashboard screens) */}
          <div className="fixed bottom-8 right-8 flex flex-col items-end gap-3 z-50">
            <button className="bg-primary-container text-white px-6 py-4 rounded-3xl shadow-2xl shadow-primary/40 flex items-center gap-3 hover:scale-105 active:scale-95 transition-all">
              <span className="material-symbols-outlined">route</span>
              <span className="font-bold text-sm tracking-wide">Optimize All Routes</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
