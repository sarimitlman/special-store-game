import { useState } from 'react';
import './App.css';
import WelcomeScreen from './components/WelcomeScreen/WelcomeScreen';
import Registration from './components/Registration/Registration';
import Store from './components/Store/Store';
import Completion from './components/Completion/Completion';
import type { GameScreen } from './types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('welcome');
  const [username, setUsername] = useState<string>('');

  // מעבר ממסך הפתיחה להרשמה
  const handleContinueFromWelcome = (): void => {
    setCurrentScreen('registration');
  };

  // סיום הרשמה ומעבר לחנות
  const handleRegister = (name: string): void => {
    setUsername(name);
    setCurrentScreen('store');
  };

  // מעבר למסך השלמה
  const handleCheckout = (): void => {
    setCurrentScreen('completion');
  };

  // משחק מחדש
  const handlePlayAgain = (): void => {
    setUsername('');
    setCurrentScreen('welcome');
  };

  // הצגת המסך המתאים
  switch (currentScreen) {
    case 'welcome':
      return <WelcomeScreen onContinue={handleContinueFromWelcome} />;
    
    case 'registration':
      return <Registration onRegister={handleRegister} />;
    
    case 'store':
      return <Store username={username} onCheckout={handleCheckout} />;
    
    case 'completion':
      return <Completion username={username} onPlayAgain={handlePlayAgain} />;
    
    default:
      return <WelcomeScreen onContinue={handleContinueFromWelcome} />;
  }
}

export default App;
