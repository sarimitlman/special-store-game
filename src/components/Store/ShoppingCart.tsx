import React, { useState, useEffect } from 'react';
import './ShoppingCart.css';
import { formatPrice, calculateTotal } from '../../utils/calculations';
import type { ShoppingCartProps } from '../../types';

const ShoppingCart: React.FC<ShoppingCartProps> = ({ items, onRemoveItem, onUpdateQuantity }) => {
  const total = calculateTotal(items);
  const [fallingItems, setFallingItems] = useState<number[]>([]);

  // זיהוי מוצרים חדשים שנוספו
  useEffect(() => {
    if (items.length > 0) {
      const latestItemId = items[items.length - 1].id;
      setFallingItems(prev => [...prev, latestItemId]);
      
      // הסרת האנימציה אחרי שהיא הסתיימה
      setTimeout(() => {
        setFallingItems(prev => prev.filter(id => id !== latestItemId));
      }, 1000);
    }
  }, [items.length]);

  if (items.length === 0) {
    return (
      <div className="shopping-cart shopping-cart-empty">
        <h3 className="cart-title">🛒 הָעֲגָלָה שֶׁלִּי</h3>
        <div className="empty-cart-message">
          <div className="empty-cart-animation">
            <p className="empty-cart-icon">🛒</p>
            <div className="empty-cart-sparkles">✨</div>
          </div>
          <p className="empty-cart-text">הָעֲגָלָה רֵיקָה</p>
          <p className="empty-cart-hint">הוֹסֵף מוּצָרִים מֵהָרְשִׁימָה! 👆</p>
        </div>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      {/* עגלה ויזואלית - עגלת קניות אמיתית */}
      <div className="cart-visual">
        <div className="cart-icon-large">
          {/* המוצרים בתוך העגלה - בבלגן */}
          <div className="products-in-cart">
            {items.slice(0, 12).map((item, index) => {
              // סיבוב אקראי לכל מוצר
              const randomRotations = [-18, -12, -8, -5, 5, 8, 10, 12, 15, 18, -15, 6];
              const randomTranslateY = [5, -3, 8, -5, 3, 6, -4, 7, -2, 4, 9, -6];
              const rotation = randomRotations[index % randomRotations.length];
              const translateY = randomTranslateY[index % randomTranslateY.length];
              
              return (
                <div 
                  key={`${item.id}-${index}`} 
                  className="mini-product"
                  style={{
                    animationDelay: `${index * 0.12}s`,
                    transform: `rotate(${rotation}deg) translateY(${translateY}px)`,
                    gridColumn: index % 3 === 1 ? 'span 1' : 'auto',
                  }}
                >
                  {item.icon}
                </div>
              );
            })}
          </div>
        </div>
        <div className="cart-badge">{items.length}</div>
      </div>

      <h3 className="cart-title">🛒 הָעֲגָלָה שֶׁלִּי ({items.length}) 🛒</h3>
      
      <div className="cart-items">
        {items.map((item) => {
          const isFalling = fallingItems.includes(item.id);
          
          return (
            <div 
              key={item.id} 
              className={`cart-item ${isFalling ? 'cart-item-falling' : ''}`}
            >
              {/* אפקט כוכבים כשמוצר נופל */}
              {isFalling && (
                <div className="falling-stars">
                  <span className="star-particle">⭐</span>
                  <span className="star-particle">✨</span>
                  <span className="star-particle">🌟</span>
                </div>
              )}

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
              <span className="item-total-label">סְכוּם:</span>
              <span className="item-total-price">{formatPrice(item.price * item.quantity)}</span>
            </div>
            
            {/* כפתור הסרה */}
            <button
              className="remove-button"
              onClick={() => onRemoveItem(item.id)}
              aria-label={`הסר ${item.name} מהעגלה`}
            >
              🗑️ הָסֵר
            </button>
            </div>
          );
        })}
      </div>
      
      {/* סיכום */}
      <div className="cart-summary">
        <div className="cart-total">
          <span className="total-label">סְכוּם כּוֹלֵל לְתַשְׁלוּם:</span>
          <span className="total-amount">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
