
import React, { useState, useEffect } from 'react';
import { playSound, speakText } from '../utils/audio';
import './BoomCards.css';

// Simple lightweight particle explosion component
const ConfettiBurst = () => {
    // 12 particles with random trajectories
    const particles = Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * 360;
        const color = ['#f472b6', '#4ade80', '#60a5fa', '#fbbf24', '#a78bfa'][i % 5];
        return (
            <div key={i} style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '12px',
                height: '12px',
                backgroundColor: color,
                borderRadius: '50%',
                transform: `rotate(${angle}deg) translate(0px)`,
                animation: `pop ${0.8}s ease-out forwards`,
                opacity: 0
            }} />
        );
    });

    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
            <style>
                {`
                @keyframes pop {
                    0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                    50% { opacity: 1; }
                    100% { transform: translate(calc(-50% + ${Math.random() * 100 - 50}px), calc(-50% + ${Math.random() * 100 - 50}px)) scale(0); opacity: 0; }
                }
                `}
            </style>
            {particles.map((p, i) => React.cloneElement(p, {
                style: {
                    ...p.props.style,
                    animationName: `pop-${i}`,
                }
            }))}
            {/* Inject unique keyframes for each particle for spread */}
            <style>
                {particles.map((_, i) => {
                    const angle = (i / 12) * 2 * Math.PI;
                    const velocity = 80 + Math.random() * 60;
                    const x = Math.cos(angle) * velocity;
                    const y = Math.sin(angle) * velocity;
                    return `
                        @keyframes pop-${i} {
                            0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
                            60% { opacity: 1; }
                            100% { transform: translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(0); opacity: 0; }
                        }
                    `;
                }).join('\n')}
            </style>
        </div>
    );
};

