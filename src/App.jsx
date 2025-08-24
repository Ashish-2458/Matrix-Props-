import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import Home from './pages/Home';
import Rings from './pages/Rings';
import Bangles from './pages/Bangles';
import NeckProps from './pages/NeckProps';
import Earrings from './pages/Earrings';
import Bracelets from './pages/Bracelets';
import Chains from './pages/Chains';
import OtherProps from './pages/OtherProps';
import ContactUs from './pages/ContactUs';
import './App.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rings" element={<Rings />} />
            <Route path="/bangles" element={<Bangles />} />
            <Route path="/neck-props" element={<NeckProps />} />
            <Route path="/earrings" element={<Earrings />} />
            <Route path="/bracelets" element={<Bracelets />} />
            <Route path="/chains" element={<Chains />} />
            <Route path="/other-props" element={<OtherProps />} />
            <Route path="/contact" element={<ContactUs />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </Router>
  );
}

export default App;
