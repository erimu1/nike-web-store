import React from 'react';

const HomeGallery = () => {
  return (
    <section className="home-gallery">
      <h2 className="gallery-title">Featured Collections</h2>
      
      <div className="gallery-grid">
        <div className="gallery-item large">
          <div className="gallery-image">
            <img src="/images/shoes/shoe-1.jpg" alt="Air Jordan 1 Collection" />
            <div className="gallery-overlay">
              <h3>Air Jordan Collection</h3>
              <p>Iconic Basketball Style</p>
            </div>
          </div>
        </div>
        
        <div className="gallery-item medium">
          <div className="gallery-image">
            <img src="/images/shoes/shoe-5.jpg" alt="Basketball Collection" />
            <div className="gallery-overlay">
              <h3>Basketball</h3>
              <p>Performance Meets Style</p>
            </div>
          </div>
        </div>
        
        <div className="gallery-item small">
          <div className="gallery-image">
            <img src="/images/shoes/shoe-3.jpg" alt="Running Shoes" />
            <div className="gallery-overlay">
              <h3>Running</h3>
              <p>Go The Distance</p>
            </div>
          </div>
        </div>
        
        <div className="gallery-item small">
          <div className="gallery-image">
            <img src="/images/shoes/shoe-2.jpg" alt="Lifestyle Collection" />
            <div className="gallery-overlay">
              <h3>Lifestyle</h3>
              <p>Everyday Comfort</p>
            </div>
          </div>
        </div>
        
        <div className="gallery-item medium">
          <div className="gallery-image">
            <img src="/images/shoes/shoe-10.jpg" alt="New Arrivals" />
            <div className="gallery-overlay">
              <h3>New Arrivals</h3>
              <p>Latest Innovation</p>
            </div>
          </div>
        </div>
        
        <div className="gallery-item large">
          <div className="gallery-image">
            <img src="/images/shoes/shoe-8.jpg" alt="Limited Edition" />
            <div className="gallery-overlay">
              <h3>Limited Edition</h3>
              <p>Exclusive Releases</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeGallery;
