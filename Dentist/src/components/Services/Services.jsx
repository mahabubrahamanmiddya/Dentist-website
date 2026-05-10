import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Services.css';

const servicesList = [
  {
    id: 1,
    title: 'Extraction',
    description: 'Comprehensive oral hygiene assessment, plaque removal, and professional polishing for a radiant, healthy smile.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  },
  {
    id: 2,
    title: 'Complete Denture, Crown & Bridge',
    description: 'Discreet Invisalign and traditional braces to correct bite issues and align teeth perfectly over time.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
  },
  {
    id: 3,
    title: 'Dental Implant & Minor Oral Surgery',
    description: 'Painless endodontic therapy to save decayed or infected teeth, preventing extractions and relieving pain.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
  },
  {
    id: 4,
    title: 'Orthodontic Treatment',
    description: 'Permanent, natural-looking tooth replacements surgically anchored into the jaw for optimal function and aesthetics.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
  },
  {
    id: 5,
    title: 'Pedodontic Treatment',
    description: 'Professional-grade whitening treatments that safely lift deep stains and brighten your smile several shades.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line></svg>
  },
  {
    id: 6,
    title: 'Root Canal Treatment (RCT)',
    description: 'Customized cosmetic treatment plans combining veneers, crowns, and whitening for a flawless aesthetic result.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
  },
  {
    id: 7,
    title: 'Scaling and Polishing',
    description: 'Gentle, preventative, and therapeutic dental care tailored specifically for children and adolescents.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
  },
  {
    id: 8,
    title: 'Restoration',
    description: 'Immediate, same-day attention for dental emergencies including severe pain, trauma, or broken restorations.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
  }
];

const Services = () => {
  const containerRef = useRef();

  useGSAP(() => {
    // Header Reveal
    gsap.from('.services .section-header > *', {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.services .section-header',
        start: 'top 85%',
      }
    });

    // Cards Reveal
    gsap.from('.service-card', {
      y: 50,
      autoAlpha: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
      }
    });

    // CTA Reveal
    gsap.from('.services-cta', {
      y: 30,
      autoAlpha: 0,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.services-cta',
        start: 'top 90%',
      }
    });

  }, { scope: containerRef });

  return (
    <section className="services section-padding" id="services" ref={containerRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Comprehensive <span>Care</span></h2>
          <p className="section-subtitle">Advanced procedures tailored to your unique needs, ensuring optimal oral health and aesthetics.</p>
        </div>
        
        <div className="services-grid">
          {servicesList.map((service) => (
            <div key={service.id} className="service-card hover-lift">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="services-cta" style={{ marginTop: 'var(--space-12)', textAlign: 'center' }}>
          <a href="#appointment" className="btn btn-primary hover-lift">Schedule a Consultation</a>
        </div>
      </div>
    </section>
  );
};

export default Services;
