import React, { useState } from 'react';
import './Registration.css';
import { saveUser } from '../../utils/storage';
import type { RegistrationProps } from '../../types';

const Registration: React.FC<RegistrationProps> = ({ onRegister }) => {
  // שמירת השם שהמשתמש מקליד
  const [username, setUsername] = useState<string>('');
  // הודעת שגיאה (אם יש)
  const [error, setError] = useState<string>('');

  // פונקציה שרצה כשלוחצים "כניסה"
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault(); // מונע רענון דף
    
    // בדיקה שהשם לא קצר מדי
    if (username.trim().length < 2) {
      setError('השם חייב להכיל לפחות 2 תווים');
      return;
    }
    
    // בדיקה שהשם מכיל רק אותיות ורווחים
    const nameRegex = /^[א-ת\s]+$/;
    if (!nameRegex.test(username.trim())) {
      setError('השם יכול להכיל רק אותיות עבריות ורווחים');
      return;
    }
    
    // שמירת השם ומעבר לחנות
    const cleanUsername = username.trim();
    saveUser(cleanUsername);
    onRegister(cleanUsername);
  };

  // פונקציה לעדכון השם ומחיקת שגיאות
  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setUsername(e.target.value);
    setError(''); // מוחק שגיאה קודמת
  };

  return (
    <div className="registration-screen">
      <div className="registration-content">
        {/* כותרת */}
        <h2 className="registration-title">👤 הרשמה</h2>
        <p className="registration-subtitle">ספר לנו איך קוראים לך</p>
        
        {/* טופס הזנת שם */}
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="input-group">
            <label htmlFor="username" className="input-label">
              השם שלי:
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={handleUsernameChange}
              className="username-input"
              placeholder="הקלד את שמך כאן..."
              autoFocus
              aria-label="שם משתמש"
              maxLength={20}
            />
          </div>
          
          {/* הצגת הודעת שגיאה אם יש */}
          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}
          
          {/* כפתור כניסה */}
          <button 
            type="submit" 
            className="register-button"
            aria-label="כניסה לחנות"
            disabled={username.trim().length < 2}
          >
            בואו נקנה! 🛍️
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registration;
