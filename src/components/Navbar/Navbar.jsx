import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleNotifications = () => {
    setNotificationsOpen(!notificationsOpen);
  };

  return (
    <>
      <div className="navbar">
        <div className="navbar__container">
          <a href="/" className="navbar__logo">
            <i className="fa fa-home"></i> Logo
          </a>
          
          <div className="navbar__links">
            <a href="#" className="navbar__link">
              <i className="fa fa-globe"></i>
            </a>
            <a href="#" className="navbar__link">
              <i className="fa fa-user"></i>
            </a>
            <a href="#" className="navbar__link">
              <i className="fa fa-envelope"></i>
            </a>
            
            <div className="navbar__dropdown">
              <button onClick={toggleNotifications} className="navbar__dropdown-btn">
                <i className="fa fa-bell"></i>
                <span className="navbar__badge">3</span>
              </button>
              {notificationsOpen && (
                <div className="navbar__dropdown-content">
                  <a href="#">One new friend request</a>
                  <a href="#">John Doe posted on your wall</a>
                  <a href="#">Jane likes your post</a>
                </div>
              )}
            </div>
            
            <a href="#" className="navbar__avatar">
              <img 
                src="https://www.w3schools.com/w3images/avatar2.png" 
                alt="Avatar"
              />
            </a>
          </div>

          <button className="navbar__menu-btn" onClick={toggleMobileMenu}>
            <i className="fa fa-bars"></i>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="navbar-mobile">
          <a href="#">Link 1</a>
          <a href="#">Link 2</a>
          <a href="#">Link 3</a>
          <a href="#">My Profile</a>
        </div>
      )}
    </>
  );
};

export default Navbar;