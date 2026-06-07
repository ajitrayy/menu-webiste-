/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, Heart } from 'lucide-react';
import logo from "./logog.jpeg";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
}

export default function Navbar({ onNavClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Our Story', id: 'story' },
    { name: 'Menu', id: 'menu' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'About Us', id: 'about-us' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavClick(id);
  };

  return (
    <nav
      id="main-app-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b-2 ${
        scrolled
          ? 'bg-navy shadow-xl py-3 border-gold'
          : 'bg-transparent py-5 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo & Name */}
          <div 
            className="flex items-center cursor-pointer gap-2"
            onClick={() => handleLinkClick('hero')}
          >
            {/* Elegant visual icon badge */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-colors duration-300 ${
              scrolled ? 'bg-gold text-navy border border-cream' : 'bg-maroon text-white border border-gold'
            }`}>
              <img
  src={logo}
  alt="Kothey Cart Logo"
  className="w-10 h-10 rounded-full object-cover"
/>
            </div>
            <div>
              <span className={`block font-cinzel font-bold text-xl sm:text-2xl tracking-widest transition-colors duration-300 ${
                scrolled ? 'text-cream' : 'text-maroon'
              }`}>
                KOTHEY CART
              </span>
              <span className={`block text-[8px] sm:text-[10px] tracking-wider font-sans font-medium uppercase -mt-1 transition-colors duration-300 ${
                scrolled ? 'text-gold-light' : 'text-gold'
              }`}>
                Authentic Momos, Himalayan Heart
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`font-cinzel text-xs uppercase font-bold tracking-widest transition-colors duration-300 cursor-pointer relative py-1 group ${
                  scrolled ? 'text-cream hover:text-gold-light' : 'text-brown-dark hover:text-maroon'
                }`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Quick Contact & Action Buttons */}
          <div className="hidden sm:flex items-center space-x-4">
            <button
              onClick={() => handleLinkClick('contact')}
              className={`flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded border transition-all cursor-pointer shadow-sm ${
                scrolled 
                  ? 'text-cream bg-maroon hover:bg-maroon-light border-gold/50' 
                  : 'text-white bg-maroon hover:bg-maroon-dark border-gold/40 hover:shadow-maroon/20'
              }`}
            >
              Order Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none transition-colors border border-transparent hover:border-gold/30 ${
                scrolled ? 'text-cream hover:text-gold hover:bg-navy-dark/40' : 'text-maroon hover:text-gold hover:bg-cream/40'
              }`}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className={`px-4 pt-2 pb-6 space-y-2 shadow-inner border-t border-gold/20 ${scrolled ? 'bg-navy text-cream' : 'bg-cream-light'}`}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`block w-full text-left font-cinzel text-sm font-semibold px-3 py-3 rounded-md transition-colors border-b border-gold/5 ${
                scrolled ? 'text-cream hover:text-gold hover:bg-navy-dark' : 'text-brown-dark hover:text-maroon hover:bg-cream/40'
              }`}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <button
              onClick={() => handleLinkClick('contact')}
              className="w-full text-center font-sans text-sm font-bold uppercase tracking-widest text-white bg-maroon hover:bg-maroon-dark py-3 rounded border border-gold"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
