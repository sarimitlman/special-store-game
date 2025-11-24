// טיפוסים של לוגיקת המשחק
export interface GameSettings {
  initialWalletAmount: number;
  maxCartItems: number;
  soundEnabled: boolean;
  animationsEnabled: boolean;
}

export interface GameProgress {
  stepsCompleted: number;
  totalSteps: number;
  achievements: Achievement[];
  timeSpent: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
}

export interface GameAction {
  type: 'ADD_TO_CART' | 'REMOVE_FROM_CART' | 'UPDATE_QUANTITY' | 'CHECKOUT' | 'RESET_GAME';
  payload?: any;
}
