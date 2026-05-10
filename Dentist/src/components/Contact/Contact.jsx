import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Contact.css';

const Contact = () => {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.contact-grid > div', {
      y: 40,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.contact-grid',
        start: 'top 85%'
      }
    });

    gsap.from('.footer-bottom', {
      y: 20,
      autoAlpha: 0,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.footer-bottom',
        start: 'top 95%'
      }
    });
  }, { scope: containerRef });

  return (
    <footer className="contact section-padding" id="contact" ref={containerRef}>
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="footer-title">Premium<span>Dental</span></h3>
            <p className="footer-desc">
              Providing exceptional, comprehensive dental care in a modern and relaxing environment. Your confident smile begins here.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <div className="item-text">
                  <span>Call Us</span>
                  <strong>+1 (555) 123-4567</strong>
                </div>
              </div>
              <div className="contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <div className="item-text">
                  <span>Email Us</span>
                  <strong>hello@premiumdental.com</strong>
                </div>
              </div>
              <div className="contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <div className="item-text">
                  <span>Visit Us</span>
                  <strong>123 Smile Avenue, Cityville, ST 12345</strong>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-hours">
            <h4 className="footer-subtitle">Clinic Hours</h4>
            <ul className="hours-list">
              <li><span>Monday</span> <span>8:00 AM - 6:00 PM</span></li>
              <li><span>Tuesday</span> <span>8:00 AM - 6:00 PM</span></li>
              <li><span>Wednesday</span> <span>8:00 AM - 6:00 PM</span></li>
              <li><span>Thursday</span> <span>8:00 AM - 7:00 PM</span></li>
              <li><span>Friday</span> <span>8:00 AM - 4:00 PM</span></li>
              <li><span>Saturday</span> <span>By Appointment Only</span></li>
              <li><span>Sunday</span> <span className="closed">Closed</span></li>
            </ul>
            <div className="emergency-callout">
              <p>Experiencing a dental emergency?</p>
              <a href="tel:+15551234567" className="btn btn-secondary">Call Emergency Line</a>
            </div>
          </div>
          
          <div className="contact-map">
            <h4 className="footer-subtitle">Find Us</h4>
            <div className="map-wrapper">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100938.83226955743!2d-122.50764024220791!3d37.757814996593444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1689269416597!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location"
              ></iframe>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Premium Dental Clinic. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
