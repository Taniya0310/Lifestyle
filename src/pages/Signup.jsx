import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');

  const handleSignup = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    
    // Direct login on successful signup mockup
    login({ name, email }, role);
    toast.success('Account created successfully!');
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 -ml-32 -mt-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 -mr-32 -mb-32 w-[30rem] h-[30rem] bg-tertiary-fixed-dim/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-green-400 text-white shadow-lg shadow-primary/30">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
            </div>
            <span className="text-2xl font-headline font-bold tracking-tight text-slate-900">LIFECYCLE</span>
          </div>
          <h1 className="text-3xl font-headline font-extrabold tracking-tight mb-2">Create an account</h1>
          <p className="text-on-surface-variant font-medium">Join us to manage your furniture lifecycle.</p>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-xl shadow-primary/5">
          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-4">
              <label className="block text-sm font-bold tracking-wide uppercase text-on-surface-variant">Role</label>
              <div className="relative">
                <select 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 text-on-surface outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline/60">expand_more</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold tracking-wide uppercase text-on-surface-variant">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe" 
                required
                className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 text-on-surface outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold tracking-wide uppercase text-on-surface-variant">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@example.com" 
                required
                className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 text-on-surface outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-bold tracking-wide uppercase text-on-surface-variant">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                required
                className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary/50 text-on-surface outline-none transition-all"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 mt-2 bg-primary-container text-on-primary font-bold text-lg rounded-2xl hover:shadow-lg hover:-translate-y-1 transition-all active:scale-[0.98] flex justify-center items-center gap-2"
            >
              Sign Up <span className="material-symbols-outlined text-sm">person_add</span>
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-outline-variant/20 text-center space-y-4">
            <p className="text-sm text-on-surface-variant">
              Already have an account? <Link to="/login" className="font-bold text-primary hover:underline">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
