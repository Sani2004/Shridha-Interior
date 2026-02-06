import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Hero.css';
import designImage from "../assets/images/design.jpg";
import fullhome from "../assets/videos/fullhome.mp4";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const navigate = useNavigate();
  const aboutContentRef = useRef(null);
  const videoRef = useRef(null);

  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contact: '',
    query: ''
  });

  // Loading and status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.style.maxWidth = '100%';
      videoRef.current.style.maxHeight = '100%';
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear status when user starts typing
    if (submitStatus) setSubmitStatus(null);
  };

  // Enhanced form submission with SMS notification
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await axios.post('http://localhost:5000/api/send-sms', {
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerContact: formData.contact,
        customerQuery: formData.query,
        timestamp: new Date().toLocaleString('en-IN', { 
          timeZone: 'Asia/Kolkata',
          dateStyle: 'medium',
          timeStyle: 'short'
        })
      });

      if (response.data.success) {
        setSubmitStatus('success');
        const customerName = formData.fullName; // Store before clearing
        setFormData({ fullName: '', email: '', contact: '', query: '' });
        
        // Show success message
        setTimeout(() => {
          alert(`Thank you, ${customerName}! We have received your inquiry and will contact you soon.`);
        }, 500);
      }
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      
      // Show error message
      setTimeout(() => {
        alert('There was an error submitting your request. Please try again or call us directly.');
      }, 500);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleScrollToAbout = () => {
    if (aboutContentRef.current) {
      aboutContentRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLearnMore = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { number: "100+", label: "Projects Completed" },
    { number: "5+", label: "Years Experience" },
    { number: "50+", label: "Happy Clients" },
    { number: "5★", label: "Client Rating" }
  ];

  return (
    <>
      {/* Video Hero Section */}
      <section className="video-hero-section">
        <div className="video-container">
          <video
            ref={videoRef}
            className="hero-video"
            src={fullhome}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            Your browser does not support the video tag.
          </video>
          <div className="video-overlay-dark"></div>
          
          <div className="video-content-overlay">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="hero-text-content"
            >
              <h1 className="hero-main-title">Welcome to Shridha</h1>
              <p className="hero-main-subtitle">
                Interior & Construction Company
              </p>
              <p className="hero-description">
                Crafting inspirational, functional, and personalized spaces that tell <strong>your story</strong>. 
                We transform ordinary spaces into extraordinary experiences with our innovative design solutions.
              </p>
              <motion.button
                className="hero-cta-button"
                onClick={handleScrollToAbout}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Discover More
              </motion.button>
            </motion.div>

            {/* Enhanced Mobile-Optimized Contact Form */}
            <motion.form
              className="hero-contact-form"
              onSubmit={handleFormSubmit}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <h3>Get Free Consultation</h3>
              
              {submitStatus === 'success' && (
                <div className="form-status success">
                  ✅ Request submitted successfully!
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="form-status error">
                  ❌ Submission failed. Please try again.
                </div>
              )}

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                disabled={isSubmitting}
                autoComplete="name"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
                disabled={isSubmitting}
                autoComplete="email"
              />
              <input
                type="tel"
                name="contact"
                placeholder="Contact Number"
                value={formData.contact}
                onChange={handleInputChange}
                pattern="[0-9]{10,}"
                required
                disabled={isSubmitting}
                autoComplete="tel"
              />
              <textarea
                name="query"
                placeholder="Your Query"
                value={formData.query}
                onChange={handleInputChange}
                rows={3}
                required
                disabled={isSubmitting}
              />
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={isSubmitting ? 'submitting' : ''}
              >
                {isSubmitting ? (
                  <>
                    <span className="loading-spinner"></span>
                    Submitting...
                  </>
                ) : (
                  'Submit Request'
                )}
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* About Content Section */}
      <section id="about" className="about-section" ref={aboutContentRef}>
        <div className="about-container">
          {/* Header Section */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="about-header"
          >
            <h2 className="about-title">About Our Company</h2>
            <div className="about-divider"></div>
            <p className="about-description">
              We are an interior design and construction company that prioritizes creativity and functionality 
              to create your dream space. Every project is executed with full attention to detail because we believe 
              every space has its own story—as mentioned in our slogan: <em>"Interiors that tell your story"</em>.
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="about-content">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="about-text"
            >
              <h3 className="about-philosophy-title">Our Design Philosophy</h3>
              <p className="about-philosophy-text">
                Every space tells a story. Our role is to help you tell yours through 
                thoughtful design, quality materials, and meticulous attention to detail. 
                We believe in creating timeless interiors that evolve with your lifestyle 
                while reflecting your unique personality and needs.
              </p>

              {/* Mission Statement */}
              <div className="about-mission">
                <h4 className="mission-title">Our Mission</h4>
                <p className="mission-text">
                  To transform ordinary spaces into extraordinary experiences through innovative 
                  design solutions that enhance the way you live, work, and connect with your environment.
                </p>
              </div>

              {/* Statistics */}
              <div className="about-stats">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="stat-card"
                  >
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="about-cta"
                onClick={handleLearnMore}
              >
                Explore Our Services
              </motion.button>
            </motion.div>

            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="about-image-container"
            >
              <div className="about-image-wrapper">
                <img 
                  src={designImage} 
                  alt="Shridha Interior Design Showcase"
                  className="about-image"
                  loading="lazy"
                />
                <div className="about-image-overlay">
                  <div className="overlay-content">
                    <h4>Award-Winning Designs</h4>
                    <p>Creating spaces that inspire and delight</p>
                  </div>
                </div>
              </div>

              {/* Features List */}
              <div className="about-features">
                <h4 className="features-title">Why Choose Shridha?</h4>
                <ul className="features-list">
                  <li className="feature-item">
                    <span className="feature-icon">✨</span>
                    <span>Personalized Design Solutions</span>
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">🏗️</span>
                    <span>End-to-End Project Management</span>
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">💎</span>
                    <span>Premium Quality Materials</span>
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">⏰</span>
                    <span>On-Time Project Delivery</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
