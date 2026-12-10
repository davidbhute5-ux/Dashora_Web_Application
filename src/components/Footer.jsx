import { Instagram, Linkedin, MapPin, MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandMark } from './Header.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Footer() {
  const { user } = useAuth();

  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-brand-column"><BrandMark /><p>Freshness meets speed.<br />Your neighbourhood, delivered with love.</p><span className="footer-location"><MapPin size={14} /> Made for Bengaluru, India</span></div>
        <div className="footer-column"><strong>Explore</strong><a href="/#categories">Shop by category</a><a href="/#shop">Popular near you</a><Link to="/checkout">Checkout demo</Link><Link to={user ? '/profile' : '/signin'}>{user ? 'Your profile' : 'Sign in / Register'}</Link><Link to="/admin">Admin dashboard</Link></div>
        <div className="footer-column"><strong>Say hello</strong><a href="mailto:hello@dashora.demo">hello@dashora.demo</a><span>+91 80 5555 0101</span><span>Mon–Sun · 7am–11pm</span></div>
        <div className="footer-social"><span>GOOD THINGS, GOOD PEOPLE.</span><div><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="mailto:hello@dashora.demo" aria-label="Email us"><MoveUpRight size={18} /></a></div></div>
      </div>
      <div className="footer-bottom page-width"><span>© 2026 Dashora. Made with a little extra care.</span><span>Demo experience · No real orders or payments</span></div>
    </footer>
  );
}
