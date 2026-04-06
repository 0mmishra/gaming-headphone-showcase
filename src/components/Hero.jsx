import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="hero">
            <div className="hero-bg-elements">
                <div className="hero-bg-glow secondary-glow"></div>
                <div className="hero-bg-glow primary-glow"></div>
            </div>
            
            <div className="container hero-container">
                <div className="hero-content">
                    <span className="hero-subtitle">Engineered for Victory</span>
                    <h1 className="hero-title">
                        IMMERSIVE SOUND.<br/>
                        <span className="gradient-text">ULTIMATE POWER.</span>
                    </h1>
                    <p className="hero-description">
                        Experience the next evolution in acoustic engineering. The SYNTH-EDGE series combines zero-latency wireless tech with custom 50mm beryllium drivers.
                    </p>
                    <div className="hero-actions">
                        <button className="primary-btn glow-hover" onClick={() => scrollToSection('pricing')}>Buy Now</button>
                        <button className="secondary-btn" onClick={() => scrollToSection('features')}>Explore Features</button>
                    </div>
                </div>
                
                <div className="hero-image-container">
                    <div className="hero-image-glow"></div>
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6Za4bdY8iOxXZtsijNopphbtTMAOdHzBcTXBDfX1MhiBROKD84eLNHUjw4TuP316YdtinVOqs_tjtwx7qrnhyB15Fpvczh0VheXKEOqSrltMc48gHaD16e_K-LlZ3M6_9JeMbULzROYzFmBeY87WdB1vZTVPKV-27tYVuBInhu7sFAsINckfcJ5H_Ctm_1vPjluxtIbuLht_7ZMAze7DYbbFWjP66n79pBRV411FC8O0-Ffxxzqi2hwov0mfgegplvzZY-AMdS-nO" 
                        alt="SYNTH-EDGE Pro Gaming Headset" 
                        className="hero-img"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
