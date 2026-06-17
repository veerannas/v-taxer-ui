import React, { useState } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { FiHome, FiUsers, FiLogOut } from 'react-icons/fi';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Mock admin data
  const [adminInfo] = useState(() => {
  const stored = localStorage.getItem('adminInfo');
  const parsed = stored ? JSON.parse(stored) : null;
  return parsed ? {
    name: parsed.name || 'Admin',
    role: parsed.role || 'Administrator',
    profileImageUrl: 'https://randomuser.me/api/portraits/lego/1.jpg'
  } : {
    name: 'Admin',
    role: 'Administrator',
    profileImageUrl: 'https://randomuser.me/api/portraits/lego/1.jpg'
  };
});

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login/admin');
  };

  const navigateTo = (path) => {
    setActiveTab(path);
    navigate(`/admin-dashboard/${path}`);
  };

  return (
    <div className="admin-dashboard">
      <header className="top-header">
        <div className="logo-container">
          <img src="/VTaxerName.svg" alt="VTaxer Logo" className="logo-svg" />
        </div>
        <div className="admin-profile">
          <div className="profile-info">
            <span className="profile-name">{adminInfo.name}</span>
            <span className="profile-role">{adminInfo.role}</span>
          </div>
          <img
            src={adminInfo.profileImageUrl}
            alt="Admin Profile"
            className="profile-image"
          />
        </div>
      </header>

      <div className="admin-main-container">
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Admin Panel</h2>
          </div>
          <nav className="sidebar-nav">
            <button
              className={`sidebar-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => navigateTo('dashboard')}
            >
              <FiHome /> Dashboard
            </button>
            <button
              className={`sidebar-btn ${activeTab === 'customers' ? 'active' : ''}`}
              onClick={() => navigateTo('customers')}
            >
              <FiUsers /> Customers
            </button>
          </nav>
          <button className="logout-btn" onClick={handleLogout}>
            <FiLogOut /> Logout
          </button>
        </aside>

        <main className="admin-content">
          <div className="admin-main">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;