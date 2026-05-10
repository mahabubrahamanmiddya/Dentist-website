import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Gallery.css';

const galleryData = [
  { id: 1, title: 'Invisalign Alignment', category: 'Orthodontics', image: 'https://images.unsplash.com/photo-1598256989467-eb965a39626f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 2, title: 'Porcelain Veneers', category: 'Cosmetic', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 3, title: 'Professional Whitening', category: 'Cosmetic', image: 'https://images.unsplash.com/photo-1629853965576-00ccda12ebf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
];

const Gallery = () => {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from('.gallery .section-header > *', {
      y: 30,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.gallery .section-header',
        start: 'top 85%'
      }
    });

    gsap.from('.gallery-item', {
      y: 50,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.gallery-grid',
        start: 'top 80%',
      }
    });

    // Elegant image slow zoom on scroll (parallax-like)
    gsap.utils.toArray('.gallery-image').forEach((img) => {
      gsap.to(img, {
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
          trigger: img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

  }, { scope: containerRef });

  return (
    <section className="gallery section-padding" id="transformations" ref={containerRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Smile <span>Transformations</span></h2>
          <p className="section-subtitle">Real results from our patients. See the difference our expert care can make.</p>
        </div>

        <div className="gallery-grid">
          {galleryData.map((item) => (
            <div key={item.id} className="gallery-item hover-lift">
              <div className="gallery-image-wrapper">
                <img src={item.image} alt={item.title} className="gallery-image" loading="lazy" />
                <div className="gallery-overlay">
                  <span className="gallery-category">{item.category}</span>
                  <h4 className="gallery-item-title">{item.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
