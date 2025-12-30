import React, { useState } from 'react';
import { 
  FaChild, 
  FaPhoneAlt, 
  FaCalendarCheck, 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaClock,
  FaPaperPlane,
  FaCheckCircle,
  FaSchool,
  FaHome,
  FaLaptop,
  FaMoneyBillWave,
  FaGraduationCap,
  FaUser,
  FaBuilding,
  FaDirections
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { toast, Toaster } from 'react-hot-toast';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    contactTime: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Image URLs (Replace with your actual image imports)
  const images = {
    hero: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    contactHero: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    clinic: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    therapy: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    community: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    map: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    success: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const therapyStyles = [
    {
      title: "In Clinic Appointments",
      description: "6 state of the art Centres",
      icon: <FaSchool className="text-blue-600 text-3xl" />,
      color: "from-blue-500 to-blue-700",
      image: images.clinic
    },
    {
      title: "Tele-Therapy",
      description: "Therapy over Video Call",
      icon: <FaLaptop className="text-green-600 text-3xl" />,
      color: "from-green-500 to-green-700",
      image: images.therapy
    },
    {
      title: "In Community",
      description: "Child Care, Preschool, School & Community Visits",
      icon: <FaMapMarkerAlt className="text-purple-600 text-3xl" />,
      color: "from-purple-500 to-purple-700",
      image: images.community
    },
    {
      title: "Budget Therapy",
      description: "Budget conscious therapy on your frequency",
      icon: <FaMoneyBillWave className="text-amber-600 text-3xl" />,
      color: "from-amber-500 to-amber-700",
      image: images.therapy
    },
    {
      title: "In-Education Therapy",
      description: "Options available to Educators",
      icon: <FaGraduationCap className="text-teal-600 text-3xl" />,
      color: "from-teal-500 to-teal-700",
      image: images.community
    }
  ];

  const locations = [
    {
      name: "Unley",
      address: "90 Unley Road, Unley",
      mapLink: "#",
      image: images.map
    },
    {
      name: "Morphett Vale",
      address: "359 Main South Road, Morphett Vale",
      mapLink: "#",
      image: images.map
    },
    {
      name: "Walkerville",
      address: "104 Walkerville Terrace, Walkerville",
      mapLink: "#",
      image: images.map
    },
    {
      name: "Golden Grove",
      address: "Golden Grove Shopping Centre, Shop G38 Corner Grove Way & The Golden Way",
      mapLink: "#",
      image: images.map
    },
    {
      name: "West Lakes",
      address: "111 West Lakes Boulevard, West Lakes",
      mapLink: "#",
      image: images.map
    },
    {
      name: "Glenelg",
      address: "Glenelg, South Australia",
      mapLink: "#",
      image: images.map
    }
  ];

  const contactTimes = [
    "Morning (8am - 12pm)",
    "Afternoon (12pm - 4pm)",
    "Evening (4pm - 6pm)",
    "Weekends",
    "Any time"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Message sent successfully! We will contact you shortly.', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#10b981',
          color: '#fff',
        },
      });

      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        contactTime: '',
        message: ''
      });

    } catch (error) {
      toast.error('Failed to send message. Please try again.', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#ef4444',
          color: '#fff',
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Toaster />

      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-800 text-white">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.85), rgba(67, 56, 202, 0.85)), url(${images.contactHero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="flex items-center justify-center space-x-3 mb-6"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/20 to-transparent border-2 border-white/30 flex items-center justify-center">
                <FaChild className="text-white text-2xl" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold">
                Kid<span className="text-yellow-300">Sense</span>
              </h1>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-4xl font-bold mb-6"
            >
              Contact <span className="text-yellow-300">Us</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
            >
              Get in touch for functional capacity assessments and occupational therapy for NDIS participants
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                href="tel:1800543736"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center"
              >
                <FaPhoneAlt className="inline mr-2" />
                1800 543 736
              </motion.a>
              <motion.a
                href="#contact-form"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center"
              >
                <FaPaperPlane className="inline mr-2" />
                Send Message
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-20" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 70C840 80 960 100 1080 100C1200 100 1320 80 1380 70L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f3f4f6"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-12">
              <h2 className="text-3xl font-bold text-blue-900 mb-8">
                Kid Sense Child Development
              </h2>
              
              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaEnvelope className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-700 mb-1">Email Address</h3>
                    <a 
                      href="mailto:kidsense@childdevelopment.com.au" 
                      className="text-blue-600 hover:text-blue-800 font-medium text-lg"
                    >
                      kidsense@childdevelopment.com.au
                    </a>
                    <p className="text-gray-500 text-sm mt-1">We typically respond within 24 hours</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaPhoneAlt className="text-green-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-700 mb-1">Phone Number</h3>
                    <a 
                      href="tel:1800543736" 
                      className="text-blue-600 hover:text-blue-800 font-medium text-lg"
                    >
                      1800 543 736
                    </a>
                    <p className="text-gray-500 text-sm mt-1">Free 15-minute needs assessment call</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaBuilding className="text-purple-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-700 mb-1">Mailing Address</h3>
                    <p className="text-gray-700">
                      PO Box 1132<br />
                      NORTH ADELAIDE SA 5006
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaClock className="text-amber-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-700 mb-1">Clinic Opening Hours</h3>
                    <p className="text-gray-700 font-medium">
                      Weekdays 8:15 am - 5:15 pm
                    </p>
                    <p className="text-gray-500 text-sm mt-1">Emergency after-hours support available</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Location Images */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Our Clinic Environment</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-40 rounded-lg overflow-hidden group">
                  <img 
                    src={images.clinic}
                    alt="Kid Sense Clinic"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-3">
                    <p className="text-white text-sm font-medium">Modern Therapy Rooms</p>
                  </div>
                </div>
                <div className="relative h-40 rounded-lg overflow-hidden group">
                  <img 
                    src={images.success}
                    alt="Therapy Session"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-3">
                    <p className="text-white text-sm font-medium">Child-Friendly Environment</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            id="contact-form"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-2">Get in touch</h2>
              <p className="text-gray-600 mb-6">* indicates required field</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaUser className="text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaPhoneAlt className="text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Your Phone Number"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaEnvelope className="text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Your Email Address"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Best Time to Contact */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Best Times to Contact?
                  </label>
                  <select
                    name="contactTime"
                    value={formData.contactTime}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                  >
                    <option value="">Select best time to contact</option>
                    {contactTimes.map((time, index) => (
                      <option key={index} value={time}>{time}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us about your child's needs and how we can help..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all ${
                    isSubmitting 
                      ? 'bg-blue-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
                  } text-white shadow-lg hover:shadow-xl flex items-center justify-center`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="inline mr-2" />
                      Send Message
                    </>
                  )}
                </motion.button>

                {/* Privacy Note */}
                <p className="text-gray-500 text-sm text-center">
                  Your information is secure and will only be used to contact you about our services.
                </p>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Therapy Styles Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Choose The Therapy Style That Suits You
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Flexible therapy options to meet your family's unique needs and preferences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {therapyStyles.map((style, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all group"
              >
                <div className={`h-2 bg-gradient-to-r ${style.color}`}></div>
                <div className="p-6 text-center">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gray-50 to-white shadow-inner mb-4 mx-auto group-hover:shadow-lg transition-shadow">
                    {style.icon}
                  </div>
                  <h3 className="text-xl font-bold text-blue-800 mb-3">{style.title}</h3>
                  <p className="text-gray-600">{style.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-3xl p-8 md:p-12 text-center shadow-2xl overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Call for a free over the phone needs assessment
            </h2>
            <div className="text-5xl md:text-6xl font-bold mb-8 text-yellow-300">1800 543 736</div>
            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Speak with one of our experienced therapists who can guide you through the process and answer any questions you may have.
            </p>
            <motion.a
              href="tel:1800543736"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl text-lg"
            >
              <FaPhoneAlt className="inline mr-2" />
              Call Now
            </motion.a>
          </div>
        </motion.div>

        {/* Locations Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-10 text-center">
            Find a Kid Sense Centre Near You
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((location, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all group"
              >
                {/* Location Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={location.image}
                    alt={`Kid Sense ${location.name} Centre`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {location.name}
                  </div>
                </div>

                {/* Location Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{location.name} Centre</h3>
                  <p className="text-gray-600 mb-4">{location.address}</p>
                  
                  <div className="flex items-center space-x-3">
                    <a
                      href={location.mapLink}
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    >
                      <FaDirections className="mr-2" />
                      View map
                    </a>
                    <a
                      href={`tel:1800543736`}
                      className="inline-flex items-center text-green-600 hover:text-green-800 font-medium"
                    >
                      <FaPhoneAlt className="mr-2" />
                      Call centre
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">
            Our Locations in South Australia
          </h3>
          
          <div className="relative h-64 md:h-96 rounded-xl overflow-hidden border border-gray-200">
            {/* This would be your actual map component or embedded Google Maps */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
              <div className="text-center">
                <FaMapMarkerAlt className="text-blue-600 text-5xl mx-auto mb-4" />
                <p className="text-blue-800 font-bold text-xl">Kid Sense Locations Map</p>
                <p className="text-gray-600">Multiple centers across South Australia</p>
              </div>
              
              {/* Map location markers (simulated) */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-lg border-2 border-white"
                  style={{
                    left: `${20 + (i * 15)}%`,
                    top: `${30 + (Math.sin(i) * 20)}%`,
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {locations[i]?.name || `Centre ${i + 1}`}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
            {locations.map((location, index) => (
              <div key={index} className="text-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-2"></div>
                <span className="text-sm font-medium text-gray-700">{location.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Contact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-green-600 to-teal-700 text-white rounded-2xl p-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Need Immediate Assistance?</h3>
              <p className="text-green-100">Our team is ready to help you with any urgent inquiries.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="tel:1800543736"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-green-700 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center"
              >
                <FaPhoneAlt className="inline mr-2" />
                Emergency Contact
              </motion.a>
              <motion.a
                href="mailto:kidsense@childdevelopment.com.au"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-800/50 border border-green-400 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center"
              >
                <FaEnvelope className="inline mr-2" />
                Email Urgent
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactUs;