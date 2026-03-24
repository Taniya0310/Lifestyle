import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';

// Import Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import UploadFurniture from './pages/UploadFurniture';
import SelectService from './pages/SelectService';
import SchedulePickup from './pages/SchedulePickup';
import Confirmation from './pages/Confirmation';
import AdminDashboard from './pages/AdminDashboard';
import AdminPickups from './pages/AdminPickups';
import AdminInventory from './pages/AdminInventory';
import AdminDonations from './pages/AdminDonations';
import AdminResale from './pages/AdminResale';
import AdminAnalytics from './pages/AdminAnalytics';
import Sustainability from './pages/Sustainability';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
      <Router>
        <ScrollToTop />
        <Toaster position="top-center" toastOptions={{ duration: 2000 }} />
        <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadFurniture />} />
        <Route path="/select-service" element={<SelectService />} />
        <Route path="/schedule" element={<SchedulePickup />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/pickups" element={<AdminPickups />} />
        <Route path="/admin/inventory" element={<AdminInventory />} />
        <Route path="/admin/donations" element={<AdminDonations />} />
        <Route path="/admin/resale" element={<AdminResale />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
      </Routes>
      </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
