import React, { useState, useEffect } from 'react';
import { fetchGoogleAudio } from '../../../lib/googleTTS';

// ============================================
// AUDIO UTILS (Inlined for portability)
// ============================================
let audioCtx = null;
const getCtx = () => {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioCtx = new AudioContext();
    }
    return audioCtx;
};

const playSound = (type) => {
    const ctx = getCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;

    if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
    } else if (type === 'success') {
        const notes = [400, 500, 600, 800];
        notes.forEach((freq, i) => {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.connect(g);
            g.connect(ctx.destination);
            o.frequency.value = freq;
            g.gain.setValueAtTime(0.2, now + i * 0.1);
            g.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.4);
            o.start(now + i * 0.1);
            o.stop(now + i * 0.1 + 0.4);
        });
    }
};

const speakText = async (text, lang = 'en') => {
    if (!text) return;
    console.log(`[BoomCards TTS] Request: "${text}" (${lang})`);

    // --- STRATEGY 1: Google Cloud TTS (High Quality) ---
    try {
        if (import.meta.env.VITE_GOOGLE_CLOUD_API_KEY) {
            const audioContent = await fetchGoogleAudio(text, lang);
            if (audioContent) {
                const audio = new Audio(`data:audio/mp3;base64,${audioContent}`);
                await audio.play();
                console.log('[BoomCards TTS] Played via Google Cloud.');
                return;
            }
        } else {
            console.warn("[BoomCards TTS] No API Key found, skipping Google.");
        }
    } catch (error) {
        console.warn('[BoomCards TTS] Google Cloud failed/skipped:', error);
    }

    // --- STRATEGY 2: ResponsiveVoice (Proven Fallback for Tamil) ---
    // Moving RV to 2nd priority because Native often fails for Tamil on Windows
    const attemptResponsiveVoice = () => {
        if (window.responsiveVoice) {
            const voiceMap = {
                en: 'UK English Female',
                hi: 'Hindi Female',
                ta: 'Tamil Female',
                te: 'Telugu Male'
            };
            const voice = voiceMap[lang] || 'UK English Female';

            console.log(`[BoomCards TTS] Attempting ResponsiveVoice: ${voice}`);
            window.responsiveVoice.speak(text, voice);
            return true;
        }
        return false;
    };

    if (attemptResponsiveVoice()) return;

    // --- STRATEGY 3: Native Web Speech API (Last Resort) ---
    const attemptNativeSpeak = () => {
        if (!window.speechSynthesis) return false;

        const voices = window.speechSynthesis.getVoices();
        const langMap = { en: 'en-US', hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN' };
        const targetBCP47 = langMap[lang] || 'en-US';

        let selectedVoice = voices.find(v => v.lang === targetBCP47);
        if (!selectedVoice) selectedVoice = voices.find(v => v.lang.startsWith(targetBCP47.split('-')[0]));
        if (!selectedVoice) selectedVoice = voices[0];

        if (selectedVoice) {
            const u = new SpeechSynthesisUtterance(text);
            u.voice = selectedVoice;
            u.lang = selectedVoice.lang;
            window.speechSynthesis.speak(u);
            return true;
        }
        return false;
    };

    // Chrome needs a moment to load voices sometimes
    if (window.speechSynthesis && window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = () => attemptNativeSpeak();
    } else {
        attemptNativeSpeak();
    }
};

// ============================================
// COMPONENT: Confetti Burst
// ============================================
const ConfettiBurst = () => {
    const particles = Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * 360;
        const color = ['#f472b6', '#4ade80', '#60a5fa', '#fbbf24', '#a78bfa'][i % 5];
        return (
            <div key={i} style={{
                position: 'absolute', top: '50%', left: '50%', width: '12px', height: '12px',
                backgroundColor: color, borderRadius: '50%',
                transform: `rotate(${angle}deg) translate(0px)`,
                animation: `popCard ${0.8}s ease-out forwards`, opacity: 0
            }} />
        );
    });

    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
            <style>
                {`
                @keyframes popCard {
                    0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                    50% { opacity: 1; }
                    100% { transform: translate(calc(-50% + ${Math.random() * 100 - 50}px), calc(-50% + ${Math.random() * 100 - 50}px)) scale(0); opacity: 0; }
                }
                `}
            </style>
            {particles.map((p, i) => {
                const angle = (i / 12) * 2 * Math.PI;
                const velocity = 80 + Math.random() * 60;
                const x = Math.cos(angle) * velocity;
                const y = Math.sin(angle) * velocity;
                const animName = `popCard-${i}`;

                return (
                    <React.Fragment key={i}>
                        <style>{`
                        @keyframes ${animName} {
                            0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
                            60% { opacity: 1; }
                            100% { transform: translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(0); opacity: 0; }
                        }
                   `}</style>
                        <div style={{
                            position: 'absolute', top: '50%', left: '50%', width: '12px', height: '12px',
                            backgroundColor: p.props.style.backgroundColor, borderRadius: '50%',
                            animation: `${animName} 0.8s ease-out forwards`
                        }} />
                    </React.Fragment>
                );
            })}
        </div>
    );
};

