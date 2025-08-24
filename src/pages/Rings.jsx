import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductGrid from '../components/ProductGrid';
import '../styles/CategoryPage.css';
import '../styles/ImageGallery.css';

// Import ring images
import ring1 from '../assets/ring/image1.png';
import ring2 from '../assets/ring/image2.png';
import ring5 from '../assets/ring/image5.png';
import ring8 from '../assets/ring/image8.png';

// Import other ring props images
import otherR1 from '../assets/ring/otherR1.png';
import otherR2 from '../assets/ring/otherR2.png';
import otherR3 from '../assets/ring/otherR3.png';
import otherR4 from '../assets/ring/otherR4.png';

const categories = {
  'ring-sets': {
    title: 'Ring Props (Sets)',
    products: [
      {
        id: 'rs1',
        title: 'Ring Prop SKU1',
        image: ring1,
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
        material: 'Choose from high-quality velvet, leatherette, wood, acrylic, or custom finishes'
      },
      {
        id: 'rs2',
        title: 'Ring Prop SKU2',
        image: ring2,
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
        material: 'Choose from high-quality velvet, leatherette, wood, acrylic, or custom finishes'
      },
      {
        id: 'rs3',
        title: 'Ring Prop SKU3',
        image: ring5,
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
        material: 'Choose from high-quality velvet, leatherette, wood, acrylic, or custom finishes'
      },
      {
        id: 'rs4',
        title: 'Ring Prop SKU4',
        image: ring8,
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
        material: 'Choose from high-quality velvet, leatherette, wood, acrylic, or custom finishes'
      }
    ]
  },
  'other-ring-props': {
    title: 'Other Ring Props',
    gallery: [otherR1, otherR2, otherR3, otherR4]
  }
};

const Rings = () => {
  const [activeCategory, setActiveCategory] = useState('ring-sets');

  return (
    <div className="category-page">
      <motion.h1
        className="page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Ring Display Solutions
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
            <div className="product-grid">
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
                      alt={`Ring Prop SKU${idx + 5}`}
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
                    <h3>Ring Prop SKU{idx + 5}</h3>
                    <div className="product-variants">
                      <span>Available in: </span>All sizes and slots - Fully customizable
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

export default Rings; 