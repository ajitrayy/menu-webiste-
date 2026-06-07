/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BookOpen, MapPin, ChevronDown } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  // Use the precise generated image file path from previous step
  const heroImageSrc = '/src/assets/images/himalayan_kothey_momos_hero_1780860502200.png';

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden vintage-textured border-b-4 border-gold"
    >
      {/* Dynamic corner ornaments matching Natural Tones design theme */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#C89B3C] z-10 opacity-70"></div>
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#C89B3C] z-10 opacity-70"></div>
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#C89B3C] z-10 opacity-70"></div>
      <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#C89B3C] z-10 opacity-70"></div>

      {/* Decorative mountain outline backdrop overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-5 flex items-end justify-center select-none">
        <svg viewBox="0 0 1440 320" className="w-full h-auto">
          <path fill="#7A1E1E" d="M0,192L120,202.7C240,213,480,235,720,213.3C960,192,1200,128,1320,96L1440,64L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Brand Introduction Text Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Soft ornamental crest */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/40 bg-cream/30 mb-6"
            >
              <span className="text-sm">🏔️</span>
              <span className="font-cinzel text-xs font-bold tracking-widest text-[#C89B3C] uppercase">
                100% Handmade • Fresh Every Day
              </span>
            </motion.div>

            {/* Brand Typography */}
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-cinzel font-black text-maroon leading-tight tracking-wide mb-4"
            >
              KOTHEY CART
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-2xl sm:text-3xl font-playfair italic text-navy font-bold tracking-normal mb-6"
            >
              Authentic Momos, Himalayan Heart
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base sm:text-lg text-brown-dark/95 font-sans leading-relaxed max-w-xl mb-10"
            >
              Indulge in our legendary golden pan-fried <strong>Kothey Momos</strong>, handcrafted following secret family recipes from Nepal with fresh, premium mountain spices and cold-pressed oil dressings.
            </motion.p>

            {/* Grid button triggers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => onScrollToSection('menu')}
                className="flex items-center justify-center gap-2- px-8 py-4 bg-maroon hover:bg-maroon-dark text-white font-cinzel font-bold text-sm tracking-widest uppercase rounded border-2 border-gold/65 transition-all shadow-lg hover:shadow-maroon/30 cursor-pointer group"
              >
                <BookOpen className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Explore Menu
              </button>
              
              <button
                onClick={() => onScrollToSection('story')}
                className="flex items-center justify-center px-8 py-4 bg-transparent hover:bg-cream border-2 border-brown-dark text-brown-dark font-cinzel font-bold text-sm tracking-widest uppercase rounded transition-all cursor-pointer"
              >
                Our Story
              </button>
            </motion.div>

            {/* Quick Himalayan Footnote indicators */}
            <motion.div 
              className="mt-12 flex gap-8 border-t border-gold/30 pt-6 w-full max-w-lg justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div>
                <dt className="text-xs uppercase tracking-widest text-[#C89B3C] font-bold">Dumplings</dt>
                <dd className="font-cinzel text-lg font-bold text-navy">100% Homemade</dd>
              </div>
              <div className="border-l border-gold/30 pl-8">
                <dt className="text-xs uppercase tracking-widest text-[#C89B3C] font-bold">Preparation</dt>
                <dd className="font-cinzel text-lg font-bold text-navy">Nepalese-Spiced</dd>
              </div>
              <div className="border-l border-gold/30 pl-8">
                <dt className="text-xs uppercase tracking-widest text-[#C89B3C] font-bold">Ingredients</dt>
                <dd className="font-cinzel text-lg font-bold text-navy">Local Farms</dd>
              </div>
            </motion.div>
          </div>

          {/* Premium Picture Golden Frame representing Himalayan Art */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="relative p-3 bg-cream-light rounded-sm border-2 border-gold shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-500 max-w-md md:max-w-full w-full"
            >
              {/* Corner Ornaments */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-maroon"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-maroon"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-maroon"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-maroon"></div>

              <div className="overflow-hidden rounded border border-gold/30 bg-brown-dark relative">
                <div className="absolute top-2 left-2 bg-maroon/90 text-white font-cinzel text-[10px] tracking-widest uppercase px-3 py-1 rounded border border-gold/40 z-10">
                  Signature Kothey Momo
                </div>
                <img
                  src={heroImageSrc}
                  alt="Steaming Hot Himalayan Kothey Momo Platter at Kothey Cart"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover aspect-[4/3] sm:aspect-square md:aspect-[4/3] hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Gold Plated Descriptive Label */}
              <div className="mt-4 text-center border-t border-gold/20 pt-3">
                <p className="font-cinzel text-[11px] uppercase tracking-widest text-maroon font-bold">
                  Plate of Heritage Chicken & Veg Kothey Momos
                </p>
                <p className="font-sans text-[10px] text-brown-dark/70 italic mt-0.5">
                  Freshly seared on cast iron, seasoned in local spices.
                </p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Floating Scroll Cue */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:block">
          <motion.button
            onClick={() => onScrollToSection('story')}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 cursor-pointer group"
          >
            <span className="font-cinzel text-[10px] uppercase tracking-widest text-[#C89B3C] font-semibold group-hover:text-maroon transition-colors">
              Our Legacy
            </span>
            <ChevronDown className="w-4 h-4 text-[#C89B3C] group-hover:text-maroon transition-colors" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
