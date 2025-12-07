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
      alert('❌ אֵין לְךָ מַסְפִּיק כֶּסֶף! הָסֵר מוּצָרִים מֵהָעֲגָלָה.');
      return;
    }

    if (cart.length === 0) {
      alert('⚠️ הָעֲגָלָה רֵיקָה! הוֹסֵף מוּצָרִים לִפְנֵי הַתַּשְׁלוּם.');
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
      {/* רקע עם כוכבים */}
      <div className="stars-background">
        <div className="star">⭐</div>
        <div className="star">🌟</div>
        <div className="star">✨</div>
        <div className="star">💫</div>
        <div className="star">⭐</div>
        <div className="star">🌟</div>
      </div>

      <div className="store-container">
        {/* כותרת עם ניקוד */}
        <header className="store-header">
          <div className="header-decoration">🎪</div>
          <h2 className="store-title">
            🛍️ בָּרוּךְ הַבָּא לַחֲנוּת, <span className="username-highlight">{username}</span>! 🛍️
          </h2>
          <p className="store-subtitle">בְּחַר מוּצָרִים וְהוֹסֵף אוֹתָם לָעֲגָלָה 👇</p>
          <div className="header-decoration">🎨</div>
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
              <span className="checkout-info-label">סְכוּם כּוֹלֵל:</span>
              <span className="checkout-info-amount">₪{total}</span>
            </div>
            <div className="checkout-button-wrapper">
              <div className="checkout-hint">👆 לְחַץ לְסַיֵּם! 👆</div>
              <button
                className="checkout-button"
                onClick={handleProceedToCheckout}
                disabled={total > walletAmount}
              >
                <span className="button-text">
                  {total > walletAmount ? '❌ אֵין מַסְפִּיק כֶּסֶף' : '💳 מַעֲבָר לְתַשְׁלוּם'}
                </span>
                <span className="button-shine"></span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Store;
