import React from 'react';
import { 
  FaChild, 
  FaPhoneAlt, 
  FaCalendarCheck, 
  FaMapMarkerAlt, 
  FaStar, 
  FaUsers,
  FaHeart,
  FaGraduationCap,
  FaHandsHelping,
  FaBrain,
  FaGlobe,
  FaShieldAlt,
  FaHome,
  FaSchool,
  FaLaptop,
  FaMoneyBillWave,
  FaRocket,
  FaLightbulb,
  FaHandHoldingHeart,
  FaBullseye
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const AboutUs = () => {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  const therapyStyles = [
    {
      title: "In Clinic Appointments",
      description: "6 state of the art Centres",
      icon: <FaSchool className="text-blue-600 text-3xl" />,
      color: "from-blue-500 to-blue-700"
    },
    {
      title: "Tele-Therapy",
      description: "Therapy over Video Call",
      icon: <FaLaptop className="text-green-600 text-3xl" />,
      color: "from-green-500 to-green-700"
    },
    {
      title: "In Community",
      description: "Child Care, Preschool, School & Community Visits",
      icon: <FaMapMarkerAlt className="text-purple-600 text-3xl" />,
      color: "from-purple-500 to-purple-700"
    },
    {
      title: "Budget Therapy",
      description: "Budget conscious therapy on your frequency",
      icon: <FaMoneyBillWave className="text-amber-600 text-3xl" />,
      color: "from-amber-500 to-amber-700"
    },
    {
      title: "In-Education Therapy",
      description: "Options available to Educators",
      icon: <FaGraduationCap className="text-teal-600 text-3xl" />,
      color: "from-teal-500 to-teal-700"
    }
  ];

  const therapyValues = [
    {
      icon: <FaGlobe className="text-blue-500 text-2xl" />,
      title: "Cultural Inclusivity",
      description: "Embracing diversity and cultural differences in all our practices"
    },
    {
      icon: <FaBrain className="text-purple-500 text-2xl" />,
      title: "Neuro Diverse Approach",
      description: "Celebrating and supporting neurodiversity in all our approaches"
    },
    {
      icon: <FaShieldAlt className="text-green-500 text-2xl" />,
      title: "Trauma Informed Practice",
      description: "Creating safe, supportive environments for healing and growth"
    },
    {
      icon: <FaChild className="text-pink-500 text-2xl" />,
      title: "Child Safe Environment",
      description: "Prioritizing safety and wellbeing in every interaction"
    }
  ];

  const keyFacts = [
    { number: "25+", label: "Years of Experience", icon: <FaStar /> },
    { number: "40+", label: "Experienced Therapists", icon: <FaUsers /> },
    { number: "6", label: "Metropolitan Clinics", icon: <FaMapMarkerAlt /> },
    { number: "1998", label: "Year Founded", icon: <FaRocket /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/10"
              style={{
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, Math.random() * 10 - 5, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="lg:w-1/2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="flex items-center space-x-4 mb-8"
                >
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center shadow-xl">
                      <FaChild className="text-white text-3xl" />
                    </div>
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-blue-300 border-dashed"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                  <div>
                    <h1 className="text-5xl md:text-6xl font-bold">
                      Kid<span className="text-yellow-300">Sense</span>
                    </h1>
                    <p className="text-blue-200 text-lg mt-2">Child Development Corporation</p>
                  </div>
                </motion.div>

                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-4xl font-bold mb-6"
                >
                  About <span className="text-yellow-300">Kid Sense</span>
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-blue-100 mb-8"
                >
                  Your trusted partner in pediatric Occupational Therapy, Speech Therapy, 
                  and Functional Capacity Assessments since 1998.
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
                  >
                    <FaPhoneAlt className="inline mr-2" />
                    1800 543 736
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/20 backdrop-blur-sm text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all border border-white/30"
                  >
                    <FaCalendarCheck className="inline mr-2" />
                    Book Assessment
                  </motion.button>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="lg:w-1/2"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl">
                  <h3 className="text-2xl font-bold mb-4">Our Commitment</h3>
                  <p className="text-blue-100 mb-6">
                    "Our team are committed to Improving daily function, no matter where we deliver therapy."
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                      <FaHandsHelping className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">NDIS Registered Provider</p>
                      <p className="text-sm text-blue-200">Functional Capacity Assessments</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-20" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 70C840 80 960 100 1080 100C1200 100 1320 80 1380 70L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f3f4f6"/>
          </svg>
        </div>
      </div>

      {/* Key Facts Section */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {keyFacts.map((fact, index) => (
            <motion.div
              key={index}
              variants={scaleIn}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 mb-4 mx-auto">
                <div className="text-blue-600 text-2xl">
                  {fact.icon}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-900 mb-2">{fact.number}</div>
                <div className="text-gray-600 font-medium">{fact.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Who Are We Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              Who <span className="text-blue-600">Are We?</span>
            </h2>
            <div className="space-y-4 text-gray-700">
              <p className="text-lg">
                Founded in <span className="font-semibold text-blue-700">1998 by Joanna Buttfield (Occupational Therapist)</span>, Kid Sense began with a vision to overcome life's challenges, believing in the importance of small steps.
              </p>
              <p>
                Evolving from a single clinic, we now proudly offer therapy from <span className="font-semibold">six metropolitan clinics</span>, as well as community (home and school/preschool). Our dedicated team now also offer educator-focused supports.
              </p>
              <p>
                We are now one of Adelaide's <span className="font-semibold">longest-standing private provider</span> of paediatric Occupational Therapy and Speech Therapy, with a team of <span className="font-semibold">40+ experienced therapists</span> across six metropolitan clinics and the surrounding community.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-500 mt-6">
                <p className="italic text-blue-800 font-medium">
                  "We focus on improving functional skills through tailored home/education setting recommendations to support developmental progress between appointments."
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl p-1 shadow-2xl">
              <div className="bg-white rounded-xl p-8">
                {/* Vision Card */}
                <div className="mb-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                      <FaLightbulb className="text-white text-xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-blue-900">Our Vision</h3>
                  </div>
                  <p className="text-gray-700">
                    At Kid Sense, we recognise the challenges parents and educators face in today's digital age and strive to provide support and knowledge, allowing them to feel supported and confident in delivering the 'best fit' child and young adult centered support.
                  </p>
                </div>

                {/* Mission Card */}
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                      <FaBullseye className="text-white text-xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-blue-900">Our Mission</h3>
                  </div>
                  <p className="text-gray-700">
                    We believe in holistic child development (of all surrounding the child/young adults), and our approach aims to integrate therapy seamlessly into daily life, making a meaningful and functional impact well beyond traditional therapy appointments.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 opacity-20"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-teal-500 opacity-20"
            />
          </motion.div>
        </div>

        {/* Our Approach Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              We turn <span className="text-yellow-500">Worry</span> into{' '}
              <span className="text-green-500">Wonderful</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              With playful games, passionate staff and education of parents, carers and educators.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg text-center"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mx-auto mb-6">
                <FaHeart className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Playful Games</h3>
              <p className="text-gray-700">Engaging activities that make therapy fun and effective</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow-lg text-center"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center mx-auto mb-6">
                <FaUsers className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Passionate Staff</h3>
              <p className="text-gray-700">Dedicated therapists committed to your child's success</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg text-center"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mx-auto mb-6">
                <FaGraduationCap className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Comprehensive Education</h3>
              <p className="text-gray-700">Empowering parents and educators with knowledge and tools</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Therapy Values */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-10 text-center">
            Our <span className="text-blue-600">Therapy Values</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {therapyValues.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-50 to-white flex items-center justify-center mb-4 shadow-inner">
                  {value.icon}
                </div>
                <h3 className="font-bold text-blue-800 text-lg mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-8 mt-12 text-center shadow-xl"
          >
            <div className="flex items-center justify-center space-x-3 mb-4">
              <FaHandHoldingHeart className="text-yellow-300 text-3xl" />
              <h3 className="text-2xl font-bold">In every interaction we ask:</h3>
            </div>
            <p className="text-2xl font-semibold italic">
              "How can we improve the child's daily life, not what therapy can we offer?"
            </p>
          </motion.div>
        </motion.div>

        {/* Therapy Styles */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Choose The Therapy Style That Suits You
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Flexible options to meet your family's unique needs and preferences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {therapyStyles.map((style, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all"
              >
                <div className={`h-2 bg-gradient-to-r ${style.color}`}></div>
                <div className="p-6 text-center">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-gray-50 to-white shadow-inner mb-4 mx-auto">
                    {style.icon}
                  </div>
                  <h3 className="text-xl font-bold text-blue-800 mb-3">{style.title}</h3>
                  <p className="text-gray-600">{style.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-8 md:p-12 text-center shadow-2xl overflow-hidden"
        >
          {/* Animated background circles */}
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white/5 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/5 translate-x-1/3 translate-y-1/3"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Call for a free over the phone needs assessment
            </h2>
            <div className="text-5xl md:text-6xl font-bold mb-8 text-yellow-300">1800 543 736</div>
            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Speak with one of our experienced therapists to discuss your child's needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl text-lg"
              >
                <FaPhoneAlt className="inline mr-2" />
                Call Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/20 backdrop-blur-sm text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl text-lg border border-white/30"
              >
                <FaCalendarCheck className="inline mr-2" />
                Book Online
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;