import React, { useState } from 'react';
import { 
  FaChild, 
  FaPhoneAlt, 
  FaCalendarCheck, 
  FaMapMarkerAlt, 
  FaStar, 
  FaArrowRight,
  FaCheckCircle,
  FaUsers,
  FaGraduationCap,
  FaHandsHelping,
  FaBrain,
  FaComments,
  FaVolumeUp,
  FaBookOpen,
  FaLanguage,
  FaSchool,
  FaHome,
  FaLaptop,
  FaMoneyBillWave,
  FaHeart,
  FaSmile,
  FaLightbulb,
  FaHandPointer,
  FaMicrophone,
  FaHeadphones,
  FaPuzzlePiece,
  FaUsersCog
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const SpeechTherapy = () => {
  const [activeTab, setActiveTab] = useState('what-is-speech');

  // Image URLs (Replace with your actual image imports)
  const images = {
    hero: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    speechTherapy: 'https://bridgesspeechcenter.ae/wp-content/uploads/2024/01/woman-doing-speech-therapy-with-little-boy-her-clinic-1.jpg',
    language: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    pronunciation: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    social: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    clinic: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    success: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    therapy: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    journeyStart: 'https://images.unsplash.com/photo-1541692641319-981cc79ee10a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    journeyProgress: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    journeySuccess: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    communication: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    reading: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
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

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  const keyAreas = [
    {
      icon: <FaVolumeUp className="text-blue-500 text-2xl" />,
      title: "Attend, Behave and Concentrate",
      description: "Attend for long enough, concentrate on one thing at a time, control emotions and behave appropriately.",
      image: images.language
    },
    {
      icon: <FaBookOpen className="text-green-500 text-2xl" />,
      title: "Learn.....Everything!",
      description: "Learn everything…academically, socially, movement, in play, in self-care and self management.",
      image: images.reading
    },
    {
      icon: <FaLanguage className="text-purple-500 text-2xl" />,
      title: "Understanding and Using Language",
      description: "Listening, talking and following instructions effectively.",
      image: images.communication
    },
    {
      icon: <FaMicrophone className="text-amber-500 text-2xl" />,
      title: "Speech, Sounds and Stuttering",
      description: "Using sounds in words and talking smoothly with confidence.",
      image: images.pronunciation
    },
    {
      icon: <FaUsers className="text-teal-500 text-2xl" />,
      title: "Social Engagement",
      description: "Connecting with others, making friends and conversation skills.",
      image: images.social
    },
    {
      icon: <FaPuzzlePiece className="text-pink-500 text-2xl" />,
      title: "Play",
      description: "Playing alone for solitary recreation, or in a group for social interaction.",
      image: images.speechTherapy
    }
  ];

  const developmentalChallenges = [
    {
      icon: <FaMicrophone className="text-blue-500 text-xl" />,
      title: "Pronunciation and talking",
      description: "Listening and hearing speech sounds; saying sounds; linking sounds together into words and sentences; fluency and smoothness of speech; voice quality; phonological awareness skills; sounding out words and spelling."
    },
    {
      icon: <FaLanguage className="text-green-500 text-xl" />,
      title: "Using words and language",
      description: "Saying words; linking words together; using grammar; telling stories; using language socially; writing."
    },
    {
      icon: <FaHeadphones className="text-purple-500 text-xl" />,
      title: "Understanding words and language",
      description: "Understanding what words mean; understanding concepts, sentences and grammatical rules; reading comprehension."
    },
    {
      icon: <FaUsersCog className="text-amber-500 text-xl" />,
      title: "Play and interaction",
      description: "Playing with toys and people; looking; listening and attention and early interaction skills, as well as learning social interaction in employment scenarios."
    }
  ];

  const therapyJourney = [
    {
      step: 1,
      title: "Initial Contact",
      description: "Free 15 minute 'Needs Assessment' call",
      icon: <FaPhoneAlt className="text-white text-xl" />
    },
    {
      step: 2,
      title: "Detailed Assessment",
      description: "Planning call and initial assessment to determine strengths and areas of concern",
      icon: <FaClipboardList className="text-white text-xl" />
    },
    {
      step: 3,
      title: "Regular Therapy",
      description: "Initial treatment to commence intervention, strategies and support",
      icon: <FaHandsHelping className="text-white text-xl" />
    },
    {
      step: 4,
      title: "Progress Review",
      description: "Continuous monitoring and adjustment of therapy plan",
      icon: <FaChartLine className="text-white text-xl" />
    },
    {
      step: 5,
      title: "Monitor Progress",
      description: "Review skills during reduced therapy frequency",
      icon: <FaEye className="text-white text-xl" />
    },
    {
      step: 6,
      title: "Celebrate Wonderful",
      description: "Discharge with celebration of achievements",
      icon: <FaStar className="text-white text-xl" />
    }
  ];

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
      image: images.social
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
      image: images.clinic
    }
  ];

  const fundingOptions = [
    {
      title: "Privately Funded",
      description: "Self-funded therapy sessions",
      features: ["Flexible scheduling", "No waiting lists", "Customized programs"],
      cta: "Learn More",
      color: "bg-gradient-to-r from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      icon: <FaMoneyBillWave className="text-blue-500 text-2xl" />
    },
    {
      title: "NDIS Funded",
      description: "Government funded support",
      features: ["NDIS registered provider", "Plan managed", "Self managed"],
      cta: "Learn More",
      color: "bg-gradient-to-r from-green-50 to-green-100",
      borderColor: "border-green-200",
      icon: <FaCheckCircle className="text-green-500 text-2xl" />
    }
  ];

  const testimonials = [
    {
      name: "Emma's Communication Journey",
      title: "From non-verbal to conversational in 8 months",
      story: "Speech therapy at Kid Sense helped our daughter find her voice. She went from frustration to confidently expressing herself every day.",
      image: images.success,
      rating: 5
    },
    {
      name: "James' Pronunciation Progress",
      title: "Clear speech and confidence gained",
      story: "After struggling with pronunciation, James now speaks clearly and confidently. The therapists were patient and made therapy fun!",
      image: images.pronunciation,
      rating: 5
    },
    {
      name: "Sophia's Social Skills",
      title: "Making friends and thriving socially",
      story: "Social skills therapy helped Sophia connect with peers. She's now making friends and participating in group activities with confidence.",
      image: images.social,
      rating: 5
    }
  ];

  const speechSupports = [
    "Play/social skills", "Attention", "Behaviour", "Fine Motor", "Gross Motor",
    "Literacy", "Organisation", "Writing", "Sensory Processing", "Self Care",
    "School Readiness", "Diagnoses"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-teal-600 via-teal-700 to-blue-800 text-white">
        {/* Animated speech bubbles background */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/10"
              style={{
                width: Math.random() * 80 + 20,
                height: Math.random() * 40 + 20,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                borderRadius: '50% 50% 50% 0'
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, Math.random() * 10 - 5, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 3,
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
            className="max-w-5xl mx-auto"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="lg:w-3/5">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="flex items-center space-x-4 mb-8"
                >
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-400 to-blue-600 flex items-center justify-center shadow-xl">
                      <FaComments className="text-white text-3xl" />
                    </div>
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-teal-300 border-dashed"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                  <div>
                    <h1 className="text-5xl md:text-6xl font-bold">
                      Kid<span className="text-yellow-300">Sense</span>
                    </h1>
                    <p className="text-teal-200 text-lg mt-2">Speech Therapy & Language Development</p>
                  </div>
                </motion.div>

                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-4xl font-bold mb-6"
                >
                  Speech <span className="text-yellow-300">Therapy</span> for Children & Young Adults
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-teal-100 mb-8"
                >
                  Helping children communicate, connect, and thrive through specialized speech pathology.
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
                    className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-teal-900 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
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
                    Book Free Assessment
                  </motion.button>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="lg:w-2/5"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                      <FaStar className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">NDIS Registered</h3>
                  </div>
                  <p className="text-teal-100 mb-6">
                    Functional Capacity Assessments and specialized speech therapy for NDIS participants.
                  </p>
                  <div className="flex items-center space-x-2">
                    <FaCheckCircle className="text-green-300" />
                    <span className="text-sm">Registered NDIS Provider</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-20" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 70C840 80 960 100 1080 100C1200 100 1320 80 1380 70L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f0fdfa"/>
          </svg>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="sticky top-0 z-40 bg-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto space-x-1 py-2">
            {['what-is-speech', 'challenges', 'therapy-journey', 'funding', 'therapy-styles'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-teal-50 hover:text-teal-600'
                }`}
              >
                {tab.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        
        {/* What is Speech Therapy Section */}
        {activeTab === 'what-is-speech' && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-teal-900 mb-6">
                  What is Speech Therapy for Children?
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p className="text-lg">
                    Speech Pathology for children and young adults helps them talk, listen and understand language and social skills for engagement with others across all environments and across the age span to do the things that children and young adults do.
                  </p>
                  <p>
                    It also helps children/young adults identify, understand and communicate about emotions, which in turn helps them to play and engage with others.
                  </p>
                  <p>
                    Whether the child is non-verbal, talks in "gibberish", gets really frustrated when trying to communicate or has limited play and interaction skills, Speech Pathology can help overcome this.
                  </p>
                  <div className="bg-gradient-to-r from-teal-50 to-blue-50 p-6 rounded-xl border-l-4 border-teal-500 mt-6">
                    <p className="italic text-teal-800 font-medium">
                      <FaHeart className="inline text-pink-500 mr-2" />
                      In essence, Speech Pathology makes daily communication, play and engagement with others easier by developing children's skills, arming their parents and educators with strategies to support them at home, and educates teachers to set children up for success in the classroom and home/community environment.
                    </p>
                  </div>
                </div>
              </div>
              
              <motion.div 
                variants={fadeInUp}
                className="relative group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gradient-to-br from-teal-400 to-blue-600 rounded-2xl p-1 shadow-2xl">
                  <div className="bg-white rounded-xl overflow-hidden">
                    <div className="relative h-64 md:h-80 w-full overflow-hidden">
                      <img 
                        src={images.speechTherapy}
                        alt="Children engaged in speech therapy activities"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <FaComments className="text-teal-500" />
                        <span className="text-sm font-medium text-gray-600">Communication Development</span>
                      </div>
                      <p className="text-teal-900 font-semibold">Building Confidence Through Communication</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Key Areas Speech Therapy Helps With */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-bold text-teal-900 mb-8 text-center">
                Key Areas Speech Therapy Helps With
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {keyAreas.map((area, index) => (
                  <motion.div
                    key={index}
                    variants={scaleIn}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="bg-white rounded-xl shadow-lg border border-teal-100 hover:shadow-2xl transition-all overflow-hidden group"
                  >
                    {/* Image Section */}
                    <div className="h-48 overflow-hidden relative">
                      <img 
                        src={area.image}
                        alt={area.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-teal-900/30 to-transparent"></div>
                    </div>
                    
                    {/* Content Section */}
                    <div className="p-6">
                      <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                        {area.icon}
                      </div>
                      <h4 className="font-bold text-teal-800 mb-2">{area.title}</h4>
                      <p className="text-gray-600 text-sm">{area.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Why Speech Therapy? Section */}
            <motion.div 
              variants={fadeInUp}
              className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-teal-900 mb-6 text-center">
                Why Speech Therapy?
              </h3>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4 text-gray-700">
                  <p>
                    Speech Pathology helps children/young adults develop everyday communication, play and social interaction skills across their many environments (including home, childcare, preschool and school, extracurricular activities and employment).
                  </p>
                  <p>
                    Although focused on the child/young adults' skill development, our Speech Pathologists also work closely with the child/young adult's family, and their teachers/carers/ employment colleagues to implement strategies to support the development, or to compensate for skills not yet acquired.
                  </p>
                  <div className="font-semibold text-teal-800 bg-white p-4 rounded-lg border-l-4 border-teal-500">
                    <FaLightbulb className="inline mr-2 text-yellow-500" />
                    Kid Sense Speech Pathology takes the therapy into the everyday world so it's not therapy, it's just life!
                  </div>
                </div>
                <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
                  <img 
                    src={images.communication}
                    alt="Speech therapy in daily life"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-900/40 to-transparent flex items-center p-6">
                    <p className="text-white text-lg font-semibold">Integrating therapy into daily routines</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Developmental Challenges Section */}
        {activeTab === 'challenges' && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-teal-900 mb-8 text-center">
                Common Developmental Challenges Speech Pathology Can Help Your Child Overcome
              </h2>
              
              {/* Hero Image */}
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-10 shadow-xl">
                <img 
                  src={images.language}
                  alt="Speech therapy helping with language development"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-900/60 to-blue-900/40 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">Overcoming Communication Barriers</h3>
                    <p className="text-lg">Building bridges to effective communication</p>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 text-center mb-10 max-w-3xl mx-auto">
                Kid Sense Speech Pathology helps children/young adults overcome developmental challenges in talking, listening, learning (including reading and spelling), playing and engaging socially. At Kid Sense we don't treat a diagnosis, we overcome the hurdles to easy daily life, no matter what life stage the child is experiencing*.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {developmentalChallenges.map((challenge, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className="bg-white p-6 rounded-xl shadow-md border border-teal-100 hover:shadow-2xl transition-all group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-50 to-white flex items-center justify-center shadow-inner group-hover:shadow-lg transition-shadow flex-shrink-0">
                        {challenge.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-teal-800 mb-3">{challenge.title}</h4>
                        <p className="text-gray-600 text-sm">{challenge.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="text-center mt-8 text-gray-500 text-sm">
                * Different skills are required at different ages and stages of education.
              </div>
            </motion.div>

            {/* OT Integration Section */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">
                    Occupational Therapy can help meet Speech Therapy goals
                  </h3>
                  <div className="space-y-4 text-gray-700">
                    <p>
                      Children and young adult's many skills and abilities often develop entwined with others, so you can't tease out one skill from another as they progress.
                    </p>
                    <p>
                      Given the dynamic and interlocking nature of skills development and the ever-changing demands on individuals, many challenges in one area of skill development benefit from both Occupational Therapy and Speech Pathology.
                    </p>
                    <button className="text-blue-700 font-semibold hover:text-blue-900 flex items-center">
                      Read More <FaArrowRight className="ml-2" />
                    </button>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h4 className="font-bold text-blue-800 mb-4">Occupational Therapy can directly help Speech Therapy by developing:</h4>
                  <ul className="space-y-3">
                    {[
                      "Improved Sensory Processing difficulties which then allows them to sit and attend to task for longer",
                      "Enhanced self regulation so they do not get so upset and 'melt down' in the face of a minor upset",
                      "Greater physical ability so the child/young adults sits upright at a table or on the mat"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Speech Therapy Supports */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-bold text-teal-900 mb-8 text-center">
                Speech Therapy can support a child with:
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {speechSupports.map((support, index) => (
                  <div key={index} className="bg-gradient-to-br from-teal-50 to-white p-4 rounded-lg text-center shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
                    <span className="font-medium text-teal-800">{support}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Therapy Journey Section */}
        {activeTab === 'therapy-journey' && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-teal-900 mb-8 text-center">
                Your Speech Therapy Journey
              </h2>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-teal-400 to-blue-600"></div>
                
                <div className="space-y-12">
                  {therapyJourney.map((step, index) => (
                    <motion.div
                      key={step.step}
                      variants={fadeInUp}
                      className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                    >
                      {/* Step Circle */}
                      <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 z-10">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-600 to-blue-700 flex items-center justify-center shadow-lg">
                          {step.icon}
                        </div>
                        <div className="absolute -top-2 -right-2 bg-white text-teal-700 font-bold rounded-full w-8 h-8 flex items-center justify-center shadow">
                          {step.step}
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className={`ml-24 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                        <div className="bg-white p-6 rounded-xl shadow-lg border border-teal-100">
                          <h3 className="font-bold text-teal-800 text-xl mb-2">{step.title}</h3>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Progress Gallery */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-bold text-teal-900 mb-8 text-center">
                Communication Progress Through Therapy
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    image: images.journeyStart,
                    title: "Initial Assessment",
                    description: "Understanding communication strengths and needs"
                  },
                  {
                    image: images.journeyProgress,
                    title: "Regular Sessions",
                    description: "Building communication skills step by step"
                  },
                  {
                    image: images.journeySuccess,
                    title: "Celebrating Success",
                    description: "Confident communication achieved"
                  }
                ].map((item, index) => (
                  <div key={index} className="text-center group">
                    <div className="relative h-48 rounded-xl overflow-hidden mb-4 group-hover:shadow-xl transition-shadow">
                      <img 
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </div>
                    <h4 className="font-bold text-teal-800 mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Funding Options Section */}
        {activeTab === 'funding' && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-teal-900 mb-8 text-center">
                Ways to fund Speech Therapy
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {fundingOptions.map((option, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className={`${option.color} ${option.borderColor} border-2 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all`}
                  >
                    <div className="text-center mb-6">
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-inner">
                          {option.icon}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{option.title}</h3>
                      <p className="text-gray-600">{option.description}</p>
                    </div>
                    
                    <ul className="space-y-3 mb-6">
                      {option.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <FaCheckCircle className={`${index === 0 ? 'text-blue-500' : 'text-green-500'} mr-3`} />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-3 font-bold rounded-lg ${
                        index === 0 
                          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                          : 'bg-gradient-to-r from-green-600 to-green-700 text-white'
                      }`}
                    >
                      {option.cta}
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-r from-teal-600 to-blue-700 rounded-2xl p-8 text-center text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4">
                Contact us for a 15 minute Needs Assessment call
              </h3>
              <div className="text-4xl font-bold mb-6">1800 543 736</div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-teal-900 font-bold py-3 px-8 rounded-full shadow-lg"
              >
                <FaCalendarCheck className="inline mr-2" />
                Book Now
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* Therapy Styles Section */}
        {activeTab === 'therapy-styles' && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-teal-900 mb-8 text-center">
                Choose The Therapy Style That Suits You
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                      <h3 className="text-xl font-bold text-teal-800 mb-3">{style.title}</h3>
                      <p className="text-gray-600 mb-4">{style.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Location Finder */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-teal-900 mb-4">
                    Find a Kid Sense Centre Near You
                  </h3>
                  <p className="text-gray-700 mb-6">
                    With multiple locations across South Australia, we're never too far away. Our state-of-the-art centers are designed to make children feel comfortable and engaged.
                  </p>
                  <div className="space-y-3">
                    {[
                      "Unley Centre",
                      "Morphett Vale Centre",
                      "Walkerville Centre",
                      "Golden Grove Centre",
                      "West Lakes Centre",
                      "Glenelg Centre"
                    ].map((location, index) => (
                      <div key={index} className="flex items-center">
                        <FaMapMarkerAlt className="text-teal-600 mr-3" />
                        <span className="text-gray-800">{location}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h4 className="font-bold text-teal-800 mb-4">Call for a free over the phone needs assessment</h4>
                  <div className="text-3xl font-bold text-teal-600 mb-6">1800 543 736</div>
                  <p className="text-gray-600 mb-6">
                    Speak with one of our experienced speech pathologists who can guide you through the process and answer any questions you may have.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white font-bold py-3 rounded-lg shadow-lg"
                  >
                    <FaPhoneAlt className="inline mr-2" />
                    Call Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Testimonial Slider */}
      <div className="bg-gradient-to-b from-white to-teal-50 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-teal-900 mb-8 text-center">
            Success Stories
          </h3>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            className="pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-2xl shadow-xl p-6 h-full mx-2">
                  <div className="flex flex-col items-center mb-6">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden mb-4">
                      <img 
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="text-center">
                      <h4 className="font-bold text-gray-800 text-lg">{testimonial.name}</h4>
                      <p className="text-gray-600 text-sm">{testimonial.title}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic mb-6">
                    "{testimonial.story}"
                  </p>
                  <div className="flex justify-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-gradient-to-r from-teal-900 to-blue-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/5"
              style={{
                width: Math.random() * 100 + 30,
                height: Math.random() * 100 + 30,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Help Your Child Find Their Voice?
            </h2>
            <p className="text-xl text-teal-200 mb-8 max-w-2xl mx-auto">
              Contact us today for a free 15-minute needs assessment call and take the first step towards confident communication.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-teal-900 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl text-lg"
              >
                <FaPhoneAlt className="inline mr-2" />
                Call 1800 543 736
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-teal-700 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl text-lg"
              >
                <FaCalendarCheck className="inline mr-2" />
                Book Online
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// Custom Icon Components
const FaClipboardList = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
  </svg>
);

const FaChartLine = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 8l-8 8-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FaEye = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

export default SpeechTherapy;