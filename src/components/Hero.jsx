import React, { useState } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';

const Hero = () => {
  const [formData, setFormData] = useState({
    childName: '',
    parentEmail: '',
    phone: '',
    age: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you shortly for your free consultation.');
  };

  return (
    <div className="hero-gradient text-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Left Content */}
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Kid Sense:</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Occupational & Speech Therapy
            </h3>
            <p className="text-2xl font-semibold mb-8">For Children</p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
              <div className="nds-badge">
                <div className="bg-white text-kid-blue-600 font-bold py-1 px-3 rounded mr-3">
                  NDIS
                </div>
                <div>
                  <div className="font-bold text-lg">REGISTERED</div>
                  <div className="font-semibold text-kid-blue-200">NDIS PROVIDER</div>
                </div>
              </div>
              
              <a
                href="https://childdevelopment.com.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:underline flex items-center"
              >
                <FaExternalLinkAlt className="mr-2" />
                https://childdevelopment.com.au
              </a>
            </div>
          </div>
          
          {/* Right Form */}
          <div className="lg:w-2/5">
            <div className="bg-white rounded-2xl shadow-2xl p-8 text-gray-800">
              <h4 className="text-2xl font-bold text-kid-blue-700 mb-6">
                Schedule Your Free Consultation
              </h4>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Child's Name</label>
                  <input
                    type="text"
                    name="childName"
                    value={formData.childName}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kid-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Parent's Email</label>
                  <input
                    type="email"
                    name="parentEmail"
                    value={formData.parentEmail}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kid-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kid-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Child's Age</label>
                  <select
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-kid-blue-500"
                    required
                  >
                    <option value="">Select Age</option>
                    <option value="0-3">0-3 years</option>
                    <option value="4-7">4-7 years</option>
                    <option value="8-12">8-12 years</option>
                    <option value="13+">13+ years</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full text-white font-semibold py-3 px-6 rounded-lg"
                >
                  Request Free 15-Minute Call
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;