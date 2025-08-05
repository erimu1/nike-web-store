import React from 'react';

const Hero = () => {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>JUST DO IT</h1>
        <p className="hero-tagline">
          Discover the latest Nike shoes and gear. From running to basketball, 
          lifestyle to skateboarding - find your perfect fit and unleash your potential.
        </p>
        <button className="cta-button" onClick={scrollToProducts}>
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
