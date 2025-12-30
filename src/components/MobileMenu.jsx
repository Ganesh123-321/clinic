import React, { useEffect } from 'react';

const MobileMenu = ({ isOpen, toggleMenu, navItems }) => {
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('#mobile-menu') && !event.target.closest('#menu-button')) {
        toggleMenu();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen, toggleMenu]);

  return (
    <div
      id="mobile-menu"
      className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-white border-t border-kid-blue-100`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col space-y-3">
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="text-kid-blue-900 font-medium hover:text-kid-blue-600 py-2 px-4 rounded hover:bg-kid-blue-50"
              onClick={() => toggleMenu()}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;