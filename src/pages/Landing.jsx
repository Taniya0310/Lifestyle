import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();

  // Determine destination for "Get Started" based on auth state
  const getStartedPath = user
    ? user.role === 'admin' ? '/admin' : '/dashboard'
    : '/login';
  return (
    <div className="bg-background font-body text-on-surface">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-green-400 text-white shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
          <span className="text-xl font-headline font-bold tracking-tight text-slate-900">LIFECYCLE</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link className="text-primary font-semibold" to="/">Home</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/dashboard">Orders</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/schedule">Schedule</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/login">Profile</Link>
        </nav>
        <button className="md:hidden p-2">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div className="hidden md:block w-10 h-10 rounded-full bg-slate-100 overflow-hidden border border-slate-200 cursor-pointer">
          <Link to="/login">
            <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxtto4Dy8M6N38mv0nRUNFyYa5FL4UCjUsiZcEhM6wLRKW3Z4DOfJ8P6BhCT8j-2pbwLOZ6F8EfpmMIdw-YRKzAzwp1QCVdefg6PZJzGwXYnuibMMe4WcEhtMI9yGihnjKaSyxub2Jd7952LLvSsS0j_5aIJPG8j8T6tYAyKx4cdC17q7NyH7giBQivSjgoOCYXCk2A_fMv7kT4ssEfxmXi5Yb06M2MoIdVEeHGGbV5-PrSumoeLZlG_USKhFz0iUpObfsBxvsu92r"/>
          </Link>
        </div>
      </header>

      <main className="pt-16 overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative px-6 pt-12 md:pt-24 pb-16 md:pb-32 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="z-10 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-sm font-semibold mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                Premium Furniture Management
              </div>
              <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-8">
                Sell, Donate or Dispose Furniture — <span className="text-primary italic">Effortlessly</span>
              </h1>
              <p className="text-lg md:text-xl text-on-surface-variant mb-10 max-w-xl leading-relaxed">
                The premium lifecycle management for your home. We handle the logistics while you reclaim your space and contribute to a circular economy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to={getStartedPath} className="bg-primary text-white text-center px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95">
                  {user ? 'Go to Dashboard' : 'Get Started'}
                </Link>
                <Link to="/dashboard" className="bg-secondary text-on-surface text-center px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all border border-slate-200">
                  View Services
                </Link>
              </div>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img alt="Modern interior with sofa" className="w-full h-[450px] md:h-[600px] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj51J1Y2BuNK-evTyZMeDT75hP_FxveHovwBF34uOCmkow6b9fkfRAXWzrCRw83hjIvoUNxN6o0mAq6UvkAQK8acg1w2jZTJlkLmm4ViWX2xcVOAC9mnFYBctpL-6g-W56pkPDV4x8u94NF217kOz2b4u_hqvldnmo7tTjxnZqz9-_wbuCPca-wR-neU_wWaIiGwaLezsaMLCX1laXgdix4dw0mtikpJxEq2Vj44yqkTyUZpjkaEbEJ7fjIshyq42nn5RWTOqz8eDm"/>
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 flex items-center gap-5">
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center text-white">
                    <span className="material-symbols-outlined text-3xl">local_shipping</span>
                  </div>
                  <div>
                    <p className="font-headline font-bold text-slate-900 text-lg">Premium Pickup</p>
                    <p className="text-on-surface-variant">White-glove service in 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-secondary py-24 md:py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Process</span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-slate-900">How It Works</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto text-lg mt-6">Three simple steps to transition your furniture from your home to its next lifecycle.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Step 1 */}
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-50 text-primary flex items-center justify-center rounded-2xl mb-8">
                  <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-slate-900 mb-4">01. Upload Furniture</h3>
                <p className="text-on-surface-variant leading-relaxed">Take a few photos and share details about your item's condition and history in under 60 seconds.</p>
              </div>
              {/* Step 2 */}
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-50 text-primary flex items-center justify-center rounded-2xl mb-8">
                  <span className="material-symbols-outlined text-4xl">ads_click</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-slate-900 mb-4">02. Choose Service</h3>
                <p className="text-on-surface-variant leading-relaxed">Select between Resale for profit, Donation for impact, or Eco-disposal for end-of-life items.</p>
              </div>
              {/* Step 3 */}
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-50 text-primary flex items-center justify-center rounded-2xl mb-8">
                  <span className="material-symbols-outlined text-4xl">all_out</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-slate-900 mb-4">03. We Pick &amp; Process</h3>
                <p className="text-on-surface-variant leading-relaxed">Our professional team handles the heavy lifting, cleaning, and ethical distribution.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 md:py-32 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img alt="Furniture detail" className="rounded-3xl w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjsCO1799iChCJUe_-cEpGZdub9LnqWUb1egF445tFd2esuKftt_gog6wdKkIuluBCp4oUU9f8Ktx0XZbO49Kjg95t_nacXEqz8X9u7udiFI7i6Xw49huDoSU2uFMazpDjdA4yqQDXILzbrlnIQwF99aEi0zcE1ilGay_MXTCC9jAI4LY6pACoU2MN-nGTC4BdtHrEjMEaQjgwdBnzpD_GdQ5Hk_JzTQywqI515XZWQVXwJXw7KzqLUB5ntt7FMsnhroa5roYum0AH"/>
                  <img alt="Logistics truck" className="rounded-3xl w-full h-48 object-cover shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgXEjajj-pbxNJeusIoNiDchbXuuWrzBRomiq6sYeleEY0Uaktcn73pksw8W90cndnBhXQhVtuNNxkjDBJ1bgGehVaAtx1PIvXAipoDvcoiOn1QlOQuTKls6hASskSxBsEvuV1J1uh7wDek946nk8Qzi7ZRBr7lk2YoCFyzPDgvIYisCidk6nBhpMVRnNG_9p8a_V7P7x2eIZikDirLeJoK3qulYU5k8fXW5_p9ult4iyBu-7yvP-fWXYXmYUnU1Q_sB3tft6IfrTS"/>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="bg-primary p-8 rounded-3xl text-white shadow-xl">
                    <p className="text-5xl font-headline font-bold mb-1">12k+</p>
                    <p className="text-blue-100 font-medium uppercase tracking-wider text-sm">Items Re-homed</p>
                  </div>
                  <img alt="Recycling center" className="rounded-3xl w-full h-80 object-cover shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAGPOE2DqxJX7mU7nf8rb4yYuNBvZAj7B3jNXl-f_u0YWaGaQF3FlbxE7wrfKAR4hdLU_BYEUDi7HpHi5bpdDejfYGzTaEqOsXSfKxA1YOPxEfuzli5O0EbgBGuvfV3lutX0PDdcvdaPOSclSm-e3PGXbeZfMCDD_Fs-xemDLoKYSw9lhIeDjLI2jwTY78IWId6YHAS10NQiQqUWgHrjp2gS5sJ4ZHSCEaqImZL30de69sT1bbjHVHQsMfjS5JqY3SrsIR3gavbvon"/>
                </div>
              </div>
              <div>
                <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Values</span>
                <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-12">Why Choose Us</h2>
                <div className="space-y-10">
                  <div className="flex gap-6">
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-3xl">bolt</span>
                    </div>
                    <div>
                      <h4 className="font-headline text-xl font-bold text-slate-900 mb-2">Fast Pickup</h4>
                      <p className="text-on-surface-variant leading-relaxed">Book a slot today, and we'll be there tomorrow. We respect your time and your schedule with white-glove precision.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-sell-green">
                      <span className="material-symbols-outlined text-3xl">trending_up</span>
                    </div>
                    <div>
                      <h4 className="font-headline text-xl font-bold text-slate-900 mb-2">Best Resale Value</h4>
                      <p className="text-on-surface-variant leading-relaxed">Our curated marketplace and professional photography ensure you get the maximum return on your furniture investment.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-dispose-orange">
                      <span className="material-symbols-outlined text-3xl">eco</span>
                    </div>
                    <div>
                      <h4 className="font-headline text-xl font-bold text-slate-900 mb-2">Eco-friendly Disposal</h4>
                      <p className="text-on-surface-variant leading-relaxed">98% of our unsellable items are recycled or donated, minimizing landfill impact to near zero through strategic partnerships.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="px-6 pb-24">
          <div className="max-w-7xl mx-auto relative overflow-hidden bg-primary rounded-[3rem] p-12 md:p-24 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400/20 via-transparent to-transparent"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-white mb-8 leading-tight">Ready to clear your space?</h2>
              <p className="text-blue-100 text-xl mb-12 opacity-90 leading-relaxed">Join thousands of homeowners who trust us with their furniture transition. Effortless, ethical, and elegant.</p>
              <Link to={getStartedPath} className="inline-block bg-white text-primary px-12 py-6 rounded-2xl font-bold text-xl hover:shadow-2xl hover:bg-slate-50 transition-all active:scale-95 shadow-xl">
                {user ? 'Go to Dashboard' : 'Get Started Now'}
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-6 py-3 flex justify-between items-center">
        <Link className="flex flex-col items-center gap-1 text-primary" to="/">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="/dashboard">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Orders</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="/schedule">
          <span className="material-symbols-outlined">calendar_today</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Schedule</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-slate-400" to="/login">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
        </Link>
      </nav>

      {/* Footer */}
      <footer className="bg-slate-900 py-20 px-6 text-white hidden md:block">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl font-bold">eco</span>
              <span className="text-2xl font-headline font-bold tracking-tight">LIFECYCLE</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8">Elevating furniture disposal to a premium, curated experience for the modern circular economy.</p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">share</span>
              </a>
              <a className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">mail</span>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-20">
            <div>
              <h5 className="font-headline font-bold mb-6 text-lg">Services</h5>
              <ul className="space-y-4 text-slate-400">
                <li><Link className="hover:text-white transition-colors" to="/upload">Sell Furniture</Link></li>
                <li><Link className="hover:text-white transition-colors" to="/upload">Donate Items</Link></li>
                <li><Link className="hover:text-white transition-colors" to="/upload">Eco-Disposal</Link></li>
                <li><Link className="hover:text-white transition-colors" to="/schedule">White-Glove Pickup</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-headline font-bold mb-6 text-lg">Company</h5>
              <ul className="space-y-4 text-slate-400">
                <li><a className="hover:text-white transition-colors" href="#">About Us</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Privacy Policy</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Terms of Service</a></li>
                <li><a className="hover:text-white transition-colors" href="#">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          © 2026 Lifecycle Furniture Logistics. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
