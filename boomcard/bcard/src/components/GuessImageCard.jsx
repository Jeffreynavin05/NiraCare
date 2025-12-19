
import React, { useState, useEffect } from 'react';
import { playSound, speakWord } from '../utils/audio';
import './BoomCards.css';

export default function GuessImageCard({ data, onComplete }) {
    const [shuffledOptions, setShuffledOptions] = useState([]);
    const [isWon, setIsWon] = useState(false);

    useEffect(() => {
        // Shuffle options on mount so the correct answer isn't always in same spot
        // Data.options should contain paths to images including the correct one
        // Requirements say "Randomized", so we shuffle.
        const opts = [...data.options];
        setShuffledOptions(opts.sort(() => Math.random() - 0.5));
        setIsWon(false);

        // Speak the word (the prompt)
        // The data might have 'word' text to speak, or just an audio prompt?
        // Audio Intro - Strict sync
        if (data && data.word && data.word.en) {
            speakWord(data.word.en, 'en');
        }
    }, [data]);

    const handleOptionClick = (imgSrc) => {
        if (isWon) return;

        if (imgSrc === data.correct) {
            // Correct
            setIsWon(true);
            playSound('correct');
            // maybe highlight the correct one? Visual feedback 'Positive'
            // Card flow: NO AUTO-ADVANCE
            // setTimeout(() => { onComplete(); }, 1500);
        } else {
            // Wrong
            playSound('retry');
            // No visual negative feedback as per rules
        }
    };

    return (
        <div className="boom-card-content">
            {/* 
         "Show a word (audio only, no text)" 
         So we might just show a "Speaker" icon or nothing? 
         Rule: "Show 3–4 image options". 
         I will add a clickable speaker icon just in case they missed the auto-play.
      */}
            <div
                style={{ fontSize: '3rem', marginBottom: '20px', cursor: 'pointer', opacity: 0.7 }}
                onClick={() => data.word && speakWord(data.word.en, 'en')}
            >
                🔊
            </div>

            <div className="options-grid">
                {shuffledOptions.map((opt, i) => (
                    <div
                        key={i}
                        className={`image-option ${isWon && opt === data.correct ? 'correct' : ''}`}
                        onClick={() => handleOptionClick(opt)}
                    >
                        <img src={opt} alt="option" onError={(e) => e.target.style.display = 'none'} />
                    </div>
                ))}
            </div>
        </div>
    );
}
