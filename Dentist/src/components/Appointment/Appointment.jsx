import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Appointment.css';

const Appointment = () => {
  const [formStatus, setFormStatus] = useState('idle');
  const containerRef = useRef();

  useGSAP(() => {
    // Reveal text content
    gsap.from('.appointment-content > *', {
      x: -30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.appointment-content',
        start: 'top 80%'
      }
    });

    // Reveal form block
    gsap.from('.appointment-form-wrapper', {
      y: 50,
      autoAlpha: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.appointment-form-wrapper',
        start: 'top 85%'
      }
    });
  }, { scope: containerRef });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = {
      firstName: e.target.firstName.value,
      lastName: e.target.lastName.value,
      phone: e.target.phone.value,
      email: e.target.email.value,
      service: e.target.service.value,
      message: e.target.message.value,
    };

    try {
      const response = await fetch('http://localhost:5050/api/appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus('success');
        e.target.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        console.error('Failed to submit form');
        setFormStatus('idle');
        alert('Failed to send request. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormStatus('idle');
      alert('An error occurred while sending. Please try again later.');
    }
  };

  return (
    <section className="appointment section-padding" id="appointment" ref={containerRef}>
      <div className="container appointment-container">
        <div className="appointment-content">
          <h2 className="section-title">Ready for your <span>best smile?</span></h2>
          <p className="appointment-text">
            Schedule your comprehensive consultation today. We'll discuss your goals, evaluate your oral health, and create a personalized treatment plan just for you.
          </p>
          
          <div className="contact-quick">
            <div className="quick-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="quick-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span>hello@premiumdental.com</span>
            </div>
          </div>
        </div>

        <div className="appointment-form-wrapper">
          <form className="appointment-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" required placeholder="John" />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" required placeholder="Doe" />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" required placeholder="(555) 000-0000" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" required placeholder="john@example.com" />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="service">Service Needed</label>
              <div className="select-wrapper">
                <select id="service" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option value="cleaning">General Cleaning & Exam</option>
                  <option value="whitening">Teeth Whitening</option>
                  <option value="implants">Dental Implants Consultation</option>
                  <option value="invisalign">Invisalign Consultation</option>
                  <option value="pain">Tooth Pain / Emergency</option>
                  <option value="other">Other</option>
                </select>
                <svg className="select-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Additional Notes (Optional)</label>
              <textarea id="message" rows="3" placeholder="Tell us how we can help you..."></textarea>
            </div>
            
            <button 
              type="submit" 
              className={`btn btn-primary submit-btn ${formStatus === 'submitting' ? 'loading' : ''}`}
              disabled={formStatus === 'submitting' || formStatus === 'success'}
            >
              {formStatus === 'idle' && 'Request Appointment'}
              {formStatus === 'submitting' && 'Sending...'}
              {formStatus === 'success' && 'Request Sent!'}
            </button>
            
            {formStatus === 'success' && (
              <p className="success-message">Thank you! We'll contact you shortly to confirm your requested time.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
