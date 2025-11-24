import React from 'react';
import './ProductList.css';
import { formatPrice, canAffordProduct } from '../../utils/calculations';
import type { ProductListProps } from '../../types';

const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart, walletAmount }) => {
  return (
    <div className="product-list">
      <h3 className="product-list-title">🛍️ מוצרים זמינים</h3>
      <div className="products-grid">
        {products.map((product) => {
          const affordable = canAffordProduct(product.price, walletAmount);
          
          return (
            <div 
              key={product.id} 
              className={`product-card ${!affordable ? 'product-disabled' : ''}`}
            >
              {/* תמונת המוצר */}
              <div className="product-image-container">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-image"
                  onError={(e) => {
                    // אם התמונה לא נטענה, להציג אמוג'י במקום
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<div class="product-emoji">📦</div>';
                  }}
                />
              </div>
              
              {/* פרטי המוצר */}
              <div className="product-info">
                <h4 className="product-name">{product.name}</h4>
                <p className="product-category">{product.category}</p>
                <p className="product-price">{formatPrice(product.price)}</p>
              </div>
              
              {/* כפתור הוספה לעגלה */}
              <button
                className="add-to-cart-button"
                onClick={() => onAddToCart(product)}
                disabled={!affordable}
                aria-label={`הוסף ${product.name} לעגלה`}
              >
                {affordable ? '➕ הוסף לעגלה' : '❌ לא מספיק כסף'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;
