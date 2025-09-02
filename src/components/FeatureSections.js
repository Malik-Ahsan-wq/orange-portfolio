import React from 'react';
import { FaCode, FaMobile, FaRocket, FaPalette, FaDatabase, FaUsers } from 'react-icons/fa';

const FeatureSections = () => {
  const features = [
    {
      icon: <FaCode className="text-6xl text-primary-500" />,
      title: "Clean & Efficient Code",
      description: "I write maintainable, scalable, and efficient code following industry best practices. Every line of code is crafted with performance and readability in mind, ensuring your project is built on a solid foundation.",
      reverse: false
    },
    {
      icon: <FaMobile className="text-6xl text-primary-500" />,
      title: "Responsive Design Expert",
      description: "Creating websites that work flawlessly across all devices and screen sizes. From mobile-first approach to desktop optimization, I ensure your users have a seamless experience regardless of their device.",
      reverse: true
    },
    {
      icon: <FaRocket className="text-6xl text-primary-500" />,
      title: "Performance Optimization",
      description: "Speed matters in today's digital world. I optimize websites for lightning-fast loading times, better SEO rankings, and improved user engagement. Your website will not just look good, but perform exceptionally.",
      reverse: false
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-dark-900 to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {features.map((feature, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 200}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 ${
              index === features.length - 1 ? 'mb-0' : ''
            }`}
          >
            {/* Content */}
            <div className={`${feature.reverse ? 'lg:order-2' : ''}`}>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6 text-shadow">
                {feature.title}
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed font-light">
                {feature.description}
              </p>
            </div>

            {/* Icon */}
            <div className={`flex justify-center ${feature.reverse ? 'lg:order-1' : ''}`}>
              <div className="professional-card rounded-3xl p-12 hover-glow transition-all duration-300">
                {feature.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSections;