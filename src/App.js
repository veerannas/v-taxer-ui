import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import TermsAndConditions from './pages/TermsAndConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

import AdminDashboard from './pages/AdminDashboard';
import AdminDashboardPage from './pages/Dashboard'; // Renamed import
import AdminCustomersPage from './pages/Customers'; // Renamed import

import CustomerDashboard from './pages/CustomerDashboard';
import PersonalInfoPage from './pages/PersonalInfoPage';
import OtherDocuments from './pages/OtherDocuments';
import TaxReturnDrafts from './pages/TaxReturnDrafts';

// Layout wrapper with Header/Footer
function LayoutWrapper() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin-dashboard');
  const isCustomerRoute = location.pathname.startsWith('/customer-dashboard');

  return (
    <>
      {!isAdminRoute && !isCustomerRoute && <Header />}
      <Outlet />
      {!isAdminRoute && !isCustomerRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes with Header and Footer */}
        <Route element={<LayoutWrapper />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/login/:type" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Admin routes without Header/Footer */}
        <Route path="/admin-dashboard" element={<AdminDashboard />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="customers" element={<AdminCustomersPage />} />
        </Route>

        {/* Customer dashboard routes without Header/Footer */}
        <Route path="/customer-dashboard" element={<CustomerDashboard />}>
          <Route index element={<PersonalInfoPage />} />
          <Route path="personal-info" element={<PersonalInfoPage />} />
          <Route path="documents" element={<OtherDocuments />} />
          <Route path="tax-returns" element={<TaxReturnDrafts />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
