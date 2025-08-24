import { motion } from 'framer-motion';
import '../App.css';

const ContactUs = () => {
  // WhatsApp configuration
  const WHATSAPP_NUMBER = '919004899189'; // Your WhatsApp number with country code
  const WHATSAPP_MESSAGE = encodeURIComponent(
    'Hello Matrix Props! 👋\n\nI am interested in your jewelry Props collection and would like to know more about your products and services.\n\nThank you!'
  );

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
    window.open(whatsappUrl, '_blank');
  };

  const handlePhoneCall = () => {
    window.location.href = `tel:+${WHATSAPP_NUMBER}`;
  };

  return (
    <div className="contact-page">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="contact-header"
      >
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Get in touch with us!</p>
      </motion.div>

      <div className="contact-container">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="contact-info"
        >
          <div className="info-section">
            <h3>Visit Our Store</h3>
            <p>1st Floor, 58, Shah Indu Strial Estate, Deonar</p>
            <p>Deonar Village, Govandi</p>
            <p>Mumbai - 400088, Maharashtra, India</p>
          </div>

          <div className="info-section">
            <h3>Business Hours</h3>
            <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
            <p>Sunday: Closed</p>
          </div>

          <div className="info-section">
            <h3>Get in Touch</h3>
            <p>Phone: +91 90048 99189 </p>
            <p>Email: matrixcorp2014@gmail.com</p>
          </div>

          <div className="social-links">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#" className="social-icon">Instagram</a>
              <a href="#" className="social-icon">Facebook</a>
              <a href="#" className="social-icon">Twitter</a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="contact-actions"
        >
          <h2>Get in Touch Instantly</h2>
          <p className="contact-subtitle">
            Connect with us directly for immediate assistance with your jewelry needs
          </p>

          <div className="contact-buttons">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWhatsAppClick}
              className="whatsapp-btn"
            >
              <div className="btn-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.106"/>
                </svg>
              </div>
              <div className="btn-content">
                <span className="btn-title">WhatsApp Us</span>
                <span className="btn-subtitle">Chat instantly on WhatsApp</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePhoneCall}
              className="phone-btn"
            >
              <div className="btn-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div className="btn-content">
                <span className="btn-title">Call Now</span>
                <span className="btn-subtitle">+91 90048 99189</span>
              </div>
            </motion.button>
          </div>

          <div className="contact-features">
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <span>Instant Response</span>
            </div>
            <div className="feature">
              <div className="feature-icon">📱</div>
              <span>Mobile Friendly</span>
            </div>
            <div className="feature">
              <div className="feature-icon">🔒</div>
              <span>Secure & Private</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="map-container"
      >
        <h2>Our Location</h2>
        <div className="map-container-frame">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.8234567890123!2d72.91797!3d19.05083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAzLjAiTiA3MsKwNTUnMDQuNyJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '8px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Matrix Props Location - 1st Floor, 58, Shah Indu Strial Estate, Deonar, Mumbai"
          ></iframe>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactUs; 