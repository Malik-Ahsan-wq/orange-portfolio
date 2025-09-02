import React from 'react';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt, FaGithub, FaNpm,
  FaFigma, FaMobile, FaSearch, FaRocket, FaCode, FaServer
} from 'react-icons/fa';
import { SiTailwindcss, SiNextdotjs } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <FaCode className="text-3xl" />,
      skills: [
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
        { name: "JavaScript (ES6+)", icon: <FaJs className="text-yellow-500" /> },
        { name: "React.js", icon: <FaReact className="text-blue-400" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
        { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> }
      ]
    },
    {
      title: "UI/UX & Design Integration",
      icon: <FaFigma className="text-3xl" />,
      skills: [
        { name: "Figma to Code", icon: <FaFigma className="text-purple-500" /> },
        { name: "Responsive Design", icon: <FaMobile className="text-green-500" /> },
        { name: "Cross-browser Compatibility", icon: <FaCode className="text-blue-500" /> }
      ]
    },
    {
      title: "Version Control & Tools",
      icon: <FaGitAlt className="text-3xl" />,
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
        { name: "GitHub", icon: <FaGithub className="text-gray-400" /> },
        { name: "npm", icon: <FaNpm className="text-red-500" /> }
      ]
    },
    {
      title: "Additional Expertise",
      icon: <FaRocket className="text-3xl" />,
      skills: [
        { name: "API Integration", icon: <FaServer className="text-green-500" /> },
        { name: "SEO Optimization", icon: <FaSearch className="text-yellow-500" /> },
        { name: "Performance Optimization", icon: <FaRocket className="text-red-500" /> }
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-dark-900 to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            💻 My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            I enjoy coding clean, efficient, and scalable solutions, while keeping design and performance at the heart of my work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              className="glass-effect rounded-2xl p-8 hover-glow transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="text-primary-500 mr-4">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="flex items-center p-3 bg-dark-800 rounded-lg hover:bg-dark-700 transition-colors duration-300"
                  >
                    <div className="text-2xl mr-4">
                      {skill.icon}
                    </div>
                    <span className="text-gray-300 font-medium">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;