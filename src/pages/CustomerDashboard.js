// src/pages/CustomerDashboard.jsx
import React, { useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { FiUser, FiFileText, FiFile, FiLogOut } from 'react-icons/fi';
import './CustomerDashboard.css';

const CustomerDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check authentication on component mount
  useEffect(() => {
  const userEmail = localStorage.getItem('userEmail');
  console.log("Checking userEmail:", userEmail);  // Debug

  if (!userEmail) {
    navigate('/login/customer');
  }
}, [navigate]);


  const isActive = (path) => {
    return location.pathname === path ||
           location.pathname.startsWith(`${path}/`);
  };

  const handleLogout = () => {
    // Clear all user data
    localStorage.removeItem('userEmail');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
   
    // Redirect to login
    navigate('/login/customer');
  };

  return (
    <div className="customer-dashboard">
      {/* Sidebar */}
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h2>Customer Dashboard</h2>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li>
              <Link
                to="/customer-dashboard/personal-info"
                className={isActive('/customer-dashboard/personal-info') ? 'active' : ''}
              >
                <FiUser className="sidebar-icon" />
                Personal Information
              </Link>
            </li>
            <li>
              <Link
                to="/customer-dashboard/documents"
                className={isActive('/customer-dashboard/documents') ? 'active' : ''}
              >
                <FiFileText className="sidebar-icon" />
                Tax Details
              </Link>
            </li>
            <li>
              <Link
                to="/customer-dashboard/tax-returns"
                className={isActive('/customer-dashboard/tax-returns') ? 'active' : ''}
              >
                <FiFile className="sidebar-icon" />
                Tax Return Drafts
              </Link>
            </li>
          </ul>
        </nav>
       
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <FiLogOut className="sidebar-icon" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
};

export default CustomerDashboard;