import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { dbRequest } from '../../lib/db';
import { speakText } from '../../components/activities/slp/speakText';
import { getTranslation } from '../../lib/translations';

export default function CommunicationBoard() {
    const { boardId, id: clientId } = useParams();
    const [board, setBoard] = useState(null);
    const [selectedCard, setSelectedCard] = useState(null);
    const [language, setLanguage] = useState('en');

    useEffect(() => {
        loadBoard();
    }, [boardId]);

    const loadBoard = async () => {
        const boards = await dbRequest.getAACBoards();
        const foundBoard = boards.find(b => b.id.toString() === boardId);
        setBoard(foundBoard);
    };

    const handleCardTap = async (card) => {
        setSelectedCard(card);

        // Get label in selected language (with fallbacks)
        let textToSpeak;

        // 1. Try direct property on card (new format)
        if (card.labels && card.labels[language]) {
            textToSpeak = card.labels[language];
        }
        // 2. Try backward compatibility properties
        else if (language === 'ta' && card.labelSecondary) {
            textToSpeak = card.labelSecondary;
        }
        else if (language === 'en') {
            textToSpeak = card.labels?.en || card.labelPrimary;
        }
        // 3. Try runtime dictionary lookup
        else {
            const englishLabel = card.labels?.en || card.labelPrimary;
            if (englishLabel) {
                // Use synchronous import at top-level now
                const translated = getTranslation(englishLabel, language);
                if (translated) {
                    textToSpeak = translated;
                }
            }
        }

        // Play audio in selected language
        // Fallback to English/Primary if translation failed
        const finalText = textToSpeak || card.audioText || card.labels?.en || card.labelPrimary;

        if (finalText) {
            console.log(`Speaking (${language}): ${finalText}`); // Debug log
            speakText(finalText, language);
        }

        // Log communication
        await dbRequest.addAACLog({
            boardId: board.id,
            clientId: clientId,
            cardLabel: textToSpeak || card.labelPrimary,
            language: language,
            behavior: 'AAC Communication'
        });

        // Reset highlight
        setTimeout(() => setSelectedCard(null), 800);
    };

    if (!board) return <p className="text-center text-muted">Loading board...</p>;

    const [rows, cols] = board.gridSize.split('x').map(Number);

    return (
        <div className="flex flex-col items-center gap-md" style={{ padding: '2rem' }}>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>
                {board.name}
            </h2>

            {/* Language Selector - 4 Buttons */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.5rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: 'var(--color-bg-subtle)',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                flexWrap: 'wrap',
                justifyContent: 'center'
            }}>
                {[
                    { code: 'en', label: 'English' },
                    { code: 'ta', label: 'தமிழ்' },
                    { code: 'hi', label: 'हिन्दी' },
                    { code: 'te', label: 'తెలుగు' }
                ].map(lang => (
                    <button
                        key={lang.code}
                        onClick={() => setLanguage(lang.code)}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '6px',
                            border: language === lang.code ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                            backgroundColor: language === lang.code ? 'var(--color-primary-light)' : 'white',
                            color: language === lang.code ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                            fontWeight: language === lang.code ? 'bold' : 'normal',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        {lang.label}
                    </button>
                ))}
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                gap: '1rem',
                maxWidth: '600px',
                width: '100%'
            }}>
                {board.cards.map((card, index) => (
                    <div
                        key={index}
                        onClick={() => handleCardTap(card)}
                        style={{
                            aspectRatio: '1',
                            backgroundColor: selectedCard === card ? 'var(--color-primary-light)' : 'white',
                            border: selectedCard === card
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
                            transform: selectedCard === card ? 'scale(0.95)' : 'scale(1)'
                        }}
                    >
                        {card.image ? (
                            <img
                                src={card.image}
                                alt={card.labels?.en || card.labelPrimary}
                                style={{ width: '100%', height: '80px', objectFit: 'contain', marginBottom: '0.5rem' }}
                            />
                        ) : (
                            <div style={{ fontSize: '3rem' }}>{card.icon}</div>
                        )}
                        <div style={{ textAlign: 'center' }}>
                            <p style={{
                                fontWeight: 'bold',
                                fontSize: '1rem',
                                color: 'var(--color-text-primary)',
                                margin: 0
                            }}>
                                {/* DISPLAY LOGIC: 1. Card specific label 2. Runtime translation 3. Fallback to Primary */}
                                {(() => {
                                    // 1. Check if card has explicit label for this language
                                    if (card.labels && card.labels[language]) return card.labels[language];

                                    // 2. Check for legacy labelSecondary if Tamil
                                    if (language === 'ta' && card.labelSecondary) return card.labelSecondary;

                                    // 3. Runtime Translation Lookup
                                    const primary = card.labels?.en || card.labelPrimary;
                                    const translated = getTranslation(primary || '', language);
                                    if (translated) return translated;

                                    // 4. Fallback
                                    return primary;
                                })()}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
