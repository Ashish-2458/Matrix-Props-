import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../styles/Home.css';



const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: '/src/assets/banner/imageb1.png',
      title: 'Elegant Display Solutions',
      subtitle: 'Premium jewelry props that showcase your collection beautifully',
      cta: 'Explore Collection',
      link: '/earrings',
      gradient: 'linear-gradient(135deg, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.6))'
    },
    {
      image: '/src/assets/other props/Luxury Jewellery Store Counter Top Pu Leather Jewelry Display Sets.jpeg',
      title: 'Luxury Display Sets',
      subtitle: 'Professional-grade displays for your jewelry store',
      cta: 'View Displays',
      link: '/other-props',
      gradient: 'linear-gradient(135deg, rgba(139, 69, 19, 0.2), rgba(0, 0, 0, 0.5))'
    },
    {
      image: '/src/assets/banner/imageb2.png',
      title: 'Complete Collection',
      subtitle: 'From rings to necklaces - we have displays for everything',
      cta: 'Browse All',
      link: '/rings',
      gradient: 'linear-gradient(135deg, rgba(25, 25, 112, 0.2), rgba(0, 0, 0, 0.6))'
    },
    {
      image: '/src/assets/other props/Vanlocy Pink Jewelry Display Set Stand Custom For Counter Showcase Ring Bust Necklace Bracelet Bead Jewelry Display Cabiner.jpeg',
      title: 'Custom Solutions',
      subtitle: 'Tailored display solutions for your unique needs',
      cta: 'Get Quote',
      link: '/contact',
      gradient: 'linear-gradient(135deg, rgba(219, 112, 147, 0.2), rgba(0, 0, 0, 0.5))'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000); // Increased to 6 seconds for better viewing

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="home-container">
      <section className="hero-slideshow">
        <div className="slideshow-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="slide"
              initial={{ opacity: 0, scale: 1.05, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -20 }}
              transition={{ 
                duration: 1.2, 
                ease: [0.25, 0.46, 0.45, 0.94],
                opacity: { duration: 0.8 }
              }}
            >
              <div className="slide-image">
                <img
                  src={heroSlides[currentSlide].image}
                  alt={heroSlides[currentSlide].title}
                  loading="eager"
                />
                <div 
                  className="slide-overlay"
                  style={{
                    background: `${heroSlides[currentSlide].gradient}, radial-gradient(ellipse at center, transparent 15%, rgba(0, 0, 0, 0.05) 60%)`
                  }}
                ></div>
              </div>

              <div className="slide-content">
                <motion.h1
                  className="slide-title"
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 1, 
                    delay: 0.4,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                >
                  {heroSlides[currentSlide].title}
                </motion.h1>

                <motion.p
                  className="slide-subtitle"
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.9, 
                    delay: 0.6,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                >
                  {heroSlides[currentSlide].subtitle}
                </motion.p>

                <motion.div
                  className="slide-cta"
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.8,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                >
                  <Link
                    to={heroSlides[currentSlide].link}
                    className="cta-button-premium"
                  >
                    {heroSlides[currentSlide].cta}
                    <span className="cta-arrow">→</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="slideshow-dots">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            className="slide-nav prev"
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            className="slide-nav next"
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            aria-label="Next slide"
          >
            ›
          </button>
        </div>
      </section>

      <section className="categories-section">
        <h2 className="section-title">Our Collections</h2>
        <motion.div
          className="categories-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link to="/earrings" className="category-card">
            <img src="/src/assets/earing/image1.2.png" alt="Earrings" className="category-image" />
            <div className="category-overlay">
              <h3 className="category-name">Earring Displays</h3>
            </div>
          </Link>
          <Link to="/rings" className="category-card">
            <img src="/src/assets/ring/image1.png" alt="Rings" className="category-image" />
            <div className="category-overlay">
              <h3 className="category-name">Ring Displays</h3>
            </div>
          </Link>
          <Link to="/neck-props" className="category-card">
            <img src="/src/assets/neck prop/image.png" alt="Necklaces" className="category-image" />
            <div className="category-overlay">
              <h3 className="category-name">Necklace Displays</h3>
            </div>
          </Link>
          <Link to="/bangles" className="category-card">
            <img src="/src/assets/bangles/image3.png" alt="Bangles" className="category-image" />
            <div className="category-overlay">
              <h3 className="category-name">Bangle Displays</h3>
            </div>
          </Link>
        </motion.div>
      </section>

      <section className="features-section">
        <motion.div
          className="features-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3 className="feature-title">Premium Quality</h3>
            <p className="feature-description">
              Crafted with excellence using the finest materials for lasting durability
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3 className="feature-title">Affordable</h3>
            <p className="feature-description">
              Competitive pricing without compromising on quality and craftsmanship
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3 className="feature-title">Elegant Design</h3>
            <p className="feature-description">
              Beautiful aesthetics that enhance your jewelry presentation
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3 className="feature-title">Quick Delivery</h3>
            <p className="feature-description">
              Fast and secure shipping to your doorstep
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;