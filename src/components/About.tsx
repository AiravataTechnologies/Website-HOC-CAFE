import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Zap, Users, Award } from 'lucide-react';

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Heart,
      title: 'Healthy Ingredients',
      description: 'Fresh, organic ingredients sourced locally for maximum nutrition and flavor.',
    },
    {
      icon: Zap,
      title: 'Fast Service',
      description: 'Quick preparation without compromising on quality or taste.',
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'Building a healthier community one meal at a time.',
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Award-winning recipes crafted by expert chefs.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-brown-800 mb-4">
            About HOC CAFE
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We believe that healthy eating shouldn't mean sacrificing taste or convenience. 
            Our mission is to revolutionize fast food by creating delicious, nutritious meals 
            that fuel your body and satisfy your cravings.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Our Story"
              className="rounded-lg shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-brown-800">
              Our Story
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Founded in 2020, HOC CAFE emerged from a simple idea: healthy food should be 
              fast, affordable, and incredibly delicious. Our founders, passionate about 
              nutrition and culinary excellence, set out to create a new dining experience 
              that would change how people think about fast food.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we're proud to serve our community with fresh, locally-sourced 
              ingredients, innovative recipes, and a commitment to sustainability. Every 
              dish we serve is crafted with love, attention to detail, and a dedication 
              to your health and happiness.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                <feature.icon className="h-6 w-6 text-primary-500" />
              </div>
              <h4 className="text-xl font-display font-bold text-brown-800 mb-2">
                {feature.title}
              </h4>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;