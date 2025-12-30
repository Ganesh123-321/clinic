import React from 'react';
import { FaChild, FaPhoneAlt, FaMapMarkerAlt, FaHeart, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

const Footer = () => {
  const navigationSections = [
    {
      title: "Home",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Corporate", href: "#" },
        { label: "Our Team", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "/contact" },
      ]
    },
    {
      title: "Services",
      links: [
        { label: "Occupational Therapy", href: "/occupational-therapy" },
        { label: "Speech Therapy", href: "/speech-therapy" },
        { label: "Therapy Delivery Methods", href: "#" },
        { label: "Your Concerns", href: "#" },
        { label: "Resources", href: "#" },
        { label: "Sitemap", href: "#" }
      ]
    },
    {
      title: "Locations",
      links: [
        { label: "Unley", href: "#" },
        { label: "Morphett Vale", href: "#" },
        { label: "Walkerville", href: "#" },
        { label: "Golden Grove", href: "#" },
        { label: "West Lakes", href: "#" },
        { label: "Glenelg", href: "#" }
      ]
    }
  ];

  const socialLinks = [
    { icon: <FaFacebook />, href: "#", label: "Facebook" },
    { icon: <FaTwitter />, href: "#", label: "Twitter" },
    { icon: <FaInstagram />, href: "#", label: "Instagram" },
    { icon: <FaLinkedin />, href: "#", label: "LinkedIn" }
  ];

  return (
    <footer className="bg-gradient-to-b from-blue-900 to-blue-950 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-7">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Logo and Contact Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-kid-blue-400 to-kid-blue-600 flex items-center justify-center shadow-lg">
                <FaChild className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">
                  Kid Sense<span className="text-kid-blue-300">™</span>
                </h2>
                <p className="text-kid-blue-300 text-sm">Child Development Corporation</p>
              </div>
            </div>
            
            <p className="text-kid-blue-200 mb-6 leading-relaxed">
              Pediatric Occupational & Speech Therapy specialists committed to helping children reach their full potential.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-1 mb-2">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-kid-blue-800 flex items-center justify-center">
                  <FaPhoneAlt className="text-kid-blue-300" />
                </div>
                <div>
                  <p className="text-kid-blue-300 text-sm">Call us for a free consultation</p>
                  <a href="tel:1800543736" className="text-xl font-bold hover:text-kid-blue-300 transition">
                    1800 543 736
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-kid-blue-800 flex items-center justify-center">
                  <HiOutlineMail className="text-kid-blue-300 text-xl" />
                </div>
                <div>
                  <p className="text-kid-blue-300 text-sm">Email us at</p>
                  <a href="mailto:info@kidsense.com" className="font-medium hover:text-kid-blue-300 transition">
                    info@kidsense.com
                  </a>
                </div>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="mb-6">
              <p className="text-kid-blue-300 mb-3">Follow us</p>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-kid-blue-800 flex items-center justify-center hover:bg-kid-blue-700 hover:scale-110 transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Sections */}
          {navigationSections.map((section, index) => (
            <div key={index} className="lg:col-span-1">
              <h3 className="text-lg font-bold mb-4 pb-2 border-b border-kid-blue-700">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className={`
                        group flex items-center space-x-2 py-1 
                        ${link.highlight 
                          ? 'text-kid-blue-300 font-semibold hover:text-white' 
                          : 'text-kid-blue-200 hover:text-white'
                        }
                        transition-colors duration-200
                      `}
                    >
                      {section.title === "Locations" && (
                        <FaMapMarkerAlt className="text-kid-blue-400 text-sm" />
                      )}
                      <span className="group-hover:translate-x-1 transition-transform">
                        {link.label}
                      </span>
                      {link.highlight && (
                        <span className="ml-2 px-2 py-1 bg-kid-blue-600 text-xs rounded-full">
                          New
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-kid-blue-950 py-1">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-kid-blue-400 text-sm mb-4 md:mb-0 text-center md:text-left">
              <p>
                Kid Sense Child Development Corporation Pty Ltd © 2026 | 
                <a href="#" className="hover:text-white mx-2 transition">Privacy Policy</a> | 
                <a href="#" className="hover:text-white mx-2 transition">Terms of Service</a> | 
                <a href="#" className="hover:text-white mx-2 transition">Developed and Designed By Guru Software Solutions, Pune</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-br from-kid-blue-500 to-kid-blue-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 z-40"
        aria-label="Back to top"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;