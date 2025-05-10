import React from 'react';
import './About.css';

function About() {
  // Using placeholder images from Unsplash
  const qualityImg = '/images/About1.jpg';
  const teamworkImg = '/images/About2.jpg';
  const leadershipImg = '/images/About3.jpg';
  const ownershipImg = '/images/About4.jpg';

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Welcome to <span>VTaxer</span></h1>
          <p className="hero-subtitle">VTaxer is your trusted partner for expert tax preparation, planning, and business consulting services</p>
          <div className="scroll-indicator">
            <span></span>
          </div>
        </div>
      </section>

      {/* Section 1: Core Values */}
      <section className="about-section values-section">
        <div className="section-header">
          <h2>Our Core Values</h2>
          <div className="divider"></div>
        </div>
        <div className="values-grid">
          <div className="value-card floating-card">
            <div className="card-icon">💡</div>
            <h3>Our Vision</h3>
            <p>Our vision is to be a leading Professional Tax and Business Consulting firm, delivering exceptional value through ethical practices, quality service, innovation, and a strong commitment to our clients, employees, partners, and communities.</p>
          </div>
          <div className="value-card floating-card">
            <div className="card-icon">🤝</div>
            <h3>Our Mission</h3>
            <p>We wish to make consistent initiatives in enhancing our capabilities and to seek ways to equip ourselves to achieve leadership status and relentlessly serve the ever increasing needs of diversified customers by upgrading our technological infrastructure and quality of our people.</p>
          </div>
        </div>
      </section>

      {/* Section 2: Our Values */}
      <section className="about-section our-values-section">
        <div className="section-header">
          <h2>We Live By Our Values</h2>
          <p className="section-subtitle">At VTaxer, our core values drive every decision—from building an exceptional team to delivering innovative tax solutions that put clients first.</p>
          <div className="divider"></div>
        </div>
        <div className="our-values-cards">
          <div className="our-values-card floating-card">
            <div className="card-image-container">
              <img src={qualityImg} alt="Quality" className="card-image" />
            </div>
            <h3>Quality</h3>
            <p>Always strive to deliver what we promise to customers with excellence and precision.</p>
          </div>
          <div className="our-values-card floating-card">
            <div className="card-image-container">
              <img src={teamworkImg} alt="Team Effort" className="card-image" />
            </div>
            <h3>Team Effort</h3>
            <p>We strongly believe that the best solutions come when working together with colleagues and customers.</p>
          </div>
          <div className="our-values-card floating-card">
            <div className="card-image-container">
              <img src={leadershipImg} alt="Leadership" className="card-image" />
            </div>
            <h3>Leadership</h3>
            <p>A visionary, courageous and inspirational leadership is core to our business success.</p>
          </div>
          <div className="our-values-card floating-card">
            <div className="card-image-container">
              <img src={ownershipImg} alt="Ownership" className="card-image" />
            </div>
            <h3>Ownership</h3>
            <p>We take responsibility for our actions and deliverables, building trust with our customers.</p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="mission-overlay"></div>
        <div className="mission-content">
          <h2>Our Mission</h2>
          <div className="mission-statement">
            <p>
            VTaxer is committed to achieving leadership in tax and financial services by continuously enhancing our expertise, technology, and team to serve our diverse clients with excellence.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;