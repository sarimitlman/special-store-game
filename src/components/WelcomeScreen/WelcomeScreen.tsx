import React from 'react';
import './WelcomeScreen.css';
import type { WelcomeScreenProps } from '../../types';

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onContinue }) => {
  return (
    <div className="welcome-screen">
      {/* רקע עם כוכבים מתנועעים */}
      <div className="stars-background">
        <div className="star">⭐</div>
        <div className="star">🌟</div>
        <div className="star">✨</div>
        <div className="star">💫</div>
        <div className="star">⭐</div>
        <div className="star">🌟</div>
      </div>
      
      <div className="welcome-content">
        {/* אייקון גדול של עגלת קניות עם אנימציה */}
        <div className="cart-container">
          <h1 className="welcome-title">🛒</h1>
          <div className="sparkles">✨✨✨</div>
        </div>
        
        {/* כותרת ברוכים הבאים עם ניקוד */}
        <h2 className="welcome-subtitle">
          <span className="word">בְּרוּכִים</span>{' '}
          <span className="word">הַבָּאִים</span>{' '}
          <span className="word">לַחֲנוּת</span>{' '}
          <span className="word rainbow-text">הַדִּיגִיטָלִית!</span>
        </h2>
        
        {/* הסבר קצר עם ניקוד */}
        <p className="welcome-description">
          הַיּוֹם נִלְמַד אֵיךְ לִקְנוֹת מוּצָרִים וּלְנַהֵל כֶּסֶף 💰
        </p>
        
        {/* אייקונים צבעוניים */}
        <div className="fun-icons">
          <span className="fun-icon">🍎</span>
          <span className="fun-icon">🥛</span>
          <span className="fun-icon">🍪</span>
          <span className="fun-icon">🧃</span>
          <span className="fun-icon">🍞</span>
        </div>
        
        {/* כפתור התחלה משופר */}
        <div className="button-container">
          <div className="click-hint">👆 לְחַץ כָּאן! 👆</div>
          <button 
            className="welcome-button"
            onClick={onContinue}
            aria-label="התחל משחק"
            type="button"
          >
            <span className="button-text">בּוֹאוּ נַתְחִיל! 🎮</span>
            <span className="button-shine"></span>
          </button>
          <div className="tap-animation">
            <div className="tap-circle"></div>
            <div className="tap-circle"></div>
            <div className="tap-circle"></div>
          </div>
        </div>
        
        {/* הודעת עידוד */}
        <div className="encouragement">
          <p className="encouragement-text">🌈 זֶה יִהְיֶה כֵּיף! 🌈</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
