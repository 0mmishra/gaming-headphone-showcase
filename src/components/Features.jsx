import React from 'react';
import '../styles/Features.css';

const Features = () => {
    return (
        <section id="features" className="features-section container">
            <div className="features-grid">
                <div className="glass-card feature-hero group">
                    <div className="feature-glow group-hover-glow"></div>
                    <span className="material-symbols-outlined feature-icon large-icon primary-color">surround_sound</span>
                    <h3 className="feature-title large-title">7.1 DIGITAL SURROUND</h3>
                    <p className="feature-desc">Pinpoint every footstep, reload, and sound cue with frightening accuracy using our proprietary HRTF spatial audio algorithms.</p>
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCvYt9vHe_WowJAuhF1EmejSaNfl-WmVvwsFvlAb8rOYKSl3IldZoqDwvq_qkp6n_cTvUI_4fQng3C9TKECSNv4p36B_3f9RjCf4aLBTp7VFq-YEHk_rIQ_7jiSQ6UEYq7d9Yq9A0eQ2zY18xeOHkN6-3RIDu4LYo3rIWqWajQg74uQAqChL9K9yD0HspSFzspIhq09Qiie4Qlkl7R2OT9LYqMEpqE53a7mhI2LhJlgMa2-Q4RXfJ-dnXmjAe0Z6tbub2HWpJZOz63" 
                        alt="Abstract visualization of sound waves" 
                        className="feature-bg-img"
                    />
                </div>
                
                <div className="glass-card feature-card">
                    <div>
                        <span className="material-symbols-outlined feature-icon secondary-color">hearing</span>
                        <h3 className="feature-title">HYBRID ANC</h3>
                        <p className="feature-desc small-desc">Block out the world with 45dB of active noise cancellation.</p>
                    </div>
                </div>
                
                <div className="glass-card feature-card border-bottom-primary">
                    <div>
                        <span className="material-symbols-outlined feature-icon primary-color">palette</span>
                        <h3 className="feature-title">RGB PULSE</h3>
                        <p className="feature-desc small-desc">Sync with 16.8M colors across your entire gaming ecosystem.</p>
                    </div>
                </div>
                
                <div className="glass-card feature-card">
                    <div>
                        <span className="material-symbols-outlined feature-icon tertiary-color">battery_charging_full</span>
                        <h3 className="feature-title">100HR POWER</h3>
                        <p className="feature-desc small-desc">Week-long sessions on a single charge. 15min charge = 10hrs.</p>
                    </div>
                </div>
                
                <div className="glass-card feature-card">
                    <div>
                        <span className="material-symbols-outlined feature-icon on-surface-color">bolt</span>
                        <h3 className="feature-title">0ms LATENCY</h3>
                        <p className="feature-desc small-desc">Wireless audio that moves as fast as your reflexes.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
