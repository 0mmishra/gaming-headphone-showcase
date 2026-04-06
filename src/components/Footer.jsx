import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-logo">
                    SYNTH-EDGE
                </div>
                
                <div className="footer-links">
                    <a href="#" className="footer-link">Support</a>
                    <a href="#" className="footer-link">Privacy</a>
                    <a href="#" className="footer-link">Terms</a>
                    <a href="#" className="footer-link">API</a>
                </div>
                
                <div className="footer-copyright">
                    © 2024 SYNTH-EDGE INDUSTRIES. ALL RIGHTS RESERVED.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
