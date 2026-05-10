import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Services from './components/Services/Services';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Gallery from './components/Gallery/Gallery';
import Testimonials from './components/Testimonials/Testimonials';
import Stats from './components/Stats/Stats';
import Appointment from './components/Appointment/Appointment';
import FAQ from './components/FAQ/FAQ';
import Contact from './components/Contact/Contact';
import FloatingCTA from './components/FloatingCTA/FloatingCTA';

// Register standard GSAP plugins
gsap.registerPlugin(ScrollTrigger, useGSAP);

function App() {
  
  // Example global ScrollTrigger setups if needed, 
  // though individual components will handle their own scroll logic.
  useGSAP(() => {
    // Refresh ScrollTrigger after a slight delay to ensure all images/layouts are mapped
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  });

  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Appointment />
        <FAQ />
      </main>
      <Contact />
      <FloatingCTA />
    </div>
  );
}

export default App;
