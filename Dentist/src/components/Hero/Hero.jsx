import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Hero.css';

const Hero = () => {
  const containerRef = useRef();
  
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial state setup (if not using gsap-reveal in CSS)
    gsap.set('.hero-subtitle', { y: 20, autoAlpha: 0 });
    gsap.set('.hero-title span:first-child', { y: 30, autoAlpha: 0 }); // Assuming we wrap the first text
    gsap.set('.hero-title .accent-text', { y: 30, autoAlpha: 0 });
    gsap.set('.hero-text', { y: 20, autoAlpha: 0 });
    gsap.set('.hero-actions .btn', { y: 20, autoAlpha: 0 });
    gsap.set('.trust-item', { x: -20, autoAlpha: 0 });
    
    // Image clip-path reveal
    gsap.set('.hero-image-wrapper', { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' });
    gsap.set('.hero-image', { scale: 1.2 });
    gsap.set('.experience-badge', { y: 30, autoAlpha: 0 });

    // Start Animation Sequence
    tl.to('.hero-image-wrapper', {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 1.5,
      ease: 'power4.inOut'
    })
    .to('.hero-image', {
      scale: 1,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=1.2')
    .to('.hero-subtitle', { y: 0, autoAlpha: 1, duration: 0.8 }, '-=1.0')
    .to('.hero-title-line', { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.15 }, '-=0.6')
    .to('.hero-text', { y: 0, autoAlpha: 1, duration: 0.6 }, '-=0.4')
    .to('.hero-actions .btn', { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.1 }, '-=0.2')
    .to('.trust-item', { x: 0, autoAlpha: 1, duration: 0.5, stagger: 0.1 }, '-=0.2')
    .to('.experience-badge', { y: 0, autoAlpha: 1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.4');

    // Add Parallax effect to the image on scroll
    gsap.to('.hero-image', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

  }, { scope: containerRef });

  return (
    <section className="hero" id="home" ref={containerRef}>
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-subtitle">Dr. Sarah Jenkins &bull; Premium Dental Care</p>
          <h1 className="hero-title">
            <span className="hero-title-line" style={{ display: 'block' }}>Confident smiles begin with</span>
            <span className="hero-title-line accent-text" style={{ display: 'block', color: 'var(--accent-primary)', fontStyle: 'italic' }}>expert dental care.</span>
          </h1>
          <p className="hero-text">
            Experience advanced, gentle, and family-friendly dentistry in a modern, relaxing environment. Your perfect smile is our priority.
          </p>
          <div className="hero-actions">
            <a href="#appointment" className="btn btn-primary hover-lift">Book Consultation</a>
            <a href="#services" className="btn btn-secondary hover-lift">Explore Services</a>
          </div>
          
          <div className="hero-trust">
            <div className="trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span>5.0 (400+ Reviews)</span>
            </div>
            <div className="trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              <span>Accepting New Patients</span>
            </div>
          </div>
        </div>
        
        <div className="hero-image-wrapper">
          <div className="hero-image-inner" style={{ overflow: 'hidden', height: '100%' }}>
            <img 
              src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Modern dental clinic interior" 
              className="hero-image"
              loading="eager"
            />
            <div className="experience-badge animate-float">
              <span className="badge-number">15+</span>
              <span className="badge-text">Years of<br/>Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
