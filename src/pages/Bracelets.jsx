import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductGrid from '../components/ProductGrid';
import '../styles/CategoryPage.css';

// Import bracelet images
import bracelet1 from '../assets/bracelets/image3.png';
import bracelet2 from '../assets/bracelets/imageb1.png';
import bracelet3 from '../assets/bracelets/imageb2.png';
import bracelet4 from '../assets/bracelets/brac4.png';
import bracelet5 from '../assets/bracelets/image01.png';
import bracelet6 from '../assets/bracelets/image02.jpeg';
import bracelet7 from '../assets/bracelets/image03.jpeg';
import bracelet8 from '../assets/bracelets/image04.jpeg';

const categories = {
  'bracelet-props': {
    title: 'Bracelet Props',
    products: [
      {
        id: 'bp1',
        title: 'Bracelet Prop SKU1',
        image: bracelet1,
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
        id: 'bp2',
        title: 'Bracelet Prop SKU2',
        image: bracelet2,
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
        id: 'bp3',
        title: 'Bracelet Prop SKU3',
        image: bracelet5,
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
        id: 'bp4',
        title: 'Bracelet Prop SKU4',
        image: bracelet8,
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
        id: 'bp6',
        title: 'Bracelet Prop SKU6',
        image: bracelet6,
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
        id: 'bp7',
        title: 'Bracelet Prop SKU7',
        image: bracelet7,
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
        id: 'bp8',
        title: 'Bracelet Prop SKU8',
        image: bracelet4,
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

};

const Bracelets = () => {
  const [activeCategory, setActiveCategory] = useState('bracelet-props');

  return (
    <div className="category-page">
      <motion.h1
        className="page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Bracelet Display Solutions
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
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, rotateX: 15 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: -15 }}
          transition={{ duration: 0.5 }}
        >
          <ProductGrid
            products={categories[activeCategory].products}
            animation="flip"
            useFlipCard={true}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Bracelets; 