import { fetchGoogleAudio } from '../../../lib/googleTTS';

export const speakText = async (text, lang = 'en') => {
    if (!text) {
        console.warn('[TTS] No text provided to speak.');
        return;
    }

    console.log(`[TTS] Request: "${text}" (${lang})`);

    // --- STRATEGY 1: Google Cloud TTS (High Quality) ---
    try {
        // Only try if configured (optimization)
        if (import.meta.env.VITE_GOOGLE_CLOUD_API_KEY) {
            const audioContent = await fetchGoogleAudio(text, lang);
            if (audioContent) {
                const audio = new Audio(`data:audio/mp3;base64,${audioContent}`);
                await audio.play();
                console.log('[TTS] Played via Google Cloud.');
                return;
            }
        }
    } catch (error) {
        console.warn('[TTS] Google Cloud failed/skipped:', error.message);
    }

    // --- STRATEGY 2: Native Web Speech API (Offline/Built-in) ---
    const attemptNativeSpeak = () => {
        if (!('speechSynthesis' in window)) return false;

        const voices = window.speechSynthesis.getVoices();
        if (voices.length === 0) {
            console.warn('[TTS] Native voices list is empty.');
            return false;
        }

        const langMap = { en: 'en-US', hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN' };
        const targetBCP47 = langMap[lang] || 'en-US';

        // 2a. Exact Match (e.g., 'ta-IN')
        let selectedVoice = voices.find(v => v.lang === targetBCP47);

        // 2b. Language Match (e.g., 'ta' from 'ta-LK')
        if (!selectedVoice) {
            selectedVoice = voices.find(v => v.lang.startsWith(targetBCP47.split('-')[0]));
        }

        // 2c. Default/First Available (Last Resort Fallback for Native)
        // Better to speak in a "wrong" accent than be silent? 
        // For SLP, maybe not? But for instructions, yes.
        if (!selectedVoice) {
            console.warn(`[TTS] No voice found for ${lang}, falling back to default.`);
            selectedVoice = voices.find(v => v.default) || voices[0];
        }

        if (selectedVoice) {
            // Cancel any pending speech to avoid queuing
            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.voice = selectedVoice;
            utterance.lang = selectedVoice.lang; // Match the voice's lang capabilities
            utterance.rate = 0.9; // Slightly slower for clarity
            utterance.pitch = 1;

            utterance.onstart = () => console.log(`[TTS] Native started: "${text}" using ${selectedVoice.name}`);
            utterance.onerror = (e) => console.error('[TTS] Native error:', e);

            window.speechSynthesis.speak(utterance);
            return true;
        }
        return false;
    };

    // --- STRATEGY 3: ResponsiveVoice (External Script Fallback) ---
    const attemptResponsiveVoice = () => {
        if (window.responsiveVoice && window.responsiveVoice.voiceSupport()) {
            // Map to RV specific names
            const rvMap = {
                en: 'UK English Female',
                hi: 'Hindi Female',
                ta: 'Tamil Male', // Start with Male, fallback logic handled by RV?
                te: 'Telugu Male' // RV support for Telugu/Tamil varies by browser
            };

            // Note: ResponsiveVoice often just uses WebSpeech API under the hood, 
            // but handles the heavy lifting of voice selection.
            const voiceName = rvMap[lang] || 'UK English Female';

            console.log(`[TTS] Attempting ResponsiveVoice: ${voiceName}`);
            window.responsiveVoice.speak(text, voiceName);
            return true;
        }
        return false;
    };

    // --- EXECUTION FLOW ---

    // Check if Native is ready immediately
    if ('speechSynthesis' in window && window.speechSynthesis.getVoices().length > 0) {
        if (attemptNativeSpeak()) return;
    }

    // If voices aren't ready, wait briefly (Chrome quirk)
    if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.onvoiceschanged = null; // one-time
            if (attemptNativeSpeak()) return;
        };
    }

    // If Native failed or is waiting too long, force fallbacks sequentially
    // We race the 'onvoiceschanged' against this timeout.
    setTimeout(() => {
        // Retry Native one last time
        if (attemptNativeSpeak()) return;

        // Try ResponsiveVoice
        if (attemptResponsiveVoice()) return;

        console.error('[TTS] All Text-to-Speech strategies failed.');
    }, 500);
};
