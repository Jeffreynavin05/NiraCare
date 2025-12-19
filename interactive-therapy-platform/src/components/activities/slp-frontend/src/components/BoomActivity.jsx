import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Paper, Grid } from '@mui/material';
import { speakText } from '../utils/speakText';

const BoomActivity = ({ items, onClose }) => {
    const [target, setTarget] = useState(null);
    const [choices, setChoices] = useState([]);
    const [feedback, setFeedback] = useState(null); // 'correct', 'incorrect', or null

    useEffect(() => {
        startNewRound();
    }, [items]);

    const startNewRound = () => {
        if (!items || items.length === 0) return;

        // Pick random target
        const randomTarget = items[Math.floor(Math.random() * items.length)];

        // Pick 2 distractors (different from target)
        let distractors = items.filter(i => i.id !== randomTarget.id);
        // Shuffle distractors
        distractors = distractors.sort(() => 0.5 - Math.random()).slice(0, 2);

        // Combine and shuffle choices
        const roundChoices = [randomTarget, ...distractors].sort(() => 0.5 - Math.random());

        setTarget(randomTarget);
        setChoices(roundChoices);
        setFeedback(null);

        // Speak prompt after brief delay
        setTimeout(() => {
            speakText(`Find the ${randomTarget.labelEnglish || ''}`, 'en');
        }, 500);
    };

    const handleChoiceClick = (item) => {
        if (item.id === target.id) {
            setFeedback('correct');
            speakText("Good job!", 'en');
            // Next round after delay
            setTimeout(() => {
                startNewRound();
            }, 2000);
        } else {
            setFeedback('incorrect');
            speakText("Try again", 'en');
        }
    };

    if (!target) return <Typography>Loading game...</Typography>;

    return (
        <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: 'rgba(255,255,255,0.95)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 3
        }}>
            <Box sx={{ mb: 4, textAlign: 'center' }}>
                <Typography variant="h3" fontWeight="bold" gutterBottom color="primary">
                    Find the "{target.labelEnglish}"
                </Typography>
                <Button variant="outlined" onClick={() => speakText(`Find the ${target.labelEnglish}`, 'en')}>
                    Replay Prompt
                </Button>
            </Box>

            <Grid container spacing={3} maxWidth="md" justifyContent="center">
                {choices.map((item, idx) => (
                    <Grid item key={idx} xs={4}>
                        <Paper
                            elevation={4}
                            sx={{
                                p: 2,
                                textAlign: 'center',
                                cursor: 'pointer',
                                borderRadius: 3,
                                border: feedback === 'correct' && item.id === target.id ? '4px solid #4caf50' :
                                    feedback === 'incorrect' ? '4px solid #f44336' : '4px solid transparent',
                                transition: 'transform 0.2s',
                                '&:hover': { transform: 'scale(1.05)' },
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center'
                            }}
                            onClick={() => handleChoiceClick(item)}
                        >
                            {/* Reconstruct Image - reuse Card logic or just img tag if mostly images */}
                            {item.image ? (
                                <img src={item.image} alt={item.labelEnglish} style={{ width: '100%', maxHeight: 150, objectFit: 'contain' }} />
                            ) : (
                                <Box sx={{ width: 120, height: 120, bgcolor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Typography>{item.labelEnglish?.charAt(0)}</Typography>
                                </Box>
                            )}
                            <Typography variant="h5" sx={{ mt: 2, fontWeight: 'bold' }}>
                                {item.labelEnglish}
                            </Typography>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            <Button variant="contained" color="secondary" size="large" sx={{ mt: 6 }} onClick={onClose}>
                Exit Game
            </Button>
        </Box>
    );
};

export default BoomActivity;
