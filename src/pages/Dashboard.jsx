import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showManage, setShowManage] = useState(false);
  const [showReschedule, setShowReschedule] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('morning');

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  const handleReschedule = (e) => {
    e.preventDefault();
    if (!rescheduleDate) { toast.error('Please pick a date'); return; }
    toast.success(`Pickup rescheduled to ${new Date(rescheduleDate).toDateString()}`);
    setShowReschedule(false);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen">
      {/* TopAppBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm shadow-blue-900/5 flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-green-400 text-white shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <span className="text-xl font-bold tracking-tighter text-slate-900 dark:text-slate-50 font-headline">LIFECYCLE</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-slate-500 dark:text-slate-400 font-headline tracking-tight hover:bg-slate-100 px-3 py-1 rounded-lg transition-colors">Home</Link>
          <Link to="/dashboard" className="text-blue-600 dark:text-blue-400 font-semibold font-headline tracking-tight px-3 py-1">Orders</Link>
          <Link to="/schedule" className="text-slate-500 dark:text-slate-400 font-headline tracking-tight hover:bg-slate-100 px-3 py-1 rounded-lg transition-colors">Schedule</Link>
          <Link to="/sustainability" className="text-slate-500 dark:text-slate-400 font-headline tracking-tight hover:bg-slate-100 px-3 py-1 rounded-lg transition-colors">Sustainability</Link>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={handleLogout} className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest flex items-center gap-1 hidden md:flex">
            <span className="material-symbols-outlined text-sm">logout</span> Logout
          </button>
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden border border-outline-variant/15 text-white font-headline font-bold text-lg">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
        {/* Hero Section: Upload CTA */}
        <header className="mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center bg-surface-container-lowest p-8 md:p-12 rounded-xl shadow-sm border-outline-variant/10 overflow-hidden relative">
            <div className="z-10">
              <h1 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight text-on-surface mb-6 leading-tight">
                Give your furniture <br/><span className="text-primary">a new life.</span>
              </h1>
              <p className="text-on-surface-variant text-lg max-w-md mb-10 leading-relaxed">
                Join the curated cycle of premium furniture. Resell high-value items, donate to meaningful causes, or dispose responsibly.
              </p>
              <button 
                onClick={() => navigate('/upload')}
                className="bg-primary-container text-on-primary px-8 py-4 rounded-xl font-headline font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3"
              >
                <span className="material-symbols-outlined">add_circle</span>
                Upload Furniture
              </button>
            </div>
            <div className="relative h-64 lg:h-[400px] w-full rounded-xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <img alt="Minimalist mid-century modern velvet green armchair" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYiYSb-3R3wJWhHdUrHH7_FndNEEWebuDtqt8rn68Clqc_rn0ZQZnCXKOugVU51zwWdN7zcxa2aVuu7UNqz81E8zg5BFlcGGDVUDSwm7kOv8ICTTSPHzg1M0mKoNqCBGc8c2zkbi0qFSLoEOc9Op1hR16X7Lm4dJoQm8LxlzpUnCo0fb-WykqmQq1Y9yH9v0DVK37SlwDc_f7uwnMxgqf_V5wuN_b6A1ZY9f0mCN8wlOQ--8E5OsK7cCUUdkfQjlfTtkDd1Afwzd0u"/>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
          </div>
        </header>

        {/* Quick Actions Bento Grid */}
        <section className="mb-20">
          <h2 className="text-xs font-label font-bold tracking-[0.2em] text-outline uppercase mb-8">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Sell */}
            <div onClick={() => navigate('/upload')} className="group bg-surface-container-lowest p-8 rounded-xl hover:bg-tertiary/5 transition-all cursor-pointer">
              <div className="w-14 h-14 bg-tertiary/10 rounded-xl flex items-center justify-center mb-6 text-tertiary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-2">Sell</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">List your premium furniture in our gallery and earn fair market value.</p>
              <span className="text-tertiary font-bold font-headline flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Start Listing <span className="material-symbols-outlined">arrow_forward</span>
              </span>
            </div>
            
            {/* Donate */}
            <div onClick={() => navigate('/upload')} className="group bg-surface-container-lowest p-8 rounded-xl hover:bg-on-tertiary-fixed-variant/5 transition-all cursor-pointer">
              <div className="w-14 h-14 bg-on-tertiary-fixed-variant/10 rounded-xl flex items-center justify-center mb-6 text-on-tertiary-fixed-variant group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-2">Donate</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Support community projects. We handle the pickup for tax-deductible items.</p>
              <span className="text-on-tertiary-fixed-variant font-bold font-headline flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Contribute <span className="material-symbols-outlined">arrow_forward</span>
              </span>
            </div>
            
            {/* Dispose */}
            <div onClick={() => navigate('/upload')} className="group bg-surface-container-lowest p-8 rounded-xl hover:bg-error/5 transition-all cursor-pointer">
              <div className="w-14 h-14 bg-error/10 rounded-xl flex items-center justify-center mb-6 text-error group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>recycling</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-2">Dispose</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Eco-friendly removal for items that have reached the end of their cycle.</p>
              <span className="text-error font-bold font-headline flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                Schedule Pickup <span className="material-symbols-outlined">arrow_forward</span>
              </span>
            </div>
          </div>
        </section>

        {/* My Orders Section */}
        <section className="mb-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-xs font-label font-bold tracking-[0.2em] text-outline uppercase mb-2">Active Cycles</h2>
              <h3 className="text-3xl font-headline font-extrabold">My Orders</h3>
            </div>
            <button className="text-primary font-headline font-bold hover:underline decoration-2 underline-offset-4">View All</button>
          </div>
          <div className="space-y-6">
            {/* Order Card 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8 bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-full md:w-32 h-32 rounded-xl overflow-hidden bg-surface-container-low shrink-0">
                <img alt="Dark green modern sofa on neutral background" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGO_6Zo51KIRK1owvdpv0lGv4SxjvAarRzch6ifWm25xdBKjth7V4utchrxdbSIV0gdXeoIT9gsMuucF-JCnakJrUFhSC24LDEAbDGYemxznCZlLUGqNTHJE465Wjegv0Vv3uTXNDbwhHQhX7-I2comBA79Z7o7Yb_cXUFrlzeuzp3-Ux2Jn3mu5KOAu7xkJCcfcbX9RdJ-BwAyp3OsE6c-z8FFidMPttj7porwZOXmreVXBB9r_4yDy14rAUiWg_TfVRtr2FSsLTU"/>
              </div>
              <div className="flex-grow w-full">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold uppercase tracking-widest rounded-full">Sale in Progress</span>
                  <span className="text-outline text-xs">• ID: LC-98221</span>
                </div>
                <h4 className="text-xl font-headline font-bold mb-1">Velvet Modular Sofa</h4>
                <p className="text-on-surface-variant text-sm">Listed for $1,200 — 4 offers received</p>
              </div>
              <div className="flex md:flex-col items-center gap-4 w-full md:w-auto">
                <button onClick={() => setShowManage(true)} className="flex-1 md:w-32 py-2 bg-surface-container-high rounded-lg text-sm font-bold font-headline hover:bg-secondary-container transition-colors">Manage</button>
                <button onClick={() => navigate('/confirmation')} className="flex-1 md:w-32 py-2 text-primary text-sm font-bold font-headline border border-primary/20 rounded-lg hover:bg-primary/5 transition-colors">Details</button>
              </div>
            </div>

            {/* Order Card 2 */}
            <div className="flex flex-col md:flex-row items-center gap-8 bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-full md:w-32 h-32 rounded-xl overflow-hidden bg-surface-container-low shrink-0">
                <img alt="Minimal white marble top coffee table" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfazYgI4qbbC39t2iKZnWyYJDXoZ_Y1CL9avAISBhSbExWZ3514qGGT7FXTNnE5vWsGBCI3_AuebbRVbbxoo1XcjiW0tQ5g8MxYLL6gZjdh7TqEKXJ2CdIL5QiZp5wxmJghUZCJNOuLJge1ywxW3_proQFyXUP4LLGiZbKctQ45LLHOY7vmH1gKxCyKuNHB5SC6reGq0gItmE8pY4a8u7f_ven7y3hjMb96dG-CFSnRotaSglWjrg29HoICkgWkzsrhkZyikyGal3x"/>
              </div>
              <div className="flex-grow w-full">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed text-[10px] font-bold uppercase tracking-widest rounded-full">Pickup Scheduled</span>
                  <span className="text-outline text-xs">• ID: LC-77340</span>
                </div>
                <h4 className="text-xl font-headline font-bold mb-1">Marble Coffee Table</h4>
                <p className="text-on-surface-variant text-sm">Donation to Habitat Humanity — Tomorrow, 10:00 AM</p>
              </div>
              <div className="flex md:flex-col items-center gap-4 w-full md:w-auto">
                <button onClick={() => setShowReschedule(true)} className="flex-1 md:w-32 py-2 bg-surface-container-high rounded-lg text-sm font-bold font-headline hover:bg-secondary-container transition-colors">Reschedule</button>
                <button onClick={() => navigate('/confirmation')} className="flex-1 md:w-32 py-2 text-primary text-sm font-bold font-headline border border-primary/20 rounded-lg hover:bg-primary/5 transition-colors">Details</button>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Tracker */}
        <section className="bg-primary-container p-8 md:p-12 rounded-xl text-on-primary relative overflow-hidden">
          <div className="absolute right-0 top-0 w-1/3 h-full bg-white/5 skew-x-[-20deg] translate-x-12"></div>
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-xs font-label font-bold tracking-[0.2em] text-white/70 uppercase mb-4">Sustainability</h2>
              <h3 className="text-3xl font-headline font-extrabold mb-6">Your Lifecycle Impact</h3>
              <p className="text-white/80 mb-8 max-w-sm">By participating in the curated cycle, you have diverted 420kg of waste from landfills this year.</p>
              <div className="flex items-center gap-4">
                <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl text-center flex-1 sm:flex-none">
                  <div className="text-3xl font-headline font-black">12</div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-white/60">Items Re-homed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl text-center flex-1 sm:flex-none">
                  <div className="text-3xl font-headline font-black">420kg</div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-white/60">CO2 Saved</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <span className="material-symbols-outlined text-[160px] opacity-20">eco</span>
            </div>
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <Link to="/" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined">home</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Home</span>
        </Link>
        <Link to="/dashboard" className="flex flex-col items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-2xl px-5 py-2 active:scale-90 duration-200">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Orders</span>
        </Link>
        <Link to="/schedule" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined">calendar_today</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Schedule</span>
        </Link>
        <button onClick={handleLogout} className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-red-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Logout</span>
        </button>
      </nav>

      {/* Manage Modal */}
      {showManage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-headline">Manage Order</h3>
              <button onClick={() => setShowManage(false)} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-500">close</span>
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-3 border-b border-slate-100"><span className="text-slate-500 font-medium">Item</span><span className="font-bold">Velvet Modular Sofa</span></div>
              <div className="flex justify-between py-3 border-b border-slate-100"><span className="text-slate-500 font-medium">Order ID</span><span className="font-bold">LC-98221</span></div>
              <div className="flex justify-between py-3 border-b border-slate-100"><span className="text-slate-500 font-medium">Status</span><span className="font-bold text-amber-600">Sale in Progress</span></div>
              <div className="flex justify-between py-3 border-b border-slate-100"><span className="text-slate-500 font-medium">Listed at</span><span className="font-bold">$1,200</span></div>
              <div className="flex justify-between py-3"><span className="text-slate-500 font-medium">Offers</span><span className="font-bold">4 received</span></div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => { setShowManage(false); toast.success('Item delisted successfully'); }} className="flex-1 py-3 rounded-xl border border-red-200 text-red-600 font-bold hover:bg-red-50 transition-colors">Delist Item</button>
              <button onClick={() => { setShowManage(false); navigate('/confirmation'); }} className="flex-1 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 active:scale-95 transition-all">View Details</button>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {showReschedule && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-headline">Reschedule Pickup</h3>
              <button onClick={() => setShowReschedule(false)} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-500">close</span>
              </button>
            </div>
            <form onSubmit={handleReschedule} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">New Date</label>
                <input type="date" min={new Date().toISOString().split('T')[0]} value={rescheduleDate} onChange={e => setRescheduleDate(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Time Slot</label>
                <div className="grid grid-cols-3 gap-3">
                  {['morning','afternoon','evening'].map(t => (
                    <button type="button" key={t} onClick={() => setRescheduleTime(t)}
                      className={`py-3 rounded-xl text-sm font-bold capitalize border-2 transition-all ${rescheduleTime===t ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 text-slate-500'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 active:scale-95 transition-all">Confirm Reschedule</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
