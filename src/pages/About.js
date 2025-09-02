import React, { useEffect } from 'react';
import { FaCode, FaLaptopCode, FaMobile, FaRocket } from 'react-icons/fa';
import AOS from 'aos';

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  const features = [
    {
      icon: <FaCode className="text-4xl text-primary-500" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code following best practices."
    },
    {
      icon: <FaLaptopCode className="text-4xl text-primary-500" />,
      title: "Modern Technologies",
      description: "Staying updated with the latest web technologies and frameworks."
    },
    {
      icon: <FaMobile className="text-4xl text-primary-500" />,
      title: "Responsive Design",
      description: "Creating websites that work perfectly on all devices and screen sizes."
    },
    {
      icon: <FaRocket className="text-4xl text-primary-500" />,
      title: "Performance Focused",
      description: "Optimizing websites for speed, SEO, and user experience."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div data-aos="fade-up" className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Learn more about my journey, passion, and approach to web development
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold mb-6 text-white">
              Passionate Front-End Developer
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Hi, I'm <span className="text-primary-500 font-semibold">Ahsan Malik</span>, a passionate Front-End Developer who loves turning creative ideas into beautiful, functional, and responsive websites.
              </p>
              <p>
                With expertise in modern web technologies, I specialize in building user-friendly interfaces that deliver seamless experiences across all devices.
              </p>
              <p>
                I enjoy coding clean, efficient, and scalable solutions, while keeping design and performance at the heart of my work. Whether it's a startup project or a large-scale platform, I bring your vision to life with modern design principles and robust code.
              </p>
            </div>
          </div>

          <div data-aos="fade-left" className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">What I Bring</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start">
                <span className="text-primary-500 mr-3 mt-1">▶</span>
                Pixel-perfect conversion from Figma, PSD, or Sketch to code
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-3 mt-1">▶</span>
                Responsive & mobile-first design approach
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-3 mt-1">▶</span>
                Cross-browser compatibility ensuring consistent experience
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-3 mt-1">▶</span>
                API Integration with REST APIs and third-party services
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-3 mt-1">▶</span>
                SEO-friendly website structures for better visibility
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-3 mt-1">▶</span>
                Performance optimization for faster loading times
              </li>
            </ul>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              className="glass-effect rounded-2xl p-6 text-center hover-glow transition-all duration-300"
            >
              <div className="mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;