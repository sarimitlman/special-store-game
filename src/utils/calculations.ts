import type { CartItem, WalletColor } from '../types';

// חישוב סכום כולל של כל המוצרים בעגלה
export const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

// בדיקה אם יש מספיק כסף בארנק
export const hasEnoughMoney = (walletAmount: number, totalCost: number): boolean => {
  return walletAmount >= totalCost;
};

// החזרת צבע הארנק לפי כמות הכסף שנשארה
export const getWalletColor = (currentAmount: number, initialAmount: number): WalletColor => {
  const percentage = (currentAmount / initialAmount) * 100;
  
  if (percentage >= 75) return 'green';    // מלא
  if (percentage >= 50) return 'yellow';   // 3/4 מלא
  if (percentage >= 25) return 'orange';   // חצי מלא
  return 'red';                            // כמעט ריק
};

// פורמט יפה למחיר (הוספת סימן ₪)
export const formatPrice = (price: number): string => {
  return `₪${price}`;
};

// חישוב אחוז היתרה
export const calculatePercentage = (current: number, initial: number): number => {
  return Math.round((current / initial) * 100);
};

// בדיקה אם המוצר זמין לרכישה (יש מספיק כסף)
export const canAffordProduct = (productPrice: number, walletAmount: number): boolean => {
  return walletAmount >= productPrice;
};

// חישוב חיסכון עם הנחה
export const calculateDiscount = (originalPrice: number, discountPercent: number): number => {
  return originalPrice * (discountPercent / 100);
};

// חישוב מחיר אחרי הנחה
export const calculateDiscountedPrice = (originalPrice: number, discountPercent: number): number => {
  return originalPrice - calculateDiscount(originalPrice, discountPercent);
};
