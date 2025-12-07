import React from 'react';
import './ProductList.css';
import { formatPrice, canAffordProduct } from '../../utils/calculations';
import type { ProductListProps } from '../../types';
import { FaShoppingCart, FaBan } from 'react-icons/fa';

const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart, walletAmount }) => {
  return (
    <div className="product-list">
      <h3 className="product-list-title">🛍️ מוּצָרִים זְמִינִים</h3>
      <div className="products-grid">
        {products.map((product) => {
          const affordable = canAffordProduct(product.price, walletAmount);
          
          return (
            <div 
              key={product.id} 
              className={`product-card ${!affordable ? 'product-disabled' : ''}`}
            >
              {/* אייקון המוצר */}
              <div className="product-image-container">
                <div className="product-icon">{product.icon}</div>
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
                {affordable ? (
                  <>
                    <FaShoppingCart className="button-icon" />
                    <span>הוֹסֵף לָעֲגָלָה</span>
                  </>
                ) : (
                  <>
                    <FaBan className="button-icon" />
                    <span>לֹא מַסְפִּיק כֶּסֶף</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;
