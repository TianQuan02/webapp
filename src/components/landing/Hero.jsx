import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <div className="hero-container">
            <div className="hero-content">
                <h1>Welcome to Our Platform</h1>
                <p>Discover amazing features that will transform your experience</p>
                <button className="hero-button">Get Started</button>
            </div>
        </div>
    );
};

export default Hero;
