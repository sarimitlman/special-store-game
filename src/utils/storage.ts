import type { GameState, User } from '../types';

// שמירת שם המשתמש בדפדפן
export const saveUser = (username: string): void => {
  localStorage.setItem('currentUser', username);
};

// קבלת שם המשתמש הנוכחי
export const getCurrentUser = (): string | null => {
  return localStorage.getItem('currentUser');
};

// שמירת מצב המשחק (איפה המשתמש נמצא, מה בעגלה וכו')
export const saveGameState = (state: GameState): void => {
  const username = getCurrentUser();
  if (username) {
    localStorage.setItem(`gameState_${username}`, JSON.stringify(state));
  }
};

// טעינת מצב משחק שמור
export const loadGameState = (): GameState | null => {
  const username = getCurrentUser();
  if (username) {
    const saved = localStorage.getItem(`gameState_${username}`);
    return saved ? JSON.parse(saved) as GameState : null;
  }
  return null;
};

// מחיקת מצב המשחק (התחלה מחדש)
export const resetGame = (): void => {
  const username = getCurrentUser();
  if (username) {
    localStorage.removeItem(`gameState_${username}`);
  }
};

// מחיקת כל הנתונים
export const clearAllData = (): void => {
  localStorage.clear();
};

// שמירת נתוני משתמש מורחבים
export const saveUserData = (userData: User): void => {
  const username = getCurrentUser();
  if (username) {
    localStorage.setItem(`userData_${username}`, JSON.stringify(userData));
  }
};

// טעינת נתוני משתמש
export const loadUserData = (): User | null => {
  const username = getCurrentUser();
  if (username) {
    const saved = localStorage.getItem(`userData_${username}`);
    return saved ? JSON.parse(saved) as User : null;
  }
  return null;
};

// בדיקה אם יש משתמש מחובר
export const isUserLoggedIn = (): boolean => {
  return getCurrentUser() !== null;
};

// פונקציה בטוחה לפרסור JSON
export const safeJSONParse = <T>(jsonString: string | null): T | null => {
  if (!jsonString) return null;
  
  try {
    return JSON.parse(jsonString) as T;
  } catch (error) {
    console.error('Error parsing JSON:', error);
    return null;
  }
};
