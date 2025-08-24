import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductGrid from '../components/ProductGrid';
import '../styles/CategoryPage.css';
import '../styles/ImageGallery.css';

// Import earring images
import earring1 from '../assets/earing/image1.1.png';
import earring2 from '../assets/earing/imagee1.png';
import earring3 from '../assets/earing/image1.2.png';
import earring4 from '../assets/earing/imagee2.png';
// New: other earring props (gallery only)
import otherE4 from '../assets/earing/otherE4.png';
import otherE5 from '../assets/earing/otherE5.png';
import othereE2 from '../assets/earing/othereE2.png';
import otherearing1 from '../assets/earing/otherearing1.png';

const categories = {
  'earring-props': {
    title: 'Earring Props',
    products: [
      {
        id: 'ep1',
        title: 'Earring Prop SKU1',
        image: earring1,
        variants: ['All sizes and slots - Fully customizable'],
        flipHint: 'Click to view product details',
        features: [
          'Customizable design, size, and finish',
          'Multiple material and color options',
          'Durable craftsmanship for retail or exhibitions',
          'Stackable, foldable, and protective quality finish'
        ],
        dimensions: 'Made-to-order in any size you need',
        capacity: 'Fully customizable based on your display requirements',
        material: 'Choose from custom finishes designed to your preference, or select from our premium materials including velvet, leatherette, wood, and acrylic'
      },
      {
        id: 'ep2',
        title: 'Earring Prop SKU2',
        image: earring2,
        variants: ['All sizes and slots - Fully customizable'],
        flipHint: 'Click to view product details',
        features: [
          'Customizable design, size, and finish',
          'Multiple material and color options',
          'Durable craftsmanship for retail or exhibitions',
          'Stackable, foldable, and protective quality finish'
        ],
        dimensions: 'Made-to-order in any size you need',
        capacity: 'Fully customizable based on your display requirements',
        material: 'Choose from custom finishes designed to your preference, or select from our premium materials including velvet, leatherette, wood, and acrylic'
      },
      {
        id: 'ep3',
        title: 'Earring Prop SKU3',
        image: earring3,
        variants: ['All sizes and slots - Fully customizable'],
        flipHint: 'Click to view product details',
        features: [
          'Customizable design, size, and finish',
          'Multiple material and color options',
          'Durable craftsmanship for retail or exhibitions',
          'Stackable, foldable, and protective quality finish'
        ],
        dimensions: 'Made-to-order in any size you need',
        capacity: 'Fully customizable based on your display requirements',
        material: 'Choose from custom finishes designed to your preference, or select from our premium materials including velvet, leatherette, wood, and acrylic'
      },
      {
        id: 'ep4',
        title: 'Earring Prop SKU4',
        image: earring4,
        variants: ['All sizes and slots - Fully customizable'],
        flipHint: 'Click to view product details',
        features: [
          'Customizable design, size, and finish',
          'Multiple material and color options',
          'Durable craftsmanship for retail or exhibitions',
          'Stackable, foldable, and protective quality finish'
        ],
        dimensions: 'Made-to-order in any size you need',
        capacity: 'Fully customizable based on your display requirements',
        material: 'Choose from custom finishes designed to your preference, or select from our premium materials including velvet, leatherette, wood, and acrylic'
      }
    ]
  },
  // New image-only gallery category
  'earring-props-other': {
    title: 'Other Earring Props',
    gallery: [otherE4, otherE5, othereE2, otherearing1]
  }
};

const Earrings = () => {
  const [activeCategory, setActiveCategory] = useState('earring-props');

  const currentCategory = categories[activeCategory];

  return (
    <div className="category-page">
      <motion.h1 
        className="page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Earring Display Solutions
      </motion.h1>

      <div className="category-nav">
        {Object.keys(categories).map((category) => (
          <motion.button
            key={category}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {categories[category].title}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {currentCategory.gallery ? (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{
              duration: 0.6,
              type: "spring",
              stiffness: 100,
              damping: 20
            }}
          >
            <div className="product-grid">
              {currentCategory.gallery.map((src, idx) => (
                <motion.div
                  key={idx}
                  className="product-card regular-card"
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.15,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{
                    scale: 0.95,
                    transition: { duration: 0.1 }
                  }}
                >
                  <div className="product-image">
                    <motion.img
                      src={src}
                      alt={`Earring Prop SKU${idx + 5}`}
                      loading="lazy"
                      initial={{ scale: 1.1, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      onLoad={(e) => {
                        e.target.classList.add('loaded');
                      }}
                    />
                  </div>
                  <div className="product-info">
                    <h3>Earring Prop SKU{idx + 5}</h3>
                    <div className="product-variants">
                      <span className="availability-label">Available in: </span>
                      <span className="availability-text">All sizes and slots - Fully customizable</span>
                    </div>
                    <motion.div 
                      className="product-cta"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="cta-text">✨ Click to know more</span>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <ProductGrid 
              products={currentCategory.products}
              animation="flip"
              useFlipCard={true}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Earrings; 