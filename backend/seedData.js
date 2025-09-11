const mongoose = require('mongoose');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
require('dotenv').config();

// Sample projects data
const projects = [
  {
    title: "E-Commerce Website",
    description: "Full-stack e-commerce platform with React, Node.js, and MongoDB. Features include user authentication, product catalog, shopping cart, and payment integration.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    githubUrl: "https://github.com/Malik-Ahsan-wq/ecommerce-project",
    liveUrl: "https://ecommerce-demo.netlify.app",
    image: "/images/ecommerce.jpg",
    featured: true,
    category: "web"
  },
  {
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    technologies: ["React", "Socket.io", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/Malik-Ahsan-wq/task-manager",
    liveUrl: "https://taskmanager-demo.netlify.app",
    image: "/images/taskmanager.jpg",
    featured: true,
    category: "web"
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather application with location-based forecasts, interactive maps, and weather alerts.",
    technologies: ["React", "OpenWeather API", "Chart.js", "Tailwind CSS"],
    githubUrl: "https://github.com/Malik-Ahsan-wq/weather-app",
    liveUrl: "https://weather-dashboard-demo.netlify.app",
    image: "/images/weather.jpg",
    featured: false,
    category: "web"
  }
];

// Sample skills data
const skills = [
  { name: "React", category: "frontend", proficiency: 90, icon: "FaReact", color: "#61DAFB" },
  { name: "JavaScript", category: "frontend", proficiency: 95, icon: "FaJs", color: "#F7DF1E" },
  { name: "TypeScript", category: "frontend", proficiency: 85, icon: "SiTypescript", color: "#3178C6" },
  { name: "HTML5", category: "frontend", proficiency: 95, icon: "FaHtml5", color: "#E34F26" },
  { name: "CSS3", category: "frontend", proficiency: 90, icon: "FaCss3Alt", color: "#1572B6" },
  { name: "Tailwind CSS", category: "frontend", proficiency: 88, icon: "SiTailwindcss", color: "#06B6D4" },
  
  { name: "Node.js", category: "backend", proficiency: 85, icon: "FaNodeJs", color: "#339933" },
  { name: "Express.js", category: "backend", proficiency: 80, icon: "SiExpress", color: "#000000" },
  { name: "Python", category: "backend", proficiency: 75, icon: "FaPython", color: "#3776AB" },
  { name: "PHP", category: "backend", proficiency: 70, icon: "FaPhp", color: "#777BB4" },
  
  { name: "MongoDB", category: "database", proficiency: 85, icon: "SiMongodb", color: "#47A248" },
  { name: "MySQL", category: "database", proficiency: 80, icon: "SiMysql", color: "#4479A1" },
  { name: "PostgreSQL", category: "database", proficiency: 75, icon: "SiPostgresql", color: "#336791" },
  
  { name: "Git", category: "tools", proficiency: 90, icon: "FaGitAlt", color: "#F05032" },
  { name: "Docker", category: "tools", proficiency: 70, icon: "FaDocker", color: "#2496ED" },
  { name: "AWS", category: "tools", proficiency: 65, icon: "FaAws", color: "#FF9900" },
  { name: "Figma", category: "tools", proficiency: 80, icon: "FaFigma", color: "#F24E1E" }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Project.deleteMany({});
    await Skill.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample data
    await Project.insertMany(projects);
    await Skill.insertMany(skills);
    
    console.log('Sample data inserted successfully');
    console.log(`Inserted ${projects.length} projects and ${skills.length} skills`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();