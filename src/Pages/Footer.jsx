import React from 'react';
import '../Styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section about">
          <h3>Kumari Girls Hostel</h3>
          <p>We prioritize security, cleanliness, and a vibrant social environment. With round-the-clock security, high-speed internet, a common lounge, and dining facilities, we ensure that you have everything you need for a seamless stay.</p>
          <p>Join us and experience a hassle-free living space where comfort meets community.</p>
        </div>
        
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
          <li><a href="#home">Home</a></li>
        <li><a href="#facilities">Services</a></li>
        <li><a href="#pricing-section">Pricing</a></li>
        <li><a href="#testimonials-section">Testimonials</a></li>
          </ul>
        </div>
       
        
        <div className="footer-section contact">
          <h3>Contact Info</h3>
          <p>Email: aswingole@gmail.com</p>
          <p>Contact Number: 9863647248</p>
          <p>Address: Kamalpokhari, Kathmandu</p>
        </div>
      </div>

      <div className="footer-section copyright">
        <p>&copy; {new Date().getFullYear()} Kumari Girls Hostel. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
