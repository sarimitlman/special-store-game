import React from 'react';
import './Wallet.css';
import { getWalletColor, formatPrice } from '../../utils/calculations';
import type { WalletProps } from '../../types';

const Wallet: React.FC<WalletProps> = ({ currentAmount, initialAmount }) => {
  // חישוב צבע ואחוז
  const color = getWalletColor(currentAmount, initialAmount);
  const percentage = Math.round((currentAmount / initialAmount) * 100);

  // פונקציה לקבלת הודעת סטטוס
  const getStatusMessage = (): string => {
    if (percentage >= 75) return '✅ יש לך הרבה כסף!';
    if (percentage >= 50) return '⚠️ נשאר קצת כסף';
    if (percentage >= 25) return '⚠️ הכסף אוזל!';
    return '🚨 כמעט לא נשאר כסף!';
  };

  return (
    <div className={`wallet wallet-${color}`}>
      {/* כותרת הארנק */}
      <div className="wallet-header">
        <h3 className="wallet-title">💰 הארנק שלי</h3>
      </div>
      
      {/* הצגת הסכום */}
      <div className="wallet-amount">
        <span className="amount-value">{formatPrice(currentAmount)}</span>
      </div>
      
      {/* פס התקדמות */}
      <div className="wallet-bar">
        <div 
          className={`wallet-fill wallet-fill-${color}`}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`יתרת ארנק: ${percentage} אחוז`}
        >
          <span className="percentage-text">{percentage}%</span>
        </div>
      </div>
      
      {/* הודעת סטטוס */}
      <div className="wallet-status" role="status" aria-live="polite">
        {getStatusMessage()}
      </div>
    </div>
  );
};

export default Wallet;
