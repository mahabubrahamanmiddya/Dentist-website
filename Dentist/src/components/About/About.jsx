import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './About.css';

const About = () => {
  const containerRef = useRef();

  useGSAP(() => {
    // Reveal text block
    gsap.from('.about-content-element', {
      y: 40,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-content',
        start: 'top 80%',
        once: true
      }
    });

    // Reveal Image with custom mask/clip and slow scale
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.about-image-column',
        start: 'top 80%',
        once: true
      }
    });

    gsap.set('.about-image-wrapper', { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' });
    gsap.set('.about-image', { scale: 1.3 });

    tl.to('.about-image-wrapper', {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 1.2,
      ease: 'power3.inOut'
    })
    .to('.about-image', {
      scale: 1,
      duration: 1.8,
      ease: 'power2.out'
    }, '-=1.2');

  }, { scope: containerRef });

  return (
    <section className="about section-padding" id="about" ref={containerRef}>
      <div className="container about-container">
        <div className="about-image-column">
          <div className="about-image-wrapper">
            <img 
              src="https://lh3.googleusercontent.com/p/AF1QipMhBPkUVG-Ssj5D4oi7f6oeiYORLYUTLDozNkYx" 
              alt="Dr. Sarah Jenkins examining patient" 
              className="about-image"
              loading="lazy"
            />
          </div>
        </div>
        
        <div className="about-content">
          <h2 className="section-title about-content-element">Expertise built on <span>compassion.</span></h2>
          <p className="about-text about-content-element">
            For over 15 years, Dr. Sarah Jenkins has been transforming smiles and restoring confidence. Our clinic was founded on a simple principle: dental care should be painless, transparent, and built entirely around the patient's comfort.
          </p>
          <p className="about-text about-content-element">
            Using state-of-the-art technology and a gentle approach, we ensure that every visit is a positive experience, whether it's a routine cleaning or a complex restorative procedure.
          </p>
          
          <ul className="credentials-list about-content-element">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              DDS from University of California, San Francisco
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              Fellow of the American Academy of Implant Dentistry
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              Certified in Invisalign & Advanced Aesthetics
            </li>
          </ul>
          
          <div className="about-signature about-content-element">
            <span className="signature-font">Sarah Jenkins</span>
            <span className="title-text">Lead Dentist & Founder</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
