import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './ServiceDetail.css';

// Import videos and images
import fullHomeVideo from '../assets/videos/fullhome.mp4';
import renovationVideo from '../assets/videos/renovation.mp4';
import consultationVideo from '../assets/videos/consultation.mp4';
import kitchenVideo from '../assets/videos/kitchen.mp4';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Comprehensive service data
  const servicesData = {
    'full-home-interior': {
      title: 'YOU LOOK LIKE OUR DREAM CLIENT',
      subtitle: 'Complete transformation of your living space',
      heroVideo: fullHomeVideo,
      price: 'Starting from ₹8,00,000',
      duration: '8-16 weeks',
      overview: 'Transform your entire home with our comprehensive interior design services. We create cohesive, functional, and beautiful spaces that reflect your personality and lifestyle.',
      description: 'Our full home interior design service is a complete transformation journey that covers every aspect of your living space. From the initial concept to final styling, we ensure every room flows seamlessly together while maintaining its unique character and function.',
      features: [
        '🎨 Complete design conceptualization',
        '📐 Space planning and layout optimization',
        '🛋️ Custom furniture design and selection',
        '💡 Lighting design and installation',
        '🖼️ Wall treatments and artwork curation',
        '🚪 Flooring and ceiling design',
        '🌿 Landscaping and outdoor spaces',
        '📋 Project management and execution'
      ],
      benefits: [
        'Cohesive design throughout your home',
        'Maximized space utilization',
        'Increased property value',
        'Professional project coordination',
        'Time and stress savings',
        'Quality material sourcing'
      ],
      process: [
        { step: '01', title: 'Initial Consultation', desc: 'Understanding your vision, lifestyle, and requirements' },
        { step: '02', title: 'Concept Development', desc: 'Creating design concepts and mood boards' },
        { step: '03', title: 'Design Presentation', desc: '3D visualizations and material selections' },
        { step: '04', title: 'Implementation', desc: 'Project execution with regular updates' },
        { step: '05', title: 'Final Styling', desc: 'Accessories placement and final touches' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
        'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'
      ]
    },
    'kitchen-design': {
      title: 'Kitchen Design & Renovation',
      subtitle: 'The heart of your home deserves the best',
      heroVideo: kitchenVideo,
      price: 'Starting from ₹4,00,000',
      duration: '4-8 weeks',
      overview: 'Create the perfect kitchen that combines functionality, style, and efficiency. Our kitchen designs are tailored to your cooking habits and lifestyle needs.',
      description: 'The kitchen is the heart of every home, and our expert designers create spaces that are both functional and beautiful. We focus on workflow optimization, storage solutions, and aesthetic appeal.',
      features: [
        '🏗️ Custom cabinet design and installation',
        '⚡ Appliance integration and selection',
        '🔧 Plumbing and electrical planning',
        '💎 Premium countertops and backsplashes',
        '💡 Task and ambient lighting design',
        '🗄️ Smart storage solutions',
        '🏝️ Kitchen island and breakfast bar design',
        '🎨 Color schemes and finishes'
      ],
      benefits: [
        'Improved cooking workflow',
        'Increased storage capacity',
        'Energy-efficient appliances',
        'Enhanced property value',
        'Modern aesthetic appeal',
        'Easy maintenance materials'
      ],
      process: [
        { step: '01', title: 'Space Assessment', desc: 'Measuring and analyzing your current kitchen' },
        { step: '02', title: 'Design Planning', desc: 'Creating layout and workflow optimization' },
        { step: '03', title: 'Material Selection', desc: 'Choosing cabinets, countertops, and finishes' },
        { step: '04', title: 'Installation', desc: 'Professional installation and fitting' },
        { step: '05', title: 'Final Setup', desc: 'Appliance installation and styling' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
        'https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=800',
        'https://images.unsplash.com/photo-1571670322465-0f9a3c61b6f3?w=800'
      ]
    },
    'renovation': {
      title: 'Home Renovation Services',
      subtitle: 'Breathe new life into your existing spaces',
      heroVideo: renovationVideo,
      icon: '🔨',
      price: 'Starting from ₹2,00,000',
      duration: '4-12 weeks',
      overview: 'Transform your existing spaces with our comprehensive renovation services. We handle everything from structural changes to aesthetic updates.',
      description: 'Our renovation services breathe new life into tired spaces, combining structural improvements with aesthetic enhancements to create modern, functional environments.',
      features: [
        '🏗️ Structural modifications and improvements',
        '🎨 Wall treatments and painting',
        '🪟 Flooring installation and refinishing',
        '💧 Plumbing and electrical upgrades',
        '🚪 Door and window replacements',
        '🛠️ Built-in storage solutions',
        '🌟 Modern fixtures and fittings',
        '📋 Permit handling and compliance'
      ],
      benefits: [
        'Modernized living spaces',
        'Improved functionality',
        'Enhanced energy efficiency',
        'Increased home value',
        'Updated safety features',
        'Personalized customization'
      ],
      process: [
        { step: '01', title: 'Property Assessment', desc: 'Evaluating current conditions and potential' },
        { step: '02', title: 'Planning & Permits', desc: 'Design planning and permit acquisition' },
        { step: '03', title: 'Demolition', desc: 'Safe removal of existing structures' },
        { step: '04', title: 'Reconstruction', desc: 'Building and installation work' },
        { step: '05', title: 'Finishing', desc: 'Final touches and quality checks' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
        'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800',
        'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800'
      ]
    },
    'consultation': {
      title: 'Design Consultation Services',
      subtitle: 'Expert guidance for your design journey',
      heroVideo: consultationVideo,
      icon: '💡',
      price: 'Starting from ₹15,000',
      duration: '1-2 weeks',
      overview: 'Get professional design advice and guidance for your interior design project. Perfect for DIY enthusiasts who need expert direction.',
      description: 'Our consultation services provide you with professional expertise and guidance to make informed design decisions. Ideal for those who prefer hands-on involvement.',
      features: [
        '🏠 In-home design assessment',
        '🎨 Color and material recommendations',
        '📐 Space planning and layout advice',
        '🛋️ Furniture selection guidance',
        '💰 Budget planning and optimization',
        '🏪 Vendor and resource recommendations',
        '📊 Detailed design report',
        '☎️ Follow-up support calls'
      ],
      benefits: [
        'Professional expertise at lower cost',
        'Clear project direction',
        'Avoid costly mistakes',
        'Access to trade resources',
        'Flexible implementation',
        'Expert recommendations'
      ],
      process: [
        { step: '01', title: 'Initial Meeting', desc: 'Discussing your needs and vision' },
        { step: '02', title: 'Space Evaluation', desc: 'Assessing your current space' },
        { step: '03', title: 'Recommendations', desc: 'Providing detailed design advice' },
        { step: '04', title: 'Resource List', desc: 'Supplier and vendor recommendations' },
        { step: '05', title: 'Follow-up', desc: 'Ongoing support and clarifications' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800',
        'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800',
        'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800'
      ]
    }
  };

  const service = servicesData[serviceId];

  if (!service) {
    return (
      <div className="service-not-found">
        <h2>Service not found</h2>
        <button onClick={() => navigate('/services')} className="btn-primary">
          Back to Services
        </button>
      </div>
    );
  }

  return (
    <div className="service-detail">
      {/* Hero Section with Video */}
      <section className="service-hero">
        <div className="service-hero-video-container">
          <video 
            className="service-hero-video"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={service.heroVideo} type="video/mp4" />
          </video>
          <div className="service-hero-overlay"></div>
        </div>
        
        <div className="service-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="hero-text"
          >
            <span className="service-hero-icon">{service.icon}</span>
            <h1 className="service-hero-title">{service.title}</h1>
            <p className="service-hero-subtitle">{service.subtitle}</p>
            
            <div className="service-hero-info">
              <div className="info-item">
                <span className="info-label">Investment</span>
                <span className="info-value">{service.price}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Timeline</span>
                <span className="info-value">{service.duration}</span>
              </div>
            </div>

            <div className="service-hero-buttons">
              <motion.button 
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Free Quote
              </motion.button>
              <motion.button 
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(-1)}
              >
                ← Back to Services
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="service-nav">
        <div className="container-custom">
          <nav className="service-tabs">
            {['overview', 'features', 'process', 'gallery'].map((tab) => (
              <button
                key={tab}
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Content Sections */}
      <section className="service-content">
        <div className="container-custom">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="tab-content"
            >
              <div className="overview-grid">
                <div className="overview-text">
                  <h2>About This Service</h2>
                  <p className="overview-summary">{service.overview}</p>
                  <p className="overview-description">{service.description}</p>
                  
                  <div className="benefits-section">
                    <h3>Why Choose This Service?</h3>
                    <div className="benefits-grid">
                      {service.benefits.map((benefit, index) => (
                        <div key={index} className="benefit-item">
                          <span className="benefit-icon">✓</span>
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="overview-image">
                  <img 
                    src={service.gallery[0]} 
                    alt={service.title}
                    className="feature-image"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Features Tab */}
          {activeTab === 'features' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="tab-content"
            >
              <div className="features-section">
                <h2>What's Included</h2>
                <div className="features-grid">
                  {service.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="feature-card"
                    >
                      <div className="feature-content">
                        <span className="feature-text">{feature}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Process Tab */}
          {activeTab === 'process' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="tab-content"
            >
              <div className="process-section">
                <h2>Our Process</h2>
                <div className="process-timeline">
                  {service.process.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      className="process-step"
                    >
                      <div className="step-number">{step.step}</div>
                      <div className="step-content">
                        <h3>{step.title}</h3>
                        <p>{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Gallery Tab */}
          {activeTab === 'gallery' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="tab-content"
            >
              <div className="gallery-section">
                <h2>Project Gallery</h2>
                <div className="gallery-grid">
                  {service.gallery.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="gallery-item"
                      whileHover={{ scale: 1.05 }}
                    >
                      <img src={image} alt={`${service.title} ${index + 1}`} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </section>

      {/* CTA Section */}
      <section className="service-cta">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="cta-content"
          >
            <h2>Ready to Transform Your Space?</h2>
            <p>Let's discuss your project and create something extraordinary together.</p>
            <div className="cta-buttons">
              <button className="btn-primary">Schedule Free Consultation</button>
              <button className="btn-secondary">Get Custom Quote</button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
