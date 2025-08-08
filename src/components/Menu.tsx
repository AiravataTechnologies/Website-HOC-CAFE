import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Plus, Star, Heart, Zap, Leaf, Clock } from 'lucide-react';

const Menu = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredItem, setHoveredItem] = useState(null);

  const categories = [
    { id: 'all', name: 'All Items', icon: Star },
    { id: 'bowls', name: 'Healthy Bowls', icon: Leaf },
    { id: 'smoothies', name: 'Smoothies', icon: Zap },
    { id: 'wraps', name: 'Wraps', icon: Heart },
    { id: 'burgers', name: 'Burgers', icon: Star },
    { id: 'snacks', name: 'Snacks', icon: Clock },
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Quinoa Power Bowl',
      category: 'bowls',
      price: '₹1099',
      originalPrice: '₹1349',
      description: 'Quinoa, roasted vegetables, avocado, and tahini dressing',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 124,
      popular: true,
      calories: 380,
      prepTime: '5 min',
      tags: ['Vegan', 'Protein Rich'],
    },
    {
      id: 2,
      name: 'Green Goddess Smoothie',
      category: 'smoothies',
      price: '₹759',
      description: 'Spinach, banana, mango, coconut water, and protein powder',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 89,
      popular: false,
      calories: 250,
      prepTime: '3 min',
      tags: ['Energizing', 'Vitamin Rich'],
    },
    {
      id: 3,
      name: 'Mediterranean Wrap',
      category: 'wraps',
      price: '₹929',
      description: 'Grilled chicken, hummus, vegetables, and feta cheese',
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      reviews: 156,
      popular: true,
      calories: 420,
      prepTime: '6 min',
      tags: ['High Protein', 'Mediterranean'],
    },
    {
      id: 4,
      name: 'Plant-Based Burger',
      category: 'burgers',
      price: '₹1179',
      description: 'House-made patty with lettuce, tomato, and special sauce',
      image: 'https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      reviews: 203,
      popular: false,
      calories: 480,
      prepTime: '8 min',
      tags: ['Plant-Based', 'Sustainable'],
    },
    {
      id: 5,
      name: 'Energy Bites',
      category: 'snacks',
      price: '₹589',
      description: 'Dates, nuts, seeds, and dark chocolate chips',
      image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 67,
      popular: true,
      calories: 180,
      prepTime: '1 min',
      tags: ['Quick Energy', 'Natural'],
    },
    {
      id: 6,
      name: 'Acai Berry Bowl',
      category: 'bowls',
      price: '₹1019',
      description: 'Acai puree topped with granola, berries, and coconut',
      image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 91,
      popular: false,
      calories: 320,
      prepTime: '4 min',
      tags: ['Antioxidant Rich', 'Fresh'],
    },
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block bg-primary-100 text-primary-600 px-4 py-2 rounded-full text-sm font-medium mb-4"
          >
            ✨ Our Delicious Menu
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brown-800 mb-4">
            Fuel Your Day
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our carefully crafted menu featuring fresh, healthy ingredients 
            and bold flavors that will satisfy your cravings and fuel your body.
          </p>
        </motion.div>

        {/* Enhanced Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-xl shadow-primary-200'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-primary-200 shadow-md hover:shadow-lg'
              }`}
            >
              <category.icon className="h-4 w-4" />
              <span>{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Enhanced Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                onHoverStart={() => setHoveredItem(item.id)}
                onHoverEnd={() => setHoveredItem(null)}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group relative"
              >
                <div className="relative overflow-hidden">
                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover transition-transform duration-700"
                    animate={{ scale: hoveredItem === item.id ? 1.1 : 1 }}
                  />
                  
                  {/* Overlay with quick info */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                    className="absolute inset-0 bg-black/60 flex items-center justify-center"
                  >
                    <div className="text-center text-white">
                      <div className="flex items-center justify-center space-x-4 mb-2">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{item.prepTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Zap className="h-4 w-4" />
                          <span className="text-sm">{item.calories} cal</span>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-medium"
                      >
                        Quick Add
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col space-y-2">
                    {item.popular && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg"
                      >
                        🔥 Popular
                      </motion.div>
                    )}
                    {item.originalPrice && (
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Save ₹250
                      </div>
                    )}
                  </div>

                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{item.rating}</span>
                      <span className="text-xs text-gray-500">({item.reviews})</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-display font-bold text-brown-800 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-primary-600">
                        {item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-lg text-gray-400 line-through">
                          {item.originalPrice}
                        </span>
                      )}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-3 rounded-full hover:shadow-lg transition-all duration-300"
                    >
                      <Plus className="h-5 w-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 107, 53, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-12 py-4 rounded-full text-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-xl"
          >
            View Full Menu & Order Online
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;