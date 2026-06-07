/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-details" className="bg-[#121A2B] text-[#F5E6C8]/70 py-12 border-t border-gold/15 relative">
      <div className="absolute top-2 left-1/2 -translate-x-1/2 pointer-events-none text-gold/20 select-none font-cinzel text-xs tracking-[0.5em]">
        🏔️ 🏔️ KOTHEY CART 🏔️ 🏔️
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Brand Column */}
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-2 cursor-pointer" onClick={() => onScrollToSection('hero')}>
              <span className="text-xl">🥟</span>
              <span className="font-cinzel text-lg font-extrabold text-[#C89B3C] tracking-widest">
                KOTHEY CART
              </span>
            </div>
            <p className="font-sans text-[11px] uppercase tracking-widest text-[#F5E6C8]/50">
              Authentic Momos, Himalayan Heart
            </p>
          </div>

          {/* Links Column */}
          <div className="flex flex-wrap gap-x-8 gap-y-2 justify-center">
            {[
              { label: 'Our Story', id: 'story' },
              { label: 'Menu Card', id: 'menu' },
              { label: 'Reviews', id: 'reviews' },
              { label: 'About Us', id: 'about-us' },
              { label: 'Contact', id: 'contact' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => onScrollToSection(link.id)}
                className="font-cinzel text-xs font-bold tracking-widest text-[#F5E6C8]/80 hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Certification / Footnotes */}
          <div className="text-center md:text-right font-sans text-xs flex flex-col items-center md:items-end">
            <p className="flex items-center gap-1.5 font-sans">
              Served with <Heart className="w-3.5 h-3.5 text-maroon fill-maroon shrink-0" /> from Kathmandu.
            </p>
            <p className="text-[10px] text-[#F5E6C8]/40 mt-1 uppercase tracking-wider">
              &copy; {currentYear} Kothey Cart. All Rights Reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
