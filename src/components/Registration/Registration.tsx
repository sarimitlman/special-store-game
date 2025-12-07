import React, { useState } from 'react';
import './Registration.css';
import { saveUser } from '../../utils/storage';
import type { RegistrationProps } from '../../types';

const Registration: React.FC<RegistrationProps> = ({ onRegister }) => {
  // שמירת השם שהמשתמש מקליד
  const [username, setUsername] = useState<string>('');
  // הודעת שגיאה (אם יש)
  const [error, setError] = useState<string>('');
  // הצגת פופ-אפ
  const [showPopup, setShowPopup] = useState<boolean>(false);

  // פונקציה שרצה כשלוחצים "כניסה"
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault(); // מונע רענון דף
    
    // בדיקה שהשם לא קצר מדי
    if (username.trim().length < 2) {
      setError('הַשֵּׁם חַיָּב לְהַכִּיל לְפָחוֹת 2 תָּוִים');
      return;
    }
    
    // בדיקה שהשם מכיל רק אותיות ורווחים
    const nameRegex = /^[א-ת\s]+$/;
    if (!nameRegex.test(username.trim())) {
      setError('הַשֵּׁם יָכוֹל לְהַכִּיל רַק אוֹתִיּוֹת עִבְרִיּוֹת וְרַוָּחִים');
      return;
    }
    
    // שמירת השם והצגת פופ-אפ
    const cleanUsername = username.trim();
    saveUser(cleanUsername);
    setShowPopup(true);
    
    // מעבר לחנות אחרי 3 שניות
    setTimeout(() => {
      onRegister(cleanUsername);
    }, 3000);
  };

  // פונקציה לעדכון השם ומחיקת שגיאות
  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setUsername(e.target.value);
    setError(''); // מוחק שגיאה קודמת
  };

  return (
    <div className="registration-screen">
      {/* רקע עם כוכבים */}
      <div className="stars-background">
        <div className="star">⭐</div>
        <div className="star">🌟</div>
        <div className="star">✨</div>
        <div className="star">💫</div>
        <div className="star">⭐</div>
        <div className="star">🌟</div>
      </div>

      <div className="registration-content">
        {/* כותרת עם ניקוד */}
        <div className="title-container">
          <h2 className="registration-title">👤 הַרְשָׁמָה</h2>
          <div className="title-sparkles">✨</div>
        </div>
        <p className="registration-subtitle">סַפֵּר לָנוּ אֵיךְ קוֹרְאִים לְךָ</p>
        
        {/* טופס הזנת שם */}
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="input-group">
            <label htmlFor="username" className="input-label">
              הַשֵּׁם שֶׁלִּי:
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                id="username"
                value={username}
                onChange={handleUsernameChange}
                className="username-input"
                placeholder="הַקְלֵד אֶת שִׁמְךָ כָּאן..."
                autoFocus
                aria-label="שם משתמש"
                maxLength={20}
              />
              <span className="input-icon">✏️</span>
            </div>
          </div>
          
          {/* הצגת הודעת שגיאה אם יש */}
          {error && (
            <div className="error-message" role="alert">
              ⚠️ {error}
            </div>
          )}
          
          {/* כפתור כניסה */}
          <div className="button-wrapper">
            <div className="click-hint">👆 לְחַץ כָּאן! 👆</div>
            <button 
              type="submit" 
              className="register-button"
              aria-label="כניסה לחנות"
              disabled={username.trim().length < 2}
            >
              <span className="button-text">בּוֹאוּ נִקְנֶה! 🛍️</span>
              <span className="button-shine"></span>
            </button>
          </div>
        </form>
        
        {/* הוראות */}
        <div className="instructions">
          <p className="instruction-text">💡 כְּתֹב אֶת שִׁמְךָ בְּעִבְרִית</p>
        </div>
      </div>

      {/* פופ-אפ חגיגי */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <div className="popup-celebration">🎉🎊🎈</div>
            <h2 className="popup-title">שָׁלוֹם לְךָ {username}!</h2>
            <p className="popup-message">קְנִיָּה מְהַנָּה!! 🛒✨</p>
            <div className="popup-emojis">
              <span className="popup-emoji">🎁</span>
              <span className="popup-emoji">🌟</span>
              <span className="popup-emoji">💖</span>
              <span className="popup-emoji">🎪</span>
              <span className="popup-emoji">🎨</span>
            </div>
            <div className="popup-loading">
              <div className="loading-bar"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Registration;
