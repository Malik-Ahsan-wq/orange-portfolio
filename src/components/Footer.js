import React from 'react';
import { useLocation } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const location = useLocation();
  
  // Don't show footer on admin pages
  if (location.pathname.startsWith('/admin')) {
    return null;
  }
  
  return (
    <footer className="bg-dark-900 border-t border-primary-500/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-black gradient-text mb-4 tracking-tight">Ahsan Malik</h3>
            <p className="text-gray-400 mb-4">
              Front-End Developer passionate about creating beautiful and functional web experiences.
            </p>
            <div className="flex space-x-4">
              <a
                href="mailto:ahsanmalikking57@gmail.com"
                className="text-gray-400 hover:text-primary-500 transition-colors duration-300"
              >
                <FaEnvelope className="text-xl" />
              </a>
              <a
                href="https://github.com/Malik-Ahsan-wq?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors duration-300"
              >
                <FaGithub className="text-xl" />
              </a>
              <a
                href="https://www.linkedin.com/in/ahsan-bashir-618339361/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors duration-300"
              >
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">Home</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">About</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Frontend Development</li>
              <li>React.js Applications</li>
              <li>Responsive Design</li>
              <li>UI/UX Implementation</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            Made with <FaHeart className="inline text-primary-500 mx-1" /> by Ahsan Malik © 2024. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;