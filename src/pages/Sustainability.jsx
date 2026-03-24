import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Sustainability() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  const stats = [
    { icon: 'eco', label: 'Items Re-homed', value: '12', sub: 'This year', color: 'text-emerald-600 bg-emerald-50' },
    { icon: 'recycling', label: 'CO₂ Saved', value: '420 kg', sub: 'Landfill diverted', color: 'text-blue-600 bg-blue-50' },
    { icon: 'forest', label: 'Trees Equivalent', value: '18', sub: 'Carbon absorbed', color: 'text-green-600 bg-green-50' },
    { icon: 'volunteer_activism', label: 'Donations Made', value: '4', sub: 'To local charities', color: 'text-purple-600 bg-purple-50' },
  ];

  const tips = [
    { icon: 'chair', title: 'Refurbish Before Replacing', desc: 'A fresh coat of paint or new upholstery can give a 20-year-old piece a decade more life.' },
    { icon: 'local_shipping', title: 'Choose Consolidated Pickups', desc: 'Scheduling with neighbours reduces per-item transport emissions by up to 60%.' },
    { icon: 'storefront', title: 'Buy Pre-loved First', desc: 'Buying second-hand furniture saves ~80% of the manufacturing carbon footprint.' },
    { icon: 'compost', title: 'Natural Materials Count', desc: 'Solid wood furniture sequesters carbon for as long as it is in use.' },
  ];

  const milestones = [
    { label: 'First item re-homed', done: true, date: 'Jan 2025' },
    { label: '5 items milestone', done: true, date: 'Feb 2025' },
    { label: '10 items milestone', done: true, date: 'Mar 2025' },
    { label: '250 kg CO₂ saved', done: true, date: 'Mar 2025' },
    { label: '500 kg CO₂ saved', done: false, date: 'Coming soon' },
    { label: 'Top Lifecycle Contributor', done: false, date: 'Coming soon' },
  ];

  return (
    <div className="bg-background text-on-surface min-h-screen">
      {/* TopAppBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm shadow-blue-900/5 flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-green-400 text-white shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <span className="text-xl font-bold tracking-tighter text-slate-900 font-headline">LIFECYCLE</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-slate-500 hover:text-primary transition-colors font-headline">Home</Link>
          <Link to="/dashboard" className="text-slate-500 hover:text-primary transition-colors font-headline">Orders</Link>
          <Link to="/schedule" className="text-slate-500 hover:text-primary transition-colors font-headline">Schedule</Link>
          <Link to="/sustainability" className="text-primary font-semibold font-headline">Sustainability</Link>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={handleLogout} className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest flex items-center gap-1 hidden md:flex">
            <span className="material-symbols-outlined text-sm">logout</span> Logout
          </button>
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-headline font-bold text-lg">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-32 px-6 max-w-5xl mx-auto space-y-16">

        {/* Hero */}
        <header className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-blue-600 rounded-3xl p-10 md:p-14 text-white">
          <div className="absolute -right-10 -top-10 w-60 h-60 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full text-sm font-semibold mb-6">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
              Your Impact Dashboard
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight mb-4 leading-tight">
              Every piece saved<br/><span className="opacity-80">is a planet protected.</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-xl">
              Track your personal contribution to a circular furniture economy. Every item you re-home, donate, or recycle through Lifecycle makes a measurable difference.
            </p>
          </div>
          <div className="absolute right-8 bottom-8 opacity-15">
            <span className="material-symbols-outlined text-[160px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
        </header>

        {/* KPI Stats */}
        <section>
          <h2 className="text-xs font-bold tracking-[0.2em] text-outline uppercase mb-6">Your Impact Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <div key={i} className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${s.color}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
                </div>
                <h3 className="text-3xl font-black font-headline tracking-tight mb-1">{s.value}</h3>
                <p className="text-sm font-bold text-on-surface">{s.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CO₂ Progress Bar */}
        <section className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-headline font-bold mb-1">Annual CO₂ Goal</h2>
              <p className="text-sm text-slate-500">Target: 1,000 kg saved by Dec 2025</p>
            </div>
            <span className="text-3xl font-black font-headline text-emerald-600">420 / 1000 kg</span>
          </div>
          <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full transition-all duration-1000"
              style={{ width: '42%' }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-2">42% complete — You're on track! 🎉</p>
        </section>

        {/* Milestones */}
        <section>
          <h2 className="text-xs font-bold tracking-[0.2em] text-outline uppercase mb-6">Milestones</h2>
          <div className="space-y-3">
            {milestones.map((m, i) => (
              <div key={i} className={`flex items-center gap-4 p-5 rounded-2xl border transition-all ${m.done ? 'bg-emerald-50 border-emerald-200' : 'bg-surface-container-lowest border-outline-variant/10 opacity-60'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${m.done ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                  <span className="material-symbols-outlined text-sm" style={m.done ? { fontVariationSettings: "'FILL' 1" } : {}}>
                    {m.done ? 'check' : 'lock'}
                  </span>
                </div>
                <div className="flex-1">
                  <p className={`font-bold text-sm ${m.done ? 'text-emerald-800' : 'text-slate-400'}`}>{m.label}</p>
                </div>
                <span className={`text-xs font-semibold ${m.done ? 'text-emerald-600' : 'text-slate-400'}`}>{m.date}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Eco Tips */}
        <section>
          <h2 className="text-xs font-bold tracking-[0.2em] text-outline uppercase mb-6">Sustainability Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tips.map((tip, i) => (
              <div key={i} className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                  <span className="material-symbols-outlined">{tip.icon}</span>
                </div>
                <div>
                  <h3 className="font-headline font-bold mb-1">{tip.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary-container text-on-primary p-10 rounded-3xl text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent)]"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-headline font-extrabold mb-4">Ready to make more impact?</h2>
            <p className="text-white/80 mb-8 max-w-md mx-auto">Upload another furniture item and continue your sustainability journey.</p>
            <button
              onClick={() => navigate('/upload')}
              className="bg-white text-primary font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              Upload Furniture
            </button>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <Link to="/" className="flex flex-col items-center text-slate-400 px-4 py-2 hover:text-blue-500 transition-all">
          <span className="material-symbols-outlined">home</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Home</span>
        </Link>
        <Link to="/dashboard" className="flex flex-col items-center text-slate-400 px-4 py-2 hover:text-blue-500 transition-all">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Orders</span>
        </Link>
        <Link to="/sustainability" className="flex flex-col items-center bg-emerald-50 text-emerald-700 rounded-2xl px-4 py-2">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Impact</span>
        </Link>
        <button onClick={handleLogout} className="flex flex-col items-center text-slate-400 px-4 py-2 hover:text-red-500 transition-all">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest mt-1">Logout</span>
        </button>
      </nav>
    </div>
  );
}
