import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
      
      {/* 1. THE BACKGROUND PICTURE */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80"
          alt="Delicious food spread"
        />
        {/* Dark Overlay to make text readable */}
        <div className="absolute inset-0 bg-black/50 dark:bg-black/70"></div>
      </div>

      {/* 2. TEXT IN THE MIDDLE */}
      <div className="relative z-10 max-w-4xl px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Delicious food delivered <br />
            <span className="text-orange-500">right to your door</span>
          </h1>
          
          <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            Satisfy your cravings with our handcrafted burgers, artisan pizzas, and fresh salads. Made with love, delivered with speed.
          </p>
          
          <div className="mt-10 flex justify-center">
            <div className="relative group">
              {/* Pulse Animation */}
              <motion.div 
                className="absolute -inset-1 bg-orange-500 rounded-lg opacity-75 blur"
                animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              ></motion.div>
              
              <motion.a
                href="#menu"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-10 py-4 bg-orange-600 text-white font-bold rounded-lg text-lg block z-10"
              >
                Order Now
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 3. FLOATING EMOJIS (Optional) */}
      <div className="absolute inset-0 pointer-events-none select-none">
          <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-20 left-20 text-5xl opacity-30">🍔</motion.div>
          <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute bottom-20 right-20 text-5xl opacity-30">🍕</motion.div>
      </div>
    </div>
  );
};

export default Hero;