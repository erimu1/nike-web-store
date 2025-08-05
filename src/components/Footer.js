import React, { useState } from 'react';

const Footer = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
    setIsContactModalOpen(false);
  };

  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-links">
            <button 
              onClick={() => setIsContactModalOpen(true)}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'inherit', 
                font: 'inherit', 
                cursor: 'pointer',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Contact
            </button>
          </div>
          <p>This website is made by Erim Uludag as a practice page</p>
        </div>
      </footer>

      {isContactModalOpen && (
        <div className="contact-modal" onClick={() => setIsContactModalOpen(false)}>
          <div className="contact-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="contact-modal-close"
              onClick={() => setIsContactModalOpen(false)}
            >
              ×
            </button>
            
            <h2>Contact Us</h2>
            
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
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="How can we help you?"
                />
              </div>
              
              <button type="submit" className="contact-submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
