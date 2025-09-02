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