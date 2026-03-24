import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function SelectService() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm shadow-blue-900/5 flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-green-400 text-white shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <span className="text-xl font-bold tracking-tighter text-slate-900 dark:text-slate-50 font-['Plus_Jakarta_Sans']">LIFECYCLE</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => { logout(); navigate('/login'); }} className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest flex items-center gap-1 hidden md:flex">
            <span className="material-symbols-outlined text-sm">logout</span> Logout
          </button>
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden ring-2 ring-white/20 text-white font-['Plus_Jakarta_Sans'] font-bold text-lg">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </header>

      <main className="pt-28 pb-32 px-6 max-w-2xl mx-auto">
        {/* Progress Indicator */}
        <div className="flex items-center gap-2 mb-8">
          <div className="h-1.5 w-12 rounded-full bg-primary-container"></div>
          <div className="h-1.5 w-4 rounded-full bg-surface-container-highest"></div>
          <div className="h-1.5 w-4 rounded-full bg-surface-container-highest"></div>
        </div>

        {/* Headline */}
        <div className="mb-12">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface mb-3 leading-tight">
            How should we handle your furniture?
          </h1>
          <p className="text-on-surface-variant font-body leading-relaxed max-w-lg">
            Select the lifecycle path that matches your goal. We take care of the logistics for every choice.
          </p>
        </div>

        {/* Service Cards Stack */}
        <div className="flex flex-col gap-6">
          {/* Sell Card */}
          <button 
            onClick={() => navigate('/schedule')}
            className="group text-left w-full p-8 rounded-xl bg-surface-container-lowest active-glow-sell hover:scale-[1.01] transition-all duration-300 relative overflow-hidden"
          >
            <div className="flex items-start justify-between relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-[#16A34A]" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[#16A34A]">Marketplace</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-on-surface mb-2">Sell</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  List your item in our curated gallery and get competitive offers from verified buyers.
                </p>
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] text-white font-semibold text-sm">
                  Get best price
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-48 h-48 bg-[#16A34A]/5 rounded-full blur-3xl group-hover:bg-[#16A34A]/10 transition-colors"></div>
          </button>

          {/* Donate Card */}
          <button 
            onClick={() => navigate('/schedule')}
            className="group text-left w-full p-8 rounded-xl bg-surface-container-lowest hover:bg-surface-container hover:scale-[1.01] transition-all duration-300 relative overflow-hidden"
          >
            <div className="flex items-start justify-between relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-[#7C3AED]" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[#7C3AED]">Altruistic</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-on-surface mb-2">Donate</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Partner with local non-profits. We handle the pickup and provide a tax-deductible receipt.
                </p>
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] font-semibold text-sm group-hover:bg-[#7C3AED] group-hover:text-white transition-all">
                  Help others
                  <span className="material-symbols-outlined text-sm">favorite</span>
                </div>
              </div>
            </div>
          </button>

          {/* Dispose Card */}
          <button 
            onClick={() => navigate('/schedule')}
            className="group text-left w-full p-8 rounded-xl bg-surface-container-lowest hover:bg-surface-container hover:scale-[1.01] transition-all duration-300 relative overflow-hidden"
          >
            <div className="flex items-start justify-between relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-[#EA580C]" style={{ fontVariationSettings: "'FILL' 1" }}>delete_sweep</span>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[#EA580C]">Permanent</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-on-surface mb-2">Dispose</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Environmentally responsible removal for items that have reached the end of their lifecycle.
                </p>
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EA580C]/10 text-[#EA580C] font-semibold text-sm group-hover:bg-[#EA580C] group-hover:text-white transition-all">
                  Quick removal
                  <span className="material-symbols-outlined text-sm">bolt</span>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Secondary Info */}
        <div className="mt-12 p-6 rounded-xl bg-tertiary-fixed/30 flex items-start gap-4">
          <span className="material-symbols-outlined text-on-tertiary-fixed-variant">eco</span>
          <div>
            <p className="text-xs font-bold tracking-wider text-on-tertiary-fixed-variant uppercase mb-1">Our Commitment</p>
            <p className="text-sm text-on-tertiary-fixed font-medium">94% of materials processed through Lifecycle are diverted from landfills via refurbishing or recycling.</p>
          </div>
        </div>
      </main>

      {/* Bottom Nav Mobile */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-3xl md:hidden">
        <Link to="/" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">home</span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-medium uppercase tracking-widest">Home</span>
        </Link>
        <Link to="/dashboard" className="flex flex-col items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-2xl px-5 py-2 active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">receipt_long</span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-medium uppercase tracking-widest">Orders</span>
        </Link>
        <Link to="/schedule" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-blue-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">calendar_today</span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-medium uppercase tracking-widest">Schedule</span>
        </Link>
        <button onClick={() => { logout(); navigate('/login'); }} className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-red-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined mb-1">logout</span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-medium uppercase tracking-widest">Logout</span>
        </button>
      </nav>
    </div>
  );
}
