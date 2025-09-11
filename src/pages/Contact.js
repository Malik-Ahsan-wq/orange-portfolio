import React, { useEffect, useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone, FaSpinner } from 'react-icons/fa';
import AOS from 'aos';
import { toast } from 'react-toastify';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (formData.name.trim().length < 2 || formData.name.trim().length > 100) {
      newErrors.name = 'Name must be between 2 and 100 characters';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please provide a valid email';
    }
    
    if (formData.message.trim().length < 10 || formData.message.trim().length > 1000) {
      newErrors.message = 'Message must be between 10 and 1000 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);

    try {
      // Send email using simple fetch to backend
      const response = await fetch('http://localhost:5000/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message
        })
      });
      
      const result = await response.json();

      if (result.success) {
        toast.success('Message sent successfully! Check your Gmail inbox.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        if (result.errors) {
          const backendErrors = {};
          result.errors.forEach(error => {
            backendErrors[error.path] = error.msg;
          });
          setErrors(backendErrors);
          toast.error('Please fix the validation errors');
        } else {
          throw new Error(result.message || 'Failed to send email');
        }
      }
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-2xl text-primary-500" />,
      title: "Email",
      value: "ahsanmalikking57@gmail.com",
      link: "mailto:ahsanmalikking57@gmail.com"
    },
    {
      icon: <FaGithub className="text-2xl text-primary-500" />,
      title: "GitHub",
      value: "Malik-Ahsan-wq",
      link: "https://github.com/Malik-Ahsan-wq?tab=repositories"
    },
    {
      icon: <FaLinkedin className="text-2xl text-primary-500" />,
      title: "LinkedIn",
      value: "ahsan-bashir-618339361",
      link: "https://www.linkedin.com/in/ahsan-bashir-618339361/"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div data-aos="fade-up" className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            📞 Contact <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Let's discuss your next project and bring your ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Contact Information */}
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold mb-8 text-white">
              Get In Touch
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              I'm always excited to work on new projects and collaborate with amazing people. 
              Whether you have a project in mind or just want to say hello, feel free to reach out!
            </p>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={info.title}
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : '_self'}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="flex items-center p-4 glass-effect rounded-xl hover-glow transition-all duration-300 group"
                >
                  <div className="mr-4 group-hover:scale-110 transition-transform duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">
                      {info.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-primary-500 transition-colors duration-300">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div data-aos="fade-left">
            <div className="glass-effect rounded-2xl p-6 sm:p-8">
              <h2 className="text-3xl font-bold mb-8 text-white">
                Send Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 font-medium mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 bg-dark-800 border rounded-lg text-white focus:outline-none transition-colors duration-300 ${
                      errors.name ? 'border-red-500 focus:border-red-500' : 'border-gray-600 focus:border-primary-500'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 font-medium mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 bg-dark-800 border rounded-lg text-white focus:outline-none transition-colors duration-300 ${
                      errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-600 focus:border-primary-500'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-300 font-medium mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className={`w-full px-4 py-3 bg-dark-800 border rounded-lg text-white focus:outline-none transition-colors duration-300 resize-none ${
                      errors.message ? 'border-red-500 focus:border-red-500' : 'border-gray-600 focus:border-primary-500'
                    }`}
                    placeholder="Tell me about your project... (minimum 10 characters)"
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                  <p className="text-gray-500 text-sm mt-1">{formData.message.length}/1000 characters</p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-orange text-white py-4 rounded-lg font-semibold text-lg hover-glow transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaEnvelope />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;