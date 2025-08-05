import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartItemCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="header">
        <nav className="nav-container">
          <Link to="/" className="logo">
            <img 
              src="/images/nike-logo.png" 
              alt="Nike Logo" 
              className="logo-image"
            />
          </Link>
          
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><a href="#products">Products</a></li>
          </ul>
          
          <div className="nav-icons">
            <Link to="/cart" className="cart-icon" aria-label="Shopping Cart">
              🛒
              {cartItemCount > 0 && (
                <span className="cart-count">{cartItemCount}</span>
              )}
            </Link>
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Mobile Menu"
            >
              ☰
            </button>
          </div>
        </nav>
      </header>
      
      <div className={`mobile-nav-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={closeMobileMenu}></div>
      
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul>
          <li><Link to="/" onClick={closeMobileMenu}>Home</Link></li>
          <li><a href="#products" onClick={closeMobileMenu}>Products</a></li>
        </ul>
      </div>
    </>
  );
};

export default Header;
