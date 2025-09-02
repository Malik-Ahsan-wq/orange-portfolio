import React, { useState } from 'react';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt, FaGithub, FaNpm,
  FaFigma, FaMobile, FaSearch, FaRocket, FaCode, FaServer
} from 'react-icons/fa';
import { SiTailwindcss, SiNextdotjs } from 'react-icons/si';

const SkillsTabs = () => {
  const [activeTab, setActiveTab] = useState(0);

  const skillCategories = [
    {
      title: "Frontend",
      icon: <FaCode />,
      skills: [
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" />, level: 95 },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" />, level: 90 },
        { name: "JavaScript (ES6+)", icon: <FaJs className="text-yellow-500" />, level: 88 },
        { name: "React.js", icon: <FaReact className="text-blue-400" />, level: 85 },
        { name: "Next.js", icon: <SiNextdotjs className="text-white" />, level: 80 },
        { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" />, level: 90 },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" />, level: 92 }
      ]
    },
    {
      title: "Design & UX",
      icon: <FaFigma />,
      skills: [
        { name: "Figma to Code", icon: <FaFigma className="text-purple-500" />, level: 88 },
        { name: "Responsive Design", icon: <FaMobile className="text-green-500" />, level: 95 },
        { name: "Cross-browser Compatibility", icon: <FaCode className="text-blue-500" />, level: 85 }
      ]
    },
    {
      title: "Tools & Others",
      icon: <FaGitAlt />,
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-orange-600" />, level: 85 },
        { name: "GitHub", icon: <FaGithub className="text-gray-400" />, level: 88 },
        { name: "npm", icon: <FaNpm className="text-red-500" />, level: 80 },
        { name: "API Integration", icon: <FaServer className="text-green-500" />, level: 82 },
        { name: "SEO Optimization", icon: <FaSearch className="text-yellow-500" />, level: 78 },
        { name: "Performance Optimization", icon: <FaRocket className="text-red-500" />, level: 80 }
      ]
    }
  ];

  return (
    <section className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-black mb-6 text-shadow">
            💻 My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            Expertise in modern web technologies and development practices
          </p>
        </div>

        {/* Tab Navigation */}
        <div data-aos="fade-up" data-aos-delay="200" className="flex justify-center mb-12">
          <div className="professional-card rounded-full p-2 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
            {skillCategories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex items-center justify-center sm:justify-start space-x-2 px-4 sm:px-6 py-3 rounded-full font-semibold transition-all duration-300 font-heading text-sm sm:text-base ${
                  activeTab === index
                    ? 'professional-button text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="hidden sm:inline">{category.title}</span>
                <span className="sm:hidden text-xs">{category.title.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div data-aos="fade-up" data-aos-delay="400" className="professional-card rounded-2xl p-4 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {skillCategories[activeTab].skills.map((skill, index) => (
              <div
                key={index}
                className="bg-dark-800/50 rounded-xl p-4 sm:p-6 hover:bg-dark-700/50 transition-all duration-300 hover-glow border border-gray-700/30"
              >
                <div className="flex flex-col sm:flex-row sm:items-center mb-4">
                  <div className="text-2xl sm:text-3xl mb-2 sm:mb-0 sm:mr-4 text-center sm:text-left">
                    {skill.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-base sm:text-lg font-heading text-center sm:text-left">
                      {skill.name}
                    </h3>
                    <div className="flex items-center mt-2">
                      <div className="flex-1 bg-dark-600 rounded-full h-2 mr-3">
                        <div
                          className="bg-gradient-orange h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                      <span className="text-primary-500 font-semibold text-sm font-mono">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsTabs;