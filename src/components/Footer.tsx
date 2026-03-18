import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link to="/" className="navbar-logo">
                            <span className="logo-text">MAATRA <span style={{ fontWeight: 300 }}>RETAIL</span></span>
                        </Link>
                        <p className="footer-desc">
                            A premier culinary and lifestyle group orchestrating exceptional retail and dining experiences for the modern connoisseur.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="social-icon"><Facebook size={20} /></a>
                            <a href="#" className="social-icon"><Twitter size={20} /></a>
                            <a href="#" className="social-icon"><Linkedin size={20} /></a>
                            <a href="#" className="social-icon"><Instagram size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-title">Portfolio</h4>
                        <ul className="footer-list">
                            <li><Link to="/companies/uppercrust">UpperCrust Patisserie</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-title">Discover</h4>
                        <ul className="footer-list">
                            <li><Link to="/about">Our Vision</Link></li>
                            <li><Link to="/careers">Careers</Link></li>
                            <li><Link to="/press">Press & Media</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h4 className="footer-title">Newsletter</h4>
                        <p className="footer-desc">Curated updates on our latest culinary releases and expansions.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Your email address" required className="newsletter-input" />
                            <button type="submit" className="newsletter-btn"><ArrowRight size={20} /></button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Maatra Retail Ltd. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
