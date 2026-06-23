import { Phone, MapPin, Clock } from 'lucide-react';
import InstagramIcon from '../ui/InstagramIcon';
import { useAppContext } from '../../context/AppContext';
import './Footer.css';

const Footer = () => {
  const { settings } = useAppContext();

  return (
    <footer className="footer" id="contact">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo">Shawarma<span>Zone</span></h2>
          <p className="footer-desc">
            Premium cloud kitchen delivering fresh shawarmas and thick shakes right to your door.
          </p>
          <div className="footer-socials">
            <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="btn-icon">
              <InstagramIcon size={20} />
            </a>
            <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" rel="noreferrer" className="btn-icon">
              <Phone size={20} />
            </a>
          </div>
        </div>

        <div className="footer-contact">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="contact-list">
            <li>
              <Phone size={16} className="contact-icon" />
              <span>{settings.phone}</span>
            </li>
            <li>
              <MapPin size={16} className="contact-icon" />
              <span>{settings.address}</span>
            </li>
            <li>
              <Clock size={16} className="contact-icon" />
              <span>{settings.workingHours}</span>
            </li>
          </ul>
        </div>

        <div className="footer-links">
          <h3 className="footer-heading">Quick Links</h3>
          <ul>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="/admin">Admin Dashboard</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Shawarma Zone. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
