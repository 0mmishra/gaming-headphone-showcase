import React, { useState } from 'react';
import toast from 'react-hot-toast';
import '../styles/Newsletter.css';

const Newsletter = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            toast.error('Please enter an email address.', {
                style: { background: '#353534', color: '#e5e2e1', border: '1px solid #ffb4ab' },
                iconTheme: { primary: '#ffb4ab', secondary: '#131313' }
            });
            return;
        }
        
        if (!emailRegex.test(email)) {
            toast.error('Please enter a valid email address.', {
                style: { background: '#353534', color: '#e5e2e1', border: '1px solid #ffb4ab' },
                iconTheme: { primary: '#ffb4ab', secondary: '#131313' }
            });
            return;
        }

        // Success
        toast.success('Subscribed successfully!', {
            style: { background: '#353534', color: '#efffe3', border: '1px solid #39ff14' },
            iconTheme: { primary: '#39ff14', secondary: '#131313' }
        });
        
        setEmail('');
    };

    return (
        <section className="newsletter-section">
            <div className="newsletter-header">
                <h2 className="newsletter-title">Join the Network</h2>
                <p className="newsletter-desc">Get early access to drops and exclusive technical briefings.</p>
            </div>
            
            <form className="newsletter-form" onSubmit={handleSubmit}>
                <input 
                    type="email" 
                    className="newsletter-input" 
                    placeholder="ENTER YOUR ACCESS CODE (EMAIL)" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="newsletter-btn">
                    Authorize
                </button>
            </form>
        </section>
    );
};

export default Newsletter;
