import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './FAQ.css';

const faqData = [
  {
    question: "Are you accepting new patients?",
    answer: "Yes, we are always welcoming new patients to our practice. You can easily schedule your first consultation by clicking the 'Book Appointment' button or calling our office directly."
  },
  {
    question: "Do you accept my dental insurance?",
    answer: "We accept most major PPO dental insurance plans. Our front office team will gladly verify your benefits prior to your appointment and help you maximize your coverage."
  },
  {
    question: "What should I expect during my first visit?",
    answer: "Your initial visit includes a comprehensive oral exam, digital X-rays (if necessary), oral cancer screening, and a consultation with Dr. Jenkins to discuss your goals and any required treatments."
  },
  {
    question: "Do you offer emergency dental services?",
    answer: "Yes, we prioritize dental emergencies like severe toothaches, knocked-out teeth, or broken crowns. We hold specific timeslots daily for urgent same-day care."
  },
  {
    question: "What options do you offer for anxious patients?",
    answer: "Your comfort is our top priority. We offer various sedation options, including nitrous oxide (laughing gas) and oral conscious sedation. Our treatment rooms are also equipped with noise-cancelling headphones and relaxing music."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.faq .section-header > *', {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.faq .section-header',
        start: 'top 85%'
      }
    });

    gsap.from('.faq-item', {
      y: 20,
      autoAlpha: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.faq-container',
        start: 'top 85%'
      }
    });
  }, { scope: containerRef });

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq section-padding" id="faq" ref={containerRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Common <span>Questions</span></h2>
          <p className="section-subtitle">Everything you need to know about our practice, treatments, and policies.</p>
        </div>

        <div className="faq-container">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
            >
              <button 
                className="faq-question" 
                onClick={() => toggleAccordion(index)}
                aria-expanded={openIndex === index}
              >
                {item.question}
                <svg className="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </button>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
