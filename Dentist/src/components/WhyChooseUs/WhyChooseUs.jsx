import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './WhyChooseUs.css';

const reasons = [
  {
    title: 'Strict Hygiene Standards',
    desc: 'Exceeding OSHA and CDC guidelines with medical-grade sterilization for every instrument and surface.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
  },
  {
    title: 'Modern Equipment',
    desc: '3D imaging, digital X-rays, and laser dentistry mean more precise, faster, and comfortable treatments.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
  },
  {
    title: 'Painless Treatment',
    desc: 'We utilize advanced anesthetics and sedation options tailored for anxious patients to ensure zero discomfort.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
  },
  {
    title: 'Same-Day Consultations',
    desc: 'Dental emergencies and urgent aesthetic needs are accommodated promptly. We value your time.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
  }
];

const WhyChooseUs = () => {
  const containerRef = useRef();

  useGSAP(() => {
    // Title and text
    gsap.from('.why-content > h2, .why-content > p', {
      x: -30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.why-content',
        start: 'top 80%',
      }
    });

    // Icons cascade
    gsap.from('.reason-item', {
      y: 20,
      autoAlpha: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.reasons-grid',
        start: 'top 85%',
      }
    });

    // Image mask reveal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.why-image-column',
        start: 'top 80%'
      }
    });

    gsap.set('.why-image-column .about-image-wrapper', { clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)' });
    gsap.set('.why-image-column .about-image', { scale: 1.2 });

    tl.to('.why-image-column .about-image-wrapper', {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 1.2,
      ease: 'power3.inOut'
    })
    .to('.why-image-column .about-image', {
      scale: 1,
      duration: 1.5,
      ease: 'power2.out'
    }, '-=1.2');

  }, { scope: containerRef });

  return (
    <section className="why-choose-us section-padding" ref={containerRef}>
      <div className="container why-container">
        <div className="why-content">
          <h2 className="section-title">A higher standard <span>of care.</span></h2>
          <p className="about-text">
            We don't just treat teeth; we treat people. Our practice is built on a foundation of trust, transparent communication, and an uncompromising dedication to clinical excellence.
          </p>
          
          <div className="reasons-grid">
            {reasons.map((reason, index) => (
              <div key={index} className="reason-item">
                <div className="reason-icon">
                  {reason.icon}
                </div>
                <div>
                  <h4 className="reason-title">{reason.title}</h4>
                  <p className="reason-desc">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="why-image-column">
          <div className="about-image-wrapper">
             <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Modern dental equipment" 
              className="about-image"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
