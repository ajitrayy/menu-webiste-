/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Smooth slide-scroll animation trigger for standard sections
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -72; // height offset to balance sticky navbar
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Premium custom loading transition */}
      <AnimatePresence mode="wait">
        {loading && (
          <Loader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Layout (Visible once loading completes or loaded state activates) */}
      <div className={`min-h-screen bg-cream-light text-brown-dark transition-opacity duration-700 ease-in-out ${loading ? 'opacity-0' : 'opacity-100'}`}>
        
        {/* Sticky Global Header Navbar */}
        <Navbar onNavClick={handleScrollToSection} />

        {/* Hero Section Container */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Our Story Section */}
        <Story />

        {/* Premium Interactive Menu Module */}
        <Menu />

        {/* Testimonials Review Slider Carousel */}
        <Reviews />

        {/* About Commitments Card Layout */}
        <AboutUs />

        {/* Contact Desk, Social Hooks & Google Maps */}
        <ContactUs />

        {/* Footer */}
        <Footer onScrollToSection={handleScrollToSection} />

      </div>
    </>
  );
}
