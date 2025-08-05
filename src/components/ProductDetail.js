import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';

const ProductDetail = ({ products, addToCart }) => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('42');
  
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) {
    return <Navigate to="/" replace />;
  }

  const sizes = ['38', '39', '40', '41', '42', '43', '44', '45', '46', '47'];

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    alert(`${product.name} (Size: ${selectedSize}) added to cart!`);
  };

  return (
    <div className="product-detail">
      <div className="product-detail-image">
        <img src={product.image} alt={product.name} className="product-detail-img" />
      </div>
      
      <div className="product-detail-info">
        <h1>{product.name}</h1>
        <p className="product-detail-category">{product.category}</p>
        <p className="product-detail-price">${product.price}</p>
        
        <div className="product-description">
          <p>{product.description}</p>
        </div>
        
        <div className="size-selector">
          <h3>Select Size (EU)</h3>
          <div className="size-options">
            {sizes.map(size => (
              <button
                key={size}
                className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        
        <button className="add-to-cart-detail" onClick={handleAddToCart}>
          Add to Cart - ${product.price}
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
