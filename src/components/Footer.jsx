import { motion } from 'framer-motion';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-content">
          {/* Company Info Section */}
          <motion.div
            className="footer-section company-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="company-logo">
              <h2 className="company-name">Matrix Corporation</h2>
              <div className="company-tagline">Crafting Excellence Since 2014</div>
            </div>
            <p className="company-description">
              We are manufacturers specializing in custom jewelry props, crafted to your exact size, design, and quantity requirements. From material selection to finish, we tailor every detail to match your brand's style and showcase your jewelry beautifully.
            </p>
            <div className="company-highlights">
              <div className="highlight-item">
                <span className="highlight-icon">✨</span>
                <span>Premium Quality</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🎨</span>
                <span>Custom Design</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">⚡</span>
                <span>Fast Delivery</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">💰</span>
                <span>Affordable</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links Section */}
          <motion.div
            className="footer-section quick-links"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="section-title">Product Categories</h3>
            <div className="links-grid">
              <a href="/rings" className="footer-link">Rings</a>
              <a href="/bangles" className="footer-link">Bangles</a>
              <a href="/neck-props" className="footer-link">Neck Props</a>
              <a href="/earrings" className="footer-link">Earrings</a>
              <a href="/bracelets" className="footer-link">Bracelets</a>
              <a href="/chains" className="footer-link">Chains</a>
              <a href="/other-props" className="footer-link">Other Props</a>
            </div>
          </motion.div>

          {/* Contact Info Section */}
          <motion.div
            className="footer-section contact-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="section-title">Get In Touch</h3>
            <div className="contact-items">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span className="contact-text">matrixcorp2014@gmail.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span className="contact-text">+91 90048 99189</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <div className="footer-bottom-content">
          <div className="copyright-section">
            <p className="copyright">
              © 2024 Matrix Corporation. All rights reserved.
            </p>
            <div className="legal-links">
              <a href="#" className="legal-link">Privacy Policy</a>
              <span className="separator">•</span>
              <a href="#" className="legal-link">Terms of Service</a>
            </div>
          </div>
          <div className="developer-section">
            <p className="made-with-love">
              Made with <span className="heart">❤️</span> by
              <span className="developer-name">Ashish Maurya</span>
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
