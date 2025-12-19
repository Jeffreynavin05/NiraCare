
import React, { useState, useEffect } from 'react';
import { playSound } from '../utils/audio';
import './BoomCards.css';

export default function SequencingCard({ data, onComplete }) {
    const [steps, setSteps] = useState([]);
    const [slots, setSlots] = useState([]);
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        // Data.steps should be an array of { id, image, order }
        // We shuffle them for the pool
        const pool = [...data.steps].sort(() => Math.random() - 0.5);
        setSteps(pool);
        // Slots empty initially. Size = number of steps
        setSlots(Array(data.steps.length).fill(null));
        setCompleted(false);
    }, [data]);

    const handleDragStart = (e, stepId) => {
        e.dataTransfer.setData('stepId', stepId);
    };

    const handleDrop = (e, slotIndex) => {
        e.preventDefault();
        const stepId = e.dataTransfer.getData('stepId');
        // Find the step object
        // We look in 'steps' (the pool) AND 'slots' (if moving between slots?)
        // For simplicity: One-way drag from pool to slot.
        const step = steps.find(s => s.id === stepId);
        if (!step) return;

        // Check availability
        if (slots[slotIndex]) return; // Slot full

        // VALIDATION:
        // Does this step belong in this slot?
        // step.order (1-based) === slotIndex + 1
        if (step.order === slotIndex + 1) {
            playSound('snap');

            const newSlots = [...slots];
            newSlots[slotIndex] = step;
            setSlots(newSlots);

            // Remove from pool
            setSteps(steps.filter(s => s.id !== stepId));

            // Check Completion
            if (newSlots.every(s => s !== null)) {
                setCompleted(true);
                playSound('correct');
                // NO AUTO-ADVANCE
                // setTimeout(onComplete, 2000);
            }
        } else {
            playSound('retry');
        }
    };

    return (
        <div className="boom-card-content">
            <h2 style={{ textAlign: 'center', opacity: 0.5 }}>Arrange the Sequence</h2>

            {/* Target Slots */}
            <div className="sequence-container" style={{ marginBottom: '2rem' }}>
                {slots.map((filledStep, i) => (
                    <div
                        key={`slot-${i}`}
                        className="sequence-card"
                        style={{
                            border: '3px dashed #cbd5e1',
                            background: filledStep ? 'white' : 'transparent'
                        }}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDrop(e, i)}
                    >
                        {filledStep ? (
                            <img src={filledStep.image} alt="" style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
                        ) : (
                            <span style={{ color: '#cbd5e1' }}>{i + 1}</span>
                        )}
                    </div>
                ))}
            </div>

            {/* Source Pool */}
            <div className="sequence-container" style={{ background: 'transparent' }}>
                {steps.map(step => (
                    <div
                        key={step.id}
                        className="sequence-card"
                        draggable
                        onDragStart={(e) => handleDragStart(e, step.id)}
                        style={{ cursor: 'move' }}
                    >
                        <img src={step.image} alt="" style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
                    </div>
                ))}
            </div>
        </div>
    );
}
