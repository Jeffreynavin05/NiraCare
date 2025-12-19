import React, { useState, useEffect } from 'react';
import { speakText } from './speakText';

export default function SLPFindItem({ config, onComplete }) {
    const [target, setTarget] = useState(null);
    const [choices, setChoices] = useState([]);
    const [feedback, setFeedback] = useState(null);
    const [lastIncorrectId, setLastIncorrectId] = useState(null);
    const [language, setLanguage] = useState('en'); // 'en' or 'ta' (Tamil)

    useEffect(() => {
        startNewRound();
    }, [config]);

    // Helper to get text with fallback
    const getTargetText = (item, lang) => {
        if (lang === 'ta') {
            return item.labelNative || item.label || item.labelEnglish || '';
        }
        return item.label || item.labelEnglish || '';
    };

    const startNewRound = () => {
        if (!config?.items || config.items.length === 0) return;

        // Pick random target
        const randomTarget = config.items[Math.floor(Math.random() * config.items.length)];

        // Pick 2 distractors (different from target)
        let distractors = config.items.filter(i => i.id !== randomTarget.id);
        distractors = distractors.sort(() => 0.5 - Math.random()).slice(0, 2);

        // Combine and shuffle choices
        const roundChoices = [randomTarget, ...distractors].sort(() => 0.5 - Math.random());

        setTarget(randomTarget);
        setChoices(roundChoices);
        setFeedback(null);
        setLastIncorrectId(null);

        // Speak prompt - Initial (Wait slightly for mount)
        // Note: Using current state 'language' might be 'en' initially.
        // If we want it to react to language changes, we'd need an effect on [language].
        // But requirement says "Speak ONLY once per round".
        // So we speak using the *current* language at start time.
        setTimeout(() => {
            const text = getTargetText(randomTarget, language);
            speakText(text, language);
        }, 500);
    };

    const handleChoiceClick = (item) => {
        // Prevent clicking while feedback is showing
        if (feedback) return;

        if (item.id === target.id) {
            setFeedback('correct');
            speakText("Good job!", 'en'); // English feedback is standard for now
            // Complete the activity
            setTimeout(() => {
                onComplete();
            }, 1500);
        } else {
            setFeedback('incorrect');
            setLastIncorrectId(item.id);
            speakText("Try again", 'en'); // English feedback is standard for now
            // Reset feedback after animation
            setTimeout(() => {
                setFeedback(null);
                setLastIncorrectId(null);
            }, 1000);
        }
    };

    if (!target) return <p className="text-center text-muted">Loading activity...</p>;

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

            {/* Language Toggle */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: 'var(--color-bg-subtle)',
                borderRadius: '8px',
                border: '1px solid var(--color-border)'
            }}>
                <span style={{
                    fontSize: '0.9rem',
                    fontWeight: language === 'en' ? 'bold' : 'normal',
                    color: language === 'en' ? 'var(--color-primary)' : 'var(--color-text-secondary)'
                }}>
                    English
                </span>
                <label style={{
                    position: 'relative',
                    display: 'inline-block',
                    width: '50px',
                    height: '24px',
                    cursor: 'pointer'
                }}>
                    <input
                        type="checkbox"
                        checked={language === 'ta'}
                        onChange={(e) => setLanguage(e.target.checked ? 'ta' : 'en')}
                        style={{ opacity: 0, width: 0, height: 0 }}
                    />
                    <span style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: language === 'ta' ? 'var(--color-primary)' : '#ccc',
                        borderRadius: '24px',
                        transition: '0.3s'
                    }}>
                        <span style={{
                            position: 'absolute',
                            content: '',
                            height: '18px',
                            width: '18px',
                            left: language === 'ta' ? '28px' : '3px',
                            bottom: '3px',
                            backgroundColor: 'white',
                            borderRadius: '50%',
                            transition: '0.3s'
                        }}></span>
                    </span>
                </label>
                <span style={{
                    fontSize: '0.9rem',
                    fontWeight: language === 'ta' ? 'bold' : 'normal',
                    color: language === 'ta' ? 'var(--color-primary)' : 'var(--color-text-secondary)'
                }}>
                    தமிழ் (Tamil)
                </span>
            </div>

            {/* Prompt */}
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                {/* Hiding text prompt for auditory focus */}
                {/* <h3 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                    Find the "{target.label || target.labelEnglish}"
                </h3> */}
                <button
                    className="btn btn-secondary"
                    onClick={() => {
                        if (target) {
                            const text = getTargetText(target, language);
                            speakText(text, language);
                        }
                    }}
                    style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                >
                    🔊 Replay Prompt
                </button>
            </div>

            {/* Choices Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                maxWidth: '600px',
                width: '100%',
                padding: '1rem'
            }}>
                {choices.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => handleChoiceClick(item)}
                        style={{
                            backgroundColor: 'white',
                            border: feedback === 'correct' && item.id === target.id
                                ? '3px solid #4caf50'
                                : '2px solid var(--color-border)',
                            borderRadius: '12px',
                            padding: '1rem',
                            cursor: 'pointer',
                            textAlign: 'center',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'all 0.2s',
                            animation: lastIncorrectId === item.id ? 'shake 0.4s' : 'none',
                            opacity: lastIncorrectId === item.id ? 0.7 : 1
                        }}
                    >
                        {/* Image */}
                        {item.image ? (
                            <img
                                src={item.image}
                                alt={item.label || item.labelEnglish}
                                style={{
                                    width: '100%',
                                    height: '120px',
                                    objectFit: 'contain',
                                    marginBottom: '0.5rem'
                                }}
                            />
                        ) : (
                            <div style={{
                                width: '100%',
                                height: '120px',
                                backgroundColor: '#f5f5f5',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '0.5rem',
                                borderRadius: '8px'
                            }}>
                                <span style={{ fontSize: '3rem' }}>
                                    {(item.label || item.labelEnglish || '?').charAt(0)}
                                </span>
                            </div>
                        )}

                        {/* Label */}
                        <p style={{
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            color: 'var(--color-text-primary)',
                            margin: 0
                        }}>
                            {item.label || item.labelEnglish}
                        </p>
                        {item.labelNative && (
                            <p style={{
                                fontSize: '0.85rem',
                                color: 'var(--color-text-secondary)',
                                margin: '0.25rem 0 0 0'
                            }}>
                                {item.labelNative}
                            </p>
                        )}
                    </div>
                ))}
            </div>

            {/* Feedback Message */}
            {feedback === 'incorrect' && (
                <p style={{
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.9rem',
                    marginTop: '1rem'
                }}>
                    Try again!
                </p>
            )}
        </div>
    );
}
