import React from 'react';
import Header from './Header';
import Navigation from './Navigation';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      <Header />
      <Navigation />
      <main className="flex-grow">
        <Outlet /> {/* This renders the current page */}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;