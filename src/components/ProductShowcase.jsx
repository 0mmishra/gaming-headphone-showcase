import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import '../styles/ProductShowcase.css';

const ProductShowcase = () => {
    const { addToCart } = useCart();
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [selectedProduct, setSelectedProduct] = useState(null);

    const categories = ['All', 'Wireless', 'Pro Audio', 'E-Sports', 'Ultra-Durability'];

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = filterCategory === 'All' || product.tag === filterCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, filterCategory]);

    return (
        <section id="shop" className="showcase">
            <div className="showcase-header container">
                <div>
                    <h2 className="showcase-title">The Edge Series</h2>
                    <div className="showcase-title-underline"></div>
                </div>
                
                <div className="showcase-filters">
                    <input 
                        type="text" 
                        placeholder="Search models..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                    <select 
                        value={filterCategory} 
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="category-select"
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>
            
            <div className="products-scroll">
                {filteredProducts.length === 0 ? (
                    <div className="no-results text-on-surface-variant">No products found matching your criteria.</div>
                ) : (
                    filteredProducts.map(product => (
                        <div key={product.id} className="product-card group">
                            <div className="product-img-wrap" onClick={() => setSelectedProduct(product)} style={{ cursor: 'pointer' }}>
                                <img src={product.image} alt={product.name} className="product-img" />
                            </div>
                            <div className="product-meta">
                                <span className={`product-tag tag-${product.tagColor}`}>{product.tag}</span>
                                <div className="product-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: i < product.rating ? "'FILL' 1" : "'FILL' 0" }}>star</span>
                                    ))}
                                </div>
                            </div>
                            <h3 className="product-name">{product.name}</h3>
                            <div className="product-footer">
                                <span className="product-price">${product.price.toFixed(2)}</span>
                                <button className="cart-add-btn" onClick={() => addToCart(product)}>
                                    <span className="material-symbols-outlined">add_shopping_cart</span>
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {selectedProduct && (
                <div className="cart-overlay" style={{ zIndex: 1000 }} onClick={() => setSelectedProduct(null)}>
                    <div className="glass-card" style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1001, padding: '2rem', maxWidth: '500px', width: '90%', borderRadius: '1rem' }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
                            <h3 className="showcase-title" style={{ fontSize: '1.5rem', margin: 0 }}>{selectedProduct.name}</h3>
                            <button onClick={() => setSelectedProduct(null)} style={{ color: 'var(--on-surface)' }}>
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <div style={{ backgroundColor: 'var(--surface-dim)', borderRadius: '0.5rem', overflow: 'hidden', marginBottom: '1.5rem' }}>
                            <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '100%', display: 'block' }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <span className={`product-tag tag-${selectedProduct.tagColor}`}>{selectedProduct.tag}</span>
                            <div className="product-rating" style={{ transform: 'scale(1)', transformOrigin: 'center' }}>
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: i < selectedProduct.rating ? "'FILL' 1" : "'FILL' 0" }}>star</span>
                                ))}
                            </div>
                        </div>
                        <p className="text-on-surface-variant" style={{ marginBottom: '2rem', lineHeight: 1.6 }}>Experience the pinnacle of audio engineering with the {selectedProduct.name}. Features {selectedProduct.tag.toLowerCase()} technology and premium drivers.</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="cart-add-btn" style={{ flexGrow: 1, padding: '1rem', borderRadius: '0.5rem', background: 'linear-gradient(to bottom right, var(--primary-fixed), var(--primary-container))', color: 'var(--on-primary)', fontFamily: 'var(--font-headline)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' }} onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>
                                Add • ${selectedProduct.price.toFixed(2)}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default ProductShowcase;
