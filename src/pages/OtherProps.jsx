import { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/CategoryPage.css';

// Import all matrix props images
import image1 from '../assets/other props/image.png';
import image2 from '../assets/other props/image1.png';
import image3 from '../assets/other props/image2.png';
import image4 from '../assets/other props/image3.png';
import image5 from '../assets/other props/image4.png';
import image6 from '../assets/other props/image5.png';
import image7 from '../assets/other props/image6.png';
import image8 from '../assets/other props/image7.png';
import image9 from '../assets/other props/image8.png';
import image10 from '../assets/other props/image9.png';
import image11 from '../assets/other props/image10.png';
import image12 from '../assets/other props/image-removebg-preview (12).png';
import image13 from '../assets/other props/image-removebg-preview (14).png';
import image14 from '../assets/other props/Luxury Jewellery Store Counter Top Pu Leather Jewelry Display Sets.jpeg';
import image15 from '../assets/other props/Vanlocy Pink Jewelry Display Set Stand Custom For Counter Showcase Ring Bust Necklace Bracelet Bead Jewelry Display Cabiner.jpeg';

const matrixProps = [
  {
    id: 'mp1',
    title: 'Matrix Prop SKU 1',
    image: image1,
    animation: 'fadeInUp',
    hoverEffect: 'bounce'
  },
  {
    id: 'mp2',
    title: 'Matrix Prop SKU 2',
    image: image2,
    animation: 'slideInLeft',
    hoverEffect: 'rotate'
  },
  {
    id: 'mp3',
    title: 'Matrix Prop SKU 3',
    image: image3,
    animation: 'zoomIn',
    hoverEffect: 'scale'
  },
  {
    id: 'mp4',
    title: 'Matrix Prop SKU 4',
    image: image4,
    animation: 'flipInX',
    hoverEffect: 'tilt'
  },
  {
    id: 'mp5',
    title: 'Matrix Prop SKU 5',
    image: image5,
    animation: 'slideInRight',
    hoverEffect: 'glow'
  },
  {
    id: 'mp6',
    title: 'Matrix Prop SKU 6',
    image: image6,
    animation: 'fadeInDown',
    hoverEffect: 'float'
  },
  {
    id: 'mp7',
    title: 'Matrix Prop SKU 7',
    image: image7,
    animation: 'rotateIn',
    hoverEffect: 'pulse'
  },
  {
    id: 'mp8',
    title: 'Matrix Prop SKU 8',
    image: image8,
    animation: 'bounceIn',
    hoverEffect: 'shake'
  },
  {
    id: 'mp9',
    title: 'Matrix Prop SKU 9',
    image: image9,
    animation: 'slideInUp',
    hoverEffect: 'flip'
  },
  {
    id: 'mp10',
    title: 'Matrix Prop SKU 10',
    image: image10,
    animation: 'fadeInLeft',
    hoverEffect: 'swing'
  },
  {
    id: 'mp11',
    title: 'Matrix Prop SKU 11',
    image: image11,
    animation: 'zoomInUp',
    hoverEffect: 'wobble'
  },
  {
    id: 'mp12',
    title: 'Matrix Prop SKU 12',
    image: image12,
    animation: 'flipInY',
    hoverEffect: 'rubberBand'
  },
  {
    id: 'mp13',
    title: 'Matrix Prop SKU 13',
    image: image13,
    animation: 'slideInDown',
    hoverEffect: 'tada'
  },
  {
    id: 'mp14',
    title: 'Matrix Prop SKU 14',
    image: image14,
    animation: 'fadeInRight',
    hoverEffect: 'jello'
  },
  {
    id: 'mp15',
    title: 'Matrix Prop SKU 15',
    image: image15,
    animation: 'zoomInDown',
    hoverEffect: 'heartBeat'
  }
];

// Animation variants for different entrance animations
const animationVariants = {
  fadeInUp: {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  },
  slideInLeft: {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.7, ease: "easeOut" }
  },
  zoomIn: {
    initial: { opacity: 0, scale: 0.3 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: "backOut" }
  },
  flipInX: {
    initial: { opacity: 0, rotateX: -90 },
    animate: { opacity: 1, rotateX: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  },
  slideInRight: {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.7, ease: "easeOut" }
  },
  fadeInDown: {
    initial: { opacity: 0, y: -60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  },
  rotateIn: {
    initial: { opacity: 0, rotate: -180 },
    animate: { opacity: 1, rotate: 0 },
    transition: { duration: 0.9, ease: "easeOut" }
  },
  bounceIn: {
    initial: { opacity: 0, scale: 0.3 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.8, type: "spring", bounce: 0.5 }
  },
  slideInUp: {
    initial: { opacity: 0, y: 100 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: "easeOut" }
  },
  fadeInLeft: {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  },
  zoomInUp: {
    initial: { opacity: 0, scale: 0.5, y: 50 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: { duration: 0.7, ease: "backOut" }
  },
  flipInY: {
    initial: { opacity: 0, rotateY: -90 },
    animate: { opacity: 1, rotateY: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  },
  slideInDown: {
    initial: { opacity: 0, y: -100 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: "easeOut" }
  },
  fadeInRight: {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  },
  zoomInDown: {
    initial: { opacity: 0, scale: 0.5, y: -50 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: { duration: 0.7, ease: "backOut" }
  }
};

// Hover effect variants
const hoverVariants = {
  bounce: { y: -10, transition: { type: "spring", stiffness: 400 } },
  rotate: { rotate: 5, transition: { duration: 0.3 } },
  scale: { scale: 1.05, transition: { duration: 0.3 } },
  tilt: { rotate: -3, scale: 1.02, transition: { duration: 0.3 } },
  glow: { boxShadow: "0 0 20px rgba(255, 215, 0, 0.6)", transition: { duration: 0.3 } },
  float: { y: -8, transition: { duration: 0.3, ease: "easeInOut" } },
  pulse: { scale: [1, 1.05, 1], transition: { duration: 0.6, repeat: Infinity } },
  shake: { x: [-2, 2, -2, 2, 0], transition: { duration: 0.5 } },
  flip: { rotateY: 180, transition: { duration: 0.6 } },
  swing: { rotate: [0, 5, -5, 0], transition: { duration: 0.8 } },
  wobble: { rotate: [0, -5, 5, -3, 3, -1, 1, 0], transition: { duration: 1 } },
  rubberBand: { scaleX: [1, 1.25, 0.75, 1.15, 0.95, 1.05, 1], transition: { duration: 1 } },
  tada: { scale: [1, 0.9, 0.9, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1], rotate: [0, -3, -3, 3, -3, 3, -3, 3, -3, 0], transition: { duration: 1 } },
  jello: { skewX: [0, -12.5, 6.25, -3.125, 1.5625, -0.78125, 0.390625, -0.1953125, 0], skewY: [0, -12.5, 6.25, -3.125, 1.5625, -0.78125, 0.390625, -0.1953125, 0], transition: { duration: 1 } },
  heartBeat: { scale: [1, 1.3, 1, 1.3, 1], transition: { duration: 1.3, repeat: Infinity } }
};

const MatrixPropCard = ({ prop, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const animation = animationVariants[prop.animation];

  return (
    <motion.div
      className="matrix-prop-card"
      initial={animation.initial}
      animate={animation.animate}
      transition={{ ...animation.transition, delay: index * 0.1 }}
      whileHover={hoverVariants[prop.hoverEffect]}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        background: 'var(--white)',
        borderRadius: '15px',
        padding: '0',
        margin: '0',
        boxShadow: 'var(--shadow)',
        cursor: 'pointer',
        overflow: 'hidden',
        position: 'relative',
        border: '1px solid rgba(184, 134, 11, 0.1)'
      }}
    >
      <motion.div
        className="card-glow"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(45deg, transparent, rgba(184, 134, 11, 0.05), transparent)',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease'
        }}
      />

      <motion.div
        className="image-container"
        style={{
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '0'
        }}
        whileHover={{ scale: 1.02 }}
      >
        <img
          src={prop.image}
          alt={prop.title}
          style={{
            width: '100%',
            height: '250px',
            objectFit: 'cover'
          }}
        />
        <motion.div
          className="image-overlay"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(to bottom, transparent, rgba(184, 134, 11, 0.8))',
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '20px'
          }}
        >
          <motion.span
            style={{
              color: 'white',
              fontSize: '14px',
              fontWeight: 'bold'
            }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            Premium Matrix Display Solution
          </motion.span>
        </motion.div>
      </motion.div>

      <div style={{ padding: '1.5rem' }}>
        <motion.h3
          style={{
            color: 'var(--text-color)',
            fontSize: '1.25rem',
            fontWeight: '600',
            textAlign: 'center',
            margin: '0 0 0.5rem 0'
          }}
          whileHover={{ scale: 1.02 }}
        >
          {prop.title}
        </motion.h3>

        <motion.div
          className="card-details"
          style={{
            color: 'var(--text-light)',
            fontSize: '0.9rem',
            textAlign: 'center',
            opacity: isHovered ? 1 : 0.8,
            transition: 'opacity 0.3s ease'
          }}
        >
          <p style={{ margin: '0.5rem 0' }}>All sizes and slots - Fully customizable</p>
          <div style={{
            fontSize: '0.85rem',
            color: 'var(--primary-color)',
            fontWeight: '500',
            marginTop: '0.75rem',
            padding: '0.5rem',
            background: 'rgba(184, 134, 11, 0.05)',
            borderRadius: '8px'
          }}>
            ✨ Premium Quality • Professional Display
          </div>
        </motion.div>
      </div>

      <motion.div
        className="sparkle-effect"
        style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          width: '24px',
          height: '24px',
          background: 'var(--gradient)',
          borderRadius: '50%',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '12px',
          fontWeight: 'bold'
        }}
        animate={{
          scale: isHovered ? [1, 1.2, 1] : 1,
          rotate: isHovered ? [0, 360] : 0
        }}
        transition={{
          duration: 2,
          repeat: isHovered ? Infinity : 0,
          ease: "linear"
        }}
      >
        ★
      </motion.div>
    </motion.div>
  );
};