// ============================================
// MAIN COMPONENT
// ============================================
export default function ImageMatchGame({ items, onComplete }) {
    const [matches, setMatches] = useState({});
    const [shuffledImages, setShuffledImages] = useState([]);
    const [lastMatch, setLastMatch] = useState(null);
    const [streak, setStreak] = useState(0); // Streak State
    const [startTime] = useState(Date.now());

    useEffect(() => {
        // Init
        const images = items.map(item => item.image);
        setShuffledImages([...images].sort(() => Math.random() - 0.5));
        setMatches({});
        setLastMatch(null);
        setStreak(0);
    }, [items]);

    const handleDragStart = (e, imageSrc) => {
        e.dataTransfer.setData('imageSrc', imageSrc);
    };

    const handleDrop = (e, targetWordEn) => {
        e.preventDefault();
        const draggedImage = e.dataTransfer.getData('imageSrc');
        const correctItem = items.find(i => i.word.en === targetWordEn);

        if (correctItem && correctItem.image === draggedImage) {
            // MATCH!
            playSound('correct');
            speakText("Nice!", 'en');
            setLastMatch(targetWordEn);
            setStreak(s => s + 1); // Increment Streak

            const newMatches = { ...matches, [targetWordEn]: draggedImage };
            setMatches(newMatches);

            // Check completion
            if (Object.keys(newMatches).length === items.length) {
                playSound('success');
                setTimeout(() => {
                    if (onComplete) {
                        onComplete({
                            score: 100,
                            timeTaken: (Date.now() - startTime) / 1000,
                            completed: true
                        });
                    }
                }, 1500);
            }
        } else {
            // INCORRECT DROP
            setStreak(0); // Reset Streak
            speakText("Try again", 'en');
        }
    };

    const LangRow = ({ text, langKey, label }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{
                fontSize: langKey === 'en' ? '1.5rem' : '1.1rem',
                fontWeight: langKey === 'en' ? '800' : '600',
                color: langKey === 'en' ? '#1e293b' : '#64748b',
                minWidth: '60px'
            }}>
                {text}
            </span>
            <button
                onClick={(e) => { e.stopPropagation(); speakText(text, langKey); }}
                style={{
                    background: '#e0f2fe', color: '#0284c7', border: 'none', borderRadius: '50%',
                    width: '32px', height: '32px', cursor: 'pointer', display: 'flex',
                    alignItems: 'center', justifyContent: 'center'
                }}
            >
                🔊
            </button>
        </div>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '2rem' }}>

            {/* Streak Counter UI */}
            <div style={{
                position: 'fixed',
                top: '100px', // Adjusted to not overlap header
                right: '20px',
                background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
                color: 'white',
                padding: '10px 20px',
                borderRadius: '30px',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
                zIndex: 100,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                animation: streak > 0 ? 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' : 'none'
            }}>
                <span>🔥</span> Streak: {streak}
                <style>{`
                    @keyframes popIn {
                        from { transform: scale(0.5); opacity: 0; }
                        to { transform: scale(1); opacity: 1; }
                    }
                `}</style>
            </div>
            {/* BOARD */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '20px',
                width: '100%',
                maxWidth: '900px'
            }}>
                {items.map(item => {
                    const key = item.word.en;
                    const isMatched = matches[key];

                    return (
                        <div
                            key={key}
                            onDragOver={(e) => !isMatched && e.preventDefault()}
                            onDrop={(e) => !isMatched && handleDrop(e, key)}
                            style={{
                                background: isMatched ? '#f0fdf4' : 'white',
                                border: isMatched ? '4px solid #4ade80' : '4px dashed #94a3b8',
                                borderRadius: '24px',
                                minHeight: '240px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                boxShadow: isMatched ? '0 10px 20px -5px rgba(74, 222, 128, 0.4)' : 'none',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {lastMatch === key && isMatched && <ConfettiBurst />}

                            {isMatched ? (
                                <img src={matches[key]} alt={key} style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
                            ) : (
                                <div style={{ padding: '1rem' }}>
                                    <LangRow text={item.word.en} langKey="en" label="English" />
                                    <hr style={{ borderColor: '#e2e8f0', margin: '0.5rem 0' }} />
                                    <LangRow text={item.word.ta} langKey="ta" label="Tamil" />
                                    <LangRow text={item.word.hi} langKey="hi" label="Hindi" />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* DRAGGABLES */}
            <div style={{
                display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center',
                background: '#f8fafc', padding: '20px', borderRadius: '20px', width: '100%'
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
                                width: '140px', height: '140px',
                                background: 'white', borderRadius: '16px', padding: '10px',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.1)', cursor: 'grab',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: '2px solid #e2e8f0'
                            }}
                        >
                            <img src={imgSrc} alt="draggable" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
