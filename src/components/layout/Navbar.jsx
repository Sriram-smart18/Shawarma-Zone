import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, Phone, Sun, Moon } from 'lucide-react';
import InstagramIcon from '../ui/InstagramIcon';
import { useAppContext } from '../../context/AppContext';
import './Navbar.css';

const Navbar = ({ toggleCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart, settings, theme, toggleTheme } = useAppContext();
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          Shawarma<span>Zone</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-links hidden md-flex">
          <a href="#menu" className="nav-link">Menu</a>
          <a href="#reviews" className="nav-link">Reviews</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        <div className="navbar-actions">
          <button className="btn-icon theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="btn-icon hidden md-flex" aria-label="Instagram">
            <InstagramIcon size={20} />
          </a>
          
          <button className="cart-btn" onClick={toggleCart}>
            <ShoppingBag size={20} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
          
          <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" rel="noreferrer" className="btn btn-primary hidden md-flex">
            <Phone size={18} />
            Order Now
          </a>

          <button className="mobile-toggle md-hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu md-hidden">
          <a href="#menu" className="mobile-link" onClick={() => setIsOpen(false)}>Menu</a>
          <a href="#reviews" className="mobile-link" onClick={() => setIsOpen(false)}>Reviews</a>
          <a href="#contact" className="mobile-link" onClick={() => setIsOpen(false)}>Contact</a>
          <div className="mobile-socials">
            <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="btn-secondary flex items-center justify-center gap-sm">
              <InstagramIcon size={20} /> Follow Us
            </a>
            <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" rel="noreferrer" className="btn btn-primary">
              <Phone size={18} /> Order Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
