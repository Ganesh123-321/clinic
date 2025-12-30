import React from 'react';
import Hero from '../components/Hero';
import ServicesInfo from '../components/ServicesInfo'; // If you have this

const Home = () => {
  return (
    <div>
      <Hero />
      <ServicesInfo />
      {/* Add other home page sections here */}
    </div>
  );
};

export default Home;