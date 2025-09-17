import React, { useState } from 'react';
import Hero from '../components/Hero';
import FeatureSections from '../components/FeatureSections';
import SkillsTabs from '../components/SkillsTabs';
import LoginModal from '../components/LoginModal';

const Home = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <div>
      <Hero />
      <FeatureSections />
      <SkillsTabs />
      
      {/* Floating Admin Button */}
      <button
        onClick={() => setShowLoginModal(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all duration-300 z-40 group"
        title="Admin Dashboard"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
        <span className="absolute -top-2 -left-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
          !
        </span>
      </button>
      
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
      />
    </div>
  );
};

export default Home;