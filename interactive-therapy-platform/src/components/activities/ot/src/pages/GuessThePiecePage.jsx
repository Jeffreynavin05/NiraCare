import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GuessThePiece from '../games/GuessThePiece';

export default function GuessThePiecePage() {
    const navigate = useNavigate();
    const [complete, setComplete] = useState(false);

    const handleComplete = () => {
        setComplete(true);
    };

    const handleNextGame = () => {
        navigate('/obstacle-course');
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <h2>Game 1: Cognitive Puzzle</h2>
            </header>

            <GuessThePiece onComplete={handleComplete} />

            {complete && (
                <div className="navigation-footer animate-slide-in">
                    <button className="btn-primary btn-large" onClick={handleNextGame}>
                        Next Game: Obstacle Course ➡
                    </button>
                </div>
            )}

            <div className="ot-note">
                <small>OT Goal: Cognitive processing, listening comprehension, visual discrimination, object recognition.</small>
            </div>
        </div>
    );
}
