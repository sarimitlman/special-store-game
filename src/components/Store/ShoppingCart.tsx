import React from 'react';
import './ShoppingCart.css';
import { formatPrice, calculateTotal } from '../../utils/calculations';
import type { ShoppingCartProps } from '../../types';

const ShoppingCart: React.FC<ShoppingCartProps> = ({ items, onRemoveItem, onUpdateQuantity }) => {
  const total = calculateTotal(items);

  if (items.length === 0) {
    return (
      <div className="shopping-cart shopping-cart-empty">
        <h3 className="cart-title">🛒 העגלה שלי</h3>
        <div className="empty-cart-message">
          <p className="empty-cart-icon">🛒</p>
          <p className="empty-cart-text">העגלה ריקה</p>
          <p className="empty-cart-hint">הוסף מוצרים מהרשימה!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <h3 className="cart-title">🛒 העגלה שלי ({items.length})</h3>
      
      <div className="cart-items">
        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <h4 className="cart-item-name">{item.name}</h4>
              <p className="cart-item-price">{formatPrice(item.price)}</p>
            </div>
            
            {/* בקרות כמות */}
            <div className="quantity-controls">
              <button
                className="quantity-button"
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
                aria-label="הפחת כמות"
              >
                ➖
              </button>
              <span className="quantity-display">{item.quantity}</span>
              <button
                className="quantity-button"
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                aria-label="הוסף כמות"
              >
                ➕
              </button>
            </div>
            
            {/* מחיר כולל */}
            <div className="item-total">
              <span className="item-total-label">סה"כ:</span>
              <span className="item-total-price">{formatPrice(item.price * item.quantity)}</span>
            </div>
            
            {/* כפתור הסרה */}
            <button
              className="remove-button"
              onClick={() => onRemoveItem(item.id)}
              aria-label={`הסר ${item.name} מהעגלה`}
            >
              🗑️ הסר
            </button>
          </div>
        ))}
      </div>
      
      {/* סיכום */}
      <div className="cart-summary">
        <div className="cart-total">
          <span className="total-label">סה"כ לתשלום:</span>
          <span className="total-amount">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
