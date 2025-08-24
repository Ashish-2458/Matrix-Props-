import { useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import '../styles/CategoryPage.css';
import '../styles/ImageGallery.css';

// Import neck prop images
import neck1 from '../assets/neck prop/image.png';
import neck2 from '../assets/neck prop/imagen1.png';
import neck3 from '../assets/neck prop/image5.jpeg';
import neck4 from '../assets/neck prop/n4.png';

// Import other neck props images
import otherN1 from '../assets/neck prop/otherN1.jpeg';
import otherN2 from '../assets/neck prop/otherN2.jpeg';
import otherN3 from '../assets/neck prop/otherN3.jpeg';
import otherN4 from '../assets/neck prop/otherN4.jpeg';

const categories = {
  'neck-busts': {
    title: 'Neck Busts',
    products: [
      {
        id: 'ns1',
        title: 'Neck Prop SKU1',
        image: neck1,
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
        id: 'ns2',
        title: 'Neck Prop SKU2',
        image: neck2,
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
        id: 'ns3',
        title: 'Neck Prop SKU3',
        image: neck3,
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
        id: 'ns4',
        title: 'Neck Prop SKU4',
        image: neck4,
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

  'other-neck-props': {
    title: 'Other Neck Props',
    gallery: [otherN1, otherN2, otherN3, otherN4]
  }
};

const NeckProps = () => {
  const [activeCategory, setActiveCategory] = useState('neck-busts');

  return (
    <div className="category-page">
      <h1 className="page-title">
        Necklace Display Solutions
      </h1>

      <div className="category-nav">
        {Object.keys(categories).map((category) => (
          <button
            key={category}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {categories[category].title}
          </button>
        ))}
      </div>

      {categories[activeCategory].gallery ? (
        <div className="product-grid">
          {categories[activeCategory].gallery.map((src, idx) => (
            <div
              key={idx}
              className="product-card regular-card fast-load"
            >
              <div className="product-image">
                <img
                  src={src}
                  alt={`Neck Prop SKU${idx + 5}`}
                  loading="eager"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="product-info">
                <h3>Neck Prop SKU{idx + 5}</h3>
                <div className="product-variants">
                  <span className="availability-label">Available in: </span>
                  <span className="availability-text">All sizes and slots - Fully customizable</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="product-grid">
          {categories[activeCategory].products.map((product, index) => (
            <div
              key={product.id || index}
              className="product-card regular-card fast-load"
            >
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  loading="eager"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                {product.variants && (
                  <div className="product-variants">
                    <span>Available in: </span>
                    {product.variants.join(', ')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NeckProps; 