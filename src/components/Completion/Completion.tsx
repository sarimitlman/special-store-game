import React from 'react';
import './Completion.css';

interface CompletionProps {
  username: string;
  onPlayAgain: () => void;
}

const Completion: React.FC<CompletionProps> = ({ username, onPlayAgain }) => {
  return (
    <div className="completion-screen">
      <div className="completion-content">
        {/* אייקון הצלחה */}
        <div className="success-icon">🎉</div>
        
        {/* כותרת */}
        <h2 className="completion-title">כל הכבוד {username}!</h2>
        
        {/* הודעת הצלחה */}
        <p className="completion-message">
          סיימת את הקנייה בהצלחה! 🎊
        </p>
        
        <div className="achievements">
          <h3 className="achievements-title">מה למדת היום:</h3>
          <ul className="achievements-list">
            <li className="achievement-item">✅ איך לבחור מוצרים</li>
            <li className="achievement-item">✅ איך לנהל כסף וארנק</li>
            <li className="achievement-item">✅ איך לחשב מחירים</li>
            <li className="achievement-item">✅ איך לעשות קניות בחנות</li>
          </ul>
        </div>
        
        {/* כפתורים */}
        <div className="completion-actions">
          <button 
            className="play-again-button"
            onClick={onPlayAgain}
          >
            🔄 שחק שוב
          </button>
        </div>
        
        {/* מסר מוטיבציה */}
        <div className="motivation-message">
          <p>🌟 אתה מדהים! 🌟</p>
          <p>כל קנייה הופכת אותך למומחה יותר!</p>
        </div>
      </div>
    </div>
  );
};

export default Completion;
