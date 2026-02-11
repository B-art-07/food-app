import React, { useState } from 'react';
import { foodItems } from '../data/foodData';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ["All", "Burger", "Pizza", "Pasta", "Salad", "Chicken", "Dessert"];

const Menu = ({ addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = selectedCategory === "All" 
    ? foodItems 
    : foodItems.filter(item => item.category === selectedCategory);

  return (
    <div id="menu" className="bg-white dark:bg-gray-900 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- 1. ANIMATED HEADER (Adjusted to trigger easily) --- */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }} // Triggers slightly before full view
            className="text-base font-bold tracking-wide uppercase bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent inline-block"
          >
            Our Menu
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ delay: 0.2 }}
            className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Pick Your Favorite
          </motion.p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-orange-600 text-white shadow-lg scale-105"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-orange-100 hover:text-orange-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* --- 2. ANIMATED GRID --- */}
        <motion.div layout className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div 
                layout
                key={item.id} 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.img 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover" 
                    src={item.image} 
                    alt={item.name} 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded-lg text-sm font-bold text-gray-800 dark:text-white shadow-sm">
                    ₹{item.price}
                  </div>
                </div>
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-orange-500 text-sm font-medium uppercase">{item.category}</span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">{item.name}</h3>
                    <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm line-clamp-2">{item.description}</p>
                  </div>
                  <motion.button 
                    onClick={() => addToCart(item)}
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ backgroundColor: "#ea580c" }}
                    className="mt-6 w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gray-900 transition-colors"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredItems.length === 0 && (
          <div className="text-center text-gray-500 dark:text-gray-400 py-12">No items found.</div>
        )}
      </div>
    </div>
  );
};

export default Menu;