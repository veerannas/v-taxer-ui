import React, { useState } from 'react';
import './Contact.css';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
 
function Contact() {
  const [activeIndex, setActiveIndex] = useState(null);
 
  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
 
  const faqItems = [
    {
      question: "What services do we offer?",
      answer: "We provide ITR filing, GST return filing, tax consultation, document verification, and notice resolution."
    },
    {
      question: "Who can use VTaxer?",
      answer: "Anyone from salaried employees and freelancers to businesses can use VTaxer for their tax needs."
    },
    {
      question: "What is our pricing structure?",
      answer:  "We offer affordable fixed-price packages based on the type of return and also provide custom quotes for businesses."
    },
    {
      question: "Do we provide ongoing support?",
      answer:  "Yes, we offer support throughout the year, including help with notices, past returns, and amendments."
    }
  ];
 
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Get in <span>Touch</span></h1>
          <p className="hero-subtitle">We'd love to hear from you. Reach out for inquiries or support.</p>
          <div className="divider"></div>
        </div>
      </section>
 
      {/* Contact Information Section */}
      <section className="contact-info-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Contact Information</h2>
            <div className="divider"></div>
            <p className="section-subtitle">Here's how you can reach us</p>
          </div>
 
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Our Location</h3>
              <p>539 W Commerce St #3233, Dallas, TX 75208, USA</p>
            </div>
 
            <div className="contact-card">
              <div className="contact-icon">
                <FaPhone />
              </div>
              <h3>Phone Number</h3>
              <p>+1 (760) 991-9903</p>
              <p>Mon-Fri: 9am-6pm</p>
            </div>
 
            <div className="contact-card">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <h3>Email Address</h3>
              <p>contact.vcodify@gmail.com</p>
            </div>
 
            <div className="contact-card">
              <div className="contact-icon">
                <FaClock />
              </div>
              <h3>Working Hours</h3>
              <p>Monday - Friday: 9am - 6pm</p>
              <p>Saturday: 10am - 3pm</p>
            </div>
          </div>
        </div>
      </section>
 
     {/* Combined Form & Map Section */}
<section className="contact-cards-section">
  <div className="section-container">
    <div className="combined-card">
      <div className="combined-form-section">
        <h3>Send Us a Message</h3>
        <div className="divider"></div>
        <form className="contact-form">
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Subject" />
          </div>
          <div className="form-group">
            <textarea placeholder="Your Message" rows="5" required></textarea>
          </div>
          <button type="submit" className="submit-button">
            Send Message
          </button>
        </form>
      </div>
      
      <div className="combined-map-section">
        <h3>Visit Our Office</h3>
        <div className="divider"></div>
        <div className="map-container">
          <iframe
            title="Our Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d214586.9038339256!2d-96.8719805052915!3d32.82058600000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e993b77925555%3A0x6e3b3c3d3a3b3c3d!2s539%20W%20Commerce%20St%20%233233%2C%20Dallas%2C%20TX%2075208%2C%20USA!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{border:0}}
            allowFullScreen
            loading="lazy">
          </iframe>
        </div>
        <div className="location-details">
          <p><FaMapMarkerAlt /> 539 W Commerce St #3233, Dallas, TX 75208</p>
          <p><FaPhone /> +1 (760) 991-9903</p>
        </div>
      </div>
    </div>
  </div>
</section>
      {/* FAQ Section */}
      <section className="faq-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <div className="divider"></div>
          </div>
          <div className="faq-container">
            {faqItems.map((item, index) => (
              <div className={`faq-item ${activeIndex === index ? 'active' : ''}`} key={index}>
                <button className="faq-question" onClick={() => toggleFAQ(index)}>
                  {item.question}
                  <span className="faq-toggle">{activeIndex === index ? '−' : '+'}</span>
                </button>
                {activeIndex === index && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
 
export default Contact;