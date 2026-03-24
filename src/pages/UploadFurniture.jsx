import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';

export default function UploadFurniture() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addUpload } = useApp();
  const fileInputRef = useRef(null);
  const [photosCount, setPhotosCount] = useState(0);
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');

  const handleContinue = (e) => {
    e.preventDefault();
    if (photosCount === 0) {
      toast.error('Please add at least one photo');
      return;
    }
    
    addUpload({
       name: category || 'Uncategorized Furniture',
       owner: user ? user.name : 'Guest User',
       value: price ? `$${price}` : '--',
    });

    toast.success('Details saved successfully');
    navigate('/select-service');
  };

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setPhotosCount(prev => prev + e.target.files.length);
      toast.success(`${e.target.files.length} photo(s) added!`);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm shadow-blue-900/5 flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-2">
          <Link to="/dashboard" className="mr-2 text-slate-500 hover:text-slate-900 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-green-400 text-white shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <span className="text-xl font-bold tracking-tighter text-slate-900 dark:text-slate-50 font-['Plus_Jakarta_Sans']">LIFECYCLE</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <Link to="/dashboard" className="text-slate-500 dark:text-slate-400 font-['Plus_Jakarta_Sans'] font-medium hover:text-blue-600 transition-colors">Marketplace</Link>
          <Link to="/upload" className="text-blue-600 dark:text-blue-400 font-semibold font-['Plus_Jakarta_Sans']">Upload</Link>
          <a href="#" className="text-slate-500 dark:text-slate-400 font-['Plus_Jakarta_Sans'] font-medium hover:text-blue-600 transition-colors">Sustainability</a>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => { logout(); navigate('/login'); }} className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest flex items-center gap-1 hidden md:flex">
            <span className="material-symbols-outlined text-sm">logout</span> Logout
          </button>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center overflow-hidden text-white font-['Plus_Jakarta_Sans'] font-bold">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </header>

      <main className="pt-24 px-6 max-w-5xl mx-auto">
        {/* Hero Section */}
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-4 font-headline">New Life for Your Furniture</h1>
          <p className="text-on-surface-variant text-base md:text-lg max-w-2xl leading-relaxed">Let's find a new home for your pieces. Whether selling, donating, or recycling, every item contributes to a circular economy.</p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Media */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative group">
              <input 
                type="file" 
                multiple 
                accept="image/*" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                className="hidden" 
              />
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-[4/3] w-full rounded-[2rem] bg-surface-container-lowest ghost-border flex flex-col items-center justify-center p-8 transition-all duration-300 hover:bg-surface-container-low group-hover:scale-[1.01] cursor-pointer"
              >
                {photosCount === 0 ? (
                  <>
                    <div className="w-20 h-20 rounded-3xl bg-primary-container/10 flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>add_a_photo</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-headline">Drag and drop photos</h3>
                    <p className="text-on-surface-variant text-center max-w-xs mb-8">Upload up to 10 high-resolution images of your furniture from different angles.</p>
                    <button onClick={(e) => { e.preventDefault(); fileInputRef.current?.click(); }} className="px-8 py-3 bg-primary-container text-on-primary font-semibold rounded-xl hover:shadow-lg transition-all active:scale-95">
                      Select Files
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-6xl mb-4 text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <p className="font-bold text-2xl mb-2">{photosCount} Photos Uploaded</p>
                    <p className="text-sm opacity-80 underline">Click to add more</p>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-surface-container-high group relative">
                <img alt="Furniture Detail 1" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBViUM6OE76pG5p9TEECiVwTMg_tZBhaR1tO7I_s6zWFL4q2ZlOGUITdCEZSIpY-TVIRdpPFac8I3lkLBzDdvgfQUQCH83VxF9Na2Di_OaVPc6JIaFMKi-HvOq-iyrjE-ng3kKIN1jetGxQy5gUkQzVMMCtaKBu-DFsV_MXPwiXNG9MywMaiCDo4oXGSifsZuEpNUtBdF9l9xdzeFcCvS2aINUFnF7Yvc6ohfmmES5HvEpt4d__4SMdjqNDPx4q66GNBbaVMGwmP0mr"/>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                  <span className="material-symbols-outlined text-white">delete</span>
                </div>
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-surface-container-high group relative">
                <img alt="Furniture Detail 2" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEHNazN3xJxce37k4_6UZIoXmcQyeDO4cThkktkxBF4g5Yb_UG1I9MYouLsG9E8F17_i27OML_9utqemqADRrAdgrvVZc-o_WJF41zr-yqD2r4ZZe9CUWJ88hH17pi814dsm-roQgMmu_He6PnBDDhb_KWP-meMN87xtI9C95D75V9cob2KTimNHEZc7KJidhp7-sTrBXMvni2Kt_Vr9-dtJ3tRdgH4AYbwbdn7IuCAIoKZ0MK2AOq2SInv4vPs5PP0bd9nEDT34IG"/>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                  <span className="material-symbols-outlined text-white">delete</span>
                </div>
              </div>
              <button onClick={(e) => { e.preventDefault(); fileInputRef.current?.click(); }} className="aspect-square rounded-2xl border-2 border-dashed border-outline-variant flex items-center justify-center text-outline transition-colors hover:bg-surface-container-low cursor-pointer">
                <span className="material-symbols-outlined text-3xl">add</span>
              </button>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm">
              <form className="space-y-8" onSubmit={handleContinue}>
                
                {/* Category Selection */}
                <div className="space-y-3">
                  <label className="block font-['Plus_Jakarta_Sans'] font-bold text-sm tracking-wide uppercase text-on-surface-variant">Category</label>
                  <div className="relative">
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full appearance-none bg-surface-container-low ghost-border rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none transition-all cursor-pointer"
                    >
                      <option value="">Select a category</option>
                      <option value="Seating & Sofas">Seating & Sofas</option>
                      <option value="Tables & Desks">Tables & Desks</option>
                      <option value="Storage & Shelving">Storage & Shelving</option>
                      <option value="Beds & Mattresses">Beds & Mattresses</option>
                      <option value="Outdoor">Outdoor</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
                  </div>
                </div>

                {/* Condition Radio Buttons */}
                <div className="space-y-4">
                  <label className="block font-['Plus_Jakarta_Sans'] font-bold text-sm tracking-wide uppercase text-on-surface-variant">Condition</label>
                  <div className="grid grid-cols-1 gap-3">
                    <label className="flex items-center p-4 rounded-xl bg-surface-container-low ghost-border cursor-pointer transition-all hover:bg-surface-container-high has-[:checked]:bg-primary/5 has-[:checked]:border-primary/30 group">
                      <input defaultChecked className="w-5 h-5 text-primary focus:ring-primary bg-white border-outline-variant" name="condition" type="radio"/>
                      <div className="ml-4">
                        <span className="block font-semibold text-on-surface">Mint Condition</span>
                        <span className="block text-xs text-on-surface-variant">Looks and feels brand new</span>
                      </div>
                      <span className="ml-auto material-symbols-outlined text-tertiary opacity-0 group-has-[:checked]:opacity-100" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    </label>
                    <label className="flex items-center p-4 rounded-xl bg-surface-container-low ghost-border cursor-pointer transition-all hover:bg-surface-container-high has-[:checked]:bg-primary/5 has-[:checked]:border-primary/30 group">
                      <input className="w-5 h-5 text-primary focus:ring-primary bg-white border-outline-variant" name="condition" type="radio"/>
                      <div className="ml-4">
                        <span className="block font-semibold text-on-surface">Vintage / Used</span>
                        <span className="block text-xs text-on-surface-variant">Minor wear, rich character</span>
                      </div>
                    </label>
                    <label className="flex items-center p-4 rounded-xl bg-surface-container-low ghost-border cursor-pointer transition-all hover:bg-surface-container-high has-[:checked]:bg-primary/5 has-[:checked]:border-primary/30 group">
                      <input className="w-5 h-5 text-primary focus:ring-primary bg-white border-outline-variant" name="condition" type="radio"/>
                      <div className="ml-4">
                        <span className="block font-semibold text-on-surface">Refurbish Ready</span>
                        <span className="block text-xs text-on-surface-variant">Functional but needs TLC</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Price Field */}
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <label className="block font-['Plus_Jakarta_Sans'] font-bold text-sm tracking-wide uppercase text-on-surface-variant">Expected Price</label>
                    <span className="text-xs text-on-surface-variant font-medium">Optional</span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-on-surface-variant">$</span>
                    <input 
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full bg-surface-container-low ghost-border rounded-xl pl-8 pr-4 py-4 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none transition-all" 
                      placeholder="0.00" 
                      type="number"
                    />
                  </div>
                  <p className="text-[11px] text-on-secondary-container leading-tight">Leave blank if you'd like to donate this item for a sustainability tax credit.</p>
                </div>

                {/* Sustainability Impact */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-on-tertiary-fixed-variant to-primary text-white space-y-3 shadow-lg shadow-primary/20">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">eco</span>
                    <span className="text-[10px] uppercase font-bold tracking-[0.1em]">Lifecycle Impact</span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed">This upload could prevent <span className="font-bold underline">12.5kg</span> of CO2 emissions from landfill.</p>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full py-5 bg-primary-container text-on-primary font-bold text-lg rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all active:scale-[0.98] flex items-center justify-center gap-3">
                    Continue
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                  <p className="text-center mt-4 text-xs text-on-surface-variant">Step 1 of 3: Details &amp; Logistics</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-3xl">
        <Link to="/" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-blue-50 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined">home</span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-medium uppercase tracking-widest mt-1">Home</span>
        </Link>
        <Link to="/dashboard" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-blue-50 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-medium uppercase tracking-widest mt-1">Orders</span>
        </Link>
        <Link to="/upload" className="flex flex-col items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-2xl px-5 py-2 active:scale-90 duration-200">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-medium uppercase tracking-widest mt-1">Upload</span>
        </Link>
        <button onClick={() => { logout(); navigate('/login'); }} className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-5 py-2 hover:text-red-500 transition-all active:scale-90 duration-200">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-medium uppercase tracking-widest mt-1">Logout</span>
        </button>
      </nav>
    </div>
  );
}
