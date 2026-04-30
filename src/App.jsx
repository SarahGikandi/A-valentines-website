import React, { useState } from 'react';
import { Heart, Stars } from 'lucide-react';
import LandingPage from './components/LandingPage';
import HeartbreakPage from './components/HeartbreakPage';
import GiftSection from './components/GiftSection';

function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'no', 'gift'

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onYes={() => setCurrentPage('gift')} onNo={() => setCurrentPage('no')} />;
      case 'no':
        return <HeartbreakPage onOkay={() => setCurrentPage('gift')} />;
      case 'gift':
        return <GiftSection onBack={() => setCurrentPage('landing')} />;
      default:
        return <LandingPage onYes={() => setCurrentPage('gift')} onNo={() => setCurrentPage('no')} />;
    }
  };

  return (
    <div className="app-container">
      {/* Floating Heart Photo */}
      <div className="fixed-heart-container">
        <svg viewBox="0 0 200 200" width="100%" height="100%">
          <defs>
            <clipPath id="heart-clip">
              <path d="M100 180s-80-60-80-100a50 50 0 0 1 100 0 50 50 0 0 1 100 0c0 40-80 100-80 100z" />
            </clipPath>
          </defs>
          <image
            href="src/PETER.jpeg"
            width="230"
            height="230"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#heart-clip)"
          />
          <path d="M100 180s-80-60-80-100a50 50 0 0 1 100 0 50 50 0 0 1 100 0c0 40-80 100-80 100z" fill="none" stroke="white" strokeWidth="6" />
        </svg>
      </div>

      {renderPage()}
    </div>
  );
}

export default App;
