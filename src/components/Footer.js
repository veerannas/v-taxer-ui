import React from 'react';
import { NavLink } from 'react-router-dom';
import './Footer.css';
import { 
  FaInstagram, 
  FaLinkedin, 
  FaFacebook, 
  FaTwitter, 
  FaGithub 
} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Links */}
        <div className="footer-column">
          <h3 className="footer-title">Company</h3>
          <ul className="footer-links">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About Us</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/contact">Contact Us</NavLink></li>
            <li><NavLink to="/careers">Careers</NavLink></li>
          </ul>
        </div>

        {/* Help Links */}
        <div className="footer-column">
          <h3 className="footer-title">Help</h3>
          <ul className="footer-links">
            <li><NavLink to="/terms-and-conditions">Terms & Conditions</NavLink></li>
            <li><NavLink to="/privacy-policy">Privacy Policy</NavLink></li>
            <li><NavLink to="/contact#faq">FAQ</NavLink></li>
            <li><NavLink to="/contact#support">Support</NavLink></li>
          </ul>
        </div>

        {/* Address */}
        <div className="footer-column">
          <h3 className="footer-title">Contact Us</h3>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>539 W Commerce St #3233, Dallas, TX 75208, USA</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <span>contact.vcodify@gmail.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>+1 (760) 991-9903</span>
            </div>
          </div>
        </div>

        {/* Social Media Column */}
        <div className="footer-column">
          <h3 className="footer-title">Follow Us</h3>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram className="social-icon" size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin className="social-icon" size={20} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebook className="social-icon" size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter className="social-icon" size={20} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub className="social-icon" size={20} />
            </a>
          </div>
          <div className="newsletter">
            <h4>Subscribe to our newsletter</h4>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} VServices. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;