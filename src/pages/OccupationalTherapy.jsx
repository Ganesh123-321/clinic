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
  FaRunning,
  FaEye,
  FaHeart,
  FaComments,
  FaSchool,
  FaHome,
  FaLaptop,
  FaMoneyBillWave,
  FaHandPointer,
  FaImage,
  FaSmile,
  FaThumbsUp
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const OccupationalTherapy = () => {
  const [activeTab, setActiveTab] = useState('what-is-ot');

  
  const images = {
    hero: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    whatIsOT: 'https://plus.unsplash.com/premium_photo-1750767147559-3be3de61060c?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    fineMotor: 'https://images.unsplash.com/photo-1593069567131-53a0614dde1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    grossMotor: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    sensory: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    executive: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    visual: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    selfCare: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    clinic: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    therapy: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    success: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    community: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    journeyStart: 'https://images.unsplash.com/photo-1541692641319-981cc79ee10a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    journeyProgress: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    journeySuccess: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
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

  const skillAreas = [
    {
      icon: <FaHandPointer className="text-blue-500 text-2xl" />,
      title: "Finger skills (Fine Motor Skills)",
      description: "Pencil and scissor skills, opening lunch bags, manipulating toothbrushes, tying shoelaces.",
      image: images.fineMotor
    },
    {
      icon: <FaRunning className="text-green-500 text-2xl" />,
      title: "Whole body skills (Gross Motor Skills)",
      description: "Running, jumping, swimming, bike riding, ball skills, posture at the table.",
      image: images.grossMotor
    },
    {
      icon: <FaBrain className="text-purple-500 text-2xl" />,
      title: "Sensory Processing",
      description: "Sensory reactions impacting attention, concentration, behaviour, emotional control, and learning.",
      image: images.sensory
    },
    {
      icon: <FaGraduationCap className="text-amber-500 text-2xl" />,
      title: "Executive Functioning",
      description: "Mental skills including working memory, flexible thinking, multitasking, and self-control.",
      image: images.executive
    },
    {
      icon: <FaEye className="text-indigo-500 text-2xl" />,
      title: "Visual Processing",
      description: "Interpreting visual information for literacy, puzzles, and visual discrimination.",
      image: images.visual
    },
    {
      icon: <FaHeart className="text-pink-500 text-2xl" />,
      title: "Self-Care",
      description: "Daily life skills such as dressing, toileting, hygiene, eating, and sleeping.",
      image: images.selfCare
    },
    {
      icon: <FaUsers className="text-teal-500 text-2xl" />,
      title: "Self-Management",
      description: "General organisation, time management, money skills, and following schedules.",
      image: images.executive
    },
    {
      icon: <FaComments className="text-red-500 text-2xl" />,
      title: "Social Skills",
      description: "Play skills, friendship building, conversation, and social interaction.",
      image: images.community
    }
  ];

  const therapyJourney = [
    {
      step: 1,
      title: "Initial Contact",
      description: "Free 15 minute 'Needs Assessment' call",
      icon: <FaPhoneAlt className="text-white text-xl" />,
      image: images.journeyStart
    },
    {
      step: 2,
      title: "Detailed Assessment",
      description: "Initial assessment to determine strengths and areas of concern",
      icon: <FaClipboardList className="text-white text-xl" />,
      image: images.journeyStart
    },
    {
      step: 3,
      title: "Regular Therapy",
      description: "Ongoing sessions working towards 'Wonderful'",
      icon: <FaHandsHelping className="text-white text-xl" />,
      image: images.journeyProgress
    },
    {
      step: 4,
      title: "Progress Review",
      description: "Continuous monitoring and adjustment of therapy plan",
      icon: <FaChartLine className="text-white text-xl" />,
      image: images.journeyProgress
    },
    {
      step: 5,
      title: "Monitor Progress",
      description: "Review skills during reduced therapy frequency",
      icon: <FaEye className="text-white text-xl" />,
      image: images.journeyProgress
    },
    {
      step: 6,
      title: "Celebrate Wonderful",
      description: "Discharge with celebration of achievements",
      icon: <FaStar className="text-white text-xl" />,
      image: images.journeySuccess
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
      name: "Sarah's Journey",
      title: "From worried to wonderful in 6 months",
      story: "Kid Sense Occupational Therapy transformed our son's ability to concentrate in school. The therapists were amazing and truly understood his needs.",
      image: images.success,
      rating: 5
    },
    {
      name: "Michael's Progress",
      title: "Fine motor skills development",
      story: "After just 3 months of therapy, Michael's writing improved dramatically. He's now confident in school activities and can tie his own shoes. The personalized approach made all the difference!",
      image: images.fineMotor,
      rating: 5
    },
    {
      name: "Emma's Breakthrough",
      title: "Social skills and interaction",
      story: "Emma went from being shy to making friends at school. The social skills therapy made a huge difference in her confidence and ability to communicate with peers.",
      image: images.community,
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Banner with Image */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-800 text-white">
        {/* Background Image with Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.85), rgba(67, 56, 202, 0.85)), url(${images.hero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        {/* Animated floating elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/10"
              style={{
                width: Math.random() * 80 + 20,
                height: Math.random() * 80 + 20,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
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
            className="max-w-4xl mx-auto text-center"
          >
            <div className="flex items-center justify-center space-x-3 mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-white/20 to-transparent border-2 border-white/30 flex items-center justify-center"
              >
                <FaChild className="text-white text-2xl" />
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl font-bold"
              >
                Kid<span className="text-yellow-300">Sense</span>
              </motion.h1>
            </div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-4xl font-bold mb-6"
            >
              Occupational Therapy for Children & Young Adults
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
            >
              Turning "Worried into Wonderful" - Helping children reach their full potential through specialized occupational therapy
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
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
                className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                <FaCalendarCheck className="inline mr-2" />
                Book Free Assessment
              </motion.button>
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

      {/* Navigation Tabs */}
      <div className="sticky top-0 z-40 bg-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto space-x-1 py-2">
            {['what-is-ot', 'developmental-challenges', 'therapy-journey', 'funding', 'therapy-styles'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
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
        
        {/* What is Occupational Therapy Section */}
        {activeTab === 'what-is-ot' && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            {/* Main Content with Image */}
            <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-6">
                  What is Occupational Therapy for Children?
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p className="text-lg">
                    Occupational Therapy helps children and young adults engage in everyday activities and tasks demanded of them across all environments, and across all ages and stages of development.
                  </p>
                  <p>
                    Be it playing and interacting with friends, to being ready to learn and attend, to using skillful movement (e.g. writing, manipulating objects or running and jumping) to self care skills (e.g. hygiene, eating, sleeping, being organised), Occupational Therapy can help.
                  </p>
                  <div className="italic text-blue-700 border-l-4 border-blue-500 pl-4 py-2 bg-blue-50 rounded-r-lg">
                    <FaHeart className="inline text-pink-500 mr-2" />
                    In essence, Occupational Therapy makes life easier for children and young adults, their parents, their teachers/carers and their family. At Kid Sense, we turn Worried into Wonderful, so children and young adults can be the best they can be and families can spend more time enjoying them and less time worrying.
                  </div>
                </div>
              </div>
              
              {/* Image Section */}
              <motion.div 
                variants={fadeInUp}
                className="relative group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl p-1 shadow-2xl">
                  <div className="bg-white rounded-xl overflow-hidden">
                    <div className="relative h-64 md:h-80 w-full overflow-hidden">
                      <img 
                        src={images.whatIsOT}
                        alt="Children enjoying occupational therapy activities"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <FaImage className="text-blue-500" />
                        <span className="text-sm font-medium text-gray-600">Therapy in Action</span>
                      </div>
                      <p className="text-blue-900 font-semibold">Learning Through Play & Engagement</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Key Areas OT Helps With */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">
                Key Areas Occupational Therapy Helps With
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Attend, Behave and Concentrate",
                    description: "Attend for long enough, concentrate on one thing at a time, control emotions and behave appropriately.",
                    image: images.sensory,
                    icon: <FaCheckCircle className="text-blue-600 text-xl" />
                  },
                  {
                    title: "Learn.....Everything!",
                    description: "Learn everything…academically, socially, movement, in play, in self-care and self management.",
                    image: images.therapy,
                    icon: <FaGraduationCap className="text-blue-600 text-xl" />
                  },
                  {
                    title: "Social Engagement",
                    description: "Connecting with others, making friends and conversation skills.",
                    image: images.community,
                    icon: <FaUsers className="text-blue-600 text-xl" />
                  },
                  {
                    title: "Play",
                    description: "Playing alone for solitary recreation, or in a group for social interaction.",
                    image: images.whatIsOT,
                    icon: <FaSmile className="text-blue-600 text-xl" />
                  }
                ].map((area, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="bg-white rounded-xl shadow-lg border border-blue-100 hover:shadow-2xl transition-all overflow-hidden group"
                  >
                    {/* Image Section */}
                    <div className="h-40 overflow-hidden relative">
                      <img 
                        src={area.image}
                        alt={area.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent"></div>
                    </div>
                    
                    {/* Content Section */}
                    <div className="p-6">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                        {area.icon}
                      </div>
                      <h4 className="font-bold text-blue-800 mb-2">{area.title}</h4>
                      <p className="text-gray-600 text-sm">{area.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Image Gallery Section */}
            <motion.div 
              variants={fadeInUp}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">
                Our Therapy Environment
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    image: images.clinic,
                    title: "State-of-the-art Clinic",
                    description: "Modern facilities designed for children"
                  },
                  {
                    image: images.fineMotor,
                    title: "Fine Motor Activities",
                    description: "Specialized equipment for skill development"
                  },
                  {
                    image: images.sensory,
                    title: "Sensory Integration",
                    description: "Safe spaces for sensory exploration"
                  }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ y: -5 }}
                    className="relative group overflow-hidden rounded-lg"
                  >
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <p className="text-white font-semibold text-lg">{item.title}</p>
                      <p className="text-white/90 text-sm">{item.description}</p>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/40 to-transparent">
                      <p className="text-white font-semibold">{item.title}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Why Occupational Therapy? */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Why Occupational Therapy?</h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  Occupational Therapy helps children and young adults develop the everyday skills needed across their many environments (child care, preschool, school, swim class, sports practice, employment). In doing so, they work closely with the child/young adult, their family, their friends and their teachers/carers to implement strategies to support skill development, or to compensate for skills not yet acquired.
                </p>
                <div className="font-semibold text-blue-800 bg-white p-4 rounded-lg border-l-4 border-blue-500">
                  <FaThumbsUp className="inline mr-2 text-green-500" />
                  Occupational Therapy makes life easier by developing the functional everyday life abilities.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Developmental Challenges Section */}
        {activeTab === 'developmental-challenges' && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">
                Developmental Challenges We Help With
              </h2>
              
              {/* Hero Image for this section */}
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-10 shadow-xl">
                <img 
                  src={images.therapy}
                  alt="Therapist helping child with developmental challenges"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-purple-900/40 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">Overcoming Daily Hurdles</h3>
                    <p className="text-lg">Building skills for independence and confidence</p>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 text-center mb-10 max-w-3xl mx-auto">
                Kid Sense Occupational Therapy helps children and young adults overcome developmental challenges in movement, play, learning, attention and behaviour. At Kid Sense we don't treat a diagnosis, we overcome the hurdles to daily life.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {skillAreas.map((skill, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-2xl transition-all group"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-50 to-white flex items-center justify-center mb-4 shadow-inner group-hover:shadow-lg transition-shadow">
                      {skill.icon}
                    </div>
                    <h4 className="font-bold text-blue-800 mb-3">{skill.title}</h4>
                    <p className="text-gray-600 text-sm">{skill.description}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="text-center mt-8 text-gray-500 text-sm">
                * Different skills are required at different ages and stages of education.
              </div>
            </motion.div>

            {/* Speech Pathology Integration */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-purple-900 mb-4">
                    Speech Pathology often helps children reach Occupational Therapy goals
                  </h3>
                  <div className="space-y-4 text-gray-700">
                    <p>
                      Children's skills often develop entwined with others. Given the dynamic and interlocking nature of skills development, many challenges benefit from both Occupational Therapy and Speech Pathology.
                    </p>
                    <p>
                      Some children benefit from doing both therapies simultaneously while others benefit from a term of Occupational Therapy followed by a term of Speech Pathology.
                    </p>
                    <button className="text-purple-700 font-semibold hover:text-purple-900 flex items-center">
                      Read More <FaArrowRight className="ml-2" />
                    </button>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h4 className="font-bold text-purple-800 mb-4">Speech Therapy can directly help Occupational Therapy by developing:</h4>
                  <ul className="space-y-3">
                    {[
                      "A communication method for self-expression and emotional regulation",
                      "Language skills for learning and task sequencing",
                      "Communication in its broadest sense for improved self-calming"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start">
                        <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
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
              <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">
                Your Occupational Therapy Journey
              </h2>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 to-purple-600"></div>
                
                <div className="space-y-12">
                  {therapyJourney.map((step, index) => (
                    <motion.div
                      key={step.step}
                      variants={fadeInUp}
                      className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                    >
                      {/* Step Circle */}
                      <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 z-10">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center shadow-lg">
                          {step.icon}
                        </div>
                        <div className="absolute -top-2 -right-2 bg-white text-blue-700 font-bold rounded-full w-8 h-8 flex items-center justify-center shadow">
                          {step.step}
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className={`ml-24 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                        <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
                          <h3 className="font-bold text-blue-800 text-xl mb-2">{step.title}</h3>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Therapy Progress Gallery */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">
                Progress Through Therapy
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    image: images.journeyStart,
                    title: "Initial Assessment",
                    description: "Understanding your child's unique needs"
                  },
                  {
                    image: images.journeyProgress,
                    title: "Regular Sessions",
                    description: "Consistent progress through therapy"
                  },
                  {
                    image: images.journeySuccess,
                    title: "Celebrating Success",
                    description: "Achieving milestones together"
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
                    <h4 className="font-bold text-blue-800 mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Areas OT Supports */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">
                Occupational Therapy can support a child with:
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  "Play/social skills", "Attention", "Behaviour", "Fine Motor", "Gross Motor",
                  "Literacy", "Organisation", "Writing", "Sensory Processing", "Self Care",
                  "School Readiness", "Diagnoses"
                ].map((area, index) => (
                  <div key={index} className="bg-gradient-to-br from-blue-50 to-white p-4 rounded-lg text-center shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
                    <span className="font-medium text-blue-800">{area}</span>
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
              <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">
                Ways to fund Occupational Therapy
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
            <motion.div variants={fadeInUp} className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-center text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4">
                Contact us for a 15 minute Discovery (needs assessment) call
              </h3>
              <div className="text-4xl font-bold mb-6">1800 543 736</div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-full shadow-lg"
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
              <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">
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
                      <h3 className="text-xl font-bold text-blue-800 mb-3">{style.title}</h3>
                      <p className="text-gray-600 mb-4">{style.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Location Finder */}
            <motion.div variants={fadeInUp} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">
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
                        <FaMapMarkerAlt className="text-blue-600 mr-3" />
                        <span className="text-gray-800">{location}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h4 className="font-bold text-blue-800 mb-4">Call for a free over the phone needs assessment</h4>
                  <div className="text-3xl font-bold text-blue-600 mb-6">1800 543 736</div>
                  <p className="text-gray-600 mb-6">
                    Speak with one of our experienced therapists who can guide you through the process and answer any questions you may have.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 rounded-lg shadow-lg"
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
      <div className="bg-gradient-to-b from-white to-blue-50 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-blue-900 mb-8 text-center">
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

      {/* Final CTA with Background Image */}
      <div 
        className="bg-gradient-to-r from-blue-900/90 to-purple-900/90 text-white py-16 relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.9), rgba(76, 29, 149, 0.9)), url(${images.community})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Child's Journey?
            </h2>
            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              Contact us today for a free 15-minute discovery call and take the first step towards turning worried into wonderful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl text-lg"
              >
                <FaPhoneAlt className="inline mr-2" />
                Call 1800 543 736
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-700 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl text-lg"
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

export default OccupationalTherapy;