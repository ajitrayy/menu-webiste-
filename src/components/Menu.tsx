/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS, CATEGORIES } from '../data';
import { MenuItem } from '../types';
import { Sparkles, Leaf, Flame, HelpCircle } from 'lucide-react';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Kothey Momos');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'spicy' | 'signature'>('all');

  // Filter items matching the chosen Category AND Diet Criteria
  const filteredItems = MENU_ITEMS.filter((item) => {
    // Category match
    const categoryMatch = 
      selectedCategory === 'Kothey Momos' ? item.id.startsWith('kothey') :
      selectedCategory === 'Steam Momos' ? item.id.startsWith('steam') :
      selectedCategory === 'Fried Momos' ? item.id.startsWith('fried') :
      selectedCategory === 'Kurkure Momos' ? item.id.startsWith('kurkure') :
      selectedCategory === 'Spring Roll' ? item.id.startsWith('spring') :
      selectedCategory === 'Fries' ? item.id.startsWith('fries') : false;

    // Diet match
    if (dietFilter === 'veg') return categoryMatch && item.isVegetarian;
    if (dietFilter === 'spicy') return categoryMatch && item.spiciness && item.spiciness >= 2;
    if (dietFilter === 'signature') return categoryMatch && item.isSignature;
    return categoryMatch;
  });

  return (
    <section 
      id="menu" 
      className="py-24 bg-cream-light relative overflow-hidden"
    >
      {/* Dynamic corner ornaments from Natural Tones design theme */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#C89B3C] z-10 opacity-70"></div>
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#C89B3C] z-10 opacity-70"></div>
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#C89B3C] z-10 opacity-70"></div>
      <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#C89B3C] z-10 opacity-70"></div>

      {/* Dynamic background accents */}
      <div className="absolute top-1/12 right-0 w-96 h-96 bg-maroon/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/12 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Decorative Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-cinzel text-xs font-bold text-gold tracking-widest uppercase block mb-3">
            Himalayan Delicacies
          </span>
          <h2 className="text-3xl sm:text-4xl font-cinzel font-black tracking-wide text-maroon mb-4">
            KOTHEY CART MENU
          </h2>
          <div className="flex items-center justify-center gap-1.5 mb-5 select-none">
            <span className="h-[1px] w-12 bg-gold" />
            <span className="text-maroon text-xs">🥟</span>
            <span className="h-[1px] w-12 bg-gold" />
          </div>
          <p className="font-sans text-sm sm:text-base text-brown-dark/85">
            Meticulously folded with delicate flour layers and spiced with native Himalayas mixtures. Select your favourite cooking methodology below.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                // Keep the dietFilter criteria or reset gracefully
              }}
              className={`px-5 py-3 font-cinzel text-xs font-bold tracking-widest uppercase cursor-pointer transition-all border ${
                selectedCategory === category
                  ? 'bg-maroon text-white border-maroon shadow-md'
                  : 'bg-cream/40 text-brown-dark border-gold/40 hover:bg-cream hover:text-maroon'
              }`}
            >
              {category}
              {category === 'Kothey Momos' && (
                <span className="ml-1.5 inline-block text-[8px] bg-gold text-navy px-1.5 py-0.5 rounded-full uppercase font-bold">
                  Signature
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Sub-Filters / Diet Toggles */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-16 pb-6 border-b border-gold/25 max-w-3xl mx-auto">
          <span className="font-cinzel text-xs font-bold text-brown-dark/70 tracking-wider">
            Refine selection:
          </span>
          <div className="flex flex-wrap gap-2.5">
            {[
              { id: 'all', label: 'All Items' },
              { id: 'veg', label: 'Vegetarian Only', icon: <Leaf className="w-3.5 h-3.5 text-green-600" /> },
              { id: 'spicy', label: 'Spicy Level 🔥', icon: <Flame className="w-3.5 h-3.5 text-orange-600" /> },
              { id: 'signature', label: 'Our Signatures ⭐', icon: <Sparkles className="w-3.5 h-3.5 text-gold" /> },
            ].map((filt) => (
              <button
                key={filt.id}
                onClick={() => setDietFilter(filt.id as any)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold border transition-all cursor-pointer ${
                  dietFilter === filt.id
                    ? 'bg-[#1F2A44] text-white border-navy shadow-sm'
                    : 'bg-white text-brown-dark border-gold/15 hover:border-gold/30 hover:bg-cream-light'
                }`}
              >
                {filt.icon}
                {filt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vintage Physical Menu Card Design Grid */}
        <div className="relative p-6 sm:p-10 md:p-16 bg-cream border-4 border-double border-gold/50 shadow-2xl rounded-sm golden-corner-border max-w-5xl mx-auto">
          
          {/* Subtle Vintage Menu Corners Ornaments */}
          <div className="absolute top-2 left-2 text-[#C89B3C] text-lg font-cinzel select-none">✠</div>
          <div className="absolute top-2 right-2 text-[#C89B3C] text-lg font-cinzel select-none">✠</div>
          <div className="absolute bottom-2 left-2 text-[#C89B3C] text-lg font-cinzel select-none">✠</div>
          <div className="absolute bottom-2 right-2 text-[#C89B3C] text-lg font-cinzel select-none">✠</div>

          {/* Active Category Display Title */}
          <div className="text-center mb-12">
            <h3 className="font-cinzel text-2xl font-bold text-maroon tracking-widest uppercase">
              {selectedCategory} Description Card
            </h3>
            <p className="font-playfair text-xs italic text-brown-mid mt-1">
              {selectedCategory === 'Kothey Momos' && 'Delightfully seared on the gridiron, tender and fluffy on top.'}
              {selectedCategory === 'Steam Momos' && 'Steamed inside layered classic bamboo steamer pots.'}
              {selectedCategory === 'Fried Momos' && 'Crisped to absolute rich deep amber. Absolute perfection.'}
              {selectedCategory === 'Kurkure Momos' && 'Double-jacketed in mountain crunch recipe.'}
              {selectedCategory === 'Spring Roll' && 'A crispy Himalayan appetizer seasoned with scallions.'}
              {selectedCategory === 'Fries' && 'Thick rustic golden fries tossed with spices.'}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {filteredItems.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${dietFilter}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12"
              >
                {filteredItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="flex flex-col justify-between group p-3 rounded-lg hover:bg-cream-light/60 transition-colors duration-300 border border-transparent hover:border-gold/15"
                  >
                    <div>
                      {/* Name & Pricing row */}
                      <div className="flex justify-between items-baseline gap-4 mb-2">
                        <h4 className="font-cinzel text-sm sm:text-base font-bold text-maroon tracking-wide group-hover:text-maroon-dark transition-colors flex items-center gap-1.5 flex-wrap">
                          {item.name}
                          {/* Badges */}
                          {item.isSignature && (
                            <span 
                              title="Signature Recipe"
                              className="text-[9px] font-sans px-1.5 py-0.5 rounded bg-gold text-navy-dark leading-none uppercase font-bold"
                            >
                              ⭐ Signature
                            </span>
                          )}
                          {item.isVegetarian ? (
                            <span 
                              title="100% Vegetarian"
                              className="text-[9px] font-sans px-1.5 py-0.5 rounded bg-green-50 text-green-700 border border-green-200 leading-none uppercase font-bold"
                            >
                              🌱 Veg
                            </span>
                          ) : (
                            <span 
                              title="Contains Meat"
                              className="text-[9px] font-sans px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-100 leading-none uppercase font-bold"
                            >
                              🥩 Non-Veg
                            </span>
                          )}
                          {item.spiciness && item.spiciness >= 2 && (
                            <span 
                              title="Spicy Rating"
                              className="text-[9px] font-sans px-1.5 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200 leading-none uppercase font-bold"
                            >
                              🔥 Spicy
                            </span>
                          )}
                        </h4>
                        
                        {/* Decorative Leader Dots */}
                        <div className="flex-grow border-b border-dotted border-gold/45 mx-2 hidden sm:block" />

                        <span className="font-cinzel text-sm sm:text-base font-black text-navy shrink-0">
                          Rs. {item.price}
                        </span>
                      </div>

                      {/* Food Descriptions */}
                      <p className="font-sans text-xs text-brown-dark/85 leading-relaxed pr-6">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer Detail labels inside Menu item */}
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[10px] uppercase font-cinzel font-bold text-[#C89B3C] tracking-widest">
                        Standard Portion: {item.serving || '8 Pcs'}
                      </span>
                      
                      <button 
                        onClick={() => {
                          // Quick interactive simulate order feedback
                          const snackbar = document.getElementById('simulate-order-snackbar');
                          if (snackbar) {
                            snackbar.innerText = `Added ${item.name} to order queue!`;
                            snackbar.className = "fixed bottom-5 right-5 bg-navy text-cream px-6 py-3 border border-gold rounded shadow-2xl z-50 text-xs font-bold uppercase tracking-widest block animate-bounce";
                            setTimeout(() => {
                              snackbar.className = "hidden";
                            }, 3000);
                          }
                        }}
                        className="text-[10px] font-cinzel uppercase font-bold tracking-wider text-white bg-maroon/95 hover:bg-maroon px-3 py-1 rounded transition-colors"
                      >
                        Add to Order
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <div id="no-item-menu-panel" className="text-center py-16">
                <p className="font-playfair text-base italic text-brown-dark/70">
                  No items match this filter constraint at the moment.
                </p>
                <button
                  onClick={() => setDietFilter('all')}
                  className="mt-4 font-cinzel text-xs font-bold tracking-widest text-[#7A1E1E] underline hover:text-black uppercase"
                >
                  Clear refinement filters
                </button>
              </div>
            )}
          </AnimatePresence>

          {/* Golden footer logo element on the menu */}
          <div className="mt-16 pt-8 border-t border-gold/30 text-center select-none">
            <span className="font-cinzel text-[11px] font-bold text-navy tracking-[0.3em] uppercase block">
              ✦ KOTHEY CART ✦
            </span>
            <span className="text-[9px] font-sans text-[#C89B3C] tracking-wide block mt-1 uppercase font-medium">
              Made fresh with love in every folds
            </span>
          </div>

        </div>

      </div>

      {/* Floating snackbar simulation for order */}
      <div id="simulate-order-snackbar" className="hidden"></div>
    </section>
  );
}
