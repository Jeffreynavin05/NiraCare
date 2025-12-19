import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ObstacleCourse from '../games/ObstacleCourse';

export default function ObstacleCoursePage() {
    const navigate = useNavigate();
    const [complete, setComplete] = useState(false);

    // We rely on the game to call onComplete when the track is finished
    const handleComplete = () => {
        setComplete(true);
    };

    const handleNextGame = () => {
        navigate('/routine-sequencing');
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <h2>Game 2: Active Movement</h2>
            </header>

            <ObstacleCourse onComplete={handleComplete} />

            {complete && (
                <div className="navigation-footer animate-slide-in">
                    <button className="btn-primary btn-large" onClick={handleNextGame}>
                        Next Game: Routine Sequencing ➡
                    </button>
                </div>
            )}

            <div className="ot-note">
                <small>OT Goal: Motor planning (praxis), sequencing, timing, attention, following multi-step instructions.</small>
            </div>
        </div>
    );
}
