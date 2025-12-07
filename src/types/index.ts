// טיפוסים בסיסיים של המשחק
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  icon: string; // emoji או סמל לתצוגה מהירה
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  username: string;
  walletAmount: number;
  registrationDate: Date;
}

export interface GameState {
  currentScreen: GameScreen;
  user: User | null;
  cart: CartItem[];
  totalAmount: number;
  isGameCompleted: boolean;
}

export type GameScreen = 
  | 'welcome'
  | 'registration' 
  | 'store'
  | 'checkout'
  | 'completion';

export type WalletColor = 'green' | 'yellow' | 'orange' | 'red';

// Props לקומפוננטות
export interface WelcomeScreenProps {
  onContinue: () => void;
}

export interface RegistrationProps {
  onRegister: (username: string) => void;
}

export interface WalletProps {
  currentAmount: number;
  initialAmount: number;
}

export interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  walletAmount: number;
}

export interface ShoppingCartProps {
  items: CartItem[];
  onRemoveItem: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
}
