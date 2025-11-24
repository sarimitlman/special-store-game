import React from 'react';
import './WelcomeScreen.css';
import type { WelcomeScreenProps } from '../../types';

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onContinue }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        {/* אייקון גדול של עגלת קניות */}
        <h1 className="welcome-title">🛒</h1>
        
        {/* כותרת ברוכים הבאים */}
        <h2 className="welcome-subtitle">ברוכים הבאים לחנות הדיגיטלית!</h2>
        
        {/* הסבר קצר */}
        <p className="welcome-description">
          היום נלמד איך לקנות מוצרים ולנהל כסף
        </p>
        
        {/* כפתור התחלה */}
        <button 
          className="welcome-button"
          onClick={onContinue}
          aria-label="התחל משחק"
          type="button"
        >
          בואו נתחיל! 🎮
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
