import React, { useState } from 'react';

export default function ISpyGame({ config, onComplete }) {
    const [lastIncorrectId, setLastIncorrectId] = useState(null);

    // config.items is now an array of objects: { icon, color, category, name }
    let items = [];
    let isRuleBased = false;

    if (config?.items && Array.isArray(config.items)) {
        items = config.items;
        isRuleBased = true;
    } else {
        // Fallback for older tasks with simple options strings
        const rawOptions = Array.isArray(config?.options)
            ? config.options
            : (config?.options || '').split(',').map(s => s.trim()).filter(s => s);

        items = rawOptions.map(opt => ({ icon: opt, value: opt }));
    }

    const rule = config?.rule || {}; // { attribute: 'color', value: 'red' }
    const correctItem = config?.correctItem; // Legacy fallback

    const handleItemClick = (item, index) => {
        let isCorrect = false;

        if (isRuleBased) {
            // Rule-Based Validation
            isCorrect = item[rule.attribute] === rule.value;
        } else {
            // Legacy Simple Match
            isCorrect = item.value === correctItem;
        }

        if (isCorrect) {
            onComplete();
        } else {
            // Incorrect - Gentle feedback
            setLastIncorrectId(index);
            // Reset shake effect after animation
            setTimeout(() => setLastIncorrectId(null), 500);
        }
    };

    return (
        <div className="flex flex-col items-center gap-md">
            <style>{`
                @keyframes shake {
                    0% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    50% { transform: translateX(5px); }
                    75% { transform: translateX(-5px); }
                    100% { transform: translateX(0); }
                }
            `}</style>

            <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${items.length > 4 ? 3 : 2}, 1fr)`,
                gap: '1.5rem',
                maxWidth: '400px',
                width: '100%',
                padding: '1rem'
            }}>
                {items.map((item, index) => (
                    <div
                        key={index}
                        onClick={() => handleItemClick(item, index)}
                        style={{
                            aspectRatio: '1',
                            backgroundColor: 'white',
                            border: '2px solid var(--color-border)',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3rem',
                            cursor: 'pointer',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'all 0.2s',
                            animation: lastIncorrectId === index ? 'shake 0.4s' : 'none',
                            opacity: lastIncorrectId === index ? 0.7 : 1,
                            position: 'relative'
                        }}
                    >
                        {item.icon}
                    </div>
                ))}
            </div>

            {items.length === 0 && (
                <div className="text-center p-4">
                    <p className="text-muted">Unable to load activity items.</p>
                </div>
            )}

            {lastIncorrectId !== null && (
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', animation: 'fadeIn 0.2s' }}>
                    Try again!
                </p>
            )}
        </div>
    );
}
