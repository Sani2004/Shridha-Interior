import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';
import logo from "../assets/images/shriddha.png";      // <- Import your logo from src/assets/images/

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/', sectionId: 'home' },
    { name: 'About', path: '/', sectionId: 'about' },
    { name: 'Services', path: '/', sectionId: 'services' },
    { name: 'Portfolio', path: '/portfolio', sectionId: null },
    { name: 'Contact', path: '/contact', sectionId: null },
  ];

  const handleNavClick = (item) => {
    const { path, sectionId } = item;
    setIsMobileMenuOpen(false);

    // If we're not on the current path, navigate first, then scroll if needed
    if (location.pathname !== path) {
      navigate(path);
      if (sectionId) {
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }, 100);
      }
    } else {
      // Already on the correct path, just scroll to the section
      if (sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    }
  };

  const handleLogoClick = () => {
    navigate('/');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`navbar ${isScrolled ? 'scrolled' : 'transparent'}`}
    >
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Logo imported and used directly */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="navbar-logo"
            onClick={handleLogoClick}
            style={{ cursor: 'pointer' }}
          >
            <img 
              src={logo}
              alt="Shridha Interior Design"
              className={`logo-image ${isScrolled ? 'scrolled' : 'transparent'}`}
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentNode.innerHTML = '<span class="logo-text">Shridha</span>';
              }}
            />
          </motion.div>

          {/* Navigation items (desktop) */}
          <div className="navbar-nav">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => handleNavClick(item)}
                whileHover={{ scale: 1.05 }}
                className={`nav-link ${isScrolled ? 'scrolled' : 'transparent'}`}
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`navbar-cta ${isScrolled ? 'scrolled' : 'transparent'}`}
            onClick={() => handleNavClick({ path: '/contact', sectionId: null })}
          >
            Get Quote
          </motion.button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`mobile-menu-btn ${isScrolled ? 'scrolled' : 'transparent'}`}
          >
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path 
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mobile-nav"
          >
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className="mobile-nav-link"
              >
                {item.name}
              </button>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              onClick={() => handleNavClick({ path: '/contact', sectionId: null })}
            >
              Get Quote
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
