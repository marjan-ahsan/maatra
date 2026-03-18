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
                            <span className="logo-text">BizFusion</span>
                            <span className="logo-accent">X.</span>
                        </Link>
                        <p className="footer-desc">
                            A premium global conglomerate driving sustainable growth and engineering the future of diverse industries.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="social-icon"><Facebook size={20} /></a>
                            <a href="#" className="social-icon"><Twitter size={20} /></a>
                            <a href="#" className="social-icon"><Linkedin size={20} /></a>
                            <a href="#" className="social-icon"><Instagram size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-title">Companies</h4>
                        <ul className="footer-list">
                            <li><Link to="/companies/tech">Tech Innovations</Link></li>
                            <li><Link to="/companies/energy">Renewable Energy</Link></li>
                            <li><Link to="/companies/real-estate">Real Estate</Link></li>
                            <li><Link to="/companies/health">Health & Bio</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-title">Resources</h4>
                        <ul className="footer-list">
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/sustainability">Sustainability</Link></li>
                            <li><Link to="/careers">Careers</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h4 className="footer-title">Stay Updated</h4>
                        <p className="footer-desc">Subscribe to our newsletter for insights and group news.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email" required className="newsletter-input" />
                            <button type="submit" className="newsletter-btn"><ArrowRight size={20} /></button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} BizFusionX Group. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
