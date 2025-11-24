import type { Product } from '../types';

// רשימת המוצרים בחנות עם Type Safety
export const products: Product[] = [
  {
    id: 1,
    name: "לחם",
    price: 5,
    image: "/assets/images/products/bread.png",
    category: "מאפים"
  },
  {
    id: 2,
    name: "חלב",
    price: 6,
    image: "/assets/images/products/milk.png",
    category: "חלב ומוצריו"
  },
  {
    id: 3,
    name: "תפוח",
    price: 3,
    image: "/assets/images/products/apple.png",
    category: "פירות"
  },
  {
    id: 4,
    name: "עוגיות",
    price: 8,
    image: "/assets/images/products/cookies.png",
    category: "חטיפים"
  },
  {
    id: 5,
    name: "מיץ",
    price: 7,
    image: "/assets/images/products/juice.png",
    category: "משקאות"
  }
];

// כמות הכסף בתחילת המשחק
export const INITIAL_WALLET_AMOUNT: number = 50;

// פונקציה למציאת מוצר לפי ID
export const findProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

// פונקציה לסינון מוצרים לפי קטגוריה
export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

// פונקציה לקבלת כל הקטגוריות
export const getAllCategories = (): string[] => {
  return [...new Set(products.map(product => product.category))];
};
