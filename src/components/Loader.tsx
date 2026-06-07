/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  return (
    <motion.div
      id="custom-app-loader"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream-light"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      onAnimationComplete={onComplete}
    >
      <div className="relative flex flex-col items-center">
        {/* Decorative Golden Mandala-inspired Spinning Ring */}
        <motion.div
          className="w-24 h-24 rounded-full border-2 border-dashed border-gold flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Inner Steam Indicator */}
        <div className="absolute inset-x-0 top-6 flex flex-col items-center">
          {/* Animated Steam lines */}
          <div className="flex gap-1.5 justify-center mb-1">
            <motion.div
              className="w-1 h-4 bg-gold rounded-full"
              animate={{ y: [-2, -8, -2], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0 }}
            />
            <motion.div
              className="w-1 h-5 bg-gold-light rounded-full"
              animate={{ y: [-2, -10, -2], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            />
            <motion.div
              className="w-1 h-4 bg-gold rounded-full"
              animate={{ y: [-2, -8, -2], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            />
          </div>

          {/* Golden Momo Silhouette */}
          <span className="text-3xl">🥟</span>
        </div>

        {/* Brand Name with Cinzel typeface */}
        <motion.h1
          className="mt-6 text-2xl md:text-3xl font-cinzel font-bold text-maroon tracking-widest text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          KOTHEY CART
        </motion.h1>

        <motion.p
          className="mt-2 text-xs font-sans tracking-widest text-gold font-medium uppercase text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Authentic Momos, Himalayan Heart
        </motion.p>
        
        {/* Minimal Progress Indicator */}
        <div className="mt-8 w-40 h-[2px] bg-cream border-gold/10 overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-maroon"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
