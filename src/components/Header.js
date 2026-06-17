// src/components/Header.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiShield } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === '/') {
        const sections = document.querySelectorAll('section');
        sections.forEach((section) => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.clientHeight;
          if (window.scrollY >= sectionTop - 100 && window.scrollY < sectionTop + sectionHeight - 100) {
            setActiveLink(section.id);
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showLoginDropdown && !e.target.closest('.login-dropdown-container')) {
        setShowLoginDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showLoginDropdown]);

  const handleNavigation = (sectionId) => {
    if (sectionId === 'careers') {
      navigate('/careers');
      setMobileOpen(false);
      return;
    }

    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      setActiveLink(sectionId);
      setMobileOpen(false);
    }
  };

  const handleLoginClick = () => {
    setShowLoginDropdown(!showLoginDropdown);
  };

  const handleLoginTypeSelect = (type) => {
    setShowLoginDropdown(false);
    navigate(`/login/${type}`);
  };

  const handleSignupClick = () => {
    navigate('/register');
    setMobileOpen(false);
  };

  const navItems = [
    { id: 'home', name: 'Home' },
    { id: 'about', name: 'About' },
    { id: 'services', name: 'Services' },
    { id: 'careers', name: 'Careers' },
    { id: 'contact', name: 'Contact' }
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/" onClick={() => {
            setActiveLink('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}>
            <img
              src="/VTaxerName.svg"
              alt="VTaxer Logo"
              className="logo-svg"
            />
          </Link>
        </div>
       
        <nav className={`nav-links ${mobileOpen ? 'mobile-open' : ''}`}>
          {navItems.map((item) => (
            <div key={item.id} className="nav-item-wrapper">
              <div className="nav-link-container">
                <button
                  className={`nav-link ${activeLink === item.id ? 'active' : ''}`}
                  onClick={() => handleNavigation(item.id)}
                >
                  {item.name}
                  <span className="link-underline"></span>
                </button>
              </div>
            </div>
          ))}
          
          <div className="auth-buttons">
            <div className="login-dropdown-container">
              <button 
                className="login-btn"
                onClick={handleLoginClick}
                aria-expanded={showLoginDropdown}
              >
                Login
              </button>
              {showLoginDropdown && (
                <div className="login-dropdown">
                  <button 
                    onClick={() => handleLoginTypeSelect('customer')}
                    className="dropdown-option"
                  >
                    <FiUser className="dropdown-icon" /> Customer Login
                  </button>
                  <button 
                    onClick={() => handleLoginTypeSelect('admin')}
                    className="dropdown-option"
                  >
                    <FiShield className="dropdown-icon" /> Admin Login
                  </button>
                </div>
              )}
            </div>
            <button 
              className="signup-btn"
              onClick={handleSignupClick}
            >
              Sign Up
            </button>
          </div>
        </nav>
       
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Mobile menu"
        >
          {mobileOpen ? (
            <FiX size={28} className="menu-icon" />
          ) : (
            <FiMenu size={28} className="menu-icon" />
          )}
          <span className="menu-circle"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;