/**
 * Speak text using the Web Speech API.
 * 
 * @param {string} text - The text to speak.
 * @param {string} lang - The language code ('en' or 'ta').
 */
/**
 * Speak text using the Web Speech API.
 * 
 * @param {string} text - The text to speak.
 * @param {string} lang - The language code ('en' or 'ta').
 */
export const speakText = (text, lang = 'en') => {
    if (!text) {
        console.warn('speakText: No text provided');
        return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Function to set voice
    const setVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        console.log(`speakText: Available voices: ${voices.length}`);

        let selectedVoice = null;

        if (lang === 'en') {
            // Try Indian English first, then any English
            selectedVoice = voices.find(v => v.lang === 'en-IN') ||
                voices.find(v => v.lang.startsWith('en'));
        } else if (lang === 'ta') {
            // Try Tamil (India) first, then any Tamil
            selectedVoice = voices.find(v => v.lang === 'ta-IN') ||
                voices.find(v => v.lang.startsWith('ta'));
        }

        if (selectedVoice) {
            utterance.voice = selectedVoice;
            utterance.lang = selectedVoice.lang; // Ensure lang matches voice
            console.log(`speakText: Selected voice: ${selectedVoice.name} (${selectedVoice.lang})`);
        } else {
            console.warn(`speakText: No specific voice found for ${lang}, using default.`);
            // Fallback: set lang property heavily
            utterance.lang = lang === 'ta' ? 'ta-IN' : 'en-US';
        }

        utterance.rate = 0.9;

        console.log(`speakText: Speaking "${text}" in ${utterance.lang}`);
        window.speechSynthesis.speak(utterance);
    };

    // Chrome sometimes needs to wait for voices to load
    if (window.speechSynthesis.getVoices().length === 0) {
        console.log('speakText: Waiting for voices to load...');
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.onvoiceschanged = null; // Remove listener
            setVoice();
        };
    } else {
        setVoice();
    }
};
