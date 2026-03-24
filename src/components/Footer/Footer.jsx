import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__primary">
        <h5>Footer</h5>
      </div>
      <div className="footer__secondary">
        <p>Powered by <a href="https://www.w3schools.com/w3css/default.asp" target="_blank" rel="noopener noreferrer">w3.css</a></p>
      </div>
    </footer>
  );
};

export default Footer;