import { useState, useEffect } from 'react';
import './App.css';
import valentineGif from './gif.gif';
import celebrationImage from './projectitems/image.png';
import finalImage1 from './projectitems/image copy.png';
import finalImage2 from './projectitems/image copy 2.png';
import sideImage3 from './projectitems/image copy 3.png';
import sideImage4 from './projectitems/image copy 4.png';
import sideImage5 from './projectitems/image copy 5.png';
import sideImage6 from './projectitems/image copy 6.png';

function App() {
  const [showCelebration, setShowCelebration] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonText, setNoButtonText] = useState('Nein');
  const [showDateMessage, setShowDateMessage] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [showFinalImages, setShowFinalImages] = useState(false);

  const handleYesClick = () => {
    setShowCelebration(true);
    createConfetti();
  };

  const handleNoHover = () => {
    moveButton();
  };

  const moveButton = () => {
    const maxX = 200;
    const maxY = 150;

    const randomX = Math.random() * maxX - (maxX / 2);
    const randomY = Math.random() * maxY - (maxY / 2);

    setNoButtonPosition({ x: randomX, y: randomY });

    const phrases = ['Nein', 'Bist du sicher?', 'Denk nochmal nach!', 'Auf keinen Fall!', 'Niemals!'];
    setNoButtonText(phrases[Math.floor(Math.random() * phrases.length)]);
  };

  const handleContinueClick = () => {
    setShowDateMessage(true);
    setCountdown(3);
  };

  // Countdown timer effect  
  useEffect(() => {
    if (showDateMessage && !showFinalImages && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (showDateMessage && countdown === 0) {
      setShowFinalImages(true);
    }
  }, [showDateMessage, countdown, showFinalImages]);

  const createConfetti = () => {
    const emojis = ['❤️', '💕', '💖', '💝', '💗', '💓'];

    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.fontSize = '30px';
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';

        document.body.appendChild(confetti);

        const fallDuration = 3000 + Math.random() * 2000;
        const fallDistance = window.innerHeight + 100;
        const sway = (Math.random() - 0.5) * 100;

        confetti.animate([
          {
            transform: 'translateY(0px) translateX(0px) rotate(0deg)',
            opacity: 1
          },
          {
            transform: `translateY(${fallDistance}px) translateX(${sway}px) rotate(${Math.random() * 360}deg)`,
            opacity: 0
          }
        ], {
          duration: fallDuration,
          easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        setTimeout(() => {
          confetti.remove();
        }, fallDuration);
      }, i * 100);
    }
  };

  return (
    <div className="App">
      {!showCelebration ? (
        <div className="container">
          <img src={valentineGif} alt="Valentine" className="valentine-gif" />
          <h1 className="question">
            Willst du mein Valentinsschatz sein? 💕
          </h1>

          <div className="buttons">
            <button
              className="btn yes-btn"
              onClick={handleYesClick}
            >
              Ja ❤️
            </button>
            <button
              className="btn no-btn"
              onMouseEnter={handleNoHover}
              onClick={(e) => {
                e.preventDefault();
                moveButton();
              }}
              style={{
                transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`
              }}
            >
              {noButtonText}
            </button>
          </div>
        </div>
      ) : showDateMessage ? (
        <div className="fullscreen-celebration">
          <div className={`date-container ${showFinalImages ? 'slide-up' : ''}`}>
            <h1 className="date-text">17:00 haben wir ein DATE</h1>
          </div>
          {showFinalImages && (
            <>
              <div className="final-images-wrapper slide-from-bottom">
                <div className="side-gallery side-gallery-left">
                  <img src={sideImage3} alt="Side 3" className="side-image" />
                  <img src={sideImage4} alt="Side 4" className="side-image" />
                </div>
                <div className="main-images">
                  <img src={finalImage1} alt="Final 1" className="final-image" />
                  <img src={finalImage2} alt="Final 2" className="final-image" />
                </div>
                <div className="side-gallery side-gallery-right">
                  <img src={sideImage5} alt="Side 5" className="side-image" />
                  <img src={sideImage6} alt="Side 6" className="side-image" />
                </div>
              </div>
              <p className="final-caption">Wo alles began für ein neu Start für Unsere Ewigkeit ♾️ insAllah</p>
            </>
          )}
        </div>
      ) : (
        <div className="fullscreen-celebration">
          <img src={celebrationImage} alt="Celebration" className="fullscreen-image" />
          <button className="btn continue-btn" onClick={handleContinueClick}>Weiter</button>
        </div>
      )}
    </div>
  );
}

export default App;
