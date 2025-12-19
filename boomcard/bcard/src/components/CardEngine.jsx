
import React, { useState } from 'react';
import JumbledLettersCard from './JumbledLettersCard';
import GuessImageCard from './GuessImageCard';
import SequencingCard from './SequencingCard';
import './BoomCards.css';

export default function CardEngine({ cards }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!cards || cards.length === 0) {
        return <div>No cards configuration found.</div>;
    }

    // Final Success Screen
    if (currentIndex >= cards.length) {
        return (
            <div className="boom-card-container" style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', color: '#4ade80' }}>🎉<br />All Done!</h1>
                <p style={{ fontSize: '1.5rem', opacity: 0.7 }}>Great job!</p>
                <button
                    onClick={() => setCurrentIndex(0)}
                    style={{
                        marginTop: '20px',
                        padding: '10px 30px',
                        fontSize: '1.2rem',
                        borderRadius: '50px',
                        border: 'none',
                        background: '#cbd5e1',
                        cursor: 'pointer'
                    }}
                >
                    Restart
                </button>
            </div>
        );
    }

    const currentCard = cards[currentIndex];
    const progress = ((currentIndex) / cards.length) * 100;

    const handleNext = () => {
        setCurrentIndex(prev => prev + 1);
    };

    return (
        <div className="boom-card-container">
            {/* Progress Bar */}
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>

            {/* Render Card based on Type */}
            {currentCard.type === 'jumbled-letters' && (
                <JumbledLettersCard
                    key={currentIndex} // Force remount on change
                    data={currentCard}
                    onComplete={handleNext}
                />
            )}

            {currentCard.type === 'guess-image' && (
                <GuessImageCard
                    key={currentIndex}
                    data={currentCard}
                    onComplete={handleNext}
                />
            )}

            {currentCard.type === 'sequencing' && (
                <SequencingCard
                    key={currentIndex}
                    data={currentCard}
                    onComplete={handleNext}
                />
            )}

            {/* Index-based counter (Optional, subtle) */}
            <div style={{ position: 'absolute', bottom: 10, right: 20, opacity: 0.2 }}>
                {currentIndex + 1} / {cards.length}
            </div>
        </div>
    );
}
