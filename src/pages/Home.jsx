import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductShowcase from '../components/ProductShowcase';
import Features from '../components/Features';
import InteractiveDisplay from '../components/InteractiveDisplay';
import TechnicalSpecs from '../components/TechnicalSpecs';
import Reviews from '../components/Reviews';
import Pricing from '../components/Pricing';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <main>
            <Navbar />
            <Hero />
            <ProductShowcase />
            <Features />
            <InteractiveDisplay />
            <TechnicalSpecs />
            <Reviews />
            <Pricing />
            <Newsletter />
            <Footer />
        </main>
    );
};

export default Home;
