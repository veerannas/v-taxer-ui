import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import { FaArrowRight } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Welcome to <span>VTaxer</span></h1>
          <p className="hero-subtitle">Your trusted partner for professional tax and business consulting services</p>
          <a href="#services" className="scroll-button">
            Explore Our Services
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="section-container">
          <div className="section-header">
            <h2>About Us</h2>
            <div className="divider"></div>
          </div>
          <div className="section-content">
            <div className="text-content">
              <h3>Who We Are</h3>
              <p>
                VTaxer is a team of dedicated and experienced professionals committed to delivering quality service to our esteemed clients. Our professional team has successfully assisted our clients in realizing the outsourcing benefit and delivering sustainable competitive advantage.
              </p>
              <Link to="/about" className="know-more-button">
                Know More <FaArrowRight className="arrow-icon" />
              </Link>
            </div>
            <div className="image-content">
              <img
                src="\images\Home-about.jpg"
                alt="About VTaxer"
              />
            </div>
          </div>
        </div>
      </section>

{/* Services Section */}
<section id="services" className="section services-section">
  <div className="section-container">
    <div className="section-header">
      <h2>Our Services</h2>
      <div className="divider"></div>
    </div>
    <div className="services-cards-container">
      <div className="services-card">
        <div className="card-image">
          <img 
            src="/images/Home-s1.jpg" 
            alt="Tax Service" 
          />
        </div>
        <h3>Tax Service</h3>
        <p>Individual Taxes<br />
           Business Taxes<br/>
           International Taxes</p>
        <Link to="/services" className="know-more-button">
          Know More <FaArrowRight className="arrow-icon" />
        </Link>
      </div>
      <div className="services-card">
        <div className="card-image">
          <img 
            src="/images/Home-s2.jpg" 
            alt="Tax Advisory" 
          />
        </div>
        <h3>Tax Advisory</h3>
        <p>Custom Tax Plan<br/>
           IRS Penalty Notices<br/>
           Consultation Call with CPA</p>
        <Link to="/services" className="know-more-button">
          Know More <FaArrowRight className="arrow-icon" />
        </Link>
      </div>
      <div className="services-card">
        <div className="card-image">
          <img 
            src="/images/Home-s3.jpg" 
            alt="Business Services" 
          />
        </div>
        <h3>Business Services</h3>
        <p> Bookkeeping<br/>
            Payroll<br/>
            Virtual CFO</p>
        <Link to="/services" className="know-more-button">
          Know More <FaArrowRight className="arrow-icon" />
        </Link>
      </div>
    </div>
  </div>
</section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Contact Us</h2>
            <div className="divider"></div>
          </div>
          <div className="section-content reversed">
            <div className="text-content">
              <h3>Get In Touch</h3>
              <p>
                Have questions or ready to get started? Our team is here to help. Reach out to us for inquiries,
                support, or to schedule a consultation with one of our experts.
              </p>
              <Link to="/contact" className="know-more-button">
                Know More <FaArrowRight className="arrow-icon" />
              </Link>
            </div>
            <div className="image-content">
              <img
                src="/images/Home-contact.jpg"
                alt="Contact VTaxer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;