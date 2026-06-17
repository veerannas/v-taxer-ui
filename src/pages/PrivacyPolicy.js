import React from 'react';
import { Link } from 'react-router-dom';
import './LegalPages.css';
 
const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <div className="legal-header">
          <h1>Privacy Policy</h1>
        </div>
 
        <div className="legal-content">
          <p className="legal-intro">
            At VTaxer, your privacy is important to us. This Privacy Policy outlines how we collect, use, disclose,
            and safeguard your information when you visit our website www.VTaxer.com (the "Site") or use our services.
            By using the Site, you consent to the practices described in this Privacy Policy.
          </p>
 
          <section className="legal-section">
            <h2>1. Information We Collect</h2>
            <p>
              We may collect two types of information: personal information that you provide to us, and non-personal
              information that we collect automatically when you visit our Site.
            </p>
           
            <h3>A. Personal Information</h3>
            <p>
              Personal information is information that can identify you or be used to contact you. This may include:
            </p>
            <ul>
              <li><strong>Contact Information:</strong> Name, email address, phone number, mailing address.</li>
              <li><strong>Account Information:</strong> Username, password, payment details (if applicable), and other information you provide to create and manage an account.</li>
              <li><strong>Tax Information:</strong> Any personal tax-related information you may share with us for the purpose of using our services (such as tax returns, filings, and related data).</li>
            </ul>
 
            <h3>B. Non-Personal Information</h3>
            <p>
              We may also collect non-personal information that cannot be used to identify you, such as:
            </p>
            <ul>
              <li><strong>Device Information:</strong> Type of device, operating system, browser type, and other technical details about your device or software.</li>
              <li><strong>Usage Data:</strong> Information about how you use the Site, such as pages visited, actions taken on the Site, and time spent on specific pages.</li>
              <li><strong>Cookies and Tracking Technologies:</strong> We use cookies to improve the functionality of our Site and personalize your experience. For more details, please refer to our <Link to="/cookie-policy">Cookie Policy</Link>.</li>
            </ul>
          </section>
 
          <section className="legal-section">
            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect for the following purposes:</p>
            <ul>
              <li><strong>Provide and Improve Our Services:</strong> To process transactions, fulfill service requests, and improve the quality and functionality of our services.</li>
              <li><strong>Customer Support:</strong> To respond to your inquiries, resolve any issues, and offer technical support.</li>
              <li><strong>Personalization:</strong> To personalize your experience and tailor content or advertisements to your interests.</li>
              <li><strong>Legal Compliance:</strong> To comply with applicable legal, regulatory, and tax requirements.</li>
              <li><strong>Marketing:</strong> To send promotional materials or newsletters (if you opt-in).</li>
            </ul>
          </section>
 
          <section className="legal-section">
            <h2>3. Sharing Your Information</h2>
            <p>We may share your information in the following circumstances:</p>
            <ul>
              <li><strong>Service Providers:</strong> We may share your data with trusted third-party service providers who assist us with website hosting, payment processing, email communication, or other necessary services.</li>
              <li><strong>Legal Requirements:</strong> We may disclose your information if required by law or in response to valid requests from governmental authorities (e.g., a court or government agency).</li>
              <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction.</li>
            </ul>
          </section>
 
          <section className="legal-section">
            <h2>4. Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our Site and hold certain information.
              Cookies help us remember your preferences, enable certain functionality, and analyze the performance of our Site.
            </p>
            <p>
              You can control the use of cookies through your browser settings. However, please note that disabling cookies
              may impact the functionality of the Site.
            </p>
            <p>
              For more information on how we use cookies, please refer to our <Link to="/cookie-policy">Cookie Policy</Link>.
            </p>
          </section>
 
          <section className="legal-section">
            <h2>5. Data Retention</h2>
            <p>
              We retain your personal information only for as long as necessary to fulfill the purposes for which it was
              collected, including any legal, accounting, or reporting requirements.
            </p>
          </section>
 
          <section className="legal-section">
            <h2>6. Data Security</h2>
            <p>
              We take reasonable steps to protect your personal information from unauthorized access, alteration, or
              destruction. However, please be aware that no method of data transmission over the internet or electronic
              storage is 100% secure.
            </p>
          </section>
 
          <section className="legal-section">
            <h2>7. Your Data Protection Rights</h2>
            <p>
              Depending on where you reside, you may have the following rights regarding your personal information:
            </p>
            <ul>
              <li><strong>Access:</strong> You may request access to the personal data we hold about you.</li>
              <li><strong>Correction:</strong> You may request that we correct any information we hold that is inaccurate or incomplete.</li>
              <li><strong>Deletion:</strong> You may request that we delete your personal data, subject to certain legal and contractual obligations.</li>
              <li><strong>Opt-Out of Marketing:</strong> If you no longer wish to receive marketing emails from us, you may opt out by following the instructions in the email or by contacting us directly at connect@VTaxer.com.</li>
              <li><strong>Data Portability:</strong> You may request a copy of your personal data in a structured, machine readable format.</li>
            </ul>
            <p>
              If you wish to exercise any of these rights, please contact us at <a href="mailto:connect@VTaxer.com">connect@VTaxer.com</a>.
            </p>
          </section>
 
          <section className="legal-section">
            <h2>8. Third-Party Links</h2>
            <p>
              Our Site may contain links to third-party websites or services that are not operated by us. We are not
              responsible for the content, privacy policies, or practices of these third-party sites. We encourage you to
              review their privacy policies before providing them with any personal information.
            </p>
          </section>
 
          <section className="legal-section">
            <h2>9. International Data Transfers</h2>
            <p>
              If you are located outside of the United States, please note that your personal data may be transferred to
              and processed in the United States. By using the Site, you consent to the transfer and processing of your
              data in accordance with this Privacy Policy.
            </p>
          </section>
 
          <section className="legal-section">
            <h2>10. Children Privacy</h2>
            <p>
              Our services are not intended for children under the age of 13. We do not knowingly collect or solicit
              personal information from children under 13. If we learn that we have collected personal information
              from a child under 13, we will delete that information as soon as possible.
            </p>
          </section>
 
          <section className="legal-section">
            <h2>11. Updates to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices, technology, or
              legal requirements. Any changes will be posted on this page with an updated "Effective Date." We
              encourage you to review this Privacy Policy periodically.
            </p>
          </section>
 
          <section className="legal-section">
            <h2>12. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or how we handle your personal
              information, please contact us at:
            </p>
            <address>
              VTaxer<br />
              Email: <a href="mailto:connect@VTaxer.com">connect@VTaxer.com</a>
            </address>
          </section>
        </div>
      </div>
    </div>
  );
};
 
export default PrivacyPolicy;