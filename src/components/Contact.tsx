import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Calendar, Star, Coffee, Leaf, Heart, X, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    reservationDate: '',
    reservationTime: '',
    guests: '2',
  });

  const [activeTab, setActiveTab] = useState('contact');
  const [isVisible, setIsVisible] = useState(false);
  const [headerLoaded, setHeaderLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  useEffect(() => {
    // Header loading animation
    const timer = setTimeout(() => {
      setHeaderLoaded(true);
    }, 500);

    const visibilityTimer = setTimeout(() => {
      setIsVisible(true);
    }, 800);
    
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer);
      clearTimeout(visibilityTimer);
    };
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', formData);
    
    // Set popup message based on active tab
    if (activeTab === 'contact') {
      setPopupMessage('Thank you for your message! We\'ll get back to you within 24 hours.');
    } else {
      setPopupMessage('Your reservation has been confirmed! We\'ll send you a confirmation email shortly.');
    }
    
    setFormData({
      name: '',
      email: '',
      message: '',
      reservationDate: '',
      reservationTime: '',
      guests: '2',
    });
    setIsSubmitting(false);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  const floatingIcons = [
    { icon: Coffee, delay: 0, duration: 6 },
    { icon: Leaf, delay: 2, duration: 8 },
    { icon: Heart, delay: 4, duration: 7 },
    { icon: Star, delay: 1, duration: 9 },
  ];

  return (
    <section id="contact" className="relative min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white overflow-hidden">
      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-4 shadow-2xl transform animate-scale-in">
            <div className="text-center">
              <div className="mb-4">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto animate-bounce" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Success!</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{popupMessage}</p>
              <button
                onClick={closePopup}
                className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-orange-300/30 to-yellow-300/30 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 50}px, ${mousePosition.y * 50}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-yellow-400/30 to-orange-400/30 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${-mousePosition.x * 30}px, ${-mousePosition.y * 30}px)`,
            transition: 'transform 0.3s ease-out',
            animationDelay: '2s'
          }}
        />
        
        {/* Floating Icons */}
        {floatingIcons.map((item, index) => (
          <div
            key={index}
            className="absolute opacity-10"
            style={{
              left: `${20 + index * 20}%`,
              top: `${15 + index * 15}%`,
              animation: `float ${item.duration}s ease-in-out infinite`,
              animationDelay: `${item.delay}s`
            }}
          >
            <item.icon className="w-8 h-8 text-orange-500" />
          </div>
        ))}
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-full blur-xl animate-bounce" style={{animationDuration: '3s'}} />
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-br from-orange-400/20 to-yellow-400/20 rounded-full blur-xl animate-bounce" style={{animationDuration: '4s', animationDelay: '1s'}} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with Loading Animation */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className={`flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-100 to-yellow-100 backdrop-blur-sm rounded-full px-6 py-3 border border-orange-200 shadow-lg transform transition-all duration-1000 ${
              headerLoaded ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'
            }`}>
              {!headerLoaded ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-600"></div>
              ) : (
                <Mail className="w-5 h-5 text-orange-600" />
              )}
              <span className="text-orange-700 font-semibold">
                {headerLoaded ? "Let's Connect" : "Loading..."}
              </span>
            </div>
          </div>
          
          <div className={`transform transition-all duration-1000 delay-200 ${
            headerLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-orange-600 via-yellow-600 to-orange-700 bg-clip-text text-transparent mb-4">
              {headerLoaded ? (
                <span className="inline-block animate-fade-in-up">Get In Touch</span>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <div className="h-12 w-32 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-lg animate-pulse"></div>
                  <div className="h-12 w-24 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-lg animate-pulse"></div>
                  <div className="h-12 w-28 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-lg animate-pulse"></div>
                </div>
              )}
            </h2>
          </div>
          
          <div className={`transform transition-all duration-1000 delay-400 ${
            headerLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
              {headerLoaded ? (
                "Have questions about our menu, want to make a reservation, or just want to say hello? We'd love to hear from you!"
              ) : (
                <div className="space-y-2">
                  <div className="h-6 bg-gray-200 rounded-lg animate-pulse mx-auto" style={{width: '80%'}}></div>
                  <div className="h-6 bg-gray-200 rounded-lg animate-pulse mx-auto" style={{width: '60%'}}></div>
                </div>
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div 
            className={`transform transition-all duration-1000 delay-600 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-orange-200/50 shadow-2xl hover:shadow-3xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <MapPin className="w-6 h-6 text-orange-600 mr-3" />
                Visit Us
              </h3>
              
              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    title: "Address",
                    content: (
                      <>
                        123 Health Street<br />
                        Wellness District<br />
                        Healthy City, HC 12345
                      </>
                    )
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    content: "(555) 123-4567"
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    content: "hello@hoccafe.com"
                  },
                  {
                    icon: Clock,
                    title: "Hours",
                    content: (
                      <>
                        Mon - Fri: 7:00 AM - 9:00 PM<br />
                        Sat: 8:00 AM - 10:00 PM<br />
                        Sun: 8:00 AM - 8:00 PM
                      </>
                    )
                  }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-start space-x-3 p-4 rounded-xl bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200/50 hover:border-orange-300 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105 group"
                  >
                    <div className="p-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300">
                      <item.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Enhanced Map */}
              <div className="mt-6 rounded-xl overflow-hidden shadow-2xl border border-orange-200/50 hover:border-orange-300 transition-all duration-300 hover:shadow-3xl relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3d30a61%3A0xab562443cedf4f5a!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1635959742000!5m2!1sen!2sus"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div 
            className={`transform transition-all duration-1000 delay-800 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-orange-200/50 shadow-2xl hover:shadow-3xl transition-all duration-300">
              {/* Tab Navigation */}
              <div className="flex mb-6 bg-orange-50/80 rounded-xl p-1 backdrop-blur-sm border border-orange-200/50">
                {['contact', 'reservation'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 px-4 font-semibold rounded-lg transition-all duration-300 ${
                      activeTab === tab
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg transform scale-105'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                    }`}
                  >
                    {tab === 'contact' ? 'Contact Us' : 'Make a Reservation'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/70 border border-orange-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 hover:bg-white/90 hover:border-orange-300"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/70 border border-orange-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 hover:bg-white/90 hover:border-orange-300"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {activeTab === 'reservation' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl border border-orange-200/50">
                    <div>
                      <label htmlFor="reservationDate" className="block text-sm font-semibold text-gray-700 mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        id="reservationDate"
                        name="reservationDate"
                        value={formData.reservationDate}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white/70 border border-orange-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 hover:bg-white/90"
                      />
                    </div>
                    <div>
                      <label htmlFor="reservationTime" className="block text-sm font-semibold text-gray-700 mb-2">
                        Time
                      </label>
                      <input
                        type="time"
                        id="reservationTime"
                        name="reservationTime"
                        value={formData.reservationTime}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white/70 border border-orange-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 hover:bg-white/90"
                      />
                    </div>
                    <div>
                      <label htmlFor="guests" className="block text-sm font-semibold text-gray-700 mb-2">
                        Guests
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/70 border border-orange-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 hover:bg-white/90"
                      >
                        {[...Array(8)].map((_, i) => (
                          <option key={i + 1} value={i + 1} className="bg-white">
                            {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-white/70 border border-orange-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 hover:bg-white/90 hover:border-orange-300 resize-none"
                    placeholder={activeTab === 'contact' ? 'Tell us how we can help you...' : 'Any special requests or dietary requirements?'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2 group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      {activeTab === 'contact' ? (
                        <>
                          <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                          <span>Send Message</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                          <span>Make Reservation</span>
                        </>
                      )}
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scale-in {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        
        input:focus, textarea:focus, select:focus {
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
        }
        
        .group:hover input,
        .group:hover textarea {
          transform: translateY(-1px);
        }
        
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </section>
  );
};

export default Contact;