/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, Globe2, ShieldCheck, Award } from 'lucide-react';

export default function AboutUs() {
  const promises = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-maroon" />,
      title: 'Zero MSG & Artificial Prep',
      description: 'We absolute ban toxic MSG, chemical flavor stimulants, or heavy colorings. What you experience is purely the complex, wholesome, and natural flavors of herbs and poultry meat.',
    },
    {
      icon: <Award className="w-6 h-6 text-gold" />,
      title: 'Certified Food Handlers',
      description: 'Master chefs trained specifically in authentic regional Kathmandu and Tibetan preparation methodologies supervise every folding phase, maintaining meticulous food hygiene.',
    },
    {
      icon: <Heart className="w-6 h-6 text-maroon" />,
      title: 'Commitment to Nourishment',
      description: 'We believe food is sacred. Our dumplings are meant to serve as heavy, healthy nourishment that brings your family together around comfort, warmth, and joy.',
    },
    {
      icon: <Globe2 className="w-6 h-6 text-[#1F2A44]" />,
      title: 'Himalayan Organic Sourcing',
      description: 'We partner directly with organic herbs growers in the high-altitude meadows of Mustang and Manang to supply our wild Jimbu thyme, Szechuan cardamom, and dried mountain peppers.',
    },
  ];

  return (
    <section 
      id="about-us" 
      className="py-24 vintage-textured text-brown-dark relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* About Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Text Summary Info */}
          <div className="lg:col-span-6">
            <span className="font-cinzel text-xs font-bold text-gold tracking-widest uppercase block mb-3">
              Guiding Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-cinzel font-black tracking-wide text-maroon mb-6 leading-tight">
              A SACRED CULINARY PROMISE TO OUR PATRONS
            </h2>
            <div className="w-20 h-[3px] bg-maroon mb-6" />

            <p className="font-sans text-sm sm:text-base text-brown-dark/95 leading-relaxed mb-6">
              At <strong>Kothey Cart</strong>, we serve more than just standard fast food. We represent a deep-rooted commitment to the legacy of Nepalese food culture. Our goal is to craft a premium dining environment where guests can experience authentic high-altitude dumpling artistry.
            </p>
            
            <p className="font-sans text-sm sm:text-base text-brown-dark/95 leading-relaxed mb-8">
              We stand firm by our quality guidelines, keeping your health first. From using premium non-refined oils to sourcing handpicked local fresh vegetables daily, we craft each recipe with meticulous care and transparency.
            </p>

            {/* Vintage decorative scroll block */}
            <div className="p-6 bg-cream border border-gold/30 rounded-sm relative shadow-inner">
              <span className="absolute top-2 left-2 text-gold/60 text-xs">◆</span>
              <span className="absolute top-2 right-2 text-gold/60 text-xs">◆</span>
              <span className="absolute bottom-2 left-2 text-gold/60 text-xs">◆</span>
              <span className="absolute bottom-2 right-2 text-gold/60 text-xs">◆</span>
              <p className="font-playfair text-sm italic text-brown-mid text-center">
                “To share the healing energy of Himalayan spices, presented through modern culinary craftsmanship.”
              </p>
              <p className="font-cinzel text-[10px] text-maroon font-bold tracking-widest text-center mt-3 uppercase">
                - The Founders of Kothey Cart
              </p>
            </div>
          </div>

          {/* Promises cards representation */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {promises.map((promise, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded border border-gold/15 shadow-sm hover-gold-lift relative"
              >
                {/* Visual accent corner line decor */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gold/40" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gold/40" />

                <div className="w-12 h-12 rounded-full bg-cream-light/70 flex items-center justify-center mb-4 border border-gold/20">
                  {promise.icon}
                </div>
                <h4 className="font-cinzel text-xs sm:text-sm font-bold text-maroon uppercase tracking-wider mb-2">
                  {promise.title}
                </h4>
                <p className="font-sans text-xs text-brown-mid leading-relaxed">
                  {promise.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
