import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductGrid from '../components/ProductGrid';
import '../styles/CategoryPage.css';
import '../styles/ImageGallery.css';

// Import bangle images
import bangle1 from '../assets/bangles/image3.png';
import bangle2 from '../assets/bangles/image4.png';
import bangle3 from '../assets/bangles/image6.png';
import bangle4 from '../assets/bangles/image9.png';

// Import other bangle props images
import otherB1 from '../assets/bangles/otherB1.jpeg';
import otherB2 from '../assets/bangles/otherB2.jpeg';
import otherB3 from '../assets/bangles/otherB3.jpeg';
import otherB4 from '../assets/bangles/otherB4.jpeg';

const categories = {
  'bangle-props': {
    title: 'Bangle Props',
    products: [
      {
        id: 'bp1',
        title: 'Bangle Prop SKU1',
        image: bangle1,
        variants: ['All sizes and slots - Fully customizable'],
        flipHint: '🔄 Click to explore details',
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
        id: 'bp2',
        title: 'Bangle Prop SKU2',
        image: bangle2,
        variants: ['All sizes and slots - Fully customizable'],
        flipHint: '🔄 Click to explore details',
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
        id: 'bp3',
        title: 'Bangle Prop SKU3',
        image: otherB3,
        variants: ['All sizes and slots - Fully customizable'],
        flipHint: '🔄 Click to explore details',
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
        id: 'bp4',
        title: 'Bangle Prop SKU4',
        image: bangle4,
        variants: ['All sizes and slots - Fully customizable'],
        flipHint: '🔄 Click to explore details',
        features: [
          'Customizable design, size, and finish',
          'Multiple material and color options',
          'Durable craftsmanship for retail or exhibitions',
          'Stackable, foldable, and protective quality finish'
        ],
        dimensions: 'Made-to-order in any size you need',
        capacity: 'Fully customizable based on your display requirements',
        material: '"Choose from custom finishes designed to your preference, or select from our premium materials including velvet, leatherette, wood, and acrylic'
      }
    ]
  },
  'other-bangle-props': {
    title: 'Other Bangle Props',
    gallery: [otherB1, otherB2, bangle3, otherB4]
  }
};

const Bangles = () => {
  const [activeCategory, setActiveCategory] = useState('bangle-props');

  return (
    <div className="category-page" style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
      <motion.h1 
        className="page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Bangle Display Solutions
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
        {categories[activeCategory].gallery ? (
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
            <div className="product-grid" style={{ width: '100%', maxWidth: '100%' }}>
              {categories[activeCategory].gallery.map((src, idx) => (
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
                      alt={`Bangle Prop SKU${idx + 5}`}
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
                    <h3>Bangle Prop SKU{idx + 5}</h3>
                    <div className="product-variants">
                      <span>Available in: </span>
                      All sizes and slots - Fully customizable
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
          >
            <ProductGrid 
              products={categories[activeCategory].products}
              animation="flip"
              useFlipCard={true}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Bangles; 