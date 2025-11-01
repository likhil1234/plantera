import React, { useState } from 'react';
import './ContactPage.css';
import axios from 'axios';
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await axios.post(`${process.env.REACT_APP_API_URL}/messages`, formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      setSubmitted(false);
    }, 3000);
  } catch (error) {
    alert('There was an error submitting your message.');
  }
};


  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Have questions? We'd love to hear from you!</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <div className="info-item">
            <h3>📍 Address</h3>
            <p>123 Garden Street</p>
            <p>Plant City, PC 12345</p>
            <p>United States</p>
          </div>

          <div className="info-item">
            <h3>📞 Phone</h3>
            <p>(555) 123-4567</p>
            <p>Mon-Fri: 9 AM - 6 PM EST</p>
          </div>

          <div className="info-item">
            <h3>📧 Email</h3>
            <p>support@plantera.com</p>
            <p>sales@plantera.com</p>
          </div>

          <div className="info-item">
            <h3>⏰ Business Hours</h3>
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday: 10:00 AM - 4:00 PM</p>
            <p>Sunday: Closed</p>
          </div>

          <div className="social-links">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#" className="social-icon">📘 Facebook</a>
              <a href="#" className="social-icon">📷 Instagram</a>
              <a href="#" className="social-icon">🐦 Twitter</a>
            </div>
          </div>
        </div>

        <div className="contact-form-section">
          <h2>Send us a Message</h2>
          
          {submitted && (
            <div className="success-message">
              ✅ Thank you for contacting us! We'll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label>Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="How can we help?"
              />
            </div>

            <div className="form-group">
              <label>Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Tell us more about your inquiry..."
              />
            </div>

            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>🚚 What are your shipping options?</h3>
            <p>We offer Standard (5-7 days) and Express (2-3 days) shipping. Free shipping on orders over $50!</p>
          </div>
          <div className="faq-item">
            <h3>🌱 Do you offer plant care tips?</h3>
            <p>Yes! Each product comes with detailed care instructions. You can also chat with our bot for quick tips.</p>
          </div>
          <div className="faq-item">
            <h3>↩️ What is your return policy?</h3>
            <p>We have a 30-day return policy for plants in their original condition. Contact us to initiate a return.</p>
          </div>
          <div className="faq-item">
            <h3>💳 What payment methods do you accept?</h3>
            <p>We accept all major credit cards, PayPal, and Apple Pay. All transactions are secure.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
