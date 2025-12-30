import React, { useState } from "react";
import { FaChild, FaCalendarCheck, FaBars, FaTimes } from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
// import logo from "../assets/logo.png";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Corporate", path: "/corporate" },
    { name: "Our Team", path: "/our-team" },
    { name: "Contact", path: "/contact" },
  ];

  const servicesItems = [
    { name: "Occupational Therapy", path: "/occupational-therapy" },
    { name: "Speech Therapy", path: "/speech-therapy" },
    { name: "Therapy Delivery Methods", path: "/therapy-methods" },
    { name: "Educator Options", path: "/educator-options" },
    { name: "Your Concerns", path: "/concerns" },
    { name: "Resources", path: "/resources" },
    { name: "Locations", path: "/locations" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Active link style
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "nav-link text-kid-blue-600 font-semibold"
      : "nav-link text-kid-blue-900 font-medium hover:text-kid-blue-600";

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center py-3 md:py-4">
            {/* Logo and Mobile Menu Button */}
            <div className="w-full md:w-auto flex justify-between items-center">
              {/* Logo */}
              <Link to="/" className="flex items-center space-x-3">
                {/* <img
   
   src={logo}
    alt="Kid Sense Logo"
    className="h-10 md:h-10 w-auto object-contain"
  /> */}

                <h1 className="text-xl md:text-2xl font-bold text-kid-blue-700">
                  Kid Sense<span className="text-kid-blue-500">™</span>
                </h1>
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className="md:hidden text-kid-blue-700 text-2xl p-2"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-6 lg:space-x-8">
              {navItems.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  className={navLinkClass}
                  end={item.path === "/"}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            {/* Appointment Button */}
            <div className="hidden md:block">
              <Link to="/book-appointment">
                <button className="btn-primary text-sm lg:text-base">
                  <FaCalendarCheck className="inline mr-2" />
                  Book An Appointment
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-50"
          onClick={closeMenu}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <div
        className={`
        md:hidden fixed top-0 right-0 z-50 h-full w-64 bg-white shadow-2xl
        transform transition-transform duration-300 ease-in-out
        ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
      `}
      >
        <div className="p-6">
          {/* Mobile Menu Header */}
          <div className="flex justify-between items-center mb-8">
            <Link
              to="/"
              className="flex items-center space-x-2"
              onClick={closeMenu}
            >
              <div className="w-8 h-8 rounded-full bg-kid-blue-500 flex items-center justify-center">
                <FaChild className="text-white" />
              </div>
              <h2 className="text-lg font-bold text-kid-blue-700">
                Kid Sense<span className="text-kid-blue-500">™</span>
              </h2>
            </Link>
            <button
              onClick={closeMenu}
              className="text-kid-blue-700 text-xl p-2"
              aria-label="Close menu"
            >
              <FaTimes />
            </button>
          </div>

          {/* Mobile Navigation Items */}
          <div className="space-y-2 mb-8">
            {navItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) =>
                  `block py-3 px-4 rounded-lg transition-colors ${
                    isActive
                      ? "bg-kid-blue-50 text-kid-blue-600 font-semibold"
                      : "text-kid-blue-900 hover:bg-kid-blue-50 hover:text-kid-blue-600"
                  }`
                }
                onClick={closeMenu}
                end={item.path === "/"}
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Mobile Appointment Button */}
          <Link to="/book-appointment" onClick={closeMenu}>
            <button className="btn-primary w-full text-center">
              <FaCalendarCheck className="inline mr-2" />
              Book Appointment
            </button>
          </Link>

          {/* Contact Info in Mobile Menu */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Need help? Call us:</p>
            <a
              href="tel:1800543736"
              className="text-kid-blue-600 font-bold text-lg"
            >
              1800 543 736
            </a>
            <p className="text-xs text-gray-500 mt-1">Free 15 Minute Call</p>
          </div>
        </div>
      </div>

      {/* Services Navigation */}
      <div className="bg-kid-blue-50 py-2 md:py-3 border-b border-kid-blue-100">
        <div className="container mx-auto px-4">
          {/* Mobile Services Dropdown */}
          <div className="md:hidden">
            <details className="group">
              <summary className="flex justify-between items-center cursor-pointer text-kid-blue-800 font-medium py-2">
                <span>Our Services</span>
                <svg
                  className="w-5 h-5 group-open:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <div className="mt-2 space-y-2 pl-4">
                {servicesItems.map((service, index) => (
                  <NavLink
                    key={index}
                    to={service.path}
                    className={({ isActive }) =>
                      `block py-2 text-sm ${
                        isActive
                          ? "text-kid-blue-600 font-semibold"
                          : "text-kid-blue-700 hover:text-kid-blue-600"
                      }`
                    }
                    onClick={closeMenu}
                  >
                    {service.name}
                  </NavLink>
                ))}
              </div>
            </details>
          </div>

          {/* Desktop Services Navigation */}
          <div className="hidden md:flex flex-wrap justify-center gap-3 lg:gap-6">
            {servicesItems.map((service, index) => (
              <NavLink
                key={index}
                to={service.path}
                className={({ isActive }) =>
                  `text-sm lg:text-base font-medium hover:text-kid-blue-600 hover:underline ${
                    isActive
                      ? "text-kid-blue-600 font-semibold"
                      : "text-kid-blue-800"
                  }`
                }
              >
                {service.name}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
