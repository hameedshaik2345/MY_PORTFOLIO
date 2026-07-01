import React, { useState } from 'react';
import { personalInfo } from '../data';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    // Added actual Web3Forms access key
    formData.append("access_key", "c714437c-f405-4d3e-905a-ce477bfb7217");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully! 🎉");
        event.target.reset();
      } else {
        setResult("Failed to send message. ❌");
      }
    } catch (error) {
      setResult("An error occurred. Please try again. ❌");
    }
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <h2 className="section-title scroll-reveal">Get In Touch</h2>
        
        <div className="contact-grid">
          <div className="contact-info scroll-reveal delay-100">
            <h3>Let's talk about everything!</h3>
            <p>Don't like forms? Send me an email. 👋</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <Mail className="contact-icon gradient-text" />
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon gradient-text" />
                <span>{personalInfo.phone}</span>
              </div>
              <div className="contact-item">
                <MapPin className="contact-icon gradient-text" />
                <span>Andhra Pradesh, India</span>
              </div>
            </div>
          </div>
          
          <form className="contact-form glass scroll-reveal delay-200" onSubmit={onSubmit}>
            <div className="form-group">
              <input type="text" name="name" placeholder="Your Name" className="form-input" required />
            </div>
            <div className="form-group">
              <input type="email" name="email" placeholder="Email Address" className="form-input" required />
            </div>
            <div className="form-group">
              <input type="text" name="subject" placeholder="Subject" className="form-input" required />
            </div>
            <div className="form-group">
              <textarea name="message" placeholder="Message" className="form-input" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-full">Send Message</button>
            {result && <p style={{ marginTop: '1rem', textAlign: 'center', color: result.includes('Success') ? '#10b981' : '#ef4444' }}>{result}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
