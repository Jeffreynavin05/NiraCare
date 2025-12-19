import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoutineSequencing from '../games/RoutineSequencing';

export default function RoutineSequencingPage() {
    const navigate = useNavigate();
    const [complete, setComplete] = useState(false);

    const handleComplete = () => {
        setComplete(true);
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <h2>Game 3: Daily Skills</h2>
            </header>

            {complete ? (
                <div className="card final-success animate-pop">
                    <h1>🎉 Congratulations! 🎉</h1>
                    <p>You have completed all the therapy games today!</p>
                    <div className="trophy">🏆</div>
                    <button className="btn-primary" onClick={() => navigate('/')}>Start Over</button>
                </div>
            ) : (
                <RoutineSequencing onComplete={handleComplete} />
            )}

            <div className="ot-note">
                <small>OT Goal: Sequencing, logic, memory, ADL (Activities of Daily Living).</small>
            </div>

            <style jsx>{`
            .final-success {
                text-align: center;
                padding: 3rem;
                margin-top: 2rem;
                background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
            }
            .trophy {
                font-size: 5rem;
                margin: 1rem 0;
            }
        `}</style>
        </div>
    );
}
