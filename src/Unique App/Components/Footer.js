// Footer.js
import React from 'react';
import { FaInstagram, FaTwitter } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#222', color: '#fff', padding: '20px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        
        {/* Company Info */}
        <div style={{ textAlign: 'center', maxWidth: '300px' }}>
          <h4>Unique E-Commerce</h4>
          <p>
            123 Market Street,<br />
            Hyderabad, Telangana 500001, India
          </p>
          <p>Email: unique.store@gmail.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

        {/* Social Links */}
        <div style={{ textAlign: 'center' }}>
          <h4>Follow Us</h4>
          <div style={{ fontSize: '1.8rem', display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}>
              <FaInstagram />
            </a>
            <a href="mailto:unique.store@gmail.com" style={{ color: '#fff' }}>
              <SiGmail />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}>
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div style={{ textAlign: 'center', marginTop: '15px', fontSize: '0.9rem', color: '#aaa' }}>
        © {new Date().getFullYear()} Unique E-Commerce. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
