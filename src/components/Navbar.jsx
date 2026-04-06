import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('tech-specs');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { setIsCartOpen, cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['hero', 'shop', 'tech-specs', 'features', 'pricing'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
                    setActiveSection(section);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        setIsMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(id);
        }
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo" onClick={() => scrollToSection('hero')} style={{ cursor: 'pointer' }}>
                    SYNTH-EDGE
                </div>
                <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                    <button className={`nav-link ${activeSection === 'tech-specs' ? 'active' : ''}`} onClick={() => scrollToSection('tech-specs')}>Tech Specs</button>
                    <button className={`nav-link ${activeSection === 'features' ? 'active' : ''}`} onClick={() => scrollToSection('features')}>Audio Engine</button>
                    <button className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`} onClick={() => scrollToSection('hero')}>The Lab</button>
                    <button className={`nav-link ${activeSection === 'shop' || activeSection === 'pricing' ? 'active' : ''}`} onClick={() => scrollToSection('shop')}>Shop</button>
                </div>
                <div className="nav-actions">
                    <button className="mobile-menu-btn md-hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
                    </button>
                    <button className="cart-btn" onClick={() => setIsCartOpen(true)} style={{ position: 'relative' }}>
                        <span className="material-symbols-outlined">shopping_cart</span>
                        {cartCount > 0 && (
                            <span className="cart-badge">{cartCount}</span>
                        )}
                    </button>
                    <button className="preorder-btn glow-hover" onClick={() => scrollToSection('pricing')}>
                        Pre-Order
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
