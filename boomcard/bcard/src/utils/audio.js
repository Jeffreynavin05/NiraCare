
// Web Audio API context singleton
// (Keep playSound as it uses Web Audio API for sound effects, distinct from Speech API)
let audioCtx = null;

const getCtx = () => {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
            audioCtx = new AudioContext();
        }
    }
    return audioCtx;
};

export const playSound = (type) => {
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
    } else if (type === 'retry') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.15);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
    } else if (type === 'happy') {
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
    } else if (type === 'snap') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(200, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
    }
};

// RESPONSIVEVOICE IMPLEMENTATION
export const speakText = (text, lang = 'en') => {
    if (!text) return;

    const trySpeak = () => {
        // Check global directly
        if (!window.responsiveVoice) return;
        // voiceSupport() checked if possible, though responsiveVoice usually loads fallback
        if (window.responsiveVoice.voiceSupport && !window.responsiveVoice.voiceSupport()) return;

        const voiceMap = {
            en: 'UK English Female',
            hi: 'Hindi Female',
            ta: 'Tamil Female',
            te: 'Telugu Female'
        };

        // Fallback to English if exact lang map missing
        const voice = voiceMap[lang] || voiceMap.en;

        window.responsiveVoice.cancel();
        window.responsiveVoice.speak(text, voice, {
            rate: 0.9,
            pitch: 1,
            volume: 1
        });
    };

    // Simple retry if not ready immediately
    if (!window.responsiveVoice || (window.responsiveVoice.voiceSupport && !window.responsiveVoice.voiceSupport())) {
        setTimeout(trySpeak, 300);
    } else {
        trySpeak();
    }
};

// Alias for backward compatibility if needed, or other components can update
export const speakWord = speakText;
