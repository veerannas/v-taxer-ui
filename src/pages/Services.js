import React, { useState } from 'react';
import './Services.css';

function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: ''
  });

  // Service data with all the detailed tax services
  const serviceCategories = [
    {
      title: "Tax Preparation And Filing Services",
      description: "Maximize your financial well-being with our tax filing services. We simplify the process for individuals and business owners with personalized tax planning, expert preparation, and assistance to ensure compliance.",
      services: [
        {
          name: "Individual Taxes",
          items: [
            "Residents (1040)",
            "Nonresidents (1040NR)",
            "Immigrants (F1, J1, O1, H1B, EAD)",
            "Salary Income",
            "Contractor Income and Expenses"
          ],
          image: "/images/Home-s2.jpg"
        },
        {
          name: "Business Taxes",
          items: [
            "Partnership (1065)",
            "Limited Liability Company (LLC)",
            "C-Corporation (1120)",
            "S-Corporation (1120S)",
            "Sole Proprietorship (Sch C)"
          ],
          image: "/images/Home-about.jpg"
        },
        {
          name: "International Taxes",
          items: [
            "Foreign Tax Credits (1116)",
            "Foreign Owned US Entities (1120, 5472)",
            "Foreign Corporations (1120-F, 5471)",
            "Foreign Partnerships (8865)",
            "Foreign Branches (8858)"
          ],
          image: "/images/Home-s3.jpg"
        }
      ]
    },
    {
      title: "ITIN Services",
      description: "Our team can help non-U.S. residents, dependents, and spouses access tax benefits using an ITIN, even without a Social Security Number.",
      services: [
        {
          name: "W7 & ITIN Application",
          items: [
            "W7 ITIN Application Filing",
            "ITIN for Nonresident Spouse and Dependents",
            "ITIN for Nonresident US Business Owners (LLC/C-Corps)",
            "ITIN Renewal Application",
            "1040 and 1040NR Tax Filing"
          ],
          image: "/images/Services1.jpg"
        },
        {
          name: "Certified Acceptance Agent",
          items: [
            "CAA Authorized by Internal Revenue Service (IRS)",
            "Passport verification",
            "Documentation certification",
            "Issue Certificate of Accuracy to IRS",
            "Coordinate with IRS ITIN Operations office"
          ],
          image: "/images/Services2.jpg"
        }
      ]
    },
    {
      title: "Tax Advisory",
      description: "We offer on-demand advisory services tailored to your unique financial situation. Get expert guidance on tax strategy, business growth, investments, or any financial concern from our team, including CPAs.",
      services: [
        {
          name: "Personal Tax Planning",
          items: [
            "Personal Financial Goals Identification",
            "Tax Return Review",
            "Identify Missed Deductions and Credits",
            "Cost Benefit Analysis for Amendments",
            "Employer Stock Option Advice"
          ],
          image: "/images/Home-s1.jpg"
        },
        {
          name: "Business Tax Planning",
          items: [
            "Business Financial Goals Identification",
            "Tax Return Review & Projections",
            "Retirement Account Planning (401k, SEP, SIMPLE IRA)",
            "Payroll Planning for Owners and Family",
            "Entity Restructuring (LLC v/s C-Corp v/s S-Corp)"
          ],
          image: "/images/Services3.jpg"
        },
        {
          name: "General Advisory",
          items: [
            "15 Min Free Introductory Call (No Tax Advice Given Here)",
            "30 Min EA/CPA Tax Consultation",
            "60 Min EA/CPA Tax Consultation",
            "Secretary of State Renewals",
            "All Federal and State Compliances"
          ],
          image: "/images/Services4.jpg"
        }
      ]
    },
    {
      title: "Business Services",
      description: "We offer business services that include bookkeeping, payroll, and virtual CFO services. Our services ensure organized and up-to-date accounts, employee compensation, tax withholding, and reporting.",
      services: [
        {
          name: "Bookkeeping",
          items: [
            "Categorize Transactions in QuickBooks",
            "Prepare Profit and Loss Statement and Balance Sheet",
            "Prepare Financial Statements",
            "Bank Reconciliations",
            "Estimated Quarterly Advance Tax Calculations"
          ],
          image: "/images/Services5.jpg"
        },
        {
          name: "Payroll",
          items: [
            "Payroll Setup",
            "Automate Direct Deposit",
            "Withholding IRS and State Taxes",
            "Filing Payroll Reports",
            "Apply for SUI ID"
          ],
          image: "/images/Services6.jpg"
        },
        {
          name: "Virtual CFO",
          items: [
            "All Bookkeeping Services",
            "All Payroll Services",
            "Tax Advisory and Planning",
            "Expense Planning and Budgeting",
            "Retirement Account Planning And Setup"
          ],
          image: "/images/Services7.jpg"
        }
      ]
    },
    {
      title: "Company Formation",
      description: "Our formation services help bring your business idea to life. We select the right structure, register your entity, and obtain licenses.",
      services: [
        {
          name: "LLC, C-Corp, S-Corp Formation",
          items: [
            "For US Residents and Foreigners (US Nonresidents)",
            "SS4 and Federal Tax EIN Application",
            "Business Structure Analysis - LLC v/s C-Corp v/s S-Corp",
            "Name Availability Search",
            "Secretary of State Filings and Fees Submissions"
          ],
          image: "/images/Services8.jpg"
        },
        {
          name: "Registered Agent and Virtual Business Address",
          items: [
            "Registered Agent Services in almost all states",
            "Discounted Wyoming & Delaware services",
            "Dedicated Business Address with Suite Numbers",
            "No PO Box. Real Physical Addresses",
            "Dedicated Online Account & Dashboard"
          ],
          image: "/images/Services9.jpg"
        },
        {
          name: "CTA BOI and BE 12/13 Filing",
          items: [
            "Compliance under Corporate Transparency Act",
            "Customized Beneficial Ownership Information (BOI) Report",
            "Submission Confirmation from FinCen",
            "Ongoing BOI Report Update Filings",
            "U.S. Bureau of Economic Analysis (BEA) Reporting"
          ],
          image: "/images/Home-s3.jpg"
        },
        {
          name: "US Bank & Payment Solutions",
          items: [
            "For US Residents and Foreigners (US Nonresidents)",
            "Powerful business banking for your firm",
            "Dedicated account manager",
            "White-glove onboarding",
            "KYC & paperwork guidance"
          ],
          image: "/images/Home-s1.jpg"
        }
      ]
    }
  ];

  const openModal = (category, service) => {
    setSelectedService({
      categoryTitle: category.title,
      categoryDescription: category.description,
      ...service
    });
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  const handleContactClick = () => {
    setFormData({
      ...formData,
      service: selectedService.name
    });
    setShowContactForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert(`Thank you for your inquiry about ${formData.service}! We'll contact you soon.`);
    setShowContactForm(false);
    closeModal();
  };

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Our Professional Tax Services</h1>
          <p>VTaxer combines cutting-edge solutions, deep expertise, and values-driven service for individuals and businesses alike</p>
        </div>
      </section>

      <section className="services-section">
        <div className="section-header">
          <h2>Our Service Categories</h2>
          <div className="divider"></div>
        </div>
        
        {serviceCategories.map((category, catIndex) => (
          <div key={catIndex} className="service-category-section">
            <h3 className="category-title">{category.title}</h3>
            <p className="category-description">{category.description}</p>
            
            <div className="services-grid">
              {category.services.map((service, serviceIndex) => (
                <div className="service-card" key={serviceIndex}>
                  <div className="service-image-container">
                    <img src={service.image} alt={service.name} className="service-image" />
                  </div>
                  <div className="service-content">
                    <h4>{service.name}</h4>
                    <ul className="service-items">
                      {service.items.map((item, itemIndex) => (
                        <li key={itemIndex}>
                          <span className="checkmark">🗹</span> {item}
                        </li>
                      ))}
                    </ul>
                    <button 
                      className="service-button"
                      onClick={() => openModal(category, service)}
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Service Details Modal */}
      {isModalOpen && selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              &times;
            </button>
            <div className="modal-header">
              <h2>{selectedService.name}</h2>
              <p className="modal-category">{selectedService.categoryTitle}</p>
              <div className="modal-divider"></div>
            </div>
            <div className="modal-body">
              <div className="modal-image-container">
                <img src={selectedService.image} alt={selectedService.name} className="modal-image" />
              </div>
              <div className="modal-text-content">
                <h3>Service Overview</h3>
                <p>{selectedService.categoryDescription}</p>
                
                <h3>Service Details</h3>
                <ul className="benefits-list">
                  {selectedService.items.map((item, index) => (
                    <li key={index}>
                      <span className="checkmark">🗹</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="modal-contact-button"
                onClick={handleContactClick}
              >
                Contact Us About This Service
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="modal-overlay" onClick={() => setShowContactForm(false)}>
          <div className="contact-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close" 
              onClick={() => setShowContactForm(false)}
            >
              &times;
            </button>
            <div className="contact-modal-header">
              <h3>Contact Us About {formData.service}</h3>
              <div className="modal-divider"></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  required
                />
              </div>
              <input type="hidden" name="service" value={formData.service} />
              <button type="submit" className="submit-button">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Services;