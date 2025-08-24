import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductGrid from '../components/ProductGrid';
import '../styles/CategoryPage.css';

// Import chain images
import chain1 from '../assets/chains/c1.jpeg';
import chain2 from '../assets/chains/c2.jpeg';
import chain3 from '../assets/chains/c3.png';
import chain4 from '../assets/chains/c4.jpeg';
import chainImage from '../assets/chains/image.png';
import chainImageC1 from '../assets/chains/imagec1.png';
import chainImageC2 from '../assets/chains/imagec2.png';

const categories = {
  'chain-props': {
    title: 'Chain Props',
    products: [
      {
        id: 'cs1',
        title: 'Small Chain Display',
        image: chain1,
        variants: ['Standard', 'Premium'],
        features: [
          'Compact design for small chains',
          'Adjustable height',
          'Non-slip base',
          'Rotating display'
        ],
        dimensions: '8" x 6" x 12"',
        capacity: 'Holds up to 5 chains',
        material: 'Premium acrylic with metallic finish'
      },
      {
        id: 'cs2',
        title: 'Small Chain Stand',
        image: chain2,
        variants: ['Classic', 'Modern'],
        features: [
          'Sleek minimalist design',
          'Built-in storage drawer',
          'Anti-tarnish coating',
          'LED lighting'
        ],
        dimensions: '10" x 8" x 14"',
        capacity: 'Holds up to 8 chains',
        material: 'High-grade aluminum with protective coating'
      },
      {
        id: 'cs3',
        title: 'Small Chain Holder',
        image: chain3,
        variants: ['Single', 'Double'],
        features: [
          'Space-saving vertical design',
          'Cushioned hooks',
          'Security lock feature',
          'Modular system'
        ],
        dimensions: '6" x 4" x 16"',
        capacity: 'Holds up to 6 chains',
        material: 'Reinforced plastic with velvet finish'
      },
      {
        id: 'cs4',
        title: 'Small Chain Prop',
        image: chain4,
        variants: ['Basic', 'Deluxe'],
        features: [
          'Portable design',
          'Magnetic closures',
          'Anti-scratch surface',
          'Integrated mirror'
        ],
        dimensions: '7" x 5" x 10"',
        capacity: 'Holds up to 4 chains',
        material: 'Premium acrylic with soft-touch finish'
      },
      {
        id: 'cs5',
        title: 'Chain Display Stand',
        image: chainImage,
        variants: ['Standard', 'Premium'],
        features: [
          'Multi-tier display system',
          'Adjustable chain hooks',
          'Stable base design',
          'Easy assembly'
        ],
        dimensions: '12" x 8" x 15"',
        capacity: 'Holds up to 10 chains',
        material: 'Durable metal with powder coating'
      },
      {
        id: 'cs6',
        title: 'Premium Chain Holder',
        image: chainImageC1,
        variants: ['Classic', 'Luxury'],
        features: [
          'Elegant curved design',
          'Soft velvet lining',
          'Lockable compartments',
          'Mirror backing'
        ],
        dimensions: '9" x 7" x 13"',
        capacity: 'Holds up to 7 chains',
        material: 'Premium wood with velvet interior'
      },
      {
        id: 'cs7',
        title: 'Modern Chain Organizer',
        image: chainImageC2,
        variants: ['Compact', 'Extended'],
        features: [
          'Space-efficient design',
          'Rotating display feature',
          'LED accent lighting',
          'Dust protection cover'
        ],
        dimensions: '11" x 9" x 16"',
        capacity: 'Holds up to 12 chains',
        material: 'High-quality acrylic with chrome accents'
      }
    ]
  },

};

const Chains = () => {
  const [activeCategory, setActiveCategory] = useState('chain-props');

  return (
    <div className="category-page">
      <motion.h1 
        className="page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Chain Display Solutions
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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
        >
          <ProductGrid 
            products={categories[activeCategory].products}
            animation="cascade"
            useFlipCard={false}
            isChainPage={true}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Chains; 