import React from 'react';
import { FaUserMd, FaHome, FaHandHoldingHeart, FaHeart, FaChild } from 'react-icons/fa';

const ServicesInfo = () => {
  const services = [
    {
      icon: <FaUserMd className="text-kid-blue-600 text-2xl" />,
      title: "Expert Therapists",
      description: "Our certified occupational and speech therapists specialize in pediatric care."
    },
    {
      icon: <FaHome className="text-kid-blue-600 text-2xl" />,
      title: "Flexible Sessions",
      description: "Choose from clinic, home, school, or telehealth therapy sessions."
    },
    {
      icon: <FaHandHoldingHeart className="text-kid-blue-600 text-2xl" />,
      title: "NDIS Registered",
      description: "We are a registered NDIS provider, making therapy accessible for all families."
    }
  ];

  return (
    <>
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="info-card">
                <div className="w-16 h-16 bg-kid-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {service.icon}
                </div>
                <h4 className="text-xl font-small text-kid-blue-800 mb-3">
                  {service.title}
                </h4>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Acknowledgement and Inclusion Statement */}
      <div className="bg-gradient-to-b from-kid-blue-50 to-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-kid-blue-100">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                    <FaHeart className="text-white text-lg" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-kid-blue-900 text-lg mb-3">Acknowledgement of Country</h4>
                  <p className="text-gray-700 leading-relaxed">
                    We acknowledge the land on which we operate as the traditional lands of the Kaarna people, 
                    and pay our respects to the spiritual relationship with country that all Aboriginal and 
                    Torres Strait Islander peoples hold.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border border-kid-blue-100">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                    <FaChild className="text-white text-lg" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-kid-blue-900 text-lg mb-3">Our Commitment to Inclusion</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Kid Sense is founded on inclusion and the belief that everyone is welcome. All diversity 
                    is celebrated, encouraged, represented and supported in our staff, our clients, and our 
                    community. You are welcome here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServicesInfo;