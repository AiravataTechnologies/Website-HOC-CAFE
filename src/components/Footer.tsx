import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #ffffff 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #ffffff 2px, transparent 2px)`,
          backgroundSize: '100px 100px'
        }}></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-amber-500/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-orange-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      
      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <Coffee className="h-10 w-10 text-amber-400 drop-shadow-lg" />
                <div className="absolute -inset-2 bg-amber-400/20 rounded-full blur-md"></div>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                HOC CAFE
              </span>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Where nutrition meets convenience. Experience the perfect fusion of healthy eating and fast food.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, delay: 0 },
                { icon: Instagram, delay: 0.1 },
                { icon: Twitter, delay: 0.2 },
                { icon: Youtube, delay: 0.3 }
              ].map(({ icon: Icon, delay }, index) => (
                <motion.a
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="group relative p-3 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-amber-400/50 transition-all duration-300"
                >
                  <Icon className="h-5 w-5 text-slate-300 group-hover:text-amber-400 transition-colors duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 to-orange-400/0 group-hover:from-amber-400/10 group-hover:to-orange-400/10 rounded-xl transition-all duration-300"></div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-6 text-white relative">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"></div>
            </h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                >
                  <a 
                    href={`#${item.toLowerCase()}`}
                    className="group flex items-center space-x-2 text-slate-300 hover:text-amber-400 transition-all duration-300 py-1"
                  >
                    <div className="w-1 h-1 bg-slate-500 rounded-full group-hover:bg-amber-400 group-hover:scale-150 transition-all duration-300"></div>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-xl font-bold mb-6 text-white relative">
              Contact Info
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"></div>
            </h4>
            <ul className="space-y-4">
              {[
                { icon: MapPin, text: '123 Health Street, Wellness District' },
                { icon: Phone, text: '(555) 123-4567' },
                { icon: Mail, text: 'hello@hoccafe.com' }
              ].map(({ icon: Icon, text }, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="group flex items-start space-x-3 p-3 rounded-lg hover:bg-slate-800/30 transition-all duration-300"
                >
                  <div className="flex-shrink-0 p-2 bg-amber-400/10 rounded-lg group-hover:bg-amber-400/20 transition-all duration-300">
                    <Icon className="h-4 w-4 text-amber-400" />
                  </div>
                  <span className="text-slate-300 group-hover:text-white transition-colors duration-300 leading-relaxed">
                    {text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h4 className="text-xl font-bold mb-6 text-white relative">
              Opening Hours
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"></div>
            </h4>
            <ul className="space-y-3">
              {[
                'Monday - Friday: 7:00 AM - 9:00 PM',
                'Saturday: 8:00 AM - 10:00 PM',
                'Sunday: 8:00 AM - 8:00 PM'
              ].map((time, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  className="group flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800/30 transition-all duration-300"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
                  <span className="text-slate-300 group-hover:text-white transition-colors duration-300">
                    {time}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="relative mt-16 pt-8"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>
          <div className="text-center">
            <p className="text-slate-400 text-sm leading-relaxed">
              © 2024 HOC CAFE. All rights reserved. | Made with{' '}
              <span className="text-red-400 animate-pulse">❤️</span>{' '}
              for healthy living.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;