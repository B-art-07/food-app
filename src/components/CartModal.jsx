import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CartModal = ({ isOpen, onClose, cartItems, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" 
            onClick={onClose}
          ></motion.div>

          {/* Slide-over panel */}
          <div className="absolute inset-y-0 right-0 max-w-md w-full flex pl-10 pointer-events-none">
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-screen max-w-md pointer-events-auto"
            >
              <div className="h-full flex flex-col bg-white dark:bg-gray-800 shadow-xl transition-colors duration-300">
                
                {/* Header */}
                <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                  <div className="flex items-start justify-between">
                    <h2 className="text-lg font-medium text-gray-900 dark:text-white">Shopping Cart</h2>
                    <div className="ml-3 h-7 flex items-center">
                      <button onClick={onClose} className="-m-2 p-2 text-gray-400 hover:text-gray-500">
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-8">
                    {cartItems.length === 0 ? (
                      <div className="text-center py-12">
                        <p className="text-gray-500 dark:text-gray-400 text-lg">Your cart is empty.</p>
                        <button onClick={onClose} className="mt-4 text-orange-600 font-medium hover:text-orange-500">Start Ordering &rarr;</button>
                      </div>
                    ) : (
                      <ul className="-my-6 divide-y divide-gray-200 dark:divide-gray-700">
                        {cartItems.map((item, index) => (
                          <motion.li 
                            key={`${item.id}-${index}`} 
                            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                            className="py-6 flex"
                          >
                            <div className="flex-shrink-0 w-24 h-24 border border-gray-200 dark:border-gray-700 rounded-md overflow-hidden">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="ml-4 flex-1 flex flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-gray-900 dark:text-white">
                                  <h3>{item.name}</h3>
                                  <p className="ml-4">₹{item.price}</p>
                                </div>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
                              </div>
                              <div className="flex-1 flex items-end justify-between text-sm">
                                <p className="text-gray-500 dark:text-gray-400">Qty 1</p>
                                <button type="button" onClick={() => removeFromCart(index)} className="font-medium text-red-600 hover:text-red-500 flex items-center gap-1">
                                  <Trash2 className="w-4 h-4" /> Remove
                                </button>
                              </div>
                            </div>
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                  <div className="border-t border-gray-200 dark:border-gray-700 py-6 px-4 sm:px-6">
                    <div className="flex justify-between text-base font-medium text-gray-900 dark:text-white">
                      <p>Subtotal</p>
                      <p>₹{total.toFixed(2)}</p>
                    </div>
                    <div className="mt-6">
                      <a href="#" className="flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-orange-600 hover:bg-orange-700 transition">
                        Checkout
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartModal;