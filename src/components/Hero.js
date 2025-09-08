import React, { useEffect } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaRocket } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  return (
    <section className="min-h-screen  flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-dark"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>

      <div className="relative py-40  z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Ultra Professional Profile Image */}
        <div data-aos="fade-down" data-aos-delay="100" className="mb-12">
          <div className="relative group">
            {/* Outer Glow Ring */}
            <div className="absolute inset-0 w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-60 lg:h-60 rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-pulse mx-auto"></div>
            
            {/* Rotating Border */}
            <div className="absolute inset-0 w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-60 lg:h-60 rounded-full bg-gradient-conic from-orange-400 via-orange-500 via-orange-600 to-orange-400 animate-spin mx-auto" style={{animationDuration: '4s'}}></div>
            
            {/* Inner Container */}
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 mx-auto bg-slate-900 rounded-full p-1 group-hover:scale-105 transition-all duration-500">
              {/* Glass Effect Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent border border-white/10 backdrop-blur-sm"></div>
              
              {/* Image */}
              <img 
                src="/WhatsApp Image 2025-09-08 at 08.19.29_cf2995f3.jpg" 
                alt="Ahsan Bashir - Professional Developer" 
                className="w-full h-full object-cover rounded-full relative z-10 group-hover:brightness-110 transition-all duration-500 shadow-2xl"
              />
              
              {/* Shine Effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
            </div>
            
            {/* Floating Particles */}
            <div className="absolute top-0 left-1/4 w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0s', animationDuration: '2s'}}></div>
            <div className="absolute top-1/4 right-0 w-1 h-1 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '0.5s', animationDuration: '2.5s'}}></div>
            <div className="absolute bottom-1/4 left-0 w-1.5 h-1.5 bg-orange-300 rounded-full animate-bounce" style={{animationDelay: '1s', animationDuration: '3s'}}></div>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <h1 className="text-5xl md:text-7xl font-heading font-black mb-6 text-shadow">
            Hi, I'm <span className="gradient-text">Ahsan Bashir</span>
          </h1>
        </div>

        <div data-aos="fade-up" data-aos-delay="400">
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            A passionate <span className="text-primary-500 font-semibold">Front-End Developer</span> who loves turning creative ideas into beautiful, functional, and responsive websites.
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="600">
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto">
            With expertise in modern web technologies, I specialize in building user-friendly interfaces that deliver seamless experiences across all devices.
          </p>
        </div>

        {/* CTA Buttons */}
        <div data-aos="fade-up" data-aos-delay="800" className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-16 px-4">
          <a
            href="/Ahsan-Bashir-Resume1.pdf"
            className="professional-button text-white px-6 sm:px-10 py-4 sm:py-5 rounded-full font-semibold text-base sm:text-lg flex items-center justify-center gap-3 no-underline font-heading tracking-wide"
          >
            <FaRocket />
           My Resume
          </a>
          <a
            href="https://github.com/Malik-Ahsan-wq?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-primary-500 text-primary-500 px-6 sm:px-10 py-4 sm:py-5 rounded-full font-semibold text-base sm:text-lg hover:bg-primary-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-3 no-underline font-heading tracking-wide backdrop-blur-sm"
          >
            <FaCode />
            View Projects
          </a>
        </div>

        {/* Social Links */}
        <div data-aos="fade-up" data-aos-delay="1000" className="flex justify-center space-x-8">
       
          <a
            href="https://github.com/Malik-Ahsan-wq?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-gray-400 hover:text-primary-500 transition-colors duration-300 hover-glow p-3 rounded-full"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/ahsan-bashir-618339361/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-gray-400 hover:text-primary-500 transition-colors duration-300 hover-glow p-3 rounded-full"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;