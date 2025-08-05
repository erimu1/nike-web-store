import React from 'react';

const Cart = ({ cart, removeFromCart, updateQuantity, clearCart }) => {
  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  if (cart.length === 0) {
    return (
      <div className="cart">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some Nike products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})</h2>
        {cart.length > 0 && (
          <button 
            className="clear-cart-btn"
            onClick={() => {
              if (window.confirm('Are you sure you want to clear your cart?')) {
                clearCart();
              }
            }}
          >
            Clear Cart
          </button>
        )}
      </div>
      
      {cart.map((item, index) => (
        <div key={`${item.id}-${item.size}-${index}`} className="cart-item">
          <div className="cart-item-image">
            <img src={item.image} alt={item.name} />
          </div>
          
          <div className="cart-item-info">
            <h3 className="cart-item-name">{item.name}</h3>
            <p className="cart-item-details">
              {item.category} • Size: {item.size}
            </p>
            
            <div className="quantity-controls">
              <button 
                className="quantity-btn"
                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
              >
                -
              </button>
              <span className="quantity-display">{item.quantity}</span>
              <button 
                className="quantity-btn"
                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
              >
                +
              </button>
            </div>
          </div>
          
          <div className="cart-item-right">
            <div className="cart-item-price">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            <button 
              className="quantity-btn remove-btn"
              onClick={() => removeFromCart(item.id, item.size)}
              title="Remove item"
            >
              ×
            </button>
          </div>
        </div>
      ))}
      
      <div className="cart-summary">
        <div className="summary-content">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row total-row">
            <span>Total:</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>
        </div>
        <button className="checkout-btn">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
