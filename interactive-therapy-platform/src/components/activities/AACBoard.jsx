import React, { useState } from 'react';
import { speakText } from './slp/speakText';

export default function AACBoard({ config, onComplete }) {
    const [selectedCard, setSelectedCard] = useState(null);
    const [communicationLog, setCommunicationLog] = useState([]);

    const handleCardTap = (card) => {
        // Highlight card
        setSelectedCard(card.id);

        // Play audio
        if (card.audioText || card.labelEnglish) {
            speakText(card.audioText || card.labelEnglish, config.language || 'en');
        }

        // Log selection
        setCommunicationLog(prev => [...prev, {
            cardId: card.id,
            label: card.labelEnglish,
            timestamp: new Date().toISOString()
        }]);

        // Reset highlight after delay
        setTimeout(() => setSelectedCard(null), 800);
    };

    const gridSize = config?.gridSize || '2x2';
    const cards = config?.cards || [];

    // Parse grid size
    const [rows, cols] = gridSize.split('x').map(Number);

    return (
        <div className="flex flex-col items-center gap-md">
            {/* Board Title */}
            {config?.boardTitle && (
                <h3 style={{
                    color: 'var(--color-primary)',
                    marginBottom: '1rem',
                    textAlign: 'center'
                }}>
                    {config.boardTitle}
                </h3>
            )}

            {/* AAC Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                gap: '1rem',
                maxWidth: '600px',
                width: '100%',
                padding: '1rem'
            }}>
                {cards.slice(0, rows * cols).map((card) => (
                    <div
                        key={card.id}
                        onClick={() => handleCardTap(card)}
                        style={{
                            aspectRatio: '1',
                            backgroundColor: selectedCard === card.id ? 'var(--color-primary-light)' : 'white',
                            border: selectedCard === card.id
                                ? '3px solid var(--color-primary)'
                                : '2px solid var(--color-border)',
                            borderRadius: '12px',
                            padding: '1rem',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'all 0.2s',
                            transform: selectedCard === card.id ? 'scale(0.95)' : 'scale(1)'
                        }}
                    >
                        {/* Icon */}
                        <div style={{ fontSize: '3rem' }}>
                            {card.icon || '📌'}
                        </div>

                        {/* Label */}
                        <div style={{ textAlign: 'center' }}>
                            <p style={{
                                fontWeight: 'bold',
                                fontSize: '1rem',
                                color: 'var(--color-text-primary)',
                                margin: 0
                            }}>
                                {card.labelEnglish}
                            </p>
                            {card.labelLocalLanguage && (
                                <p style={{
                                    fontSize: '0.85rem',
                                    color: 'var(--color-text-secondary)',
                                    margin: '0.25rem 0 0 0'
                                }}>
                                    {card.labelLocalLanguage}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Communication Log (Optional Visual Feedback) */}
            {communicationLog.length > 0 && (
                <div style={{
                    marginTop: '1rem',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--color-bg-subtle)',
                    borderRadius: '8px',
                    maxWidth: '600px',
                    width: '100%'
                }}>
                    <p style={{
                        fontSize: '0.9rem',
                        color: 'var(--color-text-secondary)',
                        margin: 0
                    }}>
                        Last selection: <strong>{communicationLog[communicationLog.length - 1].label}</strong>
                    </p>
                </div>
            )}
        </div>
    );
}
