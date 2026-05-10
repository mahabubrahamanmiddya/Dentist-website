import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Stats.css';

const statData = [
  { id: 1, label: 'Happy Patients', value: 15400, prefix: '', suffix: '+' },
  { id: 2, label: 'Years Experience', value: 15, prefix: '', suffix: '+' },
  { id: 3, label: 'Awards Won', value: 24, prefix: '', suffix: '' },
  { id: 4, label: 'Google Rating', value: 5, prefix: '', suffix: '.0' }
];

const Counter = ({ end, prefix, suffix, counterClassName }) => {
  const nodeRef = useRef(null);
  
  useGSAP(() => {
    // We create a proxy object to hold the value
    const proxy = { val: 0 };
    
    gsap.to(proxy, {
      val: end,
      duration: 2.5,
      ease: "power3.out",
      scrollTrigger: {
        trigger: nodeRef.current,
        start: "top 85%", // Starts tracking when element is 85% from top of vp
        once: true // Only animates once
      },
      onUpdate: () => {
        if (nodeRef.current) {
          nodeRef.current.innerHTML = `${prefix}${Math.floor(proxy.val).toLocaleString()}${suffix}`;
        }
      }
    });
  }, { scope: nodeRef });
  
  return <span ref={nodeRef} className={counterClassName}>0</span>;
};

const Stats = () => {
  const containerRef = useRef();

  useGSAP(() => {
    // Fade in the cards staggeredly
    gsap.from('.stat-card', {
      y: 40,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        once: true
      }
    });
  }, { scope: containerRef });

  return (
    <section className="stats" ref={containerRef}>
      <div className="container">
        <div className="stats-grid">
          {statData.map((stat) => (
            <div key={stat.id} className="stat-card">
              <div className="stat-number">
                <Counter 
                  end={stat.value} 
                  prefix={stat.prefix} 
                  suffix={stat.suffix} 
                />
              </div>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
