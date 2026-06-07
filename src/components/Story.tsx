/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChefHat, Wheat, Sparkles, Flame } from 'lucide-react';

export default function Story() {
  const storyImageSrc = '/src/assets/images/handmade_fresh_momos_story_1780860518780.png';

  const pillars = [
    {
      icon: <ChefHat className="w-5 h-5 text-gold-light" />,
      title: 'Handmade Daily',
      description: 'Every single momo wrapper is rolled thin by hand and folded with precision to bundle succulent moisture.',
    },
    {
      icon: <Wheat className="w-5 h-5 text-gold-light" />,
      title: 'Himalayan Herbs',
      description: 'Imported Nepalese spices like Jimbu (wild thyme) and Szechuan pepper create the trademark complex aroma.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-gold-light" />,
      title: 'Sustainably Sourced',
      description: 'We prioritize fresh farm vegetables and pesticide-free meats, honoring our relationship with nature.',
    },
    {
      icon: <Flame className="w-5 h-5 text-gold-light" />,
      title: 'Masterful Cast Iron',
      description: 'Our Kothey Momos are pan-fried on Heavy Cast-Irons, giving that legendary, smoky crisp under-crust.',
    },
  ];

  return (
    <section 
      id="story" 
      className="py-24 bg-[#1F2A44] text-[#F5E6C8] relative overflow-hidden"
    >
      {/* Dynamic background lighting flare */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-maroon/10 rounded-full blur-3xl pointer-events-none" />

      {/* Traditional visual frame borders */}
      <div className="absolute top-4 left-4 right-4 bottom-4 border border-gold/15 pointer-events-none sm:top-6 sm:left-6 sm:right-6 sm:bottom-6" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Story Image Representation */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative p-2.5 bg-navy-dark rounded border-2 border-gold/45 shadow-2xl"
            >
              {/* Gold Ornament Inlay */}
              <div className="absolute inset-0 border border-gold/20 m-1" />

              <div className="overflow-hidden rounded bg-[#121A2B]">
                <img
                  src={storyImageSrc}
                  alt="Authentic Nepalese dumpling master preparing momos"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover aspect-[4/3] sm:aspect-square md:aspect-[4/3] hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Decorative Accent label */}
              <div className="absolute -bottom-6 -right-6 bg-maroon text-white border border-gold px-6 py-4 rounded shadow-xl hidden sm:block">
                <p className="font-cinzel text-lg font-bold">100%</p>
                <p className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">Handcrafted</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Story Narrative & Pillars */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="max-w-xl lg:max-w-none">
              <span className="font-cinzel text-xs font-bold text-gold tracking-widest uppercase block mb-2">
                OUR STORY & VISION
              </span>

              <h2 className="text-3xl sm:text-4xl font-cinzel font-bold tracking-wide text-white mb-6">
                PASSION, QUALITY & AUTHENTIC FLAVOUR 
              </h2>

              <p className="font-sans text-cream/90 leading-relaxed text-sm sm:text-base mb-6">
                Kothey Cart was founded by Anand Thakur with a simple vision—to serve authentic Himalayan-style momos made with fresh ingredients and genuine care. What started as a small dream quickly grew into a commitment to delivering memorable flavours and exceptional quality to every customer.
              </p>

              <p className="font-sans text-cream/90 leading-relaxed text-sm sm:text-base mb-10">
                Our signature <strong>Kothey Momos</strong> — are crafted using carefully selected ingredients, traditional preparation techniques, and modern food standards. Every serving reflects our dedication to taste, consistency, hygiene, and the belief that great food brings people together.
              </p>

              {/* Core Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 border-t border-gold/25 pt-8">
                {pillars.map((pillar, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full border border-gold/45 bg-navy-dark flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <div>
                      <h4 className="font-cinzel text-sm font-bold text-white tracking-wider mb-1">
                        {pillar.title}
                      </h4>
                      <p className="font-sans text-xs text-cream/80 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