export default function ImageMatchCard({ items }) {
    const [matches, setMatches] = useState({}); // { wordKey(en): imageSrc }
    const [shuffledImages, setShuffledImages] = useState([]);
    const [completed, setCompleted] = useState(false);
    const [lastMatch, setLastMatch] = useState(null);

    // Helper to get the unique key (using English word)
    const getKey = (item) => item.word.en;

    useEffect(() => {
        if (lastMatch) {
            const timer = setTimeout(() => setLastMatch(null), 1000);
            return () => clearTimeout(timer);
        }
    }, [lastMatch]);

    useEffect(() => {
        // Shuffle images for the bottom bank
        const images = items.map(item => item.image);
        setShuffledImages([...images].sort(() => Math.random() - 0.5));
        setMatches({});
        setCompleted(false);
        setLastMatch(null);
    }, [items]);

    const handleDragStart = (e, imageSrc) => {
        e.dataTransfer.setData('imageSrc', imageSrc);
    };

    const handleDrop = (e, targetWordEn) => {
        e.preventDefault();
        const draggedImage = e.dataTransfer.getData('imageSrc');

        // Find the correct item using English key
        const correctItem = items.find(i => i.word.en === targetWordEn);

        if (correctItem && correctItem.image === draggedImage) {
            // MATCH!
            playSound('correct');
            speakText("Excellent!", 'en'); // Success feedback

            setLastMatch(targetWordEn);

            setMatches(prev => ({
                ...prev,
                [targetWordEn]: draggedImage
            }));

            // Check if all matched
            const currentMatches = { ...matches, [targetWordEn]: draggedImage };
            if (Object.keys(currentMatches).length === items.length) {
                setTimeout(() => {
                    setCompleted(true);
                    playSound('success');
                }, 1000);
            }
        }
    };

    // Sub-component for Language Rows
    const LangRow = ({ text, langKey, label }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{
                fontSize: langKey === 'en' ? '1.8rem' : '1.2rem',
                fontWeight: langKey === 'en' ? '800' : '600',
                color: langKey === 'en' ? '#1e293b' : '#64748b',
                minWidth: '60px' // Alignment
            }}>
                {text}
            </span>
            <button
                onClick={(e) => { e.stopPropagation(); speakText(text, langKey); }}
                style={{
                    background: '#e0f2fe',
                    color: '#0284c7',
                    border: 'none',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.1s'
                }}
                onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
                onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                aria-label={`Speak ${label}`}
            >
                🔊
            </button>
        </div>
    );

    if (completed) {
        return (
            <div className="boom-card-content" style={{
                flexDirection: 'column',
                background: '#f0f9ff',
                borderRadius: '30px',
                padding: '40px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
            }}>
                <div style={{ fontSize: '8rem', marginBottom: '20px' }}>🎉</div>
                <h1 style={{ color: '#059669', fontSize: '3rem', margin: '0 0 10px 0' }}>Great Job!</h1>
                <p style={{ color: '#475569', fontSize: '1.5rem' }}>You matched all the pictures!</p>
            </div>
        );
    }

    return (
        <div className="boom-card-content" style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            justifyContent: 'flex-start',
            alignItems: 'center',
            padding: '20px',
            background: 'transparent',
            overflowY: 'auto'
        }}>

            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                <h1 style={{
                    fontFamily: '"Comic Sans MS", "Chalkboard SE", sans-serif',
                    fontSize: '4rem',
                    color: '#3b82f6',
                    letterSpacing: '2px',
                    textShadow: '2px 2px 0px #bae6fd',
                    margin: 0
                }}>
                    BOOM CARD
                </h1>
            </div>

            <div style={{
                background: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '40px',
                padding: '40px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                width: '100%',
                maxWidth: '1000px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '50px'
            }}>

                {/* DROP ZONES: MULTILINGUAL */}
                <div className="grid-words" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '30px',
                    width: '100%'
                }}>
                    {items.map(item => {
                        const key = getKey(item);
                        const isMatched = matches[key];

                        return (
                            <div
                                key={key}
                                className={`word-zone ${isMatched ? 'matched' : ''}`}
                                onDragOver={(e) => !isMatched && e.preventDefault()}
                                onDrop={(e) => !isMatched && handleDrop(e, key)}
                                style={{
                                    background: isMatched ? '#f0fdf4' : 'white',
                                    border: isMatched ? '4px solid #4ade80' : '4px dashed #94a3b8',
                                    borderRadius: '30px',
                                    height: '260px', // Increased height for text stack
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative',
                                    boxShadow: isMatched
                                        ? '0 10px 20px -5px rgba(74, 222, 128, 0.4)'
                                        : 'inset 0 2px 4px rgba(0,0,0,0.02)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {lastMatch === key && isMatched && <ConfettiBurst />}

                                {isMatched ? (
                                    <img
                                        src={matches[key]}
                                        alt={key}
                                        style={{
                                            width: '90%',
                                            height: '90%',
                                            objectFit: 'contain',
                                            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))',
                                            zIndex: 2
                                        }}
                                    />
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                        <LangRow text={item.word.en} langKey="en" label="English" />
                                        <div style={{ height: '1px', background: '#e2e8f0', width: '100%', margin: '5px 0' }}></div>
                                        <LangRow text={item.word.ta} langKey="ta" label="Tamil" />
                                        <LangRow text={item.word.hi} langKey="hi" label="Hindi" />
                                        <LangRow text={item.word.te} langKey="te" label="Telugu" />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* DRAGGABLE IMAGES */}
                <div className="grid-images" style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '40px',
                    justifyContent: 'center',
                    padding: '20px'
                }}>
                    {shuffledImages.map((imgSrc, i) => {
                        const isUsed = Object.values(matches).includes(imgSrc);
                        if (isUsed) return null;

                        return (
                            <div
                                key={i}
                                draggable
                                onDragStart={(e) => handleDragStart(e, imgSrc)}
                                style={{
                                    width: '180px',
                                    height: '180px',
                                    background: 'white',
                                    borderRadius: '24px',
                                    padding: '15px',
                                    boxShadow: '0 10px 20px rgba(0,0,0,0.12)',
                                    cursor: 'grab',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '2px solid #e2e8f0',
                                    transition: 'transform 0.2s',
                                    overflow: 'hidden'
                                }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <img
                                    src={imgSrc}
                                    alt="draggable"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain'
                                    }}
                                />
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
