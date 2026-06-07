/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  // Auto-cycle review timer
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection('prev');
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? REVIEWS.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setDirection('next');
    setCurrentIndex((prevIndex) => (prevIndex === REVIEWS.length - 1 ? 0 : prevIndex + 1));
  };

  const activeReview = REVIEWS[currentIndex];

  return (
    <section 
      id="reviews" 
      className="py-24 bg-[#1F2A44] text-[#F5E6C8] relative overflow-hidden border-b border-gold/15"
    >
      {/* Absolute decorative backdrops */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-maroon/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      {/* Border Frame */}
      <div className="absolute top-4 left-4 right-4 bottom-4 border border-gold/10 pointer-events-none sm:top-6 sm:left-6 sm:right-6 sm:bottom-6" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-cinzel text-xs font-bold text-gold tracking-widest uppercase block mb-3">
            Himalayan Tales
          </span>
          <h2 className="text-3xl sm:text-4xl font-cinzel font-bold tracking-wide text-white mb-2">
            WHAT OUR GUESTS SAY
          </h2>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-4" />
        </div>

        {/* Carousel Testimonial Panel */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: direction === 'next' ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === 'next' ? -60 : 60 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="text-center px-4 sm:px-12"
            >
              {/* Giant quote mark background decoration */}
              <div className="flex justify-center mb-6">
                <Quote className="w-10 h-10 text-gold opacity-45 rotate-180" />
              </div>

              {/* Rendering review stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 fill-gold stroke-gold ${
                      i < activeReview.rating ? 'opacity-100' : 'opacity-20'
                    }`}
                  />
                ))}
              </div>

              {/* Verified review text */}
              <p className="font-serif-playfair text-lg sm:text-xl md:text-2xl italic tracking-wide text-white leading-relaxed mb-8 font-light">
                "{activeReview.comment}"
              </p>

              {/* User Bio */}
              <div className="flex flex-col items-center">
                <img
                  src={activeReview.avatar}
                  alt={activeReview.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold mb-3 shadow-lg"
                />
                <h4 className="font-cinzel text-sm sm:text-base font-bold text-gold tracking-wider">
                  {activeReview.name}
                </h4>
                {activeReview.role && (
                  <p className="font-sans text-[10px] sm:text-xs uppercase tracking-widest text-[#F5E6C8]/65 mt-0.5 font-medium">
                    {activeReview.role}
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full border border-gold/30 hover:border-gold hover:bg-navy-dark text-gold transition-colors cursor-pointer hidden md:flex items-center justify-center"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full border border-gold/30 hover:border-gold hover:bg-navy-dark text-gold transition-colors cursor-pointer hidden md:flex items-center justify-center"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

        {/* Sliding Dot Navigation indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 'next' : 'prev');
                setCurrentIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full border border-gold transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'bg-gold w-6' : 'bg-transparent opacity-50 hover:opacity-100'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
