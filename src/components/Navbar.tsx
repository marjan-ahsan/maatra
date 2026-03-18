import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.png';
import './Navbar.css';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container container">
                <Link to="/" className="navbar-logo">
                    <img src={logoImg} alt="Maatra Retail Logo" className="logo-img" />
                    <span className="logo-text">MAATRA <span style={{ fontWeight: 300 }}>RETAIL</span></span>
                </Link>

                <div className={`navbar-links desktop-only`}>
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Group</Link>
                    <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>Vision</Link>
                    <Link to="/companies" className={`nav-link ${location.pathname.includes('/companies') ? 'active' : ''}`}>Subsidiaries</Link>
                    <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Reach Us</Link>
                </div>

                <div className="navbar-actions desktop-only">
                    <Link to="/contact" className="btn btn-primary btn-sm">Corporate Relations</Link>
                </div>

                <button
                    className="mobile-menu-toggle mobile-only"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {isMobileMenuOpen && (
                <div className="mobile-menu">
                    <Link to="/" className={`mobile-link ${location.pathname === '/' ? 'active' : ''}`}>Group</Link>
                    <Link to="/about" className={`mobile-link ${location.pathname === '/about' ? 'active' : ''}`}>Vision</Link>
                    <Link to="/companies" className={`mobile-link ${location.pathname.includes('/companies') ? 'active' : ''}`}>Subsidiaries</Link>
                    <Link to="/contact" className={`mobile-link ${location.pathname === '/contact' ? 'active' : ''}`}>Reach Us</Link>
                    <Link to="/contact" className="btn btn-primary mt-4 w-full">Corporate Relations</Link>
                </div>
            )}
        </nav>
    );
}
