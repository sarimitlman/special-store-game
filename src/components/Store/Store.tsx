import React, { useState } from 'react';
import './Store.css';
import Wallet from './Wallet';
import ProductList from './ProductList';
import ShoppingCart from './ShoppingCart';
import { products, INITIAL_WALLET_AMOUNT } from '../../data/products';
import { calculateTotal } from '../../utils/calculations';
import type { CartItem, Product } from '../../types';

interface StoreProps {
  username: string;
  onCheckout: () => void;
}

const Store: React.FC<StoreProps> = ({ username, onCheckout }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [walletAmount, setWalletAmount] = useState<number>(INITIAL_WALLET_AMOUNT);

  // הוספת מוצר לעגלה
  const handleAddToCart = (product: Product): void => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      // אם המוצר כבר בעגלה, להגדיל את הכמות
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // אם זה מוצר חדש, להוסיף אותו
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // הסרת מוצר מהעגלה
  const handleRemoveItem = (productId: number): void => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // עדכון כמות מוצר
  const handleUpdateQuantity = (productId: number, newQuantity: number): void => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }

    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  // מעבר לתשלום
  const handleProceedToCheckout = (): void => {
    const total = calculateTotal(cart);
    
    if (total > walletAmount) {
      alert('❌ אין לך מספיק כסף! הסר מוצרים מהעגלה.');
      return;
    }

    if (cart.length === 0) {
      alert('⚠️ העגלה ריקה! הוסף מוצרים לפני התשלום.');
      return;
    }

    // עדכון יתרת הארנק
    setWalletAmount(walletAmount - total);
    
    // מעבר למסך התשלום
    onCheckout();
  };

  const total = calculateTotal(cart);

  return (
    <div className="store-screen">
      <div className="store-container">
        {/* כותרת */}
        <header className="store-header">
          <h2 className="store-title">🛍️ ברוך הבא לחנות, {username}!</h2>
          <p className="store-subtitle">בחר מוצרים והוסף אותם לעגלה</p>
        </header>

        {/* הארנק */}
        <Wallet 
          currentAmount={walletAmount} 
          initialAmount={INITIAL_WALLET_AMOUNT} 
        />

        {/* רשימת המוצרים */}
        <ProductList
          products={products}
          onAddToCart={handleAddToCart}
          walletAmount={walletAmount}
        />

        {/* עגלת הקניות */}
        <ShoppingCart
          items={cart}
          onRemoveItem={handleRemoveItem}
          onUpdateQuantity={handleUpdateQuantity}
        />

        {/* כפתור מעבר לתשלום */}
        {cart.length > 0 && (
          <div className="checkout-section">
            <div className="checkout-info">
              <span className="checkout-info-label">סה"כ לתשלום:</span>
              <span className="checkout-info-amount">₪{total}</span>
            </div>
            <button
              className="checkout-button"
              onClick={handleProceedToCheckout}
              disabled={total > walletAmount}
            >
              {total > walletAmount ? '❌ אין מספיק כסף' : '💳 מעבר לתשלום'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Store;
