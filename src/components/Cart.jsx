import React from 'react';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

const Cart = () => {
    const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
            <div className={`cart-sidebar ${isCartOpen ? 'open' : ''} glass-card`}>
                <div className="cart-header">
                    <h2 className="cart-title">Your Cart</h2>
                    <button className="cart-close" onClick={() => setIsCartOpen(false)}>
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
                
                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <p className="cart-empty text-on-surface-variant">Your cart is empty.</p>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-img" />
                                <div className="cart-item-details">
                                    <h4 className="cart-item-name">{item.name}</h4>
                                    <span className="cart-item-price">${item.price.toFixed(2)}</span>
                                    <div className="cart-item-actions">
                                        <div className="quantity-controls">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                        </div>
                                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
                
                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>TOTAL</span>
                            <span className="cart-total-amount">${cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="cart-checkout-btn">Checkout</button>
                    </div>
                )}
            </div>
        </>
    );
};

export default Cart;
