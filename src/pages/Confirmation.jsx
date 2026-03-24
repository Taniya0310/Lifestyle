import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ORDER = {
  id: 'LC-88291',
  item: 'Mid-Century Oak Credenza',
  service: 'Premium Resale Pathway',
  date: 'Oct 12, 2:00 PM',
  address: '882 Vesper Avenue, Floor 4, Suite 12, Chelsea, NY 10011',
  condition: 'Mint Condition',
  co2: '42kg',
  specialist: 'Marcus Jennings',
};

export default function Confirmation() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showReschedule, setShowReschedule] = useState(false);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('morning');

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  const handleDownloadReceipt = () => {
    const now = new Date();
    const receiptLines = [
      '================================================',
      '              LIFECYCLE — SERVICE RECEIPT        ',
      '================================================',
      `Receipt Generated : ${now.toLocaleString()}`,
      `Customer Name     : ${user?.name || 'Valued Customer'}`,
      `Customer Email    : ${user?.email || 'N/A'}`,
      '------------------------------------------------',
      `Order ID          : ${ORDER.id}`,
      `Item              : ${ORDER.item}`,
      `Condition         : ${ORDER.condition}`,
      `Service           : ${ORDER.service}`,
      `Scheduled Date    : ${ORDER.date}`,
      `Pickup Address    : ${ORDER.address}`,
      `Specialist        : ${ORDER.specialist}`,
      '------------------------------------------------',
      `Carbon Offset     : ${ORDER.co2} CO2 saved`,
      '================================================',
      '   Thank you for choosing Lifecycle!            ',
      '   Together we make furniture circular.         ',
      '================================================',
    ].join('\n');

    const blob = new Blob([receiptLines], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Lifecycle_Receipt_${ORDER.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Receipt downloaded!');
  };

  const handleReschedule = (e) => {
    e.preventDefault();
    if (!newDate) { toast.error('Please select a new date'); return; }
    setShowReschedule(false);
    toast.success(`Pickup rescheduled to ${new Date(newDate).toDateString()} – ${newTime} slot`);
  };

  return (
    <div className="bg-surface font-body text-on-surface antialiased mb-24 md:mb-0 min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm shadow-blue-900/5 flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-green-400 text-white shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-slate-900 dark:text-slate-50 font-headline">LIFECYCLE</h1>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-8 font-headline text-sm tracking-tight">
            <Link to="/" className="text-slate-500 hover:text-primary transition-all">Home</Link>
            <Link to="/dashboard" className="text-blue-600 font-semibold">Orders</Link>
            <Link to="/schedule" className="text-slate-500 hover:text-primary transition-all">Schedule</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button onClick={handleLogout} className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest flex items-center gap-1 hidden md:flex">
              <span className="material-symbols-outlined text-sm">logout</span> Logout
            </button>
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-headline font-bold text-lg">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-6 max-w-5xl mx-auto space-y-12">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-xl bg-primary-container text-on-primary p-8 md:p-12 shadow-2xl shadow-primary/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
                <span className="font-headline font-bold text-lg tracking-tight">Order #{ORDER.id} confirmed</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tighter leading-tight">
                Your furniture is starting its <br/>next chapter.
              </h2>
              <p className="text-on-primary/80 max-w-md text-lg leading-relaxed">
                We've scheduled our specialists to give your item the premium care it deserves.
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full md:w-auto">
              <button
                onClick={() => navigate('/dashboard')}
                className="bg-surface-container-lowest text-primary font-bold px-8 py-4 rounded-xl shadow-xl shadow-black/5 active:scale-95 transition-all"
              >
                Manage Service
              </button>
              <button
                onClick={handleDownloadReceipt}
                className="bg-primary/20 hover:bg-primary/30 text-white font-medium px-8 py-4 rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                Download Receipt
              </button>
            </div>
          </div>
        </section>

        {/* Status Stepper */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-headline font-bold tracking-tight">Live Journey Status</h3>
            <span className="bg-tertiary-container/10 text-tertiary font-bold text-xs tracking-widest uppercase px-4 py-2 rounded-full">In Progress</span>
          </div>
          <div className="relative py-8">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-surface-container-high -translate-y-1/2 rounded-full"></div>
            <div className="absolute top-1/2 left-0 w-1/3 h-1 bg-primary -translate-y-1/2 rounded-full"></div>
            <div className="relative flex justify-between">
              {[
                { icon: 'check', label: 'Scheduled', sub: 'Oct 12, 09:15 AM', done: true },
                { icon: 'local_shipping', label: 'Picked', sub: 'In Transit', active: true },
                { icon: 'factory', label: 'Processing', sub: 'Pending' },
                { icon: 'inventory_2', label: 'Completed', sub: 'Est. Oct 15' },
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-4 bg-surface px-2">
                  <div className={`rounded-full flex items-center justify-center z-10 ${
                    step.done ? 'w-10 h-10 bg-primary text-white shadow-lg shadow-primary/30' :
                    step.active ? 'w-12 h-12 bg-primary-container text-white ring-8 ring-primary-container/10 scale-110' :
                    'w-10 h-10 bg-surface-container-high text-slate-400'
                  }`}>
                    <span className="material-symbols-outlined text-sm" style={step.done ? { fontVariationSettings: "'FILL' 1" } : {}}>{step.icon}</span>
                  </div>
                  <div className="text-center">
                    <p className={`font-headline font-bold text-sm ${step.active ? 'text-primary' : step.done ? '' : 'text-slate-400'}`}>{step.label}</p>
                    <p className={`text-[10px] font-label uppercase tracking-widest ${step.active ? 'text-primary/60' : 'text-slate-300'}`}>{step.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Details Bento */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 bg-surface-container-lowest p-8 rounded-xl space-y-8 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-[10px] font-label font-bold text-slate-400 uppercase tracking-[0.2em]">Item Details</p>
                <h4 className="text-3xl font-headline font-extrabold tracking-tight">{ORDER.item}</h4>
              </div>
              <div className="bg-tertiary text-on-tertiary px-4 py-2 rounded-lg font-headline font-bold text-sm">{ORDER.condition}</div>
            </div>
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-outline-variant/15">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="material-symbols-outlined text-lg">workspace_premium</span>
                  <p className="text-xs font-label font-bold uppercase tracking-wider">Service Chosen</p>
                </div>
                <p className="font-headline font-bold text-lg">{ORDER.service}</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="material-symbols-outlined text-lg">calendar_month</span>
                  <p className="text-xs font-label font-bold uppercase tracking-wider">Scheduled Date</p>
                </div>
                <p className="font-headline font-bold text-lg">{ORDER.date}</p>
              </div>
            </div>
            <div className="space-y-3 pt-6 border-t border-outline-variant/15">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="material-symbols-outlined text-lg">location_on</span>
                <p className="text-xs font-label font-bold uppercase tracking-wider">Collection Address</p>
              </div>
              <p className="font-headline font-bold text-lg leading-relaxed">{ORDER.address}</p>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-8">
            <div className="bg-gradient-to-br from-on-tertiary-fixed-variant to-primary p-8 rounded-xl text-white space-y-4 shadow-xl shadow-primary/10">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
              <h5 className="text-2xl font-headline font-bold leading-tight">Your lifecycle impact</h5>
              <p className="text-white/80 text-sm leading-relaxed">
                By choosing resale over disposal, you've saved approximately <span className="text-white font-bold">{ORDER.co2} of CO2</span> from entering the atmosphere.
              </p>
            </div>

            <div className="bg-surface-container p-6 rounded-xl flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white overflow-hidden ring-4 ring-white shadow-sm">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS5f9_1eQx2YDfR9dHIx_Q9DizRlS1ixSFB8OP1XPyhLBpbvDj26DrnWahJOiyZgDegIN7fN7NogOQvBFTM3Va2Wfn5-znDsLs_1GFBPDB4vvdG9wSatS78IVcL-6t5qQpK0RG5bEs9qgBqDVKfSMY08GUTxHUt5ON5HjnvQUmE77BDRtNiqZtPfy4GXIjcXHNotzYbYwNRNqVUWIpTuaiK-D3x-sQNgYMNBCYq9QwHBkr4xv6YG3yDE3vp0Nks_jhWIqU9QTJ4R6r" alt={ORDER.specialist}/>
              </div>
              <div>
                <p className="text-[10px] font-label font-bold text-slate-500 uppercase tracking-widest">Handled by</p>
                <p className="font-headline font-bold text-lg">{ORDER.specialist}</p>
                <p className="text-sm text-slate-500">Logistics Specialist • ★ 4.9</p>
              </div>
              <button className="ml-auto w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary active:scale-90 transition-transform shadow">
                <span className="material-symbols-outlined">chat_bubble</span>
              </button>
            </div>
          </div>
        </div>

        {/* Reschedule Banner */}
        <section className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-surface-container-low rounded-xl">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined">help_center</span>
            </div>
            <div>
              <h6 className="font-headline font-bold text-lg">Need to modify your pickup?</h6>
              <p className="text-sm text-slate-500">Reschedule or update instructions up to 2 hours before the window.</p>
            </div>
          </div>
          <button
            onClick={() => setShowReschedule(true)}
            className="text-primary font-bold font-headline border-b-2 border-primary/20 pb-1 hover:border-primary transition-all whitespace-nowrap"
          >
            Reschedule Pickup
          </button>
        </section>
      </main>

      {/* Reschedule Modal */}
      {showReschedule && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-headline font-bold">Reschedule Pickup</h3>
              <button onClick={() => setShowReschedule(false)} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-500">close</span>
              </button>
            </div>
            <form onSubmit={handleReschedule} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">New Date</label>
                <input
                  type="date"
                  value={newDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setNewDate(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Time Slot</label>
                <div className="grid grid-cols-3 gap-3">
                  {['morning','afternoon','evening'].map(t => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setNewTime(t)}
                      className={`py-3 rounded-xl text-sm font-bold capitalize transition-all border-2 ${newTime === t ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 active:scale-95 transition-all">
                Confirm Reschedule
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile BottomNav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-3xl">
        <Link to="/" className="flex flex-col items-center justify-center text-slate-400 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">home</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest">Home</span>
        </Link>
        <Link to="/dashboard" className="flex flex-col items-center justify-center bg-blue-50 text-blue-700 rounded-2xl px-5 py-2 active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>receipt_long</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest">Orders</span>
        </Link>
        <Link to="/schedule" className="flex flex-col items-center justify-center text-slate-400 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">calendar_today</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest">Schedule</span>
        </Link>
        <button onClick={handleLogout} className="flex flex-col items-center justify-center text-slate-400 px-5 py-2 hover:text-red-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">logout</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest">Logout</span>
        </button>
      </nav>
    </div>
  );
}