const OtherProps = () => {
  return (
    <div className="category-page">
      <motion.h1
        className="page-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Matrix Props Collection
      </motion.h1>

      <motion.div
        style={{ textAlign: 'center', marginBottom: '3rem' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <p style={{
          fontSize: '1.1rem',
          color: 'var(--text-light)',
          maxWidth: '600px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          Discover our premium collection of matrix display solutions, each crafted with precision and designed to elevate your jewelry presentation
        </p>
      </motion.div>

      <motion.div
        className="product-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {matrixProps.map((prop, index) => (
          <MatrixPropCard key={prop.id} prop={prop} index={index} />
        ))}
      </motion.div>

      <motion.div
        style={{
          textAlign: 'center',
          marginTop: '4rem',
          padding: '2rem',
          background: 'var(--white)',
          borderRadius: '15px',
          boxShadow: 'var(--shadow)',
          border: '2px solid rgba(184, 134, 11, 0.1)'
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <h2 style={{
          color: 'var(--primary-color)',
          fontSize: '1.8rem',
          marginBottom: '1rem',
          fontWeight: '600'
        }}>
          Premium Matrix Display Solutions
        </h2>
        <p style={{
          color: 'var(--text-light)',
          fontSize: '1rem',
          lineHeight: '1.6',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          Each Matrix Prop is meticulously crafted with customizable design, premium materials, and professional-grade quality.
          Perfect for retail displays, exhibitions, and luxury jewelry presentations.
        </p>
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'var(--gradient)',
          borderRadius: '10px',
          color: 'white',
          fontWeight: '500'
        }}>
          ✨ All products are fully customizable in size, material, and finish
        </div>
      </motion.div>
    </div>
  );
};

export default OtherProps; 