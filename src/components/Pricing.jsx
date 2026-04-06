import React from 'react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import '../styles/Pricing.css';

const Pricing = () => {
    const { addToCart } = useCart();
    
    const handlePreOrder = () => {
        // The EDGE MASTER is id: 2 in products.js
        const edgeMasterProduct = products.find(p => p.id === 2);
        if (edgeMasterProduct) {
            addToCart(edgeMasterProduct);
        }
    };

    return (
        <section id="pricing" className="pricing-section">
            <div className="pricing-bg-overlay"></div>
            <div className="pricing-container glass-card">
                <div className="pricing-badge-wrapper">
                    <span className="pricing-badge">Limited Edition</span>
                </div>
                <h2 className="pricing-title">Own the Void</h2>
                <p className="pricing-desc">The EDGE MASTER Pro Edition is now available for early adopters.</p>
                
                <div className="pricing-amount">
                    <span className="pricing-old">$349.00</span>
                    <span className="pricing-current">$299.00</span>
                </div>
                
                <button className="pricing-preorder-btn" onClick={handlePreOrder}>
                    Pre-Order Now
                </button>
                
                <p className="pricing-disclaimer">Ships global Dec 2024 • 2-Year Warranty Included</p>
            </div>
        </section>
    );
};

export default Pricing;
