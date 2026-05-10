import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    name: 'Emily R.',
    text: "I used to be terrified of the dentist until I met Dr. Jenkins. The staff is so welcoming, and the procedure was completely painless. My smile has never looked better!",
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael T.',
    text: "State-of-the-art clinic with a genuine focus on patient comfort. They explained every step of my implant procedure clearly. Highly recommend for any major dental work.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Sarah M.',
    text: "Brought my kids here and they actually look forward to their dental visits now! Professional, clean, and extremely accommodating schedule.",
    rating: 5,
  }
];

const Testimonials = () => {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.testimonials .section-header > *', {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.testimonials .section-header',
        start: 'top 85%'
      }
    });

    // Horizontal staggered entrance for cards
    gsap.from('.testimonial-card', {
      x: 50,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.testimonials-grid',
        start: 'top 80%'
      }
    });
  }, { scope: containerRef });

  return (
    <section className="testimonials section-padding" id="testimonials" ref={containerRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Patient <span>Stories</span></h2>
          <p className="section-subtitle">Don't just take our word for it. Here's what our patients have to say about their experience.</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonialsData.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card hover-lift">
              <div className="stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ))}
              </div>
              <p className="testimonial-text">&quot;{testimonial.text}&quot;</p>
              <h5 className="testimonial-name">- {testimonial.name}</h5>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
