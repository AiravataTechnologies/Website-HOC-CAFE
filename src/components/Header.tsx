import React, { useState, useEffect } from 'react';
import { Menu, X, Coffee, ShoppingCart, User, MapPin, Clock } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [cartItems, setCartItems] = useState(3);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Set scrolled state for styling - makes navbar transparent when scrolled
      setScrolled(currentScrollY > 50);
      
      // Keep navbar always visible - remove the hide/show logic
      setIsVisible(true);
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Enhanced Header with Scroll Hide/Show and Transparency */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          scrolled 
            ? 'bg-white/60 backdrop-blur-md shadow-lg border-b border-gray-200/30' 
            : 'bg-white/95 backdrop-blur-md shadow-2xl border-b border-gray-200/50'
        }`}
      >
        {/* Top Bar - Hide when scrolled for cleaner look */}
        <div className={`bg-orange-500 text-white text-sm py-2 transition-all duration-300 ${
          scrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'
        }`}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>123 Health Street, Wellness District</span>
                </div>
                <div className="hidden md:flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>Open: 7AM - 9PM</span>
                </div>
              </div>
              <div className="hidden md:block">
                <span>📞 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Enhanced Logo */}
            <div className="flex items-center space-x-3 hover:scale-105 transition-transform duration-300">
              <div className="p-2 rounded-full bg-orange-100">
                <Coffee className="h-6 w-6 md:h-8 md:w-8 text-orange-500" />
              </div>
              <div>
                <span className="text-xl md:text-2xl font-bold text-gray-800">
                  HOC CAFE
                </span>
                <div className="text-xs text-gray-600">
                  Healthy • Fast • Fresh
                </div>
              </div>
            </div>

            {/* Enhanced Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="text-sm font-medium transition-all duration-300 relative group hover:scale-105 hover:-translate-y-0.5 text-gray-800 hover:text-orange-500"
                >
                  {item.name}
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300 bg-orange-500" />
                </button>
              ))}
            </nav>

            {/* Enhanced Action Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="relative p-2 rounded-full hover:bg-orange-50 transition-all duration-300 group hover:scale-105 hover:-translate-y-0.5">
                <ShoppingCart className="h-5 w-5 transition-colors text-gray-800 group-hover:text-orange-500" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium scale-100 animate-pulse">
                    {cartItems}
                  </span>
                )}
              </button>
              
              <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2.5 rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-0.5">
                Order Now
              </button>
            </div>

            {/* Enhanced Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md relative hover:scale-95 transition-transform duration-200"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 transition-all duration-200 text-gray-800" />
              ) : (
                <Menu className="h-6 w-6 transition-all duration-200 text-gray-800" />
              )}
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden border-t border-gray-200/50 shadow-2xl animate-in slide-in-from-top duration-300 ${
            scrolled 
              ? 'bg-white/80 backdrop-blur-md' 
              : 'bg-white/95 backdrop-blur-md'
          }`}>
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left px-4 py-3 text-base font-medium text-gray-800 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-all duration-300 hover:translate-x-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {item.name}
                </button>
              ))}
              
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-medium shadow-lg hover:scale-105">
                  Order Now
                </button>
                
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>123 Health Street</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>7AM - 9PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer for fixed header */}
      <div className="h-20 md:h-24" />
    </>
  );
};

export default Header;