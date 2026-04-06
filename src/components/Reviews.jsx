import React, { useRef, useEffect } from 'react';
import '../styles/Reviews.css';

const reviewsData = [
    {
        id: 1,
        quote: `"The positional audio in these is cheating. I can hear people approaching before they even appear on my radar. Absolute game changer."`,
        author: '@Vortex_Striker',
        role: 'Elite Tier Player',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPmzRY8icld-59O6xkQ6IywkAL68NzSOGbJRlU9azM1rvoB83rfPp_R8KgUGrPPj6eb7uJjini1W_Bl8wCxakGxjkX3RcfoNGlJr5a14WT6tUQoQTt_El1nNLBXcodUnz6kqnAeM5E6MJDhcyL8rXeAXDyLpWqU9inOkTyLuEuP9TjRV3jWbKX6AzXwz1719Cv1CLwteM8h4N0g2_7Ev5qYdlekSqR6YjUGpX7Enc8-6qrGyGOHMG2nNLGmi7Ia6B0KlmoOGBiitnF',
        borderClass: 'border-primary'
    },
    {
        id: 2,
        quote: `"Battery life is insane. I forgot where my charging cable even is. Plus the ANC actually blocks out my noisy roommates."`,
        author: 'Lara Croft VR',
        role: 'Pro Streamer',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQse05-Y1BuaQsUIL81SNboRpIwNnDDHid1nemmJ4VP5vAfKz-vylxZ3QCq5qy93OotQx2sbZkEOHgve9PhYhvo8uWoVNh7lwdWnWHKqm6K-i7we6Mm0FTfh8fpcottx9Xa9cvTFGagoTxi3YsatB77df8Z66o0nZy4PHGMVcd6fbsG3Qn9jlZ05DZMTocFNiGrPiIRUl8IeTbZDbFLNIE03QexwbSfv6t6WD2lNfIxL5QAixd9q86JfXbMPN_CjJtOmuzKJNKE7H5',
        borderClass: 'border-secondary'
    },
    {
        id: 3,
        quote: `"Best looking headset on the market. The RGB sync with my setup perfectly. It feels like wearing a piece of the future."`,
        author: 'TechGuruX',
        role: 'Hardware Reviewer',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHQZYeKlQrWdUrUFT8_rm4vayFahcMkLgp0-92mEFC0Y4QCHAQbAGAnyKHoEQf7mJz9UV5vojXqskoGGb9rDd4ocTpu1f9-GLnPwigKTBb3zGQjPkC3m_FBlF4bCVo3l5Ry0x-AG1gH-UiHJaCDEqjzr6IxcWZ0I1ImAn4wDNI_ONI_LYvYULiowX61gkqOpRrG2fxiEPIzyn8vujz_CXHfRpeSuhzVGvaeazNtyhi4XyOnxlNirWroT9fRYpcduC21_XZ-Dv6Gsk0',
        borderClass: 'border-tertiary'
    }
];

const Reviews = () => {
    const scrollRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            if (scrollRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                if (scrollLeft + clientWidth >= scrollWidth - 10) {
                    scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scrollRef.current.scrollBy({ left: clientWidth / 2, behavior: 'smooth' });
                }
            }
        }, 5000); // auto slide every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { clientWidth } = scrollRef.current;
            const scrollAmount = direction === 'left' ? -clientWidth / 2 : clientWidth / 2;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section className="reviews-section">
            <div className="reviews-header container">
                <h2 className="reviews-title">Field Reports</h2>
                <div className="showcase-nav">
                    <button className="nav-btn" onClick={() => scroll('left')} aria-label="Previous review">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button className="nav-btn" onClick={() => scroll('right')} aria-label="Next review">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </div>
            </div>
            
            <div className="reviews-carousel container" ref={scrollRef}>
                {reviewsData.map(review => (
                    <div key={review.id} className="glass-card review-card">
                        <div className="review-stars">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            ))}
                        </div>
                        <p className="review-quote">{review.quote}</p>
                        <div className="review-author">
                            <div className={`review-avatar-container ${review.borderClass}`}>
                                <img src={review.avatar} alt={review.author} className="review-avatar" />
                            </div>
                            <div>
                                <p className="author-name">{review.author}</p>
                                <p className="author-role">{review.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Reviews;
