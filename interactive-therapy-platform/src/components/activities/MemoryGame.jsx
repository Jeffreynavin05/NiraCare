import React, { useState, useEffect } from 'react';
import { Star, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

// Simple Indian-context friendly emojis for the game
const ICONS = ['🥭', '🐘', '🦚', '🚲', '☂️', '⚽', '🚗', '🐈'];

export default function MemoryGame({ config, onComplete }) {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [solved, setSolved] = useState([]);
    const [disabled, setDisabled] = useState(false);
    const [attempts, setAttempts] = useState(0);
    const [startTime, setStartTime] = useState(null);

    useEffect(() => {
        initializeGame();
    }, []);

    const initializeGame = () => {
        // Default to 4 pairs (8 cards) if not specified
        const numPairs = config?.pairs || 4;
        const selectedIcons = ICONS.slice(0, numPairs);

        // Create pairs
        const deck = [...selectedIcons, ...selectedIcons]
            .sort(() => Math.random() - 0.5)
            .map((icon, index) => ({ id: index, icon }));

        setCards(deck);
        setFlipped([]);
        setSolved([]);
        setDisabled(false);
        setAttempts(0);
        setStartTime(Date.now());
    };

    const handleClick = (id) => {
        if (disabled || solved.includes(id) || flipped.includes(id)) return;

        // Start timer on first click if not set (for safety, though init handles it)
        if (!startTime) setStartTime(Date.now());

        const newFlipped = [...flipped, id];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setDisabled(true);
            setAttempts(prev => prev + 1); // Increment attempts
            checkForMatch(newFlipped);
        }
    };

    const checkForMatch = ([firstId, secondId]) => {
        const firstCard = cards.find(c => c.id === firstId);
        const secondCard = cards.find(c => c.id === secondId);

        if (firstCard.icon === secondCard.icon) {
            setSolved(prev => [...prev, firstId, secondId]);
            setFlipped([]);
            setDisabled(false);

            // Reinforcement for single match
            // In a complex app, we might play a sound here
        } else {
            setTimeout(() => {
                setFlipped([]);
                setDisabled(false);
            }, 1000);
        }
    };

    // Check completion
    useEffect(() => {
        if (cards.length > 0 && solved.length === cards.length) {
            confetti({
                particleCount: 150,
                spread: 60,
                origin: { y: 0.6 }
            });
            setTimeout(() => {
                onComplete();
            }, 2000);
        }
    }, [solved, cards, onComplete]);

    return (
        <div className="flex flex-col items-center gap-md">
            <h3 style={{ color: 'var(--color-indigo)' }}>Find the matches!</h3>

            <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${cards.length > 8 ? 4 : 3}, 1fr)`,
                gap: '1rem',
                maxWidth: '400px',
                width: '100%'
            }}>
                {cards.map(card => {
                    const isFlipped = flipped.includes(card.id) || solved.includes(card.id);
                    const isSolved = solved.includes(card.id);

                    return (
                        <div
                            key={card.id}
                            onClick={() => handleClick(card.id)}
                            style={{
                                aspectRatio: '1',
                                backgroundColor: isFlipped ? 'white' : 'var(--color-saffron)',
                                border: '2px solid var(--color-border)',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '2.5rem',
                                cursor: 'pointer',
                                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
                                transition: 'all 0.3s',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            {isFlipped ? card.icon : <span style={{ fontSize: '1.5rem', opacity: 0.5 }}>❓</span>}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
