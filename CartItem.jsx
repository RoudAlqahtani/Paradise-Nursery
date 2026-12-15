import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

const parseCostToNumber = (costStr) => {
  const numeric = parseFloat(String(costStr).replace(/[^0-9.]/g, ''));
  return Number.isNaN(numeric) ? 0 : numeric;
};

function CartItem({ onContinueShopping }) {
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const calculateTotalAmount = () => {
    return cartItems
      .reduce(
        (total, item) => total + parseCostToNumber(item.cost) * item.quantity,
        0
      )
      .toFixed(2);
  };

  const calculateItemTotal = (item) => {
    return (parseCostToNumber(item.cost) * item.quantity).toFixed(2);
  };

  const handleIncrement = (item) => {
    setCheckoutMessage('');
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    setCheckoutMessage('');
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (itemName) => {
    setCheckoutMessage('');
    dispatch(removeItem(itemName));
  };

  const handleCheckout = () => {
    setCheckoutMessage('Coming Soon: Checkout functionality will be available shortly!');
  };

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      <p className="cart-total-banner">
        Total Cart Amount: ${calculateTotalAmount()}
      </p>

      {cartItems.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.name} className="cart-item-card">
            <img
              src={item.image}
              alt={item.name}
              className="cart-item-thumb"
            />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>Unit Price: {item.cost}</p>
              <p>
                <strong>Total: ${calculateItemTotal(item)}</strong>
              </p>
            </div>
            <div className="quantity-controls">
              <button
                type="button"
                className="qty-btn"
                onClick={() => handleDecrement(item)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => handleIncrement(item)}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="delete-btn"
              onClick={() => handleRemove(item.name)}
            >
              Delete
            </button>
          </div>
        ))
      )}

      <div className="cart-actions">
        <button
          type="button"
          className="continue-btn"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
        <button
          type="button"
          className="checkout-btn"
          onClick={handleCheckout}
        >
          Checkout
        </button>
      </div>

      {checkoutMessage && (
        <div className="checkout-message">{checkoutMessage}</div>
      )}
    </div>
  );
}

export default CartItem;