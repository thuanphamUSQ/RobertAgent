import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './store';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Tools } from './pages/Tools';
import { Services } from './pages/Services';
import { Booking } from './pages/Booking';
import { AdminDashboard } from './pages/AdminDashboard';

// Wrapper to conditionally render Layout (Admin shouldn't have the public nav)
const AppContent = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/about" element={<div className="p-20 text-center text-white">About Page Placeholder (Editable in Admin)</div>} />
        <Route path="/blog" element={<div className="p-20 text-center text-white">Blog Page Placeholder (Editable in Admin)</div>} />
        <Route path="/contact" element={<div className="p-20 text-center text-white">Contact Page Placeholder</div>} />
        <Route path="*" element={<div className="p-20 text-center text-white">404 - Page Not Found</div>} />
      </Routes>
    </Layout>
  );
};

const App = () => {
  return (
    <StoreProvider>
      <Router>
        <AppContent />
      </Router>
    </StoreProvider>
  );
};

export default App;
