import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/earrings', label: 'Earrings' },
    { path: '/bracelets', label: 'Bracelets' },
    { path: '/neck-props', label: 'Neck Props' },
    { path: '/rings', label: 'Rings' },
    { path: '/bangles', label: 'Bangles' },
    { path: '/chains', label: 'Chains' },
    { path: '/other-props', label: 'Other Props' },
    { path: '/contact', label: 'Contact Us' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Matrix Props</Link>
      </div>

      <motion.button
        className="mobile-menu-btn"
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.95 }}
      >
        <span className={`hamburger ${isOpen ? 'open' : ''}`}></span>
      </motion.button>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div 
          className="nav-overlay" 
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <motion.div
            key={item.path}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          </motion.div>
        ))}
      </div>
    </nav>
  );
};

export default Navbar; 