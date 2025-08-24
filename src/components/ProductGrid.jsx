import { motion } from 'framer-motion';
import { useState } from 'react';
import '../styles/ProductGrid.css';

const ProductGrid = ({ products, animation = 'fade', useFlipCard = false, isChainPage = false }) => {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (productId) => {
    setFlippedCards(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const animations = {
    fade: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5 }
    },
    flip: {
      initial: { rotateY: 90 },
      animate: { rotateY: 0 },
      transition: { duration: 0.3 }
    },
    zoom: {
      initial: { scale: 0.8, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { duration: 0.5 }
    },
    slide: {
      initial: { x: -50, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      transition: { duration: 0.5 }
    },
    cascade: {
      initial: {
        opacity: 0,
        y: 60,
        scale: 0.8,
        rotateX: -15
      },
      animate: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0
      },
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    none: {
      initial: {},
      animate: {},
      transition: { duration: 0 }
    }
  };

  if (!useFlipCard) {
    // For fast loading without animations
    if (animation === 'none') {
      return (
        <div className="product-grid">
          {products.map((product, index) => (
            <div
              key={product.id || index}
              className="product-card regular-card"
            >
              <div className="product-image">
                <img src={product.image} alt={product.title} loading="eager" />
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                {product.variants && (
                  <div className="product-variants">
                    <span>Available in: </span>
                    {isChainPage ? 'All sizes and slots - Fully customizable' : product.variants.join(', ')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="product-grid">
        {products.map((product, index) => {
          // Special cascade animation timing for professional wave effect
          const cascadeDelay = animation === 'cascade'
            ? (index % 3) * 0.15 + Math.floor(index / 3) * 0.2
            : index * 0.1;

          return (
            <motion.div
              key={product.id || index}
              className="product-card regular-card"
              initial={animations[animation].initial}
              whileInView={animations[animation].animate}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                ...animations[animation].transition,
                delay: cascadeDelay
              }}
              whileHover={{
                scale: animation === 'cascade' ? 1.08 : 1.05,
                y: animation === 'cascade' ? -8 : 0,
                boxShadow: animation === 'cascade'
                  ? '0 20px 40px rgba(0,0,0,0.15), 0 0 20px rgba(255,215,0,0.1)'
                  : '0 8px 20px rgba(0,0,0,0.2)',
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="product-image"
                whileHover={animation === 'cascade' ? {
                  scale: 1.05,
                  transition: { duration: 0.3 }
                } : {}}
              >
                <img src={product.image} alt={product.title} loading="eager" />
              </motion.div>
              <motion.div
                className="product-info"
                initial={animation === 'cascade' ? { opacity: 0, y: 20 } : {}}
                whileInView={animation === 'cascade' ? { opacity: 1, y: 0 } : {}}
                transition={animation === 'cascade' ? {
                  delay: cascadeDelay + 0.3,
                  duration: 0.5
                } : {}}
              >
                <h3>{product.title}</h3>
                {product.variants && (
                  <div className="product-variants">
                    <span>Available in: </span>
                    {isChainPage ? 'All sizes and slots - Fully customizable' : product.variants.join(', ')}
                  </div>
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <motion.div
          key={product.id || index}
          className={`product-card flip-card ${flippedCards[product.id] ? 'flipped' : ''}`}
          initial={animations[animation].initial}
          animate={animations[animation].animate}
          transition={{
            ...animations[animation].transition,
            delay: index * 0.02
          }}
          onClick={() => toggleFlip(product.id)}
        >
          <div className="product-card-inner">
            <div className="product-card-front">
              <div className="product-image">
                <img src={product.image} alt={product.title} loading="eager" />
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                {product.variants && (
                  <div className="product-variants">
                    <span>Available in: </span>
                    {isChainPage ? 'All sizes and slots - Fully customizable' : product.variants.join(', ')}
                  </div>
                )}
                {product.flipHint && (
                  <motion.div
                    className="flip-hint-simple"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.05, duration: 0.2 }}
                  >
                    Click to view product details
                  </motion.div>
                )}
              </div>
            </div>
            <div className="product-card-back">
              <div className="product-details">
                <h3>{product.title}</h3>
                <div className="product-description">
                  <h4>Features:</h4>
                  <ul>
                    {product.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                  <div className="product-specs">
                    <p><strong>Dimensions:</strong> {product.dimensions}</p>
                    <p><strong>Capacity:</strong> {product.capacity}</p>
                    <p><strong>Material:</strong> {product.material}</p>
                  </div>
                  <h4>Available Variants:</h4>
                  <ul className="variants-list">
                    {product.variants.map((variant, idx) => (
                      <li key={idx}>{variant}</li>
                    ))}
                  </ul>
                </div>
                <div className="product-note">
                  Click to view product image
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ProductGrid; 