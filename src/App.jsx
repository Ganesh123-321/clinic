import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import OccupationalTherapy from './pages/OccupationalTherapy';
import SpeechTherapy from './pages/SpeechTherapy';
import ContactUs from './pages/ContactUs';
import KidSense from './pages/Appoinment';

function App() {
  return (
    <Router>
      <Routes>
        {/* All pages use the same Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home   />} /> 
          <Route path="about" element={<AboutUs />} /> 
          <Route path="contact" element={<ContactUs />} />
          <Route path="occupational-therapy" element={<OccupationalTherapy />} />
          <Route path="speech-therapy" element={<SpeechTherapy />} />
          <Route path="book-appointment" element={<KidSense />} />
          
          {/* Add 404 page */}
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-blue-900 mb-4">404</h1>
                <p className="text-gray-600">Page not found</p>
              </div>
            </div>
          } />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;