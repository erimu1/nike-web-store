import React from 'react';
import { Link } from 'react-router-dom';

const Products = ({ products, selectedCategory, setSelectedCategory }) => {
  const categories = ['All', ...new Set(products.map(product => product.category))];
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <section id="products" className="products-section">
      <h2 className="section-title">Our Products</h2>
      
      <div className="filter-bar">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-button ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <Link to={`/product/${product.id}`}>
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="product-img"
                  onError={(e) => {
                    e.target.src = '/images/shoes/shoe-1.jpg'; // fallback image
                  }}
                />
              </div>
            </Link>
            
            <div className="product-info">
              <Link to={`/product/${product.id}`}>
                <h3 className="product-name">{product.name}</h3>
              </Link>
              <p className="product-category">{product.category}</p>
              <p className="product-price">${product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
