import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, ChevronLeft, ChevronRight, Quote, Play } from 'lucide-react';

const Testimonials = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Fitness Enthusiast',
      content: 'HOC CAFE has revolutionized my meal routine! The quinoa power bowl gives me the energy I need for my workouts, and the taste is absolutely incredible. Finally, healthy food that doesn\'t compromise on flavor!',
      rating: 5,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      location: 'New York, NY',
      verified: true,
      videoTestimonial: true,
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Busy Professional',
      content: 'As someone with a hectic schedule, I appreciate how quickly I can grab a nutritious meal at HOC CAFE. The Mediterranean wrap is my go-to lunch - fresh, filling, and ready in minutes!',
      rating: 5,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
      location: 'San Francisco, CA',
      verified: true,
      videoTestimonial: false,
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      role: 'Health Coach',
      content: 'I recommend HOC CAFE to all my clients. Their commitment to using fresh, organic ingredients while maintaining great taste makes it easy for people to stick to their healthy eating goals.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150',
      location: 'Austin, TX',
      verified: true,
      videoTestimonial: true,
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'College Student',
      content: 'The plant-based burger here is better than any traditional burger I\'ve had! Plus, the prices are student-friendly. HOC CAFE has become my study spot and meal destination.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=150',
      location: 'Boston, MA',
      verified: true,
      videoTestimonial: false,
    },
    {
      id: 5,
      name: 'Lisa Park',
      role: 'Yoga Instructor',
      content: 'The green goddess smoothie is my pre-class ritual. It\'s the perfect blend of nutrition and taste that keeps me energized throughout my teaching sessions. Love the mindful approach to food here!',
      rating: 5,
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
      location: 'Los Angeles, CA',
      verified: true,
      videoTestimonial: true,
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/videos/bac2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            className="inline-block bg-white/90 backdrop-blur-sm text-accent-600 px-4 py-2 rounded-full text-sm font-medium mb-4"
          >
            💬 Customer Stories
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4 drop-shadow-lg">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-100 max-w-3xl mx-auto drop-shadow-md">
            Don't just take our word for it. Here's what our amazing customers 
            have to say about their HOC CAFE experience.
          </p>
        </motion.div>

        <div 
          className="relative max-w-5xl mx-auto"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Enhanced Testimonial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.95 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 300, damping: 30 }}
              className="bg-white/95 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden border border-white/20"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-100 to-transparent rounded-full transform translate-x-16 -translate-y-16" />
              
              {/* Quote Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="absolute top-8 left-8 text-primary-200"
              >
                <Quote className="h-12 w-12" />
              </motion.div>

              <div className="relative z-10">
                {/* Customer Info Header */}
                <div className="flex flex-col md:flex-row items-center md:items-start mb-8">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="relative mb-4 md:mb-0 md:mr-6"
                  >
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    {testimonials[currentTestimonial].verified && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6 }}
                        className="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full p-1"
                      >
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </motion.div>
                    )}
                  </motion.div>

                  <div className="text-center md:text-left flex-1">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-center justify-center md:justify-start mb-3"
                    >
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.6 + i * 0.1 }}
                        >
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        </motion.div>
                      ))}
                    </motion.div>
                    
                    <motion.h4
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="text-xl md:text-2xl font-display font-bold text-brown-800 mb-2"
                    >
                      {testimonials[currentTestimonial].name}
                      {testimonials[currentTestimonial].videoTestimonial && (
                        <motion.span
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="ml-2 inline-block bg-red-500 text-white rounded-full p-1"
                        >
                          <Play className="h-3 w-3" />
                        </motion.span>
                      )}
                    </motion.h4>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="text-gray-600 font-medium"
                    >
                      {testimonials[currentTestimonial].role}
                    </motion.p>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="text-sm text-gray-500"
                    >
                      📍 {testimonials[currentTestimonial].location}
                    </motion.p>
                  </div>
                </div>
                
                {/* Testimonial Content */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="text-lg md:text-xl text-gray-700 leading-relaxed italic mb-6 relative z-10"
                >
                  "{testimonials[currentTestimonial].content}"
                </motion.blockquote>

                {/* Progress Bar */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 5 }}
                  className="h-1 bg-primary-500 rounded-full origin-left"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Enhanced Navigation */}
          <div className="flex justify-center items-center mt-8 space-x-6">
            <motion.button
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white/90 backdrop-blur-sm border-2 border-white/30 rounded-full p-4 hover:border-primary-300 hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600 hover:text-primary-500" />
            </motion.button>

            {/* Enhanced Dots Indicator */}
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  className={`transition-all duration-300 ${
                    currentTestimonial === index 
                      ? 'w-8 h-3 bg-white rounded-full shadow-lg' 
                      : 'w-3 h-3 bg-white/60 rounded-full hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white/90 backdrop-blur-sm border-2 border-white/30 rounded-full p-4 hover:border-primary-300 hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <ChevronRight className="h-6 w-6 text-gray-600 hover:text-primary-500" />
            </motion.button>
          </div>

          {/* Auto-play indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-center mt-4"
          >
            <span className="text-sm text-white/80 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
              {isAutoPlaying ? '⏸️ Hover to pause' : '▶️ Auto-playing paused'}
            </span>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 20px 40px rgba(255, 107, 53, 0.3)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-xl backdrop-blur-sm border border-white/20"
          >
            Share Your Experience
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;