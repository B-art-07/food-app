import React from 'react';
import { motion } from 'framer-motion';

const marqueeVariants = {
  animate: {
    x: [0, -1000],
    transition: {
      x: { repeat: Infinity, repeatType: "loop", duration: 20, ease: "linear" },
    },
  },
};

const Marquee = () => {
  return (
    <div className="bg-orange-600 py-3 overflow-hidden border-y border-orange-700">
      <div className="relative flex overflow-x-hidden">
        <motion.div
          className="flex whitespace-nowrap text-white font-bold uppercase tracking-widest text-sm sm:text-base"
          variants={marqueeVariants}
          animate="animate"
        >
          <span className="mx-8">🔥 50% OFF First Order</span>
          <span className="mx-8">•</span>
          <span className="mx-8">🚀 Super Fast Delivery</span>
          <span className="mx-8">•</span>
          <span className="mx-8">🥗 Fresh Ingredients</span>
          <span className="mx-8">•</span>
          <span className="mx-8">💳 Secure Payment</span>
          <span className="mx-8">•</span>
          <span className="mx-8">🍔 Best Burgers in Town</span>
          {/* Duplicate for loop */}
          <span className="mx-8">🔥 50% OFF First Order</span>
          <span className="mx-8">•</span>
          <span className="mx-8">🚀 Super Fast Delivery</span>
          <span className="mx-8">•</span>
          <span className="mx-8">🥗 Fresh Ingredients</span>
          <span className="mx-8">•</span>
          <span className="mx-8">💳 Secure Payment</span>
          <span className="mx-8">•</span>
          <span className="mx-8">🍔 Best Burgers in Town</span>
        </motion.div>
      </div>
    </div>
  );
};

export default Marquee;