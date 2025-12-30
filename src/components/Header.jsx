import React from 'react';
import { FaPhoneAlt, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Header = () => {
  return (
    <div className="bg-kid-blue-600 text-white py-2 px-4">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2 mb-2 md:mb-0">
          <FaPhoneAlt />
          <span className="font-semibold">Free 15 Minute Call</span>
          <span className="font-bold">1800 543 736</span>
        </div>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-kid-blue-200 transition"><FaFacebookF /></a>
          <a href="#" className="hover:text-kid-blue-200 transition"><FaTwitter /></a>
          <a href="#" className="hover:text-kid-blue-200 transition"><FaInstagram /></a>
          <a href="#" className="hover:text-kid-blue-200 transition"><FaLinkedinIn /></a>
        </div>
      </div>
    </div>
  );
};

export default Header;