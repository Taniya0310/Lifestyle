import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function SchedulePickup() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [address, setAddress] = useState('');

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!address.trim()) { toast.error('Please enter a pickup address'); return; }
    if (!selectedDate) { toast.error('Please select a date'); return; }
    if (!selectedTime) { toast.error('Please select a time slot'); return; }
    toast.success('Pickup scheduled successfully!');
    navigate('/confirmation');
  };

  // Build calendar grid
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
  const calCells = [];
  for (let i = firstDay - 1; i >= 0; i--) calCells.push({ day: prevMonthDays - i, current: false });
  for (let d = 1; d <= daysInMonth; d++) calCells.push({ day: d, current: true });
  while (calCells.length % 7 !== 0) calCells.push({ day: calCells.length - daysInMonth - firstDay + 1, current: false });

  const isPast = (d) => {
    const cell = new Date(currentYear, currentMonth, d);
    const t = new Date(); t.setHours(0,0,0,0);
    return cell < t;
  };

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
    setSelectedDate(null);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
    setSelectedDate(null);
  };

  const timeSlots = [
    { id: 'morning', label: 'Morning', range: '08:00 – 12:00', icon: 'wb_sunny' },
    { id: 'afternoon', label: 'Afternoon', range: '12:00 – 16:00', icon: 'partly_cloudy_day' },
    { id: 'evening', label: 'Evening', range: '16:00 – 20:00', icon: 'bedtime' },
  ];

  return (
    <div className="bg-surface text-on-surface antialiased pb-32 min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm shadow-blue-900/5 h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-green-400 text-white shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <span className="text-xl font-bold tracking-tighter text-slate-900 dark:text-slate-50 font-headline">LIFECYCLE</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-slate-500 hover:text-primary transition-colors font-headline">Home</Link>
          <Link to="/dashboard" className="text-slate-500 hover:text-primary transition-colors font-headline">Orders</Link>
          <Link to="/schedule" className="text-primary font-semibold font-headline">Schedule</Link>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={handleLogout} className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest flex items-center gap-1 hidden md:flex">
            <span className="material-symbols-outlined text-sm">logout</span> Logout
          </button>
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden ring-2 ring-blue-50 text-white font-headline font-bold text-lg">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-4xl mx-auto">
        {/* Header */}
        <section className="mb-12">
          <span className="text-[10px] font-medium uppercase tracking-widest text-primary mb-2 block">Service Scheduling</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-4 font-headline">Book Your Pickup</h1>
          <p className="text-on-surface-variant max-w-lg leading-relaxed">Select a convenient time for our specialist team to collect your items. We'll handle the heavy lifting.</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="md:col-span-7 space-y-8">
            {/* Address */}
            <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight font-headline">Pickup Address</h2>
              </div>
              <div className="relative">
                <input
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full bg-surface-container-low border-none rounded-xl py-4 px-5 focus:ring-2 focus:ring-primary/50 text-on-surface placeholder:text-outline-variant font-medium outline-none"
                  placeholder="123 Editorial Lane, Design District..."
                  type="text"
                />
                <button
                  onClick={() => setAddress('Your Current Location')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-primary text-sm font-semibold cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">my_location</span>
                  <span>Autofill</span>
                </button>
              </div>
            </div>

            {/* Calendar */}
            <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary">
                    <span className="material-symbols-outlined">calendar_month</span>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight font-headline">{MONTHS[currentMonth]} {currentYear}</h2>
                </div>
                <div className="flex gap-2">
                  <button onClick={prevMonth} className="w-8 h-8 flex items-center justify-center rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors">
                    <span className="material-symbols-outlined text-sm">chevron_left</span>
                  </button>
                  <button onClick={nextMonth} className="w-8 h-8 flex items-center justify-center rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors">
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center mb-3">
                {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
                  <span key={d} className="text-[10px] font-bold uppercase tracking-widest text-outline">{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {calCells.map((cell, idx) => {
                  const past = cell.current && isPast(cell.day);
                  const isSelected = cell.current && selectedDate?.day === cell.day && selectedDate?.month === currentMonth;
                  return (
                    <button
                      key={idx}
                      disabled={!cell.current || past}
                      onClick={() => setSelectedDate({ day: cell.day, month: currentMonth, year: currentYear })}
                      className={`h-10 flex items-center justify-center rounded-xl text-sm transition-all duration-200 
                        ${!cell.current ? 'text-outline/25 cursor-default' : ''}
                        ${cell.current && past ? 'text-outline/40 cursor-not-allowed' : ''}
                        ${isSelected ? 'bg-primary text-white font-bold shadow-lg shadow-primary/30' : ''}
                        ${cell.current && !past && !isSelected ? 'hover:bg-surface-container-low font-medium cursor-pointer' : ''}
                      `}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>
              {selectedDate && (
                <p className="mt-4 text-center text-sm font-semibold text-primary">
                  Selected: {MONTHS[selectedDate.month]} {selectedDate.day}, {selectedDate.year}
                </p>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-5 space-y-8">
            {/* Time Slots */}
            <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight font-headline">Time Slot</h2>
              </div>
              <div className="space-y-3">
                {timeSlots.map(slot => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedTime(slot.id)}
                    className={`w-full p-4 flex items-center gap-4 rounded-2xl transition-all border-2 ${
                      selectedTime === slot.id
                        ? 'bg-primary/5 border-primary text-primary font-semibold'
                        : 'bg-surface-container-low border-transparent hover:bg-surface-container-high text-on-surface-variant font-medium'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{slot.icon}</span>
                    <span className="flex-1 text-left">
                      <span className="block text-sm font-bold">{slot.label}</span>
                      <span className="block text-xs opacity-70">{slot.range}</span>
                    </span>
                    {selectedTime === slot.id && (
                      <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Impact */}
              <div className="mt-6 p-6 rounded-2xl bg-gradient-to-br from-primary to-tertiary text-white">
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-2">Estimated Impact</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-extrabold tracking-tighter font-headline">14.2kg</span>
                  <span className="text-xs pb-1 opacity-90">Carbon Offset</span>
                </div>
                <div className="mt-4 h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-3/4 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            {(selectedDate || selectedTime || address) && (
              <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm border border-primary/10">
                <h3 className="text-sm font-bold uppercase tracking-widest text-outline mb-4">Booking Summary</h3>
                <div className="space-y-3 text-sm">
                  {address && (
                    <div className="flex gap-3">
                      <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
                      <span className="text-on-surface font-medium">{address}</span>
                    </div>
                  )}
                  {selectedDate && (
                    <div className="flex gap-3">
                      <span className="material-symbols-outlined text-primary text-[18px]">calendar_month</span>
                      <span className="text-on-surface font-medium">{MONTHS[selectedDate.month]} {selectedDate.day}, {selectedDate.year}</span>
                    </div>
                  )}
                  {selectedTime && (
                    <div className="flex gap-3">
                      <span className="material-symbols-outlined text-primary text-[18px]">schedule</span>
                      <span className="text-on-surface font-medium capitalize">{selectedTime} slot</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Confirm */}
            <div className="space-y-4">
              <button
                onClick={handleConfirm}
                className="w-full py-5 bg-primary-container text-on-primary rounded-3xl font-bold tracking-tight text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-1 active:scale-95 transition-all duration-300"
              >
                Confirm Pickup
              </button>
              <p className="text-center text-[10px] text-outline uppercase tracking-widest">Free cancellation up to 24h before</p>
            </div>
          </div>
        </div>

        {/* Service Details */}
        <section className="mt-16 mb-8">
          <h3 className="text-2xl font-bold tracking-tight mb-8 font-headline">Service Details</h3>
          <div className="space-y-4">
            {[
              { icon: 'verified_user', title: 'Verified Professionals', desc: 'All disposal specialists are background checked and insured.' },
              { icon: 'auto_awesome', title: 'Eco-Friendly Process', desc: 'We prioritize donation and recycling over landfill disposal.' },
              { icon: 'timelapse', title: 'Real-time Tracking', desc: 'Track your pickup specialist on a live map once confirmed.' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6 p-6 rounded-3xl bg-surface-container-low">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm">
                  <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">{item.title}</h4>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-3xl">
        <Link to="/" className="flex flex-col items-center justify-center text-slate-400 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">home</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest">Home</span>
        </Link>
        <Link to="/dashboard" className="flex flex-col items-center justify-center text-slate-400 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">receipt_long</span>
          <span className="font-headline text-[10px] font-medium uppercase tracking-widest">Orders</span>
        </Link>
        <Link to="/schedule" className="flex flex-col items-center justify-center bg-blue-50 text-blue-700 rounded-2xl px-5 py-2 active:scale-90 duration-200">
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
