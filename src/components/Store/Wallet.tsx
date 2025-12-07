import React from 'react';
import './Wallet.css';
import { getWalletColor, formatPrice } from '../../utils/calculations';
import type { WalletProps } from '../../types';

const Wallet: React.FC<WalletProps> = ({ currentAmount, initialAmount }) => {
  // חישוב צבע ואחוז
  const color = getWalletColor(currentAmount, initialAmount);
  const percentage = Math.round((currentAmount / initialAmount) * 100);

  // חישוב מספר הפסים (10 פסים)
  const totalBars = 10;
  const filledBars = Math.ceil((percentage / 100) * totalBars);

  return (
    <div className="wallet-compact">
      {/* מד דלק קומפקטי */}
      <div className="fuel-gauge-compact">
        {/* פסי הדלק */}
        <div className="fuel-bars-compact">
          {Array.from({ length: totalBars }, (_, index) => (
            <div
              key={index}
              className={`fuel-bar ${index < filledBars ? `filled filled-${color}` : 'empty'}`}
            >
              <div className="bar-shine"></div>
            </div>
          ))}
        </div>
        
        {/* אייקון וסכום */}
        <div className="wallet-info-compact">
          <div className={`fuel-icon-compact fuel-icon-${color}`}>⛽</div>
          <div className="amount-compact">{formatPrice(currentAmount)}</div>
          <div className={`percentage-compact percentage-${color}`}>{percentage}%</div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
