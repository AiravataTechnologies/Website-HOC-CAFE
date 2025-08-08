import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ChevronUp, ShoppingCart, Phone, Mail } from 'lucide-react';

const FloatingElements = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const openWhatsApp = () => {
    const phoneNumber = '1234567890'; // Replace with actual phone number
    const message = 'Hi! I would like to know more about HOC CAFE.';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const openPhone = () => {
    window.location.href = 'tel:+1234567890';
  };

  const openEmail = () => {
    window.location.href = 'mailto:hello@hoccafe.com';
  };

  const floatingActions = [
    {
      icon: Phone,
      label: 'Call Us',
      action: openPhone,
      color: 'bg-blue-500 hover:bg-blue-600',
      delay: 0.1,
    },
    {
      icon: Mail,
      label: 'Email',
      action: openEmail,
      color: 'bg-purple-500 hover:bg-purple-600',
      delay: 0.2,
    },
    {
      icon: ShoppingCart,
      label: 'Order',
      action: () => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' }),
      color: 'bg-orange-500 hover:bg-orange-600',
      delay: 0.3,
    },
  ];

  return (
    <>
      {/* Enhanced WhatsApp Button - Hidden at top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -180 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-4 right-4 z-40"
          >
            <motion.button
              onClick={openWhatsApp}
              className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-colors relative"
              whileHover={{ scale: 1.1, boxShadow: "0 20px 40px rgba(34, 197, 94, 0.4)" }}
              whileTap={{ scale: 0.9 }}
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(34, 197, 94, 0.7)",
                  "0 0 0 20px rgba(34, 197, 94, 0)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <MessageCircle className="h-6 w-6" />
              <motion.div
                className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                1
              </motion.div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Horizontal Floating Action Menu - Hidden at top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            className="fixed bottom-4 right-20 z-40 flex items-center space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.2 }}
          >
            <AnimatePresence>
              {showFloatingMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.5, x: 20 }}
                  className="flex items-center space-x-2"
                >
                  {floatingActions.map((action, index) => (
                    <motion.button
                      key={action.label}
                      onClick={action.action}
                      initial={{ opacity: 0, x: 20, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 20, scale: 0.8 }}
                      transition={{ delay: action.delay }}
                      className={`${action.color} text-white p-3 rounded-full shadow-lg transition-colors flex items-center space-x-2 group relative`}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <action.icon className="h-4 w-4" />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: -35 }}
                        className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none"
                      >
                        {action.label}
                      </motion.div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={() => setShowFloatingMenu(!showFloatingMenu)}
              className="bg-amber-500 text-white p-3 rounded-full shadow-xl hover:bg-amber-600 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={{ rotate: showFloatingMenu ? 45 : 0 }}
            >
              <motion.div
                animate={{ rotate: showFloatingMenu ? 45 : 0 }}
                className="h-5 w-5 flex items-center justify-center"
              >
                <div className="w-4 h-0.5 bg-white absolute" />
                <div className="w-0.5 h-4 bg-white absolute" />
              </motion.div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 100 }}
            onClick={scrollToTop}
            className="fixed bottom-20 right-4 z-40 bg-stone-600 text-white p-3 rounded-full shadow-xl hover:bg-stone-700 transition-colors"
            whileHover={{ 
              scale: 1.1, 
              boxShadow: "0 20px 40px rgba(120, 113, 108, 0.3)",
              y: -5 
            }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronUp className="h-5 w-5" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-300/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.6, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </>
  );
};

export default FloatingElements;