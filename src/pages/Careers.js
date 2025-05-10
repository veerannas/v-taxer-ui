import React from 'react';
import './Careers.css';
 
const Careers = () => {
  return (
    <div className="careers-page">
      {/* Hero Section */}
      <section className="careers-hero">
        <div className="hero-content">
          <h1>Careers at <span>VTaxer</span></h1>
          <p className="hero-subtitle">Join our team of passionate innovators shaping the future of technology</p>
          <div className="scroll-indicator">
            <span></span>
          </div>
        </div>
      </section>
     
      {/* Culture Section */}
      <section className="culture-section">
        <div className="culture-content">
          <h2>Our Culture</h2>
          <div className="culture-statement">
            <p>
              At VTaxer, we foster a culture of collaboration, innovation, and continuous learning.
              We believe in empowering our team members to take ownership of their work while providing
              the support needed to excel. Our flat hierarchy encourages open communication and
              creative problem-solving.
            </p>
          </div>
        </div>
      </section>
 
      {/* Why Join Us Section */}
      <section className="why-join-section">
        <div className="section-header">
          <h2>Why Join Our Team</h2>
          <div className="divider"></div>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">💡</div>
            <h3>Innovative Culture</h3>
            <p>Work on cutting-edge projects with the latest technologies in a creative environment.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🌱</div>
            <h3>Growth Opportunities</h3>
            <p>Continuous learning with training programs, conferences, and mentorship.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚖️</div>
            <h3>Work-Life Balance</h3>
            <p>Flexible hours, remote options, and generous time-off policies.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🏆</div>
            <h3>Competitive Benefits</h3>
            <p>Health insurance, retirement plans, and performance bonuses.</p>
          </div>
        </div>
      </section>
 
      {/* Open Positions Section */}
      <section className="positions-section">
        <div className="section-header">
          <h2>Current Openings</h2>
          <div className="divider"></div>
          <p className="section-subtitle">We're looking for talented individuals to join our growing team</p>
        </div>
       
        <div className="positions-grid">
          <div className="position-card">
            <div className="position-header">
              <div className="position-icon">🔧</div>
              <div>
                <h3>Full Stack Developer</h3>
                <div className="position-meta">
                  <span className="location">📍 Remote / Office</span>
                  <span className="type">🕒 Full-time</span>
                </div>
              </div>
            </div>
            <p className="position-description">
              Work across both frontend and backend technologies to build scalable web applications.
              Experience with JavaScript frameworks, APIs, and databases is a must.
            </p>
            <div className="position-skills">
              <span>React</span>
              <span>Node.js</span>
              <span>TypeScript</span>
              <span>MongoDB</span>
            </div>
            <button className="apply-button">Apply Now</button>
          </div>
 
          <div className="position-card">
            <div className="position-header">
              <div className="position-icon">🎨</div>
              <div>
                <h3>Front End Developer</h3>
                <div className="position-meta">
                  <span className="location">📍 Remote</span>
                  <span className="type">🕒 Full-time</span>
                </div>
              </div>
            </div>
            <p className="position-description">
              Create intuitive and responsive user interfaces. We seek creative developers
              skilled in React, HTML, CSS, and modern UI/UX practices.
            </p>
            <div className="position-skills">
              <span>React</span>
              <span>CSS3</span>
              <span>Figma</span>
              <span>Jest</span>
            </div>
            <button className="apply-button">Apply Now</button>
          </div>
 
          <div className="position-card">
            <div className="position-header">
              <div className="position-icon">⚙️</div>
              <div>
                <h3>DevOps Engineer</h3>
                <div className="position-meta">
                  <span className="location">📍 Office (NY/SF)</span>
                  <span className="type">🕒 Full-time</span>
                </div>
              </div>
            </div>
            <p className="position-description">
              Automate, monitor, and streamline software deployments. Proficiency in CI/CD, cloud
              platforms, and infrastructure as code is expected.
            </p>
            <div className="position-skills">
              <span>AWS</span>
              <span>Docker</span>
              <span>Kubernetes</span>
              <span>Terraform</span>
            </div>
            <button className="apply-button">Apply Now</button>
          </div>
        </div>
      </section>
    </div>
  );
};
 
export default Careers;