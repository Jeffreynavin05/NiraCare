
import React, { useState, useEffect } from 'react';
import { playSound, speakWord } from '../utils/audio';
import './BoomCards.css';

export default function JumbledLettersCard({ data, onComplete }) {
    const [segments, setSegments] = useState([]);
    const [tiles, setTiles] = useState([]);
    const [slots, setSlots] = useState([]);
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        // STRICT RULE: usage of currentCard (data) for everything
        const targetWord = data.word.en;
        const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
        const segs = Array.from(segmenter.segment(targetWord)).map(s => s.segment);
        setSegments(segs);
        setSlots(Array(segs.length).fill(null));

        // Prepare Tiles
        let sourceChars = [];
        if (data.letters && data.letters.en) {
            sourceChars = data.letters.en;
        } else {
            sourceChars = [...segs];
        }

        const initialTiles = sourceChars.map((char, i) => ({
            id: `tile-${i}-${char}`,
            char: char,
            status: 'pool'
        }));

        // Shuffle
        setTiles(initialTiles.sort(() => Math.random() - 0.5));
        setCompleted(false);

        // NO AUTO-AUDIO on mount
    }, [data]);

    const handleDragStart = (e, tile) => {
        e.dataTransfer.setData('tileId', tile.id);
    };

    const handleDrop = (e, index) => {
        e.preventDefault();
        const tileId = e.dataTransfer.getData('tileId');
        const tile = tiles.find(t => t.id === tileId);

        if (!tile || slots[index]) return; // Invalid or slot filled

        // Immediate Validation
        const correctChar = segments[index];
        if (tile.char === correctChar) {
            playSound('snap'); // Nice snap sound

            const newSlots = [...slots];
            newSlots[index] = tile.char;
            setSlots(newSlots);

            const newTiles = tiles.map(t =>
                t.id === tileId ? { ...t, status: 'placed' } : t
            );
            setTiles(newTiles);

            // Check Win
            if (newSlots.every(s => s !== null)) {
                setCompleted(true);

                // SEQUENTIAL SUCCESS FLOW
                // 1. Success Sound
                playSound('correct');

                // 2. Speak Word (Delay slightly to let 'correct' finish/start)
                setTimeout(() => {
                    speakWord(data.word.en, 'en');
                }, 500);

                // 3. Speak "Excellent"
                setTimeout(() => {
                    speakWord("Excellent!", 'en');
                }, 1500);

                // 4. Advance (Auto-Advance IS ENABLED only for success steps)
                setTimeout(() => {
                    onComplete();
                }, 3000);
            }
        } else {
            playSound('retry');
        }
    };

    return (
        <div className="boom-card-content">
            {/* Visual - STRICT FIXED SIZE & NO HIDING */}
            <img
                src={data.image}
                alt=""
                style={{ width: "180px", marginBottom: "20px" }}
            />

            {/* MANUAL AUDIO TRIGGER (Always available) */}
            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={() => speakWord(data.word.en, 'en')}
                    style={{
                        fontSize: '1.5rem',
                        padding: '10px 20px',
                        borderRadius: '50px',
                        border: '2px solid #cbd5e1',
                        background: 'white',
                        cursor: 'pointer'
                    }}
                >
                    🔊 Speak
                </button>
            </div>

            {/* Slots */}
            <div className="slots-row">
                {slots.map((char, i) => (
                    <div
                        key={`slot-${i}`}
                        className={`slot ${char ? 'filled' : ''}`}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDrop(e, i)}
                    >
                        {char}
                    </div>
                ))}
            </div>

            {/* Pool */}
            <div className="slots-row">
                {tiles.map(tile => (
                    tile.status === 'pool' && (
                        <div
                            key={tile.id}
                            className="draggable-tile"
                            draggable
                            onDragStart={(e) => handleDragStart(e, tile)}
                        >
                            {tile.char}
                        </div>
                    )
                ))}
            </div>
        </div>
    );
}
