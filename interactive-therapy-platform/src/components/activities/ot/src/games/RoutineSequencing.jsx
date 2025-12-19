import React, { useState, useEffect } from 'react';

// OT Goal: Sequencing, logic, memory, ADL (Activities of Daily Living).

const ROUTINES = [
    {
        id: 1,
        name: "Morning Routine",
        steps: ["Wake up", "Brush Teeth", "Take a Bath", "Drink Milk", "Eat Breakfast"],
    },
    {
        id: 2,
        name: "Getting Ready for School",
        steps: ["Wear Uniform", "Combed Hair", "Pack School Bag", "Wear Shoes", "Wait for Bus"],
    },
    {
        id: 3,
        name: "Eating a Meal",
        steps: ["Wash Hands", "Sit on Mat/Chair", "Serve Food", "Eat with Right Hand", "Wash Hands & Mouth"],
    },
    {
        id: 4,
        name: "Bedtime Routine",
        steps: ["Change into Night Dress", "Brush Teeth", "Read a Story", "Turn off Lights", "Go to Sleep"],
    },
    {
        id: 5,
        name: "After-school Routine",
        steps: ["Remove Shoes", "Wash Hands/Face", "Change Clothes", "Eat Snacks", "Play Outside"],
    }
];

export default function RoutineSequencing({ onComplete }) {
    // Select one random routine for this session
    const [currentRoutine, setCurrentRoutine] = useState(null);

    const [shuffledSteps, setShuffledSteps] = useState([]);
    const [currentSequence, setCurrentSequence] = useState([]); // Array of steps picked by user
    const [isCompleted, setIsCompleted] = useState(false);
    const [isError, setIsError] = useState(false);

    // Init: Pick random routine
    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * ROUTINES.length);
        const selected = ROUTINES[randomIndex];
        setCurrentRoutine(selected);

        // Shuffle its steps
        const steps = [...selected.steps];
        for (let i = steps.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [steps[i], steps[j]] = [steps[j], steps[i]];
        }
        setShuffledSteps(steps);
    }, []);

    if (!currentRoutine) return <div>Loading...</div>;

    const handleStepClick = (step) => {
        if (isCompleted) return;

        const nextExpectedStepIndex = currentSequence.length;
        const expectedStep = currentRoutine.steps[nextExpectedStepIndex];

        if (step === expectedStep) {
            // Correct Step
            const newSequence = [...currentSequence, step];
            setCurrentSequence(newSequence);
            setIsError(false);

            if (newSequence.length === currentRoutine.steps.length) {
                setIsCompleted(true);
            }
        } else {
            // Wrong Step
            setIsError(true);
            setTimeout(() => setIsError(false), 800);
        }
    };

    const handleFinish = () => {
        if (onComplete) onComplete();
    };

    return (
        <div className="card routine-container">
            <h3>📅 Daily Routines</h3>
            <div className="sub-header">
                <span className="routine-name">{currentRoutine.name}</span>
            </div>

            <p className="instruction">Tap the steps in the correct order:</p>

            {/* Steps Pool */}
            <div className="steps-pool">
                {shuffledSteps.map((step) => {
                    const isSelected = currentSequence.includes(step);
                    return (
                        <button
                            key={step}
                            className={`step-btn ${isSelected ? 'hidden' : ''}`}
                            onClick={() => handleStepClick(step)}
                            disabled={isSelected || isCompleted}
                        >
                            {step}
                        </button>
                    );
                })}
            </div>

            {/* Correct Sequence Display */}
            <div className={`sequence-display ${isError ? 'shake-error' : ''}`}>
                <h4>Your Sequence:</h4>
                <div className="slots-container">
                    {currentRoutine.steps.map((_, index) => {
                        const stepInSlot = currentSequence[index];
                        return (
                            <div key={index} className={`slot ${stepInSlot ? 'filled' : ''}`}>
                                {stepInSlot && (
                                    <span className="animate-pop">
                                        <span className="number">{index + 1}.</span> {stepInSlot}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Completion Feedback */}
            {isCompleted && (
                <div className="completion-overlay animate-slide-in">
                    <h2>🎉 Routine Mastered!</h2>
                    <p>Good job!</p>
                    <button className="btn-primary" onClick={handleFinish}>
                        Finish Session ✅
                    </button>
                </div>
            )}

            <style jsx>{`
        .routine-container {
            max-width: 600px;
            margin: 0 auto;
            text-align: center;
            position: relative;
        }
        .sub-header {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 1rem;
            background: #fff3e0;
            padding: 10px;
            border-radius: var(--radius-md);
        }
        .routine-name { font-weight: bold; font-size: 1.1rem; color: #e65100; }
        
        .steps-pool {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            justify-content: center;
            margin-bottom: 2rem;
            min-height: 80px; 
        }
        .step-btn {
            background: white;
            border: 2px solid #ddd;
            padding: 10px 15px;
            border-radius: 20px;
            cursor: pointer;
            font-size: 1rem;
            transition: all 0.2s;
        }
        .step-btn:hover {
            border-color: var(--color-primary);
            transform: translateY(-2px);
        }
        .step-btn.hidden {
            opacity: 0;
            pointer-events: none;
        }

        .sequence-display {
            background: #f1f8e9;
            padding: 1.5rem;
            border-radius: var(--radius-md);
            border: 2px dashed #aec4c7;
        }
        .shake-error {
            animation: shake 0.4s;
            border-color: #ef5350;
            background: #ffebee;
        }
        .slots-container {
            display: flex;
            flex-direction: column;
            gap: 10px;
            align-items: flex-start;
        }
        .slot {
            width: 100%;
            padding: 10px;
            background: rgba(255,255,255,0.6);
            border-radius: 8px;
            min-height: 40px;
            display: flex;
            align-items: center;
            border: 1px solid transparent;
        }
        .slot.filled {
            background: #ffffff;
            border-color: #81c784;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        .number { font-weight: bold; color: #558b2f; margin-right: 10px; }

        .completion-overlay {
            margin-top: 2rem;
            padding: 2rem;
            background: #e8f5e9;
            border-radius: var(--radius-md);
            border: 2px solid #a5d6a7;
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
      `}</style>
        </div>
    );
}
