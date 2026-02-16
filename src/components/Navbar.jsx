import React from 'react';
import { ShoppingCart, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

// --- ANIMATION VARIANTS ---
const logoContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const craveVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 200 }
  },
};

const bitesVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 200 }
  },
};

const Navbar = ({ cartCount, onOpenCart, theme, toggleTheme, onOpenAuth }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* --- 1. ANIMATED LOGO --- */}
          <motion.div 
            className="flex items-center cursor-pointer"
            variants={logoContainerVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.05 }}
          >
            <motion.span 
              className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent inline-block"
              variants={craveVariants}
            >
              Crave
            </motion.span>
            <motion.span 
              className="text-2xl font-bold text-gray-800 dark:text-white transition-colors inline-block"
              variants={bitesVariants}
            >
              Bites
            </motion.span>
          </motion.div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 text-gray-600 dark:text-gray-300 font-medium">
            <a href="#" className="hover:text-orange-500 dark:hover:text-orange-400 transition">Home</a>
            <a href="#menu" className="hover:text-orange-500 dark:hover:text-orange-400 transition">Menu</a>
            <a href="#about" className="hover:text-orange-500 dark:hover:text-orange-400 transition">About</a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Toggle Theme Button */}
            <motion.button
              onClick={toggleTheme}
              whileTap={{ scale: 0.9, rotate: 180 }}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            {/* Login Button - Connected to Auth Modal */}
            <button 
              onClick={() => onOpenAuth('login')}
              className="hidden sm:block text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-orange-500 transition-colors"
            >
              Log in
            </button>
            
            {/* Sign Up Button - Connected to Auth Modal */}
            <button 
              onClick={() => onOpenAuth('signup')}
              className="bg-orange-600 text-white text-xs sm:text-sm px-4 py-2 rounded-full font-medium shadow-md hover:bg-orange-700 transition-colors"
            >
              Sign Up
            </button>

            {/* Cart Button */}
            <motion.button 
              onClick={onOpenCart}
              whileTap={{ scale: 0.9 }}
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-orange-500 transition bg-gray-100 dark:bg-gray-800 rounded-full"
            >
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg">
                  {cartCount}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;